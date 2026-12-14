/* Maths Studio (Class 12): Chapter 7, Integrals. Content and labs for the shared engine maths12_core.js. Static data; nothing is stored or sent. */
(function () {
  'use strict';
  var H = window.M12H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  function out(id, lines) { var e = H.$('#' + id); if (e) e.innerHTML = lines.map(function (l) { return '<div style="margin:5px 0">' + l + '</div>'; }).join(''); }
  /* a number for use inside TeX (hyphen minus, trimmed decimals) */
  function tn(x, d) { if (!isFinite(x)) return '\\text{not defined}'; var v = +x.toFixed(d == null ? 3 : d); if (v === 0) v = 0; return String(v); }
  function simpson(f, a, b) { var n = 400, h = (b - a) / n, s = f(a) + f(b), i; for (i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }

  var T = [];
  var SIM = {};

  T.push({
    id: 'inv', icon: '↩️', name: 'Integration as the inverse of differentiation',
    idea: 'To integrate $f(x)$ is to find a function $F(x)$ whose derivative is $f(x)$. Such an $F$ is called an antiderivative. If $F$ is one antiderivative, then so is $F(x) + C$ for every constant $C$, so the answer is a whole family of curves. That is why every indefinite integral ends with $+\\,C$. The standard integrals are the derivative table read backwards.',
    f: [
      ['\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C,\\ n \\ne -1', 'Power rule. Raise the power by one and divide by the new power. It also gives $\\int dx = x + C$.'],
      ['\\int \\dfrac{1}{x}\\,dx = \\log|x| + C', 'The case $n = -1$ that the power rule cannot do. Keep the modulus sign.'],
      ['\\int e^x\\,dx = e^x + C,\\quad \\int a^x\\,dx = \\dfrac{a^x}{\\log a} + C', 'Exponentials. For $a^x$ you divide by $\\log a$ (in differentiation you multiply).'],
      ['\\int \\sin x\\,dx = -\\cos x + C,\\quad \\int \\cos x\\,dx = \\sin x + C', 'The minus sign sits with the integral of $\\sin x$.'],
      ['\\int \\sec^2 x\\,dx = \\tan x + C,\\quad \\int \\operatorname{cosec}^2 x\\,dx = -\\cot x + C', 'Read from the derivatives of $\\tan x$ and $\\cot x$.'],
      ['\\int \\sec x\\tan x\\,dx = \\sec x + C,\\quad \\int \\operatorname{cosec} x\\cot x\\,dx = -\\operatorname{cosec} x + C', 'Read from the derivatives of $\\sec x$ and $\\operatorname{cosec} x$. The "co" functions carry the minus.'],
      ['\\int [f(x) + g(x)]\\,dx = \\int f(x)\\,dx + \\int g(x)\\,dx,\\quad \\int k f(x)\\,dx = k\\int f(x)\\,dx', 'Integrate term by term and take constants outside. There is no product rule or quotient rule for integrals.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find $\\int \\dfrac{x^3 - 1}{x^2}\\,dx$.',
        steps: ['Divide each term by $x^2$: $\\dfrac{x^3 - 1}{x^2} = x - x^{-2}$.', 'Integrate term by term: $\\int x\\,dx - \\int x^{-2}\\,dx$.', '$= \\dfrac{x^2}{2} - \\dfrac{x^{-1}}{-1} + C$.', '$= \\dfrac{x^2}{2} + \\dfrac{1}{x} + C$.'],
        ans: '$\\dfrac{x^2}{2} + \\dfrac{1}{x} + C$' },
      { tag: 'Board 2 marks', q: 'Find the antiderivative $F$ of $f(x) = 4x^3 - 6$ for which $F(0) = 3$.',
        steps: ['$F(x) = \\int (4x^3 - 6)\\,dx = x^4 - 6x + C$.', 'Use the condition: $F(0) = 0 - 0 + C = 3$, so $C = 3$.', '$F(x) = x^4 - 6x + 3$.', 'Check: $F^{\\prime}(x) = 4x^3 - 6$, as required.'],
        ans: '$F(x) = x^4 - 6x + 3$' },
      { tag: 'Board 3 marks', q: 'Find $\\int \\dfrac{1 - \\sin x}{\\cos^2 x}\\,dx$.',
        steps: ['Split the fraction: $\\dfrac{1}{\\cos^2 x} - \\dfrac{\\sin x}{\\cos^2 x}$.', '$\\dfrac{1}{\\cos^2 x} = \\sec^2 x$ and $\\dfrac{\\sin x}{\\cos^2 x} = \\sec x\\tan x$.', '$\\int \\sec^2 x\\,dx - \\int \\sec x\\tan x\\,dx$.', '$= \\tan x - \\sec x + C$.'],
        ans: '$\\tan x - \\sec x + C$' }
    ],
    rules: [
      ['Check every answer by differentiating it.', 'The derivative must give back the whole integrand, not just part of it. This check takes seconds and catches sign errors.'],
      ['Simplify before you integrate.', 'Divide out, expand brackets or use an identity first. Integrals do not split over products or quotients.'],
      ['Two correct answers may look different.', 'They can differ by a constant. For example $\\sin^2 x$ and $-\\cos^2 x$ are both antiderivatives of $\\sin 2x$.']
    ],
    hooks: [
      ['Derivative table, read right to left.', 'Every standard integral is a derivative you already know. If you forget one, differentiate your guess.'],
      ['"Co" carries the minus.', 'The integrals that give $\\cos x$, $\\cot x$ and $\\operatorname{cosec} x$ come with a minus sign.']
    ],
    mist: ['Leaving out $+\\,C$ in an indefinite integral.', 'Writing $\\int \\dfrac{1}{x}\\,dx = \\dfrac{x^0}{0}$. The power rule fails at $n = -1$ and the answer is $\\log|x| + C$.', 'Integrating a product as the product of the integrals.', 'Writing $\\int \\sin x\\,dx = \\cos x + C$ without the minus sign.'],
    board: 'One-mark MCQs on an antiderivative or on finding $C$ from a condition, and the first line of most longer integrals.',
    jee: 'Rarely asked alone. The standard integrals are the last line of almost every JEE integral, so speed and signs matter.',
    sim: 'family'
  });
  T.push({
    id: 'sub', icon: '🔄', name: 'Integration by substitution',
    idea: 'Substitution is the chain rule in reverse. When the integrand contains a function together with its derivative, call the function $t$, replace the derivative part by $dt$, and the integral becomes a standard one in $t$. Trigonometric integrands often need an identity first, to turn a product or a power into a sum. Always go back to $x$ at the end of an indefinite integral.',
    f: [
      ['\\int f(g(x))\\,g^{\\prime}(x)\\,dx = \\int f(t)\\,dt,\\quad t = g(x)', 'The rule itself. Look for $g(x)$ inside and $g^{\\prime}(x)$ outside.'],
      ['\\int \\dfrac{f^{\\prime}(x)}{f(x)}\\,dx = \\log|f(x)| + C', 'Numerator is the derivative of the denominator.'],
      ['\\int f(ax + b)\\,dx = \\dfrac{1}{a}F(ax + b) + C', 'Linear substitution. Divide by the coefficient of $x$. Here $F^{\\prime} = f$.'],
      ['\\int \\tan x\\,dx = \\log|\\sec x| + C,\\quad \\int \\cot x\\,dx = \\log|\\sin x| + C', 'Write $\\tan x = \\dfrac{\\sin x}{\\cos x}$ and put $t = \\cos x$.'],
      ['\\int \\sec x\\,dx = \\log|\\sec x + \\tan x| + C', 'Multiply and divide by $\\sec x + \\tan x$.'],
      ['\\int \\operatorname{cosec} x\\,dx = \\log|\\operatorname{cosec} x - \\cot x| + C', 'Multiply and divide by $\\operatorname{cosec} x - \\cot x$.'],
      ['\\sin^2 x = \\dfrac{1 - \\cos 2x}{2},\\quad \\cos^2 x = \\dfrac{1 + \\cos 2x}{2}', 'Use for even powers. For products use $2\\sin A\\cos B = \\sin(A + B) + \\sin(A - B)$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find $\\int 2x\\sin(x^2 + 1)\\,dx$.',
        steps: ['Put $t = x^2 + 1$, so $dt = 2x\\,dx$.', 'The integral becomes $\\int \\sin t\\,dt$.', '$= -\\cos t + C$.', 'Go back to $x$: $-\\cos(x^2 + 1) + C$.'],
        ans: '$-\\cos(x^2 + 1) + C$' },
      { tag: 'Board 3 marks', q: 'Find $\\int \\sin^3 x\\cos^2 x\\,dx$.',
        steps: ['Odd power of $\\sin x$: keep one $\\sin x$ and write $\\sin^2 x = 1 - \\cos^2 x$.', 'Put $t = \\cos x$, so $dt = -\\sin x\\,dx$.', 'Integral $= -\\int (1 - t^2)\\,t^2\\,dt = \\int (t^4 - t^2)\\,dt$.', '$= \\dfrac{t^5}{5} - \\dfrac{t^3}{3} + C$.', 'Go back to $x$: $\\dfrac{\\cos^5 x}{5} - \\dfrac{\\cos^3 x}{3} + C$.'],
        ans: '$\\dfrac{\\cos^5 x}{5} - \\dfrac{\\cos^3 x}{3} + C$' },
      { tag: 'Board 3 marks', q: 'Find $\\int \\sin 3x\\cos 5x\\,dx$.',
        steps: ['Use $\\sin A\\cos B = \\dfrac{1}{2}[\\sin(A + B) + \\sin(A - B)]$.', '$\\sin 3x\\cos 5x = \\dfrac{1}{2}[\\sin 8x + \\sin(-2x)] = \\dfrac{1}{2}[\\sin 8x - \\sin 2x]$.', 'Integral $= \\dfrac{1}{2}\\left[-\\dfrac{\\cos 8x}{8} + \\dfrac{\\cos 2x}{2}\\right] + C$.', '$= -\\dfrac{\\cos 8x}{16} + \\dfrac{\\cos 2x}{4} + C$.'],
        ans: '$\\dfrac{\\cos 2x}{4} - \\dfrac{\\cos 8x}{16} + C$' }
    ],
    rules: [
      ['Choose $t$ as the inner function whose derivative is also present.', 'A missing constant factor is fine (adjust it). A missing factor of $x$ is not, and you need another method.'],
      ['Odd power of $\\sin x$ or $\\cos x$: peel one off and substitute the other.', 'If both powers are even, substitution fails. Use the double angle identities to lower the powers.'],
      ['Replace every $x$, including $dx$.', 'An integral with both $x$ and $t$ in it is not ready to integrate.']
    ],
    hooks: [
      ['Inside function, outside derivative.', 'If you can point at $g(x)$ and at $g^{\\prime}(x)\\,dx$, substitution works.'],
      ['Derivative on top gives log.', '$\\int \\dfrac{f^{\\prime}}{f} = \\log|f|$. It settles $\\tan x$, $\\cot x$ and many rational integrands in one line.']
    ],
    mist: ['Forgetting to change $dx$ into $dt$, or dropping the constant factor that comes with it.', 'Leaving the final answer in $t$.', 'Writing $\\int \\sin^2 x\\,dx = \\dfrac{\\sin^3 x}{3}$. Powers of trigonometric functions need an identity or a substitution.', 'Forgetting to divide by $a$ in $\\int \\cos(ax + b)\\,dx$.'],
    board: 'A 2 or 3 mark integral where the substitution is visible, or a trigonometric integrand that needs one identity. Substitution is also the first step inside longer questions.',
    jee: 'Less obvious substitutions such as $t = x + \\dfrac{1}{x}$, $t = \\tan x$ or $t = e^x$, usually inside a definite integral.',
    sim: 'method'
  });

  T.push({
    id: 'spec', icon: '🧱', name: 'Special forms and completing the square',
    idea: 'Six integrals with $x^2 \\pm a^2$ or $a^2 - x^2$ in the denominator, with or without a square root, are treated as standard results. Any quadratic $ax^2 + bx + c$ can be brought to one of them by completing the square. If the numerator is linear, write it as a multiple of the derivative of the quadratic plus a constant. The first part then gives a log or a root, and the second part is a special form.',
    f: [
      ['\\int \\dfrac{dx}{x^2 + a^2} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a} + C', 'Sum of squares, no root.'],
      ['\\int \\dfrac{dx}{x^2 - a^2} = \\dfrac{1}{2a}\\log\\left|\\dfrac{x - a}{x + a}\\right| + C', 'Difference of squares with $x^2$ first.'],
      ['\\int \\dfrac{dx}{a^2 - x^2} = \\dfrac{1}{2a}\\log\\left|\\dfrac{a + x}{a - x}\\right| + C', 'Difference of squares with $a^2$ first.'],
      ['\\int \\dfrac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\dfrac{x}{a} + C', 'Root, with $a^2$ first. There is no $\\dfrac{1}{a}$ in front.'],
      ['\\int \\dfrac{dx}{\\sqrt{x^2 \\pm a^2}} = \\log\\left|x + \\sqrt{x^2 \\pm a^2}\\right| + C', 'Root, with $x^2$ first. The sign inside the root is the same on both sides.'],
      ['ax^2 + bx + c = a\\left[\\left(x + \\dfrac{b}{2a}\\right)^2 + \\dfrac{4ac - b^2}{4a^2}\\right]', 'Completing the square. Then put $t = x + \\dfrac{b}{2a}$.'],
      ['px + q = A\\,\\dfrac{d}{dx}(ax^2 + bx + c) + B', 'For a linear numerator. Compare coefficients to get $A = \\dfrac{p}{2a}$ and $B = q - Ab$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find $\\int \\dfrac{dx}{x^2 + 6x + 13}$.',
        steps: ['Complete the square: $x^2 + 6x + 13 = (x + 3)^2 + 4$.', 'Put $t = x + 3$, $dt = dx$: the integral is $\\int \\dfrac{dt}{t^2 + 2^2}$.', '$= \\dfrac{1}{2}\\tan^{-1}\\dfrac{t}{2} + C$.', '$= \\dfrac{1}{2}\\tan^{-1}\\dfrac{x + 3}{2} + C$.'],
        ans: '$\\dfrac{1}{2}\\tan^{-1}\\dfrac{x + 3}{2} + C$' },
      { tag: 'Board 3 marks', q: 'Find $\\int \\dfrac{dx}{\\sqrt{5 - 4x - x^2}}$.',
        steps: ['$5 - 4x - x^2 = 5 - (x^2 + 4x) = 9 - (x + 2)^2$.', 'Put $t = x + 2$: the integral is $\\int \\dfrac{dt}{\\sqrt{3^2 - t^2}}$.', '$= \\sin^{-1}\\dfrac{t}{3} + C$.', '$= \\sin^{-1}\\dfrac{x + 2}{3} + C$.'],
        ans: '$\\sin^{-1}\\dfrac{x + 2}{3} + C$' },
      { tag: 'Board 3 marks', q: 'Find $\\int \\dfrac{x + 3}{x^2 + 2x + 5}\\,dx$.',
        steps: ['Write $x + 3 = A(2x + 2) + B$. Comparing: $2A = 1$ and $2A + B = 3$, so $A = \\dfrac{1}{2}$, $B = 2$.', 'Integral $= \\dfrac{1}{2}\\int \\dfrac{2x + 2}{x^2 + 2x + 5}\\,dx + 2\\int \\dfrac{dx}{x^2 + 2x + 5}$.', 'First part: $\\dfrac{1}{2}\\log(x^2 + 2x + 5)$.', 'Second part: $x^2 + 2x + 5 = (x + 1)^2 + 2^2$, so it is $2 \\cdot \\dfrac{1}{2}\\tan^{-1}\\dfrac{x + 1}{2}$.', 'Add the two parts and $C$.'],
        ans: '$\\dfrac{1}{2}\\log(x^2 + 2x + 5) + \\tan^{-1}\\dfrac{x + 1}{2} + C$' }
    ],
    rules: [
      ['Quadratic in the denominator and it does not factorise: complete the square.', 'If it does factorise and there is no root, partial fractions also work and give the same answer.'],
      ['Make the coefficient of $x^2$ equal to 1 before completing the square.', 'Take the coefficient outside the integral. Under a root, take the square root of its absolute value outside and keep the sign inside.'],
      ['Linear numerator: split it as $A \\times$ (derivative of the quadratic) $+ B$.', 'With a root below, the first part gives $2A\\sqrt{ax^2 + bx + c}$, not a log.']
    ],
    hooks: [
      ['No root: $\\tan^{-1}$ for a sum, log for a difference.', 'With a root: $\\sin^{-1}$ when $a^2$ comes first, log when $x^2$ comes first.'],
      ['Only $\\tan^{-1}$ and the two no-root logs have a constant in front.', 'The three root forms have nothing in front.']
    ],
    mist: ['Writing $\\dfrac{1}{a}\\sin^{-1}\\dfrac{x}{a}$. The factor $\\dfrac{1}{a}$ belongs to $\\tan^{-1}$, not to $\\sin^{-1}$.', 'Mixing up $\\dfrac{x - a}{x + a}$ and $\\dfrac{a + x}{a - x}$ in the two log forms.', 'A sign error when completing the square of $c - bx - x^2$. Take the minus outside first.', 'Using $a^2$ in place of $a$: for $x^2 + 4$ the value is $a = 2$.'],
    board: 'A 3 mark integral of the type $\\int \\dfrac{dx}{ax^2 + bx + c}$ or $\\int \\dfrac{px + q}{\\sqrt{ax^2 + bx + c}}\\,dx$. Show the completed square and name the form used.',
    jee: 'The special forms appear after a substitution, for example $t = \\sin x$ or $t = e^x$ turning the integrand into $\\dfrac{dt}{t^2 + a^2}$.',
    sim: 'method'
  });
  T.push({
    id: 'pf', icon: '🧩', name: 'Integration by partial fractions',
    idea: 'A rational function $\\dfrac{P(x)}{Q(x)}$ whose denominator factorises can be split into simpler fractions, each of which integrates to a log, a power or a $\\tan^{-1}$. The method needs a proper fraction, where the degree of $P$ is less than the degree of $Q$. If it is not proper, divide first. Then write the form that matches the factors of $Q$, find the constants and integrate term by term.',
    f: [
      ['\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}', 'Distinct linear factors, $a \\ne b$.'],
      ['\\dfrac{px + q}{(x - a)^2} = \\dfrac{A}{x - a} + \\dfrac{B}{(x - a)^2}', 'Repeated linear factor. One term for each power.'],
      ['\\dfrac{px^2 + qx + r}{(x - a)^2(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{(x - a)^2} + \\dfrac{C}{x - b}', 'A repeated factor together with a distinct one.'],
      ['\\dfrac{px^2 + qx + r}{(x - a)(x^2 + bx + c)} = \\dfrac{A}{x - a} + \\dfrac{Bx + C}{x^2 + bx + c}', 'A quadratic factor that does not factorise takes a linear numerator.'],
      ['\\int \\dfrac{dx}{x - a} = \\log|x - a| + C,\\quad \\int \\dfrac{dx}{(x - a)^2} = -\\dfrac{1}{x - a} + C', 'The two integrals that every partial fraction answer is built from.'],
      ['A = \\dfrac{pa + q}{a - b},\\quad B = \\dfrac{pb + q}{b - a}', 'Shortcut for the first form: cover the factor and put its root in what is left.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find $\\int \\dfrac{dx}{(x + 1)(x + 2)}$.',
        steps: ['Let $\\dfrac{1}{(x + 1)(x + 2)} = \\dfrac{A}{x + 1} + \\dfrac{B}{x + 2}$, so $1 = A(x + 2) + B(x + 1)$.', 'Put $x = -1$: $A = 1$. Put $x = -2$: $B = -1$.', 'Integral $= \\int \\dfrac{dx}{x + 1} - \\int \\dfrac{dx}{x + 2}$.', '$= \\log|x + 1| - \\log|x + 2| + C$.'],
        ans: '$\\log\\left|\\dfrac{x + 1}{x + 2}\\right| + C$' },
      { tag: 'Board 3 marks', q: 'Find $\\int \\dfrac{x^2 + x + 1}{x^2 - 3x + 2}\\,dx$.',
        steps: ['The fraction is not proper, so divide: $\\dfrac{x^2 + x + 1}{x^2 - 3x + 2} = 1 + \\dfrac{4x - 1}{(x - 1)(x - 2)}$.', 'Let $\\dfrac{4x - 1}{(x - 1)(x - 2)} = \\dfrac{A}{x - 1} + \\dfrac{B}{x - 2}$, so $4x - 1 = A(x - 2) + B(x - 1)$.', 'Put $x = 1$: $3 = -A$, so $A = -3$. Put $x = 2$: $B = 7$.', 'Integral $= \\int dx - 3\\int \\dfrac{dx}{x - 1} + 7\\int \\dfrac{dx}{x - 2}$.', '$= x - 3\\log|x - 1| + 7\\log|x - 2| + C$.'],
        ans: '$x - 3\\log|x - 1| + 7\\log|x - 2| + C$' },
      { tag: 'Board 5 marks', q: 'Find $\\int \\dfrac{x}{(x - 1)^2(x + 2)}\\,dx$.',
        steps: ['Let $\\dfrac{x}{(x - 1)^2(x + 2)} = \\dfrac{A}{x - 1} + \\dfrac{B}{(x - 1)^2} + \\dfrac{C}{x + 2}$.', 'Then $x = A(x - 1)(x + 2) + B(x + 2) + C(x - 1)^2$.', 'Put $x = 1$: $1 = 3B$, so $B = \\dfrac{1}{3}$. Put $x = -2$: $-2 = 9C$, so $C = -\\dfrac{2}{9}$.', 'Compare the coefficients of $x^2$: $0 = A + C$, so $A = \\dfrac{2}{9}$.', 'Integral $= \\dfrac{2}{9}\\log|x - 1| - \\dfrac{1}{3(x - 1)} - \\dfrac{2}{9}\\log|x + 2| + K$.', 'Combine the logs.'],
        ans: '$\\dfrac{2}{9}\\log\\left|\\dfrac{x - 1}{x + 2}\\right| - \\dfrac{1}{3(x - 1)} + K$ (here $K$ is the constant of integration)' }
    ],
    rules: [
      ['Check that the fraction is proper before you split it.', 'If the degree on top is equal or higher, divide first. Skipping this gives wrong constants.'],
      ['Put the roots of the factors into the identity to get the constants quickly.', 'For a repeated or quadratic factor there are not enough roots. Compare coefficients or put $x = 0$ for the rest.'],
      ['An integrand in $x^2$ only can be split by writing $x^2 = y$.', 'The letter $y$ is only for the splitting. Put $x^2$ back before integrating, since $dx$ has not changed.']
    ],
    hooks: [
      ['Cover-up rule.', 'To find $A$ over $(x - a)$, cover $(x - a)$ in the original fraction and put $x = a$ in the rest. It works for distinct linear factors.'],
      ['Count the constants.', 'The number of unknown constants equals the degree of the denominator.']
    ],
    mist: ['Splitting an improper fraction without dividing first.', 'Writing only $\\dfrac{B}{(x - a)^2}$ for a repeated factor and leaving out $\\dfrac{A}{x - a}$.', 'Writing a constant in place of $Bx + C$ over a quadratic factor.', 'Integrating $\\dfrac{1}{(x - a)^2}$ as a log. It is $-\\dfrac{1}{x - a}$.'],
    board: 'A 3 or 5 mark integral with two or three factors in the denominator, sometimes reached after a substitution such as $t = \\sin x$ or $t = e^x$. Marks are given for the form, the constants and the integration.',
    jee: 'Partial fractions inside definite integrals and after substitutions. The cover-up rule saves time.',
    sim: 'pf', sim2: 'method'
  });

  T.push({
    id: 'parts', icon: '✂️', name: 'Integration by parts',
    idea: 'Integration by parts is the product rule in reverse and it handles products of two different kinds of function. One function is differentiated and the other is integrated, which should leave an easier integral. Pick the first function (the one to differentiate) by the order ILATE: inverse trigonometric, logarithmic, algebraic, trigonometric, exponential. A single function such as $\\log x$ or $\\tan^{-1} x$ is integrated by taking 1 as the second function.',
    f: [
      ['\\int u\\,v\\,dx = u\\int v\\,dx - \\int\\left[\\dfrac{du}{dx}\\int v\\,dx\\right]dx', 'First function times the integral of the second, minus the integral of (derivative of the first times integral of the second).'],
      ['\\int u\\,dv = uv - \\int v\\,du', 'The same rule in short form.'],
      ['\\int e^x\\,[f(x) + f^{\\prime}(x)]\\,dx = e^x f(x) + C', 'Spot a function and its derivative added together and multiplied by $e^x$.'],
      ['\\int \\log x\\,dx = x\\log x - x + C', 'By parts with $u = \\log x$ and $v = 1$.'],
      ['\\int e^x\\sin x\\,dx = \\dfrac{e^x}{2}(\\sin x - \\cos x) + C', 'Parts twice brings the same integral back. Solve for it.'],
      ['\\int e^x\\cos x\\,dx = \\dfrac{e^x}{2}(\\sin x + \\cos x) + C', 'Same method as the line above.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find $\\int x\\cos 2x\\,dx$.',
        steps: ['By ILATE take $u = x$ (algebraic) and $v = \\cos 2x$.', '$\\int x\\cos 2x\\,dx = x\\cdot\\dfrac{\\sin 2x}{2} - \\int 1\\cdot\\dfrac{\\sin 2x}{2}\\,dx$.', '$= \\dfrac{x\\sin 2x}{2} - \\dfrac{1}{2}\\left(-\\dfrac{\\cos 2x}{2}\\right) + C$.', '$= \\dfrac{x\\sin 2x}{2} + \\dfrac{\\cos 2x}{4} + C$.'],
        ans: '$\\dfrac{x\\sin 2x}{2} + \\dfrac{\\cos 2x}{4} + C$' },
      { tag: 'Board 3 marks', q: 'Find $\\int x^2\\log x\\,dx$.',
        steps: ['By ILATE take $u = \\log x$ and $v = x^2$.', '$\\int x^2\\log x\\,dx = \\log x\\cdot\\dfrac{x^3}{3} - \\int \\dfrac{1}{x}\\cdot\\dfrac{x^3}{3}\\,dx$.', '$= \\dfrac{x^3\\log x}{3} - \\dfrac{1}{3}\\int x^2\\,dx$.', '$= \\dfrac{x^3\\log x}{3} - \\dfrac{x^3}{9} + C$.'],
        ans: '$\\dfrac{x^3\\log x}{3} - \\dfrac{x^3}{9} + C$' },
      { tag: 'Board 3 marks', q: 'Find $\\int e^x\\,\\dfrac{x - 2}{(x - 1)^2}\\,dx$.',
        steps: ['Write $x - 2 = (x - 1) - 1$, so $\\dfrac{x - 2}{(x - 1)^2} = \\dfrac{1}{x - 1} - \\dfrac{1}{(x - 1)^2}$.', 'Take $f(x) = \\dfrac{1}{x - 1}$. Then $f^{\\prime}(x) = -\\dfrac{1}{(x - 1)^2}$.', 'The integral is $\\int e^x[f(x) + f^{\\prime}(x)]\\,dx$.', '$= e^x f(x) + C = \\dfrac{e^x}{x - 1} + C$.'],
        ans: '$\\dfrac{e^x}{x - 1} + C$' }
    ],
    rules: [
      ['The function that comes first in ILATE is $u$, the one you differentiate.', 'ILATE is a guide, not a law. If the new integral is harder than the old one, swap the choice.'],
      ['A lone $\\log x$, $\\sin^{-1} x$ or $\\tan^{-1} x$: take 1 as the second function.', 'You cannot take the inverse function as the one to integrate, because that is the integral you do not know.'],
      ['If the same integral returns after two rounds, call it $I$ and solve the equation.', 'Keep the same choice of first function in both rounds. Swapping it undoes the first step.']
    ],
    hooks: [
      ['ILATE.', 'Inverse trigonometric, Logarithmic, Algebraic, Trigonometric, Exponential. The earlier one is differentiated.'],
      ['$e^x$ times (function + its derivative) gives $e^x$ times the function.', 'Check by differentiating $e^x f(x)$ with the product rule.']
    ],
    mist: ['Forgetting the minus sign before the second integral.', 'Differentiating the first function in the second term but forgetting to integrate the second function there.', 'Adding a $+\\,C$ when finding $\\int v\\,dx$ inside the formula. Add one constant at the very end.', 'Not spotting $f + f^{\\prime}$ and doing long parts on $e^x$ integrals.'],
    board: 'A 3 mark integral such as $\\int x\\tan^{-1} x\\,dx$, $\\int x^2 e^{3x}\\,dx$ or an $e^x[f(x) + f^{\\prime}(x)]$ type. Write the choice of first and second function.',
    jee: 'Parts inside definite integrals, and $e^x[f + f^{\\prime}]$ hidden behind algebra. Its cousin $\\int [x f^{\\prime}(x) + f(x)]\\,dx = x f(x) + C$ is a JEE extra.',
    sim: 'method'
  });
  T.push({
    id: 'root', icon: '√', name: 'Integrals of $\\sqrt{a^2 \\pm x^2}$ and $\\sqrt{x^2 - a^2}$',
    idea: 'Three more standard results have the square root of a quadratic in the numerator. Each is proved by parts with 1 as the second function, and each answer has two pieces: half of $x$ times the same root, and a second term that is the matching special form multiplied by $\\dfrac{a^2}{2}$. For $\\sqrt{ax^2 + bx + c}$, complete the square first.',
    f: [
      ['\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C', 'Root with $a^2$ first. Second term is $\\sin^{-1}$.'],
      ['\\int \\sqrt{x^2 + a^2}\\,dx = \\dfrac{x}{2}\\sqrt{x^2 + a^2} + \\dfrac{a^2}{2}\\log\\left|x + \\sqrt{x^2 + a^2}\\right| + C', 'Sum of squares. Second term is a log with a plus sign.'],
      ['\\int \\sqrt{x^2 - a^2}\\,dx = \\dfrac{x}{2}\\sqrt{x^2 - a^2} - \\dfrac{a^2}{2}\\log\\left|x + \\sqrt{x^2 - a^2}\\right| + C', 'Root with $x^2$ first and a minus. Second term is a log with a minus sign.'],
      ['\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\dfrac{\\pi a^2}{4}', 'Area of a quarter circle of radius $a$. A useful check and a time saver.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find $\\int \\sqrt{9 - x^2}\\,dx$.',
        steps: ['Here $a^2 = 9$, so $a = 3$, and the form is $\\sqrt{a^2 - x^2}$.', 'Use $\\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C$.', '$= \\dfrac{x}{2}\\sqrt{9 - x^2} + \\dfrac{9}{2}\\sin^{-1}\\dfrac{x}{3} + C$.'],
        ans: '$\\dfrac{x}{2}\\sqrt{9 - x^2} + \\dfrac{9}{2}\\sin^{-1}\\dfrac{x}{3} + C$' },
      { tag: 'Board 3 marks', q: 'Find $\\int \\sqrt{x^2 + 4x + 13}\\,dx$.',
        steps: ['Complete the square: $x^2 + 4x + 13 = (x + 2)^2 + 3^2$.', 'Put $t = x + 2$, $dt = dx$: the integral is $\\int \\sqrt{t^2 + 3^2}\\,dt$.', '$= \\dfrac{t}{2}\\sqrt{t^2 + 9} + \\dfrac{9}{2}\\log\\left|t + \\sqrt{t^2 + 9}\\right| + C$.', 'Go back to $x$, using $t^2 + 9 = x^2 + 4x + 13$.'],
        ans: '$\\dfrac{x + 2}{2}\\sqrt{x^2 + 4x + 13} + \\dfrac{9}{2}\\log\\left|x + 2 + \\sqrt{x^2 + 4x + 13}\\right| + C$' },
      { tag: 'Board 3 marks', q: 'Find $\\int \\sqrt{3 - 2x - x^2}\\,dx$.',
        steps: ['$3 - 2x - x^2 = 3 - (x^2 + 2x) = 4 - (x + 1)^2$.', 'Put $t = x + 1$: the integral is $\\int \\sqrt{2^2 - t^2}\\,dt$.', '$= \\dfrac{t}{2}\\sqrt{4 - t^2} + \\dfrac{4}{2}\\sin^{-1}\\dfrac{t}{2} + C$.', 'Go back to $x$, using $4 - t^2 = 3 - 2x - x^2$.'],
        ans: '$\\dfrac{x + 1}{2}\\sqrt{3 - 2x - x^2} + 2\\sin^{-1}\\dfrac{x + 1}{2} + C$' }
    ],
    rules: [
      ['First term is always $\\dfrac{x}{2}$ times the same root.', 'After completing the square it is $\\dfrac{t}{2}$ with $t = x + \\dfrac{b}{2a}$, not $\\dfrac{x}{2}$.'],
      ['Second term is $\\dfrac{a^2}{2}$ times the answer of the matching form with the root in the denominator.', 'Its sign follows the sign of $a^2$ under the root: plus for $a^2 - x^2$ and $x^2 + a^2$, minus for $x^2 - a^2$.']
    ],
    hooks: [
      ['Half $x$ root, plus half $a^2$ times the old answer.', 'The "old answer" is $\\sin^{-1}\\dfrac{x}{a}$ or $\\log|x + \\sqrt{\\ }|$ from the special forms.'],
      ['Quarter circle.', '$\\int_0^a \\sqrt{a^2 - x^2}\\,dx$ is the area $\\dfrac{\\pi a^2}{4}$. It reappears in Application of Integrals.']
    ],
    mist: ['Using $\\dfrac{a}{2}$ in place of $\\dfrac{a^2}{2}$ in the second term.', 'Giving a plus sign to the log term of $\\sqrt{x^2 - a^2}$.', 'Leaving the answer in $t$ after completing the square.'],
    board: 'A 2 or 3 mark direct integral, or a step inside an area question in Chapter 8. Quote the formula, then substitute.',
    jee: 'Mostly used for areas of circles and ellipses and inside definite integrals. The quarter circle value saves a full calculation.',
    sim: 'method'
  });

  T.push({
    id: 'ftc', icon: '📐', name: 'Definite integrals and the fundamental theorem',
    idea: 'The definite integral $\\int_a^b f(x)\\,dx$ is a number: the signed area between the curve $y = f(x)$ and the x-axis from $x = a$ to $x = b$, with area below the axis counted as negative. The fundamental theorem of calculus says that this number can be found from any antiderivative $F$ of $f$ as $F(b) - F(a)$. The constant $C$ cancels in the subtraction, so it is not written. The theorem needs $f$ to be continuous on $[a, b]$.',
    f: [
      ['A(x) = \\int_a^x f(t)\\,dt \\ \\Rightarrow\\ A^{\\prime}(x) = f(x)', 'First fundamental theorem: the area function is an antiderivative of $f$ (for continuous $f$).'],
      ['\\int_a^b f(x)\\,dx = [F(x)]_a^b = F(b) - F(a)', 'Second fundamental theorem. Upper limit value minus lower limit value.'],
      ['\\int_a^b f(x)\\,dx = \\int_a^b f(t)\\,dt', 'The variable of integration is a dummy. The value depends only on $f$, $a$ and $b$.'],
      ['\\int_a^a f(x)\\,dx = 0', 'No width, no area.'],
      ['\\text{Area} = \\int_a^b |f(x)|\\,dx', 'For the actual (unsigned) area, integrate the positive and negative parts separately.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Evaluate $\\int_1^2 (3x^2 + 2x)\\,dx$.',
        steps: ['An antiderivative is $F(x) = x^3 + x^2$.', '$\\int_1^2 (3x^2 + 2x)\\,dx = [x^3 + x^2]_1^2$.', '$= (8 + 4) - (1 + 1)$.', '$= 10$.'],
        ans: '$10$' },
      { tag: 'Board 2 marks', q: 'Evaluate $\\int_0^{\\pi/2} \\cos^2 x\\,dx$.',
        steps: ['Use $\\cos^2 x = \\dfrac{1 + \\cos 2x}{2}$.', 'Integral $= \\dfrac{1}{2}\\left[x + \\dfrac{\\sin 2x}{2}\\right]_0^{\\pi/2}$.', '$= \\dfrac{1}{2}\\left[\\left(\\dfrac{\\pi}{2} + 0\\right) - (0 + 0)\\right]$.', '$= \\dfrac{\\pi}{4}$.'],
        ans: '$\\dfrac{\\pi}{4}$' },
      { tag: 'Board 3 marks', q: 'Evaluate $\\int_2^3 \\dfrac{x}{x^2 + 1}\\,dx$.',
        steps: ['The numerator is half the derivative of the denominator.', 'An antiderivative is $F(x) = \\dfrac{1}{2}\\log(x^2 + 1)$.', 'Integral $= \\dfrac{1}{2}[\\log(x^2 + 1)]_2^3 = \\dfrac{1}{2}(\\log 10 - \\log 5)$.', '$= \\dfrac{1}{2}\\log\\dfrac{10}{5} = \\dfrac{1}{2}\\log 2$.'],
        ans: '$\\dfrac{1}{2}\\log 2$' }
    ],
    rules: [
      ['Find the antiderivative first, then put in the limits: upper minus lower.', 'Put brackets round each of $F(b)$ and $F(a)$. Most lost marks are sign slips in the subtraction.'],
      ['No $+\\,C$ in a definite integral.', 'It cancels. Writing it is not wrong but it is never needed.'],
      ['The theorem needs a continuous integrand on $[a, b]$.', '$\\int_{-1}^{1} \\dfrac{dx}{x^2}$ cannot be done by $F(b) - F(a)$, because the integrand is not defined at $0$.']
    ],
    hooks: [
      ['Top minus bottom.', '$F(\\text{upper}) - F(\\text{lower})$, always in that order.'],
      ['Signed area.', 'Above the axis counts plus, below counts minus. A zero answer can hide two equal areas.']
    ],
    mist: ['Subtracting in the wrong order, $F(a) - F(b)$.', 'Forgetting that $F(0)$ may not be zero, for example $\\cos 0 = 1$ and $e^0 = 1$.', 'Taking $\\int_a^b f(x)\\,dx$ as the area when the curve crosses the axis.', 'Using $\\log$ of a negative number. Use $\\log|x|$ and then put in the limits.'],
    board: 'MCQs that are a direct evaluation, and 2 or 3 mark definite integrals after a simple integration. The rationalised book does not ask for the limit of a sum.',
    jee: 'Derivatives of integrals with variable limits (Leibniz rule, a JEE extra beyond CBSE) and definite integrals of piecewise functions.',
    sim: 'area', sim2: 'family'
  });
  T.push({
    id: 'dsub', icon: '🔁', name: 'Definite integrals by substitution',
    idea: 'When you substitute in a definite integral, the limits belong to the old variable and must change with it. Put $t = g(x)$, change $dx$ to $dt$, and replace the limits $x = a$ and $x = b$ by $t = g(a)$ and $t = g(b)$. Then finish in $t$. There is no need to go back to $x$. The other route is to find the indefinite integral in $x$ first and then use the original limits. Both are accepted, but do not mix them.',
    f: [
      ['\\int_a^b f(g(x))\\,g^{\\prime}(x)\\,dx = \\int_{g(a)}^{g(b)} f(t)\\,dt', 'Substitution with the limits changed.'],
      ['x = a \\Rightarrow t = g(a),\\quad x = b \\Rightarrow t = g(b)', 'Write this line in every answer. It carries a step mark.'],
      ['\\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx', 'Use it to put the new limits in increasing order when $t$ decreases as $x$ increases.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Evaluate $\\int_0^1 x\\sqrt{1 - x^2}\\,dx$.',
        steps: ['Put $t = 1 - x^2$, so $dt = -2x\\,dx$ and $x\\,dx = -\\dfrac{1}{2}dt$.', 'Limits: $x = 0 \\Rightarrow t = 1$ and $x = 1 \\Rightarrow t = 0$.', 'Integral $= -\\dfrac{1}{2}\\int_1^0 \\sqrt{t}\\,dt = \\dfrac{1}{2}\\int_0^1 t^{1/2}\\,dt$.', '$= \\dfrac{1}{2}\\left[\\dfrac{2}{3}t^{3/2}\\right]_0^1 = \\dfrac{1}{3}$.'],
        ans: '$\\dfrac{1}{3}$' },
      { tag: 'Board 3 marks', q: 'Evaluate $\\int_0^{\\pi/2} \\dfrac{\\sin x}{1 + \\cos^2 x}\\,dx$.',
        steps: ['Put $t = \\cos x$, so $dt = -\\sin x\\,dx$.', 'Limits: $x = 0 \\Rightarrow t = 1$ and $x = \\dfrac{\\pi}{2} \\Rightarrow t = 0$.', 'Integral $= -\\int_1^0 \\dfrac{dt}{1 + t^2} = \\int_0^1 \\dfrac{dt}{1 + t^2}$.', '$= [\\tan^{-1} t]_0^1 = \\dfrac{\\pi}{4} - 0$.'],
        ans: '$\\dfrac{\\pi}{4}$' },
      { tag: 'Board 3 marks', q: 'Evaluate $\\int_0^1 \\dfrac{\\tan^{-1} x}{1 + x^2}\\,dx$.',
        steps: ['Put $t = \\tan^{-1} x$, so $dt = \\dfrac{dx}{1 + x^2}$.', 'Limits: $x = 0 \\Rightarrow t = 0$ and $x = 1 \\Rightarrow t = \\dfrac{\\pi}{4}$.', 'Integral $= \\int_0^{\\pi/4} t\\,dt = \\left[\\dfrac{t^2}{2}\\right]_0^{\\pi/4}$.', '$= \\dfrac{1}{2}\\cdot\\dfrac{\\pi^2}{16} = \\dfrac{\\pi^2}{32}$.'],
        ans: '$\\dfrac{\\pi^2}{32}$' }
    ],
    rules: [
      ['New variable, new limits.', 'If you prefer to return to $x$, keep the old limits and do not write them on the integral in $t$.'],
      ['The substitution must be valid on the whole interval.', 'For example $t = \\tan x$ fails on an interval containing $\\dfrac{\\pi}{2}$. Split the interval or use a property first.']
    ],
    hooks: [
      ['Change three things.', 'The integrand, the $dx$ and the limits. Tick them off one by one.']
    ],
    mist: ['Using the $x$ limits on the integral in $t$.', 'Dropping the minus sign from $dt = -\\sin x\\,dx$ or losing it when the limits are swapped.', 'Changing the limits and then also substituting back to $x$.'],
    board: 'A 3 mark definite integral with a visible substitution. The line showing the changed limits earns a step mark.',
    jee: 'Substitutions that turn one definite integral into another known one, often combined with a property.',
    sim: 'area'
  });

  T.push({
    id: 'prop', icon: '🪞', name: 'Properties of definite integrals',
    idea: 'Eight properties, P0 to P7, let you change the limits or the integrand without changing the value. The most used idea is reflection: replacing $x$ by $a + b - x$ (or by $a - x$ on $[0, a]$) flips the graph left to right over the same interval, so the area is unchanged. Adding the original and the reflected integral often gives a very simple integrand. Even and odd functions on $[-a, a]$ and the splitting of an interval for a modulus are the other common uses.',
    f: [
      ['\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx', 'P2. Split the interval. Needed for $|x|$ and other piecewise functions.'],
      ['\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx', 'P3. Replace $x$ by (sum of limits) $- x$.'],
      ['\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx', 'P4. The special case of P3 with lower limit $0$.'],
      ['\\int_0^{2a} f(x)\\,dx = \\int_0^a f(x)\\,dx + \\int_0^a f(2a - x)\\,dx', 'P5. Fold the second half of the interval back on to the first.'],
      ['\\int_0^{2a} f(x)\\,dx = \\begin{cases} 2\\displaystyle\\int_0^a f(x)\\,dx, & f(2a - x) = f(x) \\\\ 0, & f(2a - x) = -f(x) \\end{cases}', 'P6. Follows from P5.'],
      ['\\int_{-a}^{a} f(x)\\,dx = \\begin{cases} 2\\displaystyle\\int_0^a f(x)\\,dx, & f \\text{ even} \\\\ 0, & f \\text{ odd} \\end{cases}', 'P7. Even: $f(-x) = f(x)$. Odd: $f(-x) = -f(x)$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Evaluate $\\int_{-2}^{2} (x^3 + 3x^2)\\,dx$.',
        steps: ['$x^3$ is odd, so $\\int_{-2}^{2} x^3\\,dx = 0$.', '$3x^2$ is even, so $\\int_{-2}^{2} 3x^2\\,dx = 2\\int_0^2 3x^2\\,dx$.', '$= 2[x^3]_0^2 = 2 \\times 8 = 16$.', 'Total $= 0 + 16 = 16$.'],
        ans: '$16$' },
      { tag: 'Board 3 marks', q: 'Evaluate $\\int_0^3 |x - 1|\\,dx$.',
        steps: ['$|x - 1| = 1 - x$ for $x \\le 1$ and $x - 1$ for $x \\ge 1$. Split at $x = 1$ (P2).', '$\\int_0^1 (1 - x)\\,dx = \\left[x - \\dfrac{x^2}{2}\\right]_0^1 = \\dfrac{1}{2}$.', '$\\int_1^3 (x - 1)\\,dx = \\left[\\dfrac{x^2}{2} - x\\right]_1^3 = \\dfrac{3}{2} - \\left(-\\dfrac{1}{2}\\right) = 2$.', 'Total $= \\dfrac{1}{2} + 2 = \\dfrac{5}{2}$.'],
        ans: '$\\dfrac{5}{2}$' },
      { tag: 'Board 3 marks', q: 'Evaluate $I = \\int_1^4 \\dfrac{\\sqrt{x}}{\\sqrt{5 - x} + \\sqrt{x}}\\,dx$.',
        steps: ['By P3 replace $x$ by $1 + 4 - x = 5 - x$: $I = \\int_1^4 \\dfrac{\\sqrt{5 - x}}{\\sqrt{x} + \\sqrt{5 - x}}\\,dx$.', 'Add the two forms of $I$: $2I = \\int_1^4 \\dfrac{\\sqrt{x} + \\sqrt{5 - x}}{\\sqrt{x} + \\sqrt{5 - x}}\\,dx$.', '$2I = \\int_1^4 1\\,dx = 4 - 1 = 3$.', '$I = \\dfrac{3}{2}$.'],
        ans: '$\\dfrac{3}{2}$' }
    ],
    rules: [
      ['Limits $0$ to $\\dfrac{\\pi}{2}$ with $\\sin x$ and $\\cos x$: try P4.', 'It swaps $\\sin x$ and $\\cos x$. Add the two forms of $I$ and the integrand usually becomes 1 or a constant.'],
      ['Limits $-a$ to $a$: test for even or odd before integrating.', 'Many functions are neither. Split them into parts, as in $x^3 + 3x^2$.'],
      ['A modulus: find where the inside changes sign and split there (P2).', 'If the sign does not change inside the interval, no split is needed.'],
      ['An $x$ multiplying a function of $\\sin x$ on $[0, \\pi]$: use P4 to remove the $x$.', 'This works because $\\sin(\\pi - x) = \\sin x$. Check the function really is unchanged.']
    ],
    hooks: [
      ['Add the limits, subtract $x$.', 'P3 in five words. On $[0, a]$ it reads $x \\to a - x$.'],
      ['Odd gives zero, even gives double.', 'Only on an interval that is symmetric about $0$.'],
      ['$I + I = $ something easy.', 'Write the integral twice, once reflected, and add.']
    ],
    mist: ['Using P7 when the limits are not $-a$ and $a$.', 'Calling a function odd because it contains an odd power. Test $f(-x)$ for the whole function.', 'Forgetting to divide by 2 after finding $2I$.', 'Integrating $|x - 1|$ as $x - 1$ over the whole interval.'],
    board: 'A 3 or 5 mark question almost every year: P4 on $\\left[0, \\dfrac{\\pi}{2}\\right]$, a modulus with P2, or $\\int_0^{\\pi} \\dfrac{x\\sin x}{1 + \\cos^2 x}\\,dx$ style. State the property you use.',
    jee: 'The main source of JEE questions in this chapter: P3 on general limits, P6, even and odd parts, and standard values such as $\\int_0^{\\pi/2} \\log\\sin x\\,dx = -\\dfrac{\\pi}{2}\\log 2$. Periodic and greatest integer integrands are JEE extras beyond CBSE.',
    sim: 'prop', sim2: 'area'
  });

  SIM.family = { html: function () { return '<div class="oc-out" id="family-o"></div>'; }, update: function () { out('family-o', ['Lab loading.']); } };
  var FAM = {
    lin: { lab: '$f(x) = 2x$', f: function (x) { return 2 * x; }, F: function (x) { return x * x; }, ft: '2x', Ft: 'x^2', sub: function (x) { return '2(' + tn(x, 2) + ')'; }, ymin: -4, ymax: 8 },
    sq: { lab: '$f(x) = x^2$', f: function (x) { return x * x; }, F: function (x) { return x * x * x / 3; }, ft: 'x^2', Ft: '\\dfrac{x^3}{3}', sub: function (x) { return '(' + tn(x, 2) + ')^2'; }, ymin: -6, ymax: 6 },
    cos: { lab: '$f(x) = \\cos x$', f: Math.cos, F: Math.sin, ft: '\\cos x', Ft: '\\sin x', sub: function (x) { return '\\cos(' + tn(x, 2) + ')'; }, ymin: -5, ymax: 5 },
    exp: { lab: '$f(x) = e^x$', f: Math.exp, F: Math.exp, ft: 'e^x', Ft: 'e^x', sub: function (x) { return 'e^{' + tn(x, 2) + '}'; }, ymin: -4, ymax: 10 }
  };
  SIM.family = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('ff', [['lin', FAM.lin.lab], ['sq', FAM.sq.lab], ['cos', FAM.cos.lab], ['exp', FAM.exp.lab]]) + '</div>' +
        H.slider('fc', 'constant $C$', -3, 3, 0.5) + H.slider('fx0', 'point $x_0$', -2, 2, 0.25) +
        '<p class="oc-small" style="margin:4px 0 6px">' + H.rich('Navy: the member $F(x) + C$ for your $C$. Short lines: the tangents at $x_0$ on each member. They are all parallel.') + '</p>' + H.canvas('family-cv', 300) + '<div class="oc-out" id="family-o"></div>';
    },
    update: function () {
      var d = FAM[S.ff] || FAM.lin, c = +S.fc, x0 = +S.fx0, C = H.ctx2d('family-cv'), k;
      var m = d.f(x0);
      if (C) {
        var ax = H.axes(C, { xmin: -3, xmax: 3, ymin: d.ymin, ymax: d.ymax, xl: 'x', yl: 'y' }), g = C.g;
        var seg = function (kk, col, wd) { /* a short tangent at x0 on the member with constant kk */
          var y0 = d.F(x0) + kk, hx = 0.55 / Math.sqrt(1 + m * m / 4) + 0.15;
          g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip();
          H.line(g, ax.X(x0 - hx), ax.Y(y0 - m * hx), ax.X(x0 + hx), ax.Y(y0 + m * hx), col, wd);
          if (y0 >= d.ymin && y0 <= d.ymax) H.dot(g, ax.X(x0), ax.Y(y0), col, 3);
          g.restore();
        };
        for (k = -3; k <= 3; k++) { (function (kk) { H.curve(C, ax, function (x) { return d.F(x) + kk; }, '#b9c4dc', 1.2); })(k); }
        H.line(g, ax.X(x0), ax.t, ax.X(x0), ax.b, GREY, 1, [4, 4]);
        for (k = -3; k <= 3; k++) seg(k, GREEN, 1.6);
        H.curve(C, ax, function (x) { return d.F(x) + c; }, NAVY, 2.6);
        seg(c, OR, 3);
        H.labIn(g, 'x₀ = ' + H.fx(x0, 2), ax.X(x0) + 5, ax.b - 6, GREY, 'left', '11px sans-serif', C.w);
      }
      var cs = c === 0 ? '' : (c > 0 ? ' + ' + tn(c, 2) : ' - ' + tn(-c, 2));
      out('family-o', [
        '<b>The family.</b> ' + H.tex('\\int ' + d.ft + '\\,dx = ' + d.Ft + ' + C') + ' One curve for each value of ' + H.tex('C') + '. Seven members are drawn in grey.',
        '<b>Your member.</b> ' + H.tex('y = ' + d.Ft + cs) + ', which passes through ' + H.tex('\\left(' + tn(x0, 2) + ',\\ ' + tn(d.F(x0) + c, 3) + '\\right)') + '.',
        '<b>Check by differentiating.</b> ' + H.tex('\\dfrac{d}{dx}\\left(' + d.Ft + cs + '\\right) = ' + d.ft) + ' The constant has derivative ' + H.tex('0') + '.',
        '<b>Slope at the point.</b> ' + H.tex('f(x_0) = ' + d.sub(x0) + ' = ' + tn(m, 3)) + ' for every member, whatever the value of ' + H.tex('C') + '.',
        'Changing ' + H.tex('C') + ' slides the curve up or down without changing its slope anywhere. So an antiderivative is fixed only up to a constant, and a condition such as ' + H.tex('F(0) = 3') + ' picks one member.'
      ]);
    }
  };
  SIM.area = { html: function () { return '<div class="oc-out" id="area-o"></div>'; }, update: function () { out('area-o', ['Lab loading.']); } };
  var ARE = {
    quad: { lab: '$x^2 - 1$', f: function (x) { return x * x - 1; }, F: function (x) { return x * x * x / 3 - x; }, ft: '(x^2 - 1)', Ft: '\\dfrac{x^3}{3} - x', ymin: -2, ymax: 8 },
    lin: { lab: '$x$', f: function (x) { return x; }, F: function (x) { return x * x / 2; }, ft: 'x', Ft: '\\dfrac{x^2}{2}', ymin: -3.5, ymax: 3.5 },
    sin: { lab: '$\\sin x$', f: Math.sin, F: function (x) { return -Math.cos(x); }, ft: '\\sin x', Ft: '-\\cos x', ymin: -1.5, ymax: 1.5 },
    cos: { lab: '$\\cos x$', f: Math.cos, F: Math.sin, ft: '\\cos x', Ft: '\\sin x', ymin: -1.5, ymax: 1.5 }
  };
  SIM.area = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('af', [['quad', ARE.quad.lab], ['lin', ARE.lin.lab], ['sin', ARE.sin.lab], ['cos', ARE.cos.lab]]) + '</div>' +
        H.slider('aa', 'lower limit $a$', -3, 3, 0.25) + H.slider('ab', 'upper limit $b$', -3, 3, 0.25) + H.canvas('area-cv', 300) + '<div class="oc-out" id="area-o"></div>';
    },
    update: function () {
      var d = ARE[S.af] || ARE.quad, a = +S.aa, b = +S.ab, lo = Math.min(a, b), hi = Math.max(a, b), C = H.ctx2d('area-cv');
      var pos = function (x) { return Math.max(d.f(x), 0); }, neg = function (x) { return Math.min(d.f(x), 0); };
      var up = lo === hi ? 0 : simpson(pos, lo, hi), dn = lo === hi ? 0 : simpson(neg, lo, hi), sg = a <= b ? 1 : -1;
      var Fb = d.F(b), Fa = d.F(a), val = Fb - Fa;
      if (C) {
        var ax = H.axes(C, { xmin: -3.2, xmax: 3.2, ymin: d.ymin, ymax: d.ymax, xl: 'x', yl: 'y' }), g = C.g;
        if (hi > lo) { H.shade(C, ax, pos, null, lo, hi, 'rgba(31,139,92,.30)'); H.shade(C, ax, neg, null, lo, hi, 'rgba(194,58,58,.30)'); }
        H.curve(C, ax, d.f, NAVY, 2.4);
        H.line(g, ax.X(a), ax.t, ax.X(a), ax.b, OR, 1.6, [5, 4]); H.line(g, ax.X(b), ax.t, ax.X(b), ax.b, VIO, 1.6, [5, 4]);
        H.labIn(g, 'a', ax.X(a) + 6, ax.t + 12, OR, 'left', 'bold 13px sans-serif', C.w); H.labIn(g, 'b', ax.X(b) + 6, ax.t + 26, VIO, 'left', 'bold 13px sans-serif', C.w);
        H.labIn(g, 'green: above the axis   red: below the axis', ax.l + 8, ax.b - 8, GREY, 'left', '11px sans-serif', C.w);
      }
      var L = [
        '<b>Antiderivative.</b> ' + H.tex('F(x) = ' + d.Ft) + ' because ' + H.tex('F^{\\prime}(x) = ' + d.ft) + '.',
        '<b>Fundamental theorem.</b> ' + H.tex('\\int_{' + tn(a, 2) + '}^{' + tn(b, 2) + '} ' + d.ft + '\\,dx = F(' + tn(b, 2) + ') - F(' + tn(a, 2) + ')'),
        H.tex('= (' + tn(Fb, 3) + ') - (' + tn(Fa, 3) + ') = ' + tn(val, 3)),
        '<b>From the picture.</b> Area above the axis ' + H.tex(tn(up, 3)) + ', area below the axis ' + H.tex(tn(-dn, 3)) + '.' +
          (a <= b ? ' Signed area ' + H.tex(tn(up, 3) + ' - ' + tn(-dn, 3) + ' = ' + tn(up + dn, 3)) + '.' : ' Here ' + H.tex('a > b') + ', so the integral is minus the signed area: ' + H.tex('-(' + tn(up, 3) + ' - ' + tn(-dn, 3) + ') = ' + tn(sg * (up + dn), 3)) + '.'),
        '<b>Actual area</b> between the curve and the axis: ' + H.tex(tn(up, 3) + ' + ' + tn(-dn, 3) + ' = ' + tn(up - dn, 3)) + '. This equals the integral only when the curve does not go below the axis.'
      ];
      if (a === b) L.push('The limits are equal, so the integral is ' + H.tex('0') + '.');
      else if (Math.abs(val) < 0.0005 && up > 0.001) L.push('The integral is ' + H.tex('0') + ' although the region is not empty: the parts above and below the axis cancel.');
      out('area-o', L);
    }
  };
  SIM.prop = { html: function () { return '<div class="oc-out" id="prop-o"></div>'; }, update: function () { out('prop-o', ['Lab loading.']); } };
  SIM.prop = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('pm', [['even', 'Even: $\\cos x$'], ['odd', 'Odd: $\\sin x$'], ['refl', 'P4: $x^2$'], ['half', 'P4: add the two']]) + '</div>' +
        H.slider('pa', 'value of $a$', 0.5, 3, 0.25) + H.canvas('prop-cv', 290) + '<div class="oc-out" id="prop-o"></div>';
    },
    update: function () {
      var a = Math.max(0.25, +S.pa), m = S.pm, C = H.ctx2d('prop-cv'), at = tn(a, 2), L = [], ax, g, f, r, I1, I2;
      var GR = 'rgba(31,139,92,.30)', RD = 'rgba(194,58,58,.30)', OG = 'rgba(255,107,10,.28)', NV = 'rgba(14,58,138,.22)';
      if (m === 'even' || m === 'odd') {
        f = m === 'even' ? Math.cos : Math.sin;
        var pos = function (x) { return Math.max(f(x), 0); }, neg = function (x) { return Math.min(f(x), 0); };
        if (C) {
          ax = H.axes(C, { xmin: -3.3, xmax: 3.3, ymin: -1.4, ymax: 1.4, xl: 'x', yl: 'y' }); g = C.g;
          H.shade(C, ax, pos, null, -a, a, GR); H.shade(C, ax, neg, null, -a, a, RD); H.curve(C, ax, f, NAVY, 2.4);
          H.line(g, ax.X(-a), ax.t, ax.X(-a), ax.b, OR, 1.5, [5, 4]); H.line(g, ax.X(a), ax.t, ax.X(a), ax.b, OR, 1.5, [5, 4]);
          H.labIn(g, '−a', ax.X(-a) - 6, ax.t + 12, OR, 'right', 'bold 12px sans-serif', C.w); H.labIn(g, 'a', ax.X(a) + 6, ax.t + 12, OR, 'left', 'bold 12px sans-serif', C.w);
        }
        I1 = simpson(f, -a, 0); I2 = simpson(f, 0, a);
        if (m === 'even') {
          L.push('<b>Test.</b> ' + H.tex('f(-x) = \\cos(-x) = \\cos x = f(x)') + ', so ' + H.tex('f') + ' is even and its graph is symmetric about the y-axis.');
          L.push('<b>Left and right halves.</b> ' + H.tex('\\int_{-' + at + '}^{0} \\cos x\\,dx = ' + tn(I1, 3)) + ' and ' + H.tex('\\int_{0}^{' + at + '} \\cos x\\,dx = ' + tn(I2, 3)) + '. They are equal.');
          L.push('<b>P7.</b> ' + H.tex('\\int_{-' + at + '}^{' + at + '} \\cos x\\,dx = 2\\int_0^{' + at + '} \\cos x\\,dx = 2[\\sin x]_0^{' + at + '} = 2\\sin(' + at + ') = ' + tn(2 * Math.sin(a), 3)));
        } else {
          L.push('<b>Test.</b> ' + H.tex('f(-x) = \\sin(-x) = -\\sin x = -f(x)') + ', so ' + H.tex('f') + ' is odd and its graph is symmetric about the origin.');
          L.push('<b>Left and right halves.</b> ' + H.tex('\\int_{-' + at + '}^{0} \\sin x\\,dx = ' + tn(I1, 3)) + ' and ' + H.tex('\\int_{0}^{' + at + '} \\sin x\\,dx = ' + tn(I2, 3)) + '. They are equal and opposite.');
          L.push('<b>P7.</b> ' + H.tex('\\int_{-' + at + '}^{' + at + '} \\sin x\\,dx = ' + tn(I1, 3) + ' + ' + tn(I2, 3) + ' = 0') + ' for every ' + H.tex('a') + '. No integration is needed.');
        }
      } else {
        f = m === 'refl' ? function (x) { return x * x; } : function (x) { var p = Math.sqrt(Math.max(x, 0)), q = Math.sqrt(Math.max(a - x, 0)); return p + q > 0 ? p / (p + q) : 0.5; };
        r = function (x) { return f(a - x); };
        if (C) {
          ax = H.axes(C, { xmin: -0.3, xmax: 3.3, ymin: m === 'refl' ? -0.5 : -0.15, ymax: m === 'refl' ? Math.max(a * a, 1) * 1.15 : 1.3, xl: 'x', yl: 'y' }); g = C.g;
          H.shade(C, ax, f, null, 0, a, NV); H.shade(C, ax, r, null, 0, a, OG);
          H.curve(C, ax, f, NAVY, 2.4, 0, a); H.curve(C, ax, r, OR, 2.4, 0, a);
          H.line(g, ax.X(a / 2), ax.t, ax.X(a / 2), ax.b, GREY, 1.3, [5, 4]); H.line(g, ax.X(a), ax.t, ax.X(a), ax.b, GREY, 1, [2, 3]);
          H.labIn(g, 'mirror x = a/2', ax.X(a / 2) + 4, ax.t + 12, GREY, 'left', '11px sans-serif', C.w);
          H.labIn(g, 'navy: f(x)   orange: f(a − x)', ax.l + 8, ax.b - 8, INK, 'left', 'bold 11px sans-serif', C.w);
        }
        I1 = simpson(f, 0, a); I2 = simpson(r, 0, a);
        L.push('<b>Reflection.</b> Replacing ' + H.tex('x') + ' by ' + H.tex('a - x') + ' flips the graph about the line ' + H.tex('x = \\dfrac{a}{2}') + '. The interval ' + H.tex('[0, a]') + ' maps on to itself, so the area is the same.');
        if (m === 'refl') {
          L.push(H.tex('\\int_0^{' + at + '} x^2\\,dx = \\left[\\dfrac{x^3}{3}\\right]_0^{' + at + '} = ' + tn(a * a * a / 3, 3)) + ' (numerical value ' + H.tex(tn(I1, 3)) + ')');
          L.push(H.tex('\\int_0^{' + at + '} (' + at + ' - x)^2\\,dx = \\left[-\\dfrac{(' + at + ' - x)^3}{3}\\right]_0^{' + at + '} = ' + tn(a * a * a / 3, 3)) + ' (numerical value ' + H.tex(tn(I2, 3)) + ')');
          L.push('<b>P4.</b> ' + H.tex('\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx') + '. The two shaded regions are mirror images.');
        } else {
          L.push('<b>The integral.</b> ' + H.tex('I = \\int_0^{' + at + '} \\dfrac{\\sqrt{x}}{\\sqrt{x} + \\sqrt{' + at + ' - x}}\\,dx') + ' By P4, ' + H.tex('I = \\int_0^{' + at + '} \\dfrac{\\sqrt{' + at + ' - x}}{\\sqrt{' + at + ' - x} + \\sqrt{x}}\\,dx') + '.');
          L.push('<b>Add.</b> The two integrands add up to ' + H.tex('1') + ' at every ' + H.tex('x') + ' (the navy and orange curves are equally far above and below ' + H.tex('y = \\tfrac{1}{2}') + ').');
          L.push(H.tex('2I = \\int_0^{' + at + '} 1\\,dx = ' + at + ' \\ \\Rightarrow\\ I = ' + tn(a / 2, 3)) + ' Numerical values of the two integrals: ' + H.tex(tn(I1, 3)) + ' and ' + H.tex(tn(I2, 3)) + '.');
        }
      }
      out('prop-o', L);
    }
  };
  SIM.method = { html: function () { return '<div class="oc-out" id="method-o"></div>'; }, update: function () { out('method-o', ['Lab loading.']); } };
  var at2 = function (x) { return Math.atan((x + 1) / 2); };
  var MET = [
    { t: '\\dfrac{2x}{1 + x^2}', f: function (x) { return 2 * x / (1 + x * x); }, F: function (x) { return Math.log(1 + x * x); }, lo: -3, hi: 3, m: 'Substitution', why: 'The numerator $2x$ is the derivative of the denominator $1 + x^2$.',
      st: ['Put $t = 1 + x^2$, so $dt = 2x\\,dx$.', '$\\int \\dfrac{dt}{t} = \\log|t| + C$.'], a: '\\log(1 + x^2) + C' },
    { t: '\\cos^3 x', f: function (x) { return Math.pow(Math.cos(x), 3); }, F: function (x) { var s = Math.sin(x); return s - s * s * s / 3; }, lo: -3, hi: 3, m: 'Identity, then substitution', why: 'An odd power of $\\cos x$: keep one $\\cos x$ and change the rest to $\\sin x$.',
      st: ['$\\cos^3 x = (1 - \\sin^2 x)\\cos x$. Put $t = \\sin x$, $dt = \\cos x\\,dx$.', '$\\int (1 - t^2)\\,dt = t - \\dfrac{t^3}{3} + C$.'], a: '\\sin x - \\dfrac{\\sin^3 x}{3} + C' },
    { t: '\\sin^2 x', f: function (x) { return Math.pow(Math.sin(x), 2); }, F: function (x) { return x / 2 - Math.sin(2 * x) / 4; }, lo: -3, hi: 3, m: 'Trigonometric identity', why: 'An even power: no derivative is present, so lower the power with the double angle identity.',
      st: ['$\\sin^2 x = \\dfrac{1 - \\cos 2x}{2}$.', '$\\dfrac{1}{2}\\int (1 - \\cos 2x)\\,dx = \\dfrac{1}{2}\\left(x - \\dfrac{\\sin 2x}{2}\\right) + C$.'], a: '\\dfrac{x}{2} - \\dfrac{\\sin 2x}{4} + C' },
    { t: 'x\\,e^x', f: function (x) { return x * Math.exp(x); }, F: function (x) { return (x - 1) * Math.exp(x); }, lo: -3, hi: 2, m: 'By parts (ILATE)', why: 'A product of an algebraic and an exponential function. A comes before E, so $u = x$.',
      st: ['$u = x$, $v = e^x$: $\\int x e^x\\,dx = x e^x - \\int 1\\cdot e^x\\,dx$.', '$= x e^x - e^x + C$.'], a: '(x - 1)e^x + C' },
    { t: '\\log x', f: function (x) { return Math.log(x); }, F: function (x) { return x * Math.log(x) - x; }, lo: 0.2, hi: 5, m: 'By parts with 1 as the second function', why: 'A single logarithmic function. L comes first in ILATE, so $u = \\log x$ and $v = 1$.',
      st: ['$\\int \\log x\\cdot 1\\,dx = \\log x\\cdot x - \\int \\dfrac{1}{x}\\cdot x\\,dx$.', '$= x\\log x - \\int 1\\,dx$.'], a: 'x\\log x - x + C' },
    { t: 'e^x(\\sin x + \\cos x)', f: function (x) { return Math.exp(x) * (Math.sin(x) + Math.cos(x)); }, F: function (x) { return Math.exp(x) * Math.sin(x); }, lo: -3, hi: 2, m: 'The form $e^x[f(x) + f^{\\prime}(x)]$', why: '$\\cos x$ is the derivative of $\\sin x$, and both are multiplied by $e^x$.',
      st: ['Take $f(x) = \\sin x$, so $f^{\\prime}(x) = \\cos x$.', '$\\int e^x[f(x) + f^{\\prime}(x)]\\,dx = e^x f(x) + C$.'], a: 'e^x\\sin x + C' },
    { t: '\\dfrac{1}{(x + 1)(x + 2)}', f: function (x) { return 1 / ((x + 1) * (x + 2)); }, F: function (x) { return Math.log((x + 1) / (x + 2)); }, lo: -0.5, hi: 4, m: 'Partial fractions', why: 'A proper rational function whose denominator is a product of distinct linear factors.',
      st: ['$\\dfrac{1}{(x + 1)(x + 2)} = \\dfrac{A}{x + 1} + \\dfrac{B}{x + 2}$ gives $A = 1$, $B = -1$.', '$\\int \\dfrac{dx}{x + 1} - \\int \\dfrac{dx}{x + 2} = \\log|x + 1| - \\log|x + 2| + C$.'], a: '\\log\\left|\\dfrac{x + 1}{x + 2}\\right| + C' },
    { t: '\\dfrac{1}{x^2 + 4}', f: function (x) { return 1 / (x * x + 4); }, F: function (x) { return Math.atan(x / 2) / 2; }, lo: -4, hi: 4, m: 'Special form', why: 'A sum of squares in the denominator with no root: the $\\tan^{-1}$ form with $a = 2$.',
      st: ['$\\int \\dfrac{dx}{x^2 + a^2} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a} + C$ with $a = 2$.', '$= \\dfrac{1}{2}\\tan^{-1}\\dfrac{x}{2} + C$.'], a: '\\dfrac{1}{2}\\tan^{-1}\\dfrac{x}{2} + C' },
    { t: '\\dfrac{1}{\\sqrt{9 - x^2}}', f: function (x) { return 1 / Math.sqrt(9 - x * x); }, F: function (x) { return Math.asin(x / 3); }, lo: -2.7, hi: 2.7, m: 'Special form', why: 'A root in the denominator with $a^2$ first: the $\\sin^{-1}$ form with $a = 3$.',
      st: ['$\\int \\dfrac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\dfrac{x}{a} + C$ with $a = 3$.', '$= \\sin^{-1}\\dfrac{x}{3} + C$.'], a: '\\sin^{-1}\\dfrac{x}{3} + C' },
    { t: '\\dfrac{1}{x^2 + 2x + 5}', f: function (x) { return 1 / (x * x + 2 * x + 5); }, F: function (x) { return at2(x) / 2; }, lo: -5, hi: 3, m: 'Completing the square', why: 'A quadratic that does not factorise (its discriminant is $4 - 20 < 0$).',
      st: ['$x^2 + 2x + 5 = (x + 1)^2 + 2^2$. Put $t = x + 1$.', '$\\int \\dfrac{dt}{t^2 + 2^2} = \\dfrac{1}{2}\\tan^{-1}\\dfrac{t}{2} + C$.'], a: '\\dfrac{1}{2}\\tan^{-1}\\dfrac{x + 1}{2} + C' },
    { t: '\\dfrac{2x + 3}{x^2 + 2x + 5}', f: function (x) { return (2 * x + 3) / (x * x + 2 * x + 5); }, F: function (x) { return Math.log(x * x + 2 * x + 5) + at2(x) / 2; }, lo: -5, hi: 3, m: 'Linear over quadratic: split the numerator', why: 'Write the numerator as $A \\times$ (derivative of the denominator) $+ B$.',
      st: ['$2x + 3 = 1\\cdot(2x + 2) + 1$, so $A = 1$ and $B = 1$.', '$\\int \\dfrac{2x + 2}{x^2 + 2x + 5}\\,dx + \\int \\dfrac{dx}{(x + 1)^2 + 2^2}$.'], a: '\\log(x^2 + 2x + 5) + \\dfrac{1}{2}\\tan^{-1}\\dfrac{x + 1}{2} + C' },
    { t: '\\sqrt{4 - x^2}', f: function (x) { return Math.sqrt(4 - x * x); }, F: function (x) { return x / 2 * Math.sqrt(4 - x * x) + 2 * Math.asin(x / 2); }, lo: -1.9, hi: 1.9, m: 'Standard result for $\\sqrt{a^2 - x^2}$', why: 'A root in the numerator with $a^2$ first, here $a = 2$.',
      st: ['$\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C$.', 'Put $a = 2$, so $\\dfrac{a^2}{2} = 2$.'], a: '\\dfrac{x}{2}\\sqrt{4 - x^2} + 2\\sin^{-1}\\dfrac{x}{2} + C' }
  ];
  SIM.method = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 6px">Choose an integrand. Decide the method yourself before you read the working.</p><div class="oc-ctl" style="flex-wrap:wrap">' +
        H.pills('mi', MET.map(function (d, i) { return [i, '$' + d.t + '$']; })) + '</div>' + H.canvas('method-cv', 230) + '<div class="oc-out" id="method-o"></div>';
    },
    update: function () {
      var i = Math.round(+S.mi); if (!(i >= 0 && i < MET.length)) i = 0;
      var d = MET[i], C = H.ctx2d('method-cv'), h = 1e-4, dF = function (x) { return (d.F(x + h) - d.F(x - h)) / (2 * h); };
      var x0 = +(d.lo + 0.7 * (d.hi - d.lo)).toFixed(1), k, y, lo = 0, hi = 0;
      for (k = 0; k <= 60; k++) { y = d.f(d.lo + (d.hi - d.lo) * k / 60); if (isFinite(y)) { lo = Math.min(lo, y); hi = Math.max(hi, y); } }
      var pad = (hi - lo) * 0.12 || 1;
      if (C) {
        var ax = H.axes(C, { xmin: d.lo, xmax: d.hi, ymin: lo - pad, ymax: hi + pad, xl: 'x', yl: 'y' }), g = C.g;
        H.curve(C, ax, d.f, NAVY, 4.5);
        g.setLineDash([6, 5]); H.curve(C, ax, dF, OR, 2); g.setLineDash([]);
        H.dot(g, ax.X(x0), ax.Y(d.f(x0)), GREEN, 4.5);
        H.labIn(g, 'navy: the integrand   orange dashes: derivative of the answer', ax.l + 6, ax.t + 12, INK, 'left', '11px sans-serif', C.w);
      }
      var L = [
        '<b>Integral.</b> ' + H.tex('\\int ' + d.t + '\\,dx'),
        '<b>Method: ' + H.rich(d.m) + '.</b> ' + H.rich(d.why),
        '<b>Line 1.</b> ' + H.rich(d.st[0]),
        '<b>Line 2.</b> ' + H.rich(d.st[1]),
        '<b>Answer.</b> ' + H.tex(d.a),
        '<b>Check.</b> Differentiate the answer and you must get the integrand back. At ' + H.tex('x = ' + tn(x0, 1)) + ' the slope of the answer is ' + H.tex(tn(dF(x0), 3)) + ' and the integrand is ' + H.tex(tn(d.f(x0), 3)) + '. On the graph the dashed curve lies on the navy one.'
      ];
      out('method-o', L);
    }
  };
  SIM.pf = { html: function () { return '<div class="oc-out" id="pf-o"></div>'; }, update: function () { out('pf-o', ['Lab loading.']); } };
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function linx(a) { return a === 0 ? 'x' : a > 0 ? 'x - ' + a : 'x + ' + (-a); }
  function poly(p, q) { if (p === 0) return String(q); return (p === 1 ? 'x' : p === -1 ? '-x' : p + 'x') + (q > 0 ? ' + ' + q : q < 0 ? ' - ' + (-q) : ''); }
  /* join signed TeX terms: each is [sign, body] */
  function joinT(ts) { var s = ''; ts.forEach(function (t) { if (!t) return; s += s ? (t[0] < 0 ? ' - ' : ' + ') + t[1] : (t[0] < 0 ? '-' : '') + t[1]; }); return s || '0'; }
  /* (n/d) / den as one fraction */
  function fr(n, d, den) { if (n === 0) return null; var k = gcd(n, d); n /= k; d /= k; if (d < 0) { n = -n; d = -d; } return [n < 0 ? -1 : 1, '\\dfrac{' + Math.abs(n) + '}{' + (d === 1 ? den : d + '(' + den + ')') + '}']; }
  /* (n/d) log|den| */
  function lg(n, d, den) { if (n === 0) return null; var k = gcd(n, d); n /= k; d /= k; if (d < 0) { n = -n; d = -d; } var c = d === 1 ? (Math.abs(n) === 1 ? '' : String(Math.abs(n))) : '\\dfrac{' + Math.abs(n) + '}{' + d + '}'; return [n < 0 ? -1 : 1, c + '\\log|' + den + '|']; }
  SIM.pf = {
    html: function () {
      return H.slider('pp', 'numerator: $p$', -5, 5, 1) + H.slider('pq', 'numerator: $q$', -5, 5, 1) + H.slider('pa1', 'root $a$', -3, 3, 1) + H.slider('pb1', 'root $b$', -3, 3, 1) +
        '<p class="oc-small" style="margin:4px 0 6px">' + H.rich('Navy: the fraction $\\dfrac{px + q}{(x - a)(x - b)}$. Green and violet: its two partial fractions. Dashed lines: $x = a$ and $x = b$.') + '</p>' + H.canvas('pf-cv', 270) + '<div class="oc-out" id="pf-o"></div>';
    },
    update: function () {
      var p = Math.round(+S.pp), q = Math.round(+S.pq), a = Math.round(+S.pa1), b = Math.round(+S.pb1), C = H.ctx2d('pf-cv'), L = [];
      var la = linx(a), lb = linx(b), same = a === b, nA = p * a + q, nB = p * b + q, dA = a - b, dB = b - a;
      var f = function (x) { var den = (x - a) * (x - b); return Math.abs(den) < 1e-9 ? NaN : (p * x + q) / den; };
      var x0 = Math.max(a, b) + 1, lhs = f(x0), rhs;
      var whole = '\\dfrac{' + poly(p, q) + '}{' + (same ? '(' + la + ')^2' : '(' + la + ')(' + lb + ')') + '}';
      if (C) {
        var ax = H.axes(C, { xmin: -5, xmax: 5, ymin: -6, ymax: 6, xl: 'x', yl: 'y' }), g = C.g;
        H.line(g, ax.X(a), ax.t, ax.X(a), ax.b, GREY, 1.2, [5, 4]); H.line(g, ax.X(b), ax.t, ax.X(b), ax.b, GREY, 1.2, [5, 4]);
        if (!same) { H.curve(C, ax, function (x) { return x === a ? NaN : nA / dA / (x - a); }, GREEN, 1.3); H.curve(C, ax, function (x) { return x === b ? NaN : nB / dB / (x - b); }, VIO, 1.3); }
        H.curve(C, ax, f, NAVY, 2.5);
        if (isFinite(lhs) && Math.abs(lhs) <= 6) H.dot(g, ax.X(x0), ax.Y(lhs), OR, 4.5);
      }
      if (same) {
        var Bn = nA;
        rhs = p / (x0 - a) + Bn / ((x0 - a) * (x0 - a));
        L.push('<b>Repeated factor.</b> Here ' + H.tex('a = b = ' + a) + ', so the form is ' + H.tex(whole + ' = \\dfrac{A}{' + la + '} + \\dfrac{B}{(' + la + ')^2}') + '.');
        L.push('<b>Constants.</b> ' + H.tex(poly(p, q) + ' = A(' + la + ') + B') + ' Compare the coefficients of ' + H.tex('x') + ': ' + H.tex('A = ' + p) + '. Put ' + H.tex('x = ' + a) + ': ' + H.tex('B = ' + Bn) + '.');
        L.push('<b>Decomposed form.</b> ' + H.tex(whole + ' = ' + joinT([fr(p, 1, la), fr(Bn, 1, '(' + la + ')^2')])));
        L.push('<b>Integral.</b> ' + H.tex('\\int ' + whole + '\\,dx = ' + joinT([lg(p, 1, la), fr(-Bn, 1, la)]) + ' + C'));
      } else {
        rhs = nA / dA / (x0 - a) + nB / dB / (x0 - b);
        L.push('<b>Form.</b> ' + H.tex(whole + ' = \\dfrac{A}{' + la + '} + \\dfrac{B}{' + lb + '}') + ' so ' + H.tex(poly(p, q) + ' = A(' + lb + ') + B(' + la + ')') + '.');
        L.push('<b>Put ' + H.tex('x = ' + a) + ':</b> ' + H.tex(nA + ' = A(' + dA + ') \\ \\Rightarrow\\ A = ' + H.frac(nA, dA)));
        L.push('<b>Put ' + H.tex('x = ' + b) + ':</b> ' + H.tex(nB + ' = B(' + dB + ') \\ \\Rightarrow\\ B = ' + H.frac(nB, dB)));
        L.push('<b>Decomposed form.</b> ' + H.tex(whole + ' = ' + joinT([fr(nA, dA, la), fr(nB, dB, lb)])));
        L.push('<b>Integral.</b> ' + H.tex('\\int ' + whole + '\\,dx = ' + joinT([lg(nA, dA, la), lg(nB, dB, lb)]) + ' + C'));
      }
      L.push('<b>Numerical check at ' + H.tex('x = ' + x0) + '.</b> The original fraction gives ' + H.tex(tn(lhs, 4)) + ' and the decomposed form gives ' + H.tex(tn(rhs, 4)) + '. They agree, as they must at every ' + H.tex('x') + ' other than the roots.');
      if (p === 0 && q === 0) L.push('With ' + H.tex('p = q = 0') + ' the integrand is zero, so both constants are zero.');
      else if (!same && (nA === 0 || nB === 0)) L.push('One constant is ' + H.tex('0') + ' because the numerator has a factor in common with the denominator and it cancels.');
      out('pf-o', L);
    }
  };

  var SHEET = [
    { title: 'All standard integrals', head: ['Integrand $f(x)$', '$\\int f(x)\\,dx$ (add $C$)', 'Note'], rows: [
      ['$x^n$, $n \\ne -1$', '$\\dfrac{x^{n+1}}{n+1}$', 'power rule'],
      ['$\\dfrac{1}{x}$', '$\\log|x|$', 'the case $n = -1$'],
      ['$e^x$', '$e^x$', ''],
      ['$a^x$', '$\\dfrac{a^x}{\\log a}$', '$a > 0$, $a \\ne 1$'],
      ['$\\sin x$', '$-\\cos x$', ''],
      ['$\\cos x$', '$\\sin x$', ''],
      ['$\\sec^2 x$', '$\\tan x$', ''],
      ['$\\operatorname{cosec}^2 x$', '$-\\cot x$', ''],
      ['$\\sec x\\tan x$', '$\\sec x$', ''],
      ['$\\operatorname{cosec} x\\cot x$', '$-\\operatorname{cosec} x$', ''],
      ['$\\tan x$', '$\\log|\\sec x|$', 'also $-\\log|\\cos x|$'],
      ['$\\cot x$', '$\\log|\\sin x|$', ''],
      ['$\\sec x$', '$\\log|\\sec x + \\tan x|$', ''],
      ['$\\operatorname{cosec} x$', '$\\log|\\operatorname{cosec} x - \\cot x|$', ''],
      ['$\\dfrac{1}{\\sqrt{1 - x^2}}$', '$\\sin^{-1} x$', 'also $-\\cos^{-1} x$'],
      ['$\\dfrac{1}{1 + x^2}$', '$\\tan^{-1} x$', 'also $-\\cot^{-1} x$'],
      ['$\\dfrac{1}{x^2 + a^2}$', '$\\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a}$', 'special form'],
      ['$\\dfrac{1}{x^2 - a^2}$', '$\\dfrac{1}{2a}\\log\\left|\\dfrac{x - a}{x + a}\\right|$', 'special form'],
      ['$\\dfrac{1}{a^2 - x^2}$', '$\\dfrac{1}{2a}\\log\\left|\\dfrac{a + x}{a - x}\\right|$', 'special form'],
      ['$\\dfrac{1}{\\sqrt{a^2 - x^2}}$', '$\\sin^{-1}\\dfrac{x}{a}$', 'special form'],
      ['$\\dfrac{1}{\\sqrt{x^2 + a^2}}$', '$\\log\\left|x + \\sqrt{x^2 + a^2}\\right|$', 'special form'],
      ['$\\dfrac{1}{\\sqrt{x^2 - a^2}}$', '$\\log\\left|x + \\sqrt{x^2 - a^2}\\right|$', 'special form'],
      ['$\\sqrt{a^2 - x^2}$', '$\\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a}$', 'by parts'],
      ['$\\sqrt{x^2 + a^2}$', '$\\dfrac{x}{2}\\sqrt{x^2 + a^2} + \\dfrac{a^2}{2}\\log\\left|x + \\sqrt{x^2 + a^2}\\right|$', 'by parts'],
      ['$\\sqrt{x^2 - a^2}$', '$\\dfrac{x}{2}\\sqrt{x^2 - a^2} - \\dfrac{a^2}{2}\\log\\left|x + \\sqrt{x^2 - a^2}\\right|$', 'by parts'],
      ['$e^x[f(x) + f^{\\prime}(x)]$', '$e^x f(x)$', 'spot $f$ and $f^{\\prime}$'],
      ['$\\log x$', '$x\\log x - x$', 'parts with $v = 1$']
    ], note: 'Every line needs $+\\,C$. In all special forms $a > 0$.' },
    { title: 'Properties of definite integrals (P0 to P7)', head: ['Property', 'Statement', 'Use it when'], rows: [
      ['P0', '$\\int_a^b f(x)\\,dx = \\int_a^b f(t)\\,dt$', 'renaming the variable'],
      ['P1', '$\\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx$, and $\\int_a^a f(x)\\,dx = 0$', 'swapping the limits'],
      ['P2', '$\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx$', 'modulus and piecewise functions'],
      ['P3', '$\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx$', 'general limits, then add the two forms'],
      ['P4', '$\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$', 'limits $0$ to $\\dfrac{\\pi}{2}$ or $0$ to $\\pi$'],
      ['P5', '$\\int_0^{2a} f(x)\\,dx = \\int_0^a f(x)\\,dx + \\int_0^a f(2a - x)\\,dx$', 'folding $[0, 2a]$ in half'],
      ['P6', '$\\int_0^{2a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx$ if $f(2a - x) = f(x)$, and $0$ if $f(2a - x) = -f(x)$', 'for example $\\sin x$ on $[0, \\pi]$'],
      ['P7', '$\\int_{-a}^{a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx$ if $f$ is even, and $0$ if $f$ is odd', 'limits $-a$ to $a$']
    ], note: 'The fundamental theorem: $\\int_a^b f(x)\\,dx = F(b) - F(a)$, where $F^{\\prime} = f$ and $f$ is continuous on $[a, b]$.' },
    { title: 'Which method?', head: ['The integrand looks like', 'Method', 'First step'], rows: [
      ['a function with its derivative beside it', 'substitution', 'put $t$ = the inner function'],
      ['powers or products of $\\sin$ and $\\cos$', 'identity, then substitution', 'odd power: peel one off. Even powers: double angle'],
      ['$\\dfrac{1}{\\text{quadratic}}$ or $\\dfrac{1}{\\sqrt{\\text{quadratic}}}$', 'complete the square', 'reduce to one of the six special forms'],
      ['$\\dfrac{px + q}{\\text{quadratic}}$, with or without a root', 'split the numerator', '$px + q = A\\,\\dfrac{d}{dx}(\\text{quadratic}) + B$'],
      ['$\\dfrac{P(x)}{Q(x)}$ with $Q$ factorised', 'partial fractions', 'divide first if not proper'],
      ['product of two different kinds of function', 'by parts', 'choose $u$ by ILATE'],
      ['$e^x \\times$ (a sum)', 'the form $e^x[f + f^{\\prime}]$', 'find $f$ whose derivative is the other term'],
      ['a single $\\log x$, $\\sin^{-1} x$, $\\tan^{-1} x$', 'by parts', 'take 1 as the second function']
    ] }
  ];
  var EXAM = {
    lead: 'Integrals rewards recall and recognition: know the table, name the method within ten seconds, and check by differentiating.',
    memory: [
      'The full table of standard integrals, including $\\int \\tan x\\,dx$, $\\int \\cot x\\,dx$, $\\int \\sec x\\,dx$ and $\\int \\operatorname{cosec} x\\,dx$.',
      'The six special forms with $x^2 \\pm a^2$ and $a^2 - x^2$, and which of them carry a constant in front.',
      'The three results for $\\int \\sqrt{a^2 - x^2}\\,dx$, $\\int \\sqrt{x^2 + a^2}\\,dx$ and $\\int \\sqrt{x^2 - a^2}\\,dx$.',
      'The partial fraction form for distinct linear, repeated linear and quadratic factors.',
      'The by parts rule, the order ILATE and $\\int e^x[f(x) + f^{\\prime}(x)]\\,dx = e^x f(x) + C$.',
      'The fundamental theorem $\\int_a^b f(x)\\,dx = F(b) - F(a)$.',
      'The properties P0 to P7, by number and in symbols.'
    ],
    board: [
      'Write the substitution and its differential on a separate line, for example "Put $t = \\cos x$, so $dt = -\\sin x\\,dx$".',
      'In a definite integral with a substitution, write the line that changes the limits. It carries a step mark.',
      'Name the property you use (for example "using $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$") before applying it.',
      'End every indefinite integral with $+\\,C$ and give the answer in $x$.',
      'In partial fractions show the assumed form, the identity, the values of the constants and then the integration.',
      'If time allows, differentiate your answer in rough to check it.'
    ],
    jee: [
      'For a definite integral, test the properties first: symmetric limits, $x \\to a + b - x$, even or odd.',
      'In an MCQ on an indefinite integral, differentiate the options. It is often faster than integrating.',
      'Use the cover-up rule for partial fractions and the quarter circle value $\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\dfrac{\\pi a^2}{4}$.',
      'For a modulus or a piecewise integrand, mark the points where the expression changes and split there.',
      'Keep the standard value $\\int_0^{\\pi/2} \\log\\sin x\\,dx = -\\dfrac{\\pi}{2}\\log 2$ ready.'
    ],
    plan: [
      ['Days 1 to 2', 'Standard integrals and substitution, including trigonometric identities. Write the table from memory each day. Use the antiderivative family lab once.'],
      ['Days 3 to 4', 'Special forms, completing the square and the linear numerator split. Then the three root results. Use the "Which method?" lab to practise naming the method.'],
      ['Days 5 to 6', 'Partial fractions and integration by parts, about ten questions of each. Use the partial fractions lab to check your constants.'],
      ['Days 7 to 9', 'Definite integrals: the fundamental theorem, substitution with changed limits and the properties P0 to P7. Finish with the miscellaneous exercise and past board questions, timed.']
    ]
  };

  M12start({
    id: 'ch7', n: 7, title: 'Integrals',
    start: {
      lead: 'Integrals is the largest chapter of the Calculus unit, which carries 35 of the 80 marks in the CBSE paper. The whole chapter hangs on one idea: integration undoes differentiation, so every method is a way of turning the integrand into something whose antiderivative you already know.',
      steps: [
        ['Learn the standard integrals first.', 'Write the table from memory until you can do it without a pause. Everything else reduces to these.'],
        ['Master substitution.', 'Look for a function sitting next to its own derivative. Use trigonometric identities to bring products and powers into a standard shape.'],
        ['Learn the six special forms and completing the square.', 'Any quadratic in the denominator, with or without a root, becomes one of the six after completing the square.'],
        ['Practise partial fractions.', 'Know the form to write for each type of denominator and divide first when the fraction is improper.'],
        ['Practise integration by parts.', 'Choose the first function by ILATE and learn the shortcut for $\\int e^x[f(x) + f^{\\prime}(x)]\\,dx$.'],
        ['Move to definite integrals.', 'Evaluate with $F(b) - F(a)$, change the limits when you substitute, and do not write $+\\,C$.'],
        ['Finish with the properties P0 to P7.', 'They turn many hard-looking definite integrals into two lines. Board papers ask one almost every year.']
      ],
      note: 'The CBSE 2025-26 syllabus names: integration as the inverse process of differentiation, integration by substitution, by partial fractions and by parts, simple integrals of the standard special forms, the fundamental theorem of calculus (without proof), and the basic properties and evaluation of definite integrals. The rationalised book has removed the definite integral as the limit of a sum and the form $\\int (px + q)\\sqrt{ax^2 + bx + c}\\,dx$.',
      facts: [
        ['\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C', 'power rule, $n \\ne -1$'],
        ['\\int \\dfrac{dx}{x} = \\log|x| + C', 'the case $n = -1$'],
        ['\\int \\dfrac{dx}{x^2 + a^2} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a} + C', 'the most used special form'],
        ['\\int u\\,dv = uv - \\int v\\,du','integration by parts'],
        ['\\int_a^b f(x)\\,dx = F(b) - F(a)', 'fundamental theorem of calculus'],
        ['\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx', 'property P4']
      ],
      board: ['Several questions in every paper', 'Expect MCQs on a standard integral or a property, a 2 or 3 mark indefinite integral by substitution, partial fractions or parts, and a 3 or 5 mark definite integral that needs a property.'],
      jee: 'JEE Main asks definite integrals far more than indefinite ones: properties, modulus and greatest integer functions, and integrals that need two ideas in a row.'
    },
    T: T,
    SIMS: [
      { id: 'family', icon: '🌊', title: 'The antiderivative family', desc: 'Choose $f(x)$ and slide $C$: every curve $F(x) + C$ has the same slope at each $x$.' },
      { id: 'area', icon: '📐', title: 'Definite integral as signed area', desc: 'Choose $f$, slide $a$ and $b$, and compare the shaded signed area with $F(b) - F(a)$.' },
      { id: 'prop', icon: '🪞', title: 'Properties of definite integrals', desc: 'See even and odd functions on $[-a, a]$ and the reflection $x \\to a - x$ on $[0, a]$.' },
      { id: 'method', icon: '🧭', title: 'Which method?', desc: 'Pick an integrand and see the method to use, the first lines of working and a check of the answer.' },
      { id: 'pf', icon: '🧩', title: 'Partial fractions', desc: 'Set $p$, $q$, $a$, $b$ and see $A$, $B$, the decomposed form, the integral and a numerical check.' }
    ],
    S: { ff: 'lin', fc: 1, fx0: 1, af: 'quad', aa: -1, ab: 2, pm: 'even', pa: 2, mi: 0, pp: 3, pq: 1, pa1: 1, pb1: -2 },
    SIM: SIM,
    sheet: SHEET,
    exam: EXAM
  });
})();
