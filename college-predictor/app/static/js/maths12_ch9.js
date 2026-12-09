/* Maths Studio (Class 12): Chapter 9, Differential Equations. Content and labs for the shared engine maths12_core.js. */
(function () {
  'use strict';
  var H = window.M12H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  /* a number for use inside TeX (plain hyphen minus, trimmed zeros) */
  function tn(x, d) { if (!isFinite(x)) return '\\text{not defined}'; var v = +x.toFixed(d == null ? 3 : d); if (v === 0) v = 0; return String(v); }
  /* the same, wrapped in brackets when negative */
  function tb(x, d) { var s = tn(x, d); return s.charAt(0) === '-' ? '(' + s + ')' : s; }
  function out(id, html) { var e = H.$('#' + id); if (e) e.innerHTML = html; }
  function row(label, t) { return '<p style="margin:6px 0"><b>' + label + '</b> ' + t + '</p>'; }

  /* coefficient times a symbol: 1x is x, -1x is -x, 0x is 0 */
  function cf(c, sym) { var t = tn(c); return t === '0' ? '0' : t === '1' ? sym : t === '-1' ? '-' + sym : t + '\\,' + sym; }

  var T = [], SIM = {};

  T.push({
    id: 'basics', icon: '🧩', name: 'Order and degree',
    idea: 'A differential equation is an equation that contains derivatives of the dependent variable with respect to the independent variable. Its order is the order of the highest derivative in it. Its degree is the power of that highest derivative, but only after the equation is written as a polynomial in the derivatives. If a derivative sits inside $\\sin$, $\\cos$, $\\log$ or $e^{(\\,)}$, the degree is not defined. Order and degree, when defined, are always positive integers.',
    f: [
      ['\\text{order} = \\text{order of the highest derivative}', 'Look only at which derivative is highest. Powers do not matter for the order.'],
      ['\\text{degree} = \\text{power of the highest derivative}', 'Valid only when the equation is a polynomial in $\\dfrac{dy}{dx}, \\dfrac{d^2y}{dx^2}, \\dots$ Clear radicals and fractional powers first.'],
      ['\\dfrac{d^2y}{dx^2} + \\sin\\!\\left(\\dfrac{dy}{dx}\\right) = 0', 'Order 2, degree not defined, because $\\dfrac{dy}{dx}$ is inside a sine.'],
      ['\\left(\\dfrac{d^2y}{dx^2}\\right)^{3} + \\left(\\dfrac{dy}{dx}\\right)^{5} = x', 'Order 2, degree 3. The power 5 belongs to a lower derivative and is ignored.'],
      ['y^{\\prime} = \\dfrac{dy}{dx},\\quad y^{\\prime\\prime} = \\dfrac{d^2y}{dx^2}', 'Both notations appear in board papers. $y_1, y_2$ mean the same.']
    ],
    ex: [
      { tag: 'Board 1 mark', q: 'Write the order and the degree of $\\left(\\dfrac{d^2y}{dx^2}\\right)^{3} + \\left(\\dfrac{dy}{dx}\\right)^{4} + \\sin y = 0$.',
        steps: ['The highest derivative present is $\\dfrac{d^2y}{dx^2}$, so the order is $2$.', 'The equation is a polynomial in $\\dfrac{d^2y}{dx^2}$ and $\\dfrac{dy}{dx}$. The term $\\sin y$ contains $y$, not a derivative, so it does no harm.', 'The power of $\\dfrac{d^2y}{dx^2}$ is $3$, so the degree is $3$.'],
        ans: 'Order $2$, degree $3$.' },
      { tag: 'Board 1 mark', q: 'Find the sum of the order and the degree of $\\dfrac{d^3y}{dx^3} + x\\left(\\dfrac{dy}{dx}\\right)^{2} = \\cos\\!\\left(\\dfrac{d^2y}{dx^2}\\right)$, if it is defined.',
        steps: ['The highest derivative is $\\dfrac{d^3y}{dx^3}$, so the order is $3$.', 'The derivative $\\dfrac{d^2y}{dx^2}$ appears inside a cosine.', 'So the equation is not a polynomial in its derivatives and the degree is not defined.'],
        ans: 'Order $3$. The degree is not defined, so the sum is not defined.' },
      { tag: 'Board 2 marks', q: 'Find the order and degree of $\\sqrt{1 + \\left(\\dfrac{dy}{dx}\\right)^{2}} = 5\\,\\dfrac{d^2y}{dx^2}$.',
        steps: ['The radical must be cleared before the degree is read.', 'Square both sides: $1 + \\left(\\dfrac{dy}{dx}\\right)^{2} = 25\\left(\\dfrac{d^2y}{dx^2}\\right)^{2}$.', 'This is a polynomial in the derivatives. The highest derivative is $\\dfrac{d^2y}{dx^2}$, so the order is $2$.', 'Its power is $2$, so the degree is $2$.'],
        ans: 'Order $2$, degree $2$.' }
    ],
    rules: [
      ['Find the order first, then the degree.', 'The degree is the power of the highest derivative only. A larger power on a lower derivative does not count.'],
      ['Clear radicals and fractional powers before reading the degree.', 'Do not try to "clear" a sine, logarithm or exponential of a derivative. There the degree is simply not defined.'],
      ['The order equals the number of arbitrary constants in the general solution.', 'The constants must be independent. $y = (A + B)x$ has one constant, not two.']
    ],
    hooks: [
      ['Order = how high, degree = how strong.', 'Order is the highest derivative reached. Degree is the power that derivative carries.'],
      ['Trig, log or e around a derivative: degree "N.D."', 'A derivative trapped inside a function means not defined. $\\sin y$ or $e^{x}$ is harmless.']
    ],
    mist: [
      'Writing degree $1$ for $\\dfrac{d^2y}{dx^2} + \\sin\\left(\\dfrac{dy}{dx}\\right) = 0$. The degree is not defined.',
      'Reading the degree before squaring out a radical such as $\\sqrt{1 + (dy/dx)^2}$.',
      'Taking the largest power in the equation as the degree, instead of the power of the highest derivative.'
    ],
    board: 'One MCQ or assertion-reason question of 1 mark: order, degree, their sum or product, or "degree is not defined".',
    jee: 'Rarely asked alone. JEE Main may ask the order of the equation of a family of curves, which is the number of independent constants.',
    sim: 'ordeg'
  });
  T.push({
    id: 'gs', icon: '🎯', name: 'General and particular solutions',
    idea: 'A solution of a differential equation is a function (or a relation between $x$ and $y$) that satisfies it. The general solution contains as many arbitrary constants as the order of the equation, so it stands for a whole family of curves. A particular solution has no arbitrary constant. It is obtained by giving the constants the values fixed by a condition such as $y = 2$ when $x = 0$. To verify a solution, differentiate it and substitute in the equation.',
    f: [
      ['\\text{constants in general solution} = \\text{order}', 'A first-order equation has one constant $C$, a second-order equation has two.'],
      ['\\text{particular solution: no arbitrary constant}', 'Use the given condition to find $C$, then write the solution with that value.'],
      ['y = A\\cos kx + B\\sin kx \\Rightarrow \\dfrac{d^2y}{dx^2} + k^2y = 0', 'A standard verification. Differentiate twice and compare with $y$.'],
      ['y = Ae^{mx} \\Rightarrow \\dfrac{dy}{dx} = my', 'Every exponential $Ae^{mx}$ solves $\\dfrac{dy}{dx} = my$.'],
      ['\\text{L.H.S.} = \\text{R.H.S. for all } x', 'What "verify" means: after substitution the equation must hold identically.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Verify that $y = A\\cos 2x + B\\sin 2x$ is a solution of $\\dfrac{d^2y}{dx^2} + 4y = 0$.',
        steps: ['$\\dfrac{dy}{dx} = -2A\\sin 2x + 2B\\cos 2x$.', '$\\dfrac{d^2y}{dx^2} = -4A\\cos 2x - 4B\\sin 2x$.', 'So $\\dfrac{d^2y}{dx^2} = -4(A\\cos 2x + B\\sin 2x) = -4y$.', 'Hence $\\dfrac{d^2y}{dx^2} + 4y = 0$ for all $x$.'],
        ans: 'Verified. It has two arbitrary constants and the order is 2, so it is the general solution.' },
      { tag: 'Board 2 marks', q: 'Show that $y = Ce^{-2x} + 3$ satisfies $\\dfrac{dy}{dx} + 2y = 6$. Find the particular solution for which $y = 5$ when $x = 0$.',
        steps: ['$\\dfrac{dy}{dx} = -2Ce^{-2x}$.', 'L.H.S. $= -2Ce^{-2x} + 2(Ce^{-2x} + 3) = 6 =$ R.H.S.', 'Put $x = 0$, $y = 5$: $5 = C + 3$, so $C = 2$.'],
        ans: 'Particular solution: $y = 2e^{-2x} + 3$.' },
      { tag: 'Board 3 marks', q: 'Verify that $y = e^{x}\\sin x$ is a solution of $\\dfrac{d^2y}{dx^2} - 2\\dfrac{dy}{dx} + 2y = 0$.',
        steps: ['$\\dfrac{dy}{dx} = e^{x}\\sin x + e^{x}\\cos x$.', '$\\dfrac{d^2y}{dx^2} = e^{x}(\\sin x + \\cos x) + e^{x}(\\cos x - \\sin x) = 2e^{x}\\cos x$.', 'L.H.S. $= 2e^{x}\\cos x - 2e^{x}(\\sin x + \\cos x) + 2e^{x}\\sin x$.', 'The terms cancel in pairs, so L.H.S. $= 0 =$ R.H.S.'],
        ans: 'Verified. It is a particular solution, since it has no arbitrary constant.' }
    ],
    rules: [
      ['Count the constants: general solution of order $n$ has $n$ of them.', 'Only independent constants count. $y = Ae^{x + B}$ is really $y = Ke^{x}$, one constant.'],
      ['To verify, differentiate the given function. Do not solve the equation.', 'For an implicit relation, differentiate implicitly and then use the relation itself to simplify.'],
      ['Find $C$ only at the end, from the general solution.', 'A condition such as $y(0) = 1$ needs a first-order equation. A second-order equation needs two conditions.']
    ],
    hooks: [
      ['General = family, particular = one member.', 'The general solution is every curve of the family. The condition picks the one through a given point.'],
      ['Verify means "differentiate and plug in".', 'Never integrate in a verification question.']
    ],
    mist: [
      'Solving the differential equation when the question only says "verify".',
      'Leaving the answer with $C$ in it when a particular solution was asked.',
      'Stopping at L.H.S. without writing "= R.H.S., hence verified".'
    ],
    board: 'A 1-mark MCQ on the number of arbitrary constants in the general or the particular solution (order, and zero), or a 2-mark verification.',
    jee: 'JEE Main uses the idea inside longer questions: the solution curve passes through a point, find its value at another point.',
    sim: 'family'
  });

  T.push({
    id: 'sep', icon: '✂️', name: 'Variables separable',
    idea: 'If $\\dfrac{dy}{dx}$ can be written as a function of $x$ times a function of $y$, the variables can be separated. Take everything with $y$ to the $dy$ side and everything with $x$ to the $dx$ side, then integrate both sides and add one constant. Look for a hidden product first: $e^{x + y} = e^{x}e^{y}$ and $1 + x + y + xy = (1 + x)(1 + y)$. This is the method to try before any other.',
    f: [
      ['\\dfrac{dy}{dx} = g(x)\\,h(y) \\Rightarrow \\int\\dfrac{dy}{h(y)} = \\int g(x)\\,dx + C', 'The method. One constant is enough, written on the $x$ side.'],
      ['\\dfrac{dy}{dx} = f(x) \\Rightarrow y = \\int f(x)\\,dx + C', 'The simplest case: integrate directly.'],
      ['\\int\\dfrac{dy}{y} = \\log|y| + C', 'The integral that appears most. Keep the modulus sign.'],
      ['\\log|y| = F(x) + C \\Rightarrow y = Ae^{F(x)}', 'Here $A = \\pm e^{C}$. Writing the constant as $\\log C$ often tidies the answer.'],
      ['\\int\\dfrac{dy}{1 + y^2} = \\tan^{-1}y + C', 'Appears with factors such as $1 + y^2$.'],
      ['\\dfrac{dy}{dx} = f(ax + by + c):\\ \\text{put } v = ax + by + c', 'JEE, enrichment beyond CBSE: this substitution makes the equation separable in $v$ and $x$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find the particular solution of $\\dfrac{dy}{dx} = 2x(1 + y^2)$, given $y = 1$ when $x = 0$.',
        steps: ['Separate: $\\dfrac{dy}{1 + y^2} = 2x\\,dx$.', 'Integrate: $\\tan^{-1}y = x^2 + C$.', 'Put $x = 0$, $y = 1$: $\\dfrac{\\pi}{4} = 0 + C$, so $C = \\dfrac{\\pi}{4}$.'],
        ans: '$\\tan^{-1}y = x^2 + \\dfrac{\\pi}{4}$, that is $y = \\tan\\left(x^2 + \\dfrac{\\pi}{4}\\right)$.' },
      { tag: 'Board 3 marks', q: 'Solve $x(1 + y^2)\\,dx - y(1 + x^2)\\,dy = 0$, given $y = 0$ when $x = 1$.',
        steps: ['Separate: $\\dfrac{y\\,dy}{1 + y^2} = \\dfrac{x\\,dx}{1 + x^2}$.', 'Integrate: $\\dfrac{1}{2}\\log(1 + y^2) = \\dfrac{1}{2}\\log(1 + x^2) + \\dfrac{1}{2}\\log C$.', 'So $1 + y^2 = C(1 + x^2)$.', 'Put $x = 1$, $y = 0$: $1 = 2C$, so $C = \\dfrac{1}{2}$.', 'Then $2(1 + y^2) = 1 + x^2$.'],
        ans: '$x^2 - 2y^2 = 1$.' },
      { tag: 'Board 3 marks', q: 'Find the particular solution of $\\dfrac{dy}{dx} = 1 + x + y + xy$, given $y = 0$ when $x = 0$.',
        steps: ['Factorise: $1 + x + y + xy = (1 + x)(1 + y)$.', 'Separate: $\\dfrac{dy}{1 + y} = (1 + x)\\,dx$.', 'Integrate: $\\log|1 + y| = x + \\dfrac{x^2}{2} + C$.', 'Put $x = 0$, $y = 0$: $\\log 1 = C$, so $C = 0$.', 'So $1 + y = e^{x + x^2/2}$.'],
        ans: '$y = e^{x + \\frac{x^2}{2}} - 1$.' }
    ],
    rules: [
      ['Try to separate before trying anything else.', 'If a sum such as $x + y$ cannot be factorised away, the equation is not separable. Check for homogeneous or linear.'],
      ['Add the constant once, at the integration step.', 'Adding $C$ after taking antilogs gives a wrong family: $y = e^{x} + C$ is not $y = Ce^{x}$.'],
      ['Write the constant as $\\log C$ when both sides are logarithms.', 'Only when it helps. Otherwise plain $C$ is safer.']
    ],
    hooks: [
      ['Sort the laundry: $y$’s with $dy$, $x$’s with $dx$.', 'Nothing with $x$ may stay on the $dy$ side, and the reverse.'],
      ['Split, integrate, fix $C$.', 'The three lines of every separable answer.']
    ],
    mist: [
      'Dividing by $h(y)$ and forgetting the modulus in $\\log|y|$.',
      'Adding the constant after removing the logarithm instead of before.',
      'Missing the factorisation, for example not seeing $e^{x - y} = e^{x}e^{-y}$.',
      'Using the initial condition before integrating both sides completely.'
    ],
    board: 'A 2 or 3-mark question: the general solution, or the particular solution with one condition. The integrals are from Chapter 7 (substitution, partial fractions, by parts).',
    jee: 'Separable equations with a condition, asking for $y$ at another point, and equations made separable by $v = ax + by + c$.',
    sim: 'field'
  });
  T.push({
    id: 'app', icon: '🌱', name: 'Growth, decay and cooling problems',
    idea: 'Many word problems say that a quantity changes at a rate proportional to the quantity itself. That sentence is the equation $\\dfrac{dy}{dt} = ky$, which is variables separable and gives $y = y_0e^{kt}$. Use one pair of data to find $k$ (or $e^{k}$), then answer the question. Newton’s law of cooling says the same thing about the temperature difference between a body and its surroundings. In this chapter $\\log$ means the natural logarithm.',
    f: [
      ['\\dfrac{dy}{dt} = ky \\Rightarrow y = y_0e^{kt}', '$y_0$ is the value at $t = 0$. Growth if $k > 0$, decay if $k < 0$.'],
      ['t_{\\text{double}} = \\dfrac{\\log 2}{k}', 'Time for a growing quantity to double. It does not depend on $y_0$.'],
      ['\\dfrac{dy}{dt} = -ky \\Rightarrow t_{1/2} = \\dfrac{\\log 2}{k}', 'Half-life of a decaying quantity, with $k > 0$.'],
      ['\\dfrac{dT}{dt} = -k(T - T_s)', 'Newton’s law of cooling. $T_s$ is the constant temperature of the surroundings.'],
      ['T = T_s + (T_0 - T_s)e^{-kt}', 'Its solution. The difference $T - T_s$ decays exponentially.'],
      ['\\dfrac{dP}{dt} = \\dfrac{r}{100}P \\Rightarrow P = P_0e^{rt/100}', 'Principal growing continuously at $r\\%$ per year.']
    ],
    ex: [
      { tag: 'Board 3 marks', q: 'The number of bacteria in a culture grows at a rate proportional to the number present. It rises from $2000$ by $20\\%$ in $2$ hours. After how many hours will it be $8000$?',
        steps: ['$\\dfrac{dN}{dt} = kN$, so $\\dfrac{dN}{N} = k\\,dt$ and $\\log N = kt + C$.', 'At $t = 0$, $N = 2000$: $C = \\log 2000$, so $\\log\\dfrac{N}{2000} = kt$.', 'At $t = 2$, $N = 2400$: $\\log\\dfrac{6}{5} = 2k$, so $k = \\dfrac{1}{2}\\log\\dfrac{6}{5}$.', 'For $N = 8000$: $\\log 4 = kt$, so $t = \\dfrac{2\\log 4}{\\log(6/5)}$.', 'Numerically $t \\approx \\dfrac{2(1.3863)}{0.1823} \\approx 15.2$.'],
        ans: '$t = \\dfrac{2\\log 4}{\\log\\frac{6}{5}}$ hours, about $15.2$ hours.' },
      { tag: 'Board 3 marks', q: 'A radioactive substance decays at a rate proportional to the amount present. Its half-life is $20$ years. If $100$ g is present now, how much remains after $60$ years?',
        steps: ['$\\dfrac{dA}{dt} = -kA$ gives $A = 100e^{-kt}$.', 'Half-life $20$ years: $50 = 100e^{-20k}$, so $e^{-20k} = \\dfrac{1}{2}$.', 'At $t = 60$: $A = 100\\left(e^{-20k}\\right)^{3} = 100\\left(\\dfrac{1}{2}\\right)^{3}$.', '$A = \\dfrac{100}{8} = 12.5$.'],
        ans: '$12.5$ g remains after $60$ years.' },
      { tag: 'Board 5 marks', q: 'A body at $80^\\circ\\text{C}$ is kept in a room at $20^\\circ\\text{C}$ and cools to $50^\\circ\\text{C}$ in $10$ minutes. Using Newton’s law of cooling, find its temperature after $20$ minutes and the time taken to reach $27.5^\\circ\\text{C}$.',
        steps: ['$\\dfrac{dT}{dt} = -k(T - 20)$, so $\\dfrac{dT}{T - 20} = -k\\,dt$.', 'Integrate: $\\log(T - 20) = -kt + C$. At $t = 0$, $T = 80$: $C = \\log 60$.', 'So $T - 20 = 60e^{-kt}$.', 'At $t = 10$, $T = 50$: $30 = 60e^{-10k}$, so $e^{-10k} = \\dfrac{1}{2}$.', 'At $t = 20$: $T = 20 + 60\\left(\\dfrac{1}{2}\\right)^{2} = 35$.', 'For $T = 27.5$: $7.5 = 60e^{-kt}$, so $e^{-kt} = \\dfrac{1}{8} = \\left(e^{-10k}\\right)^{3}$ and $t = 30$.'],
        ans: '$35^\\circ\\text{C}$ after $20$ minutes. It reaches $27.5^\\circ\\text{C}$ after $30$ minutes.' }
    ],
    rules: [
      ['"Rate proportional to the amount" means $\\dfrac{dy}{dt} = ky$.', 'In cooling the rate is proportional to the difference $T - T_s$, not to $T$.'],
      ['Find $e^{k}$ or $e^{kt_1}$ and reuse it as a power.', 'You rarely need the decimal value of $k$. Leave answers in logarithms unless a value is asked.'],
      ['Doubling time and half-life do not depend on the starting amount.', 'True only for $\\dfrac{dy}{dt} = ky$. It fails for other growth laws.']
    ],
    hooks: [
      ['Two data points, two constants.', 'The first (at $t = 0$) gives $C$ or $y_0$. The second gives $k$.'],
      ['Cooling: the gap halves in equal times.', 'In the example the gap goes $60 \\to 30 \\to 15 \\to 7.5$ every $10$ minutes.']
    ],
    mist: [
      'Writing $\\dfrac{dT}{dt} = -kT$ for cooling and forgetting the room temperature.',
      'Using $\\log_{10}$ values where natural logarithms are meant.',
      'Treating growth as linear: $20\\%$ in $2$ hours does not mean $300\\%$ in $30$ hours.'
    ],
    board: 'A 3 or 5-mark word problem, sometimes a case-based question: form $\\dfrac{dy}{dt} = ky$, solve, use two conditions and answer in logarithms.',
    jee: 'Short problems on half-life, doubling time, cooling or a tank, with the answer as a number or a logarithm.',
    sim: 'growth'
  });

  T.push({
    id: 'homo', icon: '⚖️', name: 'Homogeneous differential equations',
    idea: 'A function $F(x, y)$ is homogeneous of degree $n$ if $F(\\lambda x, \\lambda y) = \\lambda^{n}F(x, y)$. The equation $\\dfrac{dy}{dx} = F(x, y)$ is called homogeneous when $F$ is homogeneous of degree zero, which means $F$ depends only on the ratio $\\dfrac{y}{x}$. Put $y = vx$. The equation then becomes variables separable in $v$ and $x$. Solve it and replace $v$ by $\\dfrac{y}{x}$. If the equation is given as $\\dfrac{dx}{dy} = h\\left(\\dfrac{x}{y}\\right)$, put $x = vy$ instead.',
    f: [
      ['F(\\lambda x, \\lambda y) = \\lambda^{0}F(x, y) = F(x, y)', 'The test for a homogeneous equation $\\dfrac{dy}{dx} = F(x, y)$.'],
      ['\\dfrac{dy}{dx} = g\\!\\left(\\dfrac{y}{x}\\right)', 'The form every homogeneous equation can be written in.'],
      ['y = vx \\Rightarrow \\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}', 'The substitution. Product rule on $vx$.'],
      ['\\int\\dfrac{dv}{g(v) - v} = \\int\\dfrac{dx}{x} + C', 'What is left after substituting. Then put $v = \\dfrac{y}{x}$ back.'],
      ['x = vy \\Rightarrow \\dfrac{dx}{dy} = v + y\\dfrac{dv}{dy}', 'Use when the equation contains $\\dfrac{x}{y}$, for example $e^{x/y}$.']
    ],
    ex: [
      { tag: 'Board 3 marks', q: 'Solve $x\\dfrac{dy}{dx} = x + y$, $x \\ne 0$.',
        steps: ['$\\dfrac{dy}{dx} = \\dfrac{x + y}{x} = 1 + \\dfrac{y}{x}$, a function of $\\dfrac{y}{x}$, so it is homogeneous.', 'Put $y = vx$: $v + x\\dfrac{dv}{dx} = 1 + v$.', 'So $x\\dfrac{dv}{dx} = 1$ and $dv = \\dfrac{dx}{x}$.', 'Integrate: $v = \\log|x| + C$.', 'Put $v = \\dfrac{y}{x}$: $\\dfrac{y}{x} = \\log|x| + C$.'],
        ans: '$y = x\\log|x| + Cx$.' },
      { tag: 'Board 5 marks', q: 'Find the particular solution of $(x^2 + y^2)\\,dx - 2xy\\,dy = 0$, given $y = 2$ when $x = 1$.',
        steps: ['$\\dfrac{dy}{dx} = \\dfrac{x^2 + y^2}{2xy}$. Replacing $x, y$ by $\\lambda x, \\lambda y$ leaves it unchanged, so it is homogeneous.', 'Put $y = vx$: $v + x\\dfrac{dv}{dx} = \\dfrac{1 + v^2}{2v}$.', '$x\\dfrac{dv}{dx} = \\dfrac{1 + v^2}{2v} - v = \\dfrac{1 - v^2}{2v}$.', 'Separate: $\\dfrac{2v\\,dv}{1 - v^2} = \\dfrac{dx}{x}$, so $-\\log|1 - v^2| = \\log|x| - \\log|C|$.', 'So $x(1 - v^2) = C$. With $v = \\dfrac{y}{x}$: $x^2 - y^2 = Cx$.', 'Put $x = 1$, $y = 2$: $1 - 4 = C$, so $C = -3$.'],
        ans: '$x^2 - y^2 = -3x$, that is $y^2 = x^2 + 3x$.' },
      { tag: 'Board 5 marks', q: 'Solve $y\\,e^{x/y}\\,dx = \\left(x\\,e^{x/y} + y\\right)dy$, given $x = 0$ when $y = 1$.',
        steps: ['$\\dfrac{dx}{dy} = \\dfrac{x\\,e^{x/y} + y}{y\\,e^{x/y}} = \\dfrac{x}{y} + e^{-x/y}$, a function of $\\dfrac{x}{y}$.', 'Put $x = vy$: $v + y\\dfrac{dv}{dy} = v + e^{-v}$.', 'So $y\\dfrac{dv}{dy} = e^{-v}$ and $e^{v}\\,dv = \\dfrac{dy}{y}$.', 'Integrate: $e^{v} = \\log|y| + C$, that is $e^{x/y} = \\log|y| + C$.', 'Put $x = 0$, $y = 1$: $1 = 0 + C$, so $C = 1$.'],
        ans: '$e^{x/y} = \\log|y| + 1$.' }
    ],
    rules: [
      ['Every term of the same total degree in $x$ and $y$ means homogeneous.', 'A constant term or a lone $x$ beside $x^2$ and $y^2$ breaks it. Then check for linear.'],
      ['Use $y = vx$ for $\\dfrac{dy}{dx}$ and $x = vy$ for $\\dfrac{dx}{dy}$.', 'Either works in principle. The right choice keeps the integral short.'],
      ['Always return to $x$ and $y$ at the end.', 'An answer left in $v$ loses the final mark.']
    ],
    hooks: [
      ['Homogeneous: only the ratio $\\dfrac{y}{x}$ matters.', 'Scaling $x$ and $y$ together changes nothing, so the slope is the same along any line through the origin.'],
      ['$v$ plus $x\\,\\dfrac{dv}{dx}$.', 'The derivative of $vx$. The $v$ on the left usually cancels part of the right side.']
    ],
    mist: [
      'Writing $\\dfrac{dy}{dx} = x\\dfrac{dv}{dx}$ and dropping the $v$.',
      'Not showing the test $F(\\lambda x, \\lambda y) = F(x, y)$ when the question says "show that the equation is homogeneous".',
      'Sign slips when simplifying $g(v) - v$.',
      'Forgetting to replace $v$ by $\\dfrac{y}{x}$ before using the initial condition.'
    ],
    board: 'A 5-mark (sometimes 3-mark) question: show that the equation is homogeneous and solve it, often with a condition. Functions of $\\dfrac{y}{x}$ such as $\\sin\\dfrac{y}{x}$, $e^{y/x}$ or $\\tan\\dfrac{y}{x}$ are common.',
    jee: 'Homogeneous equations with a condition and a value to find. Equations reducible to homogeneous form are enrichment, beyond CBSE.',
    sim: 'field'
  });
  T.push({
    id: 'lin', icon: '🧮', name: 'Linear differential equations',
    idea: 'A first-order linear equation has the form $\\dfrac{dy}{dx} + Py = Q$, where $P$ and $Q$ are constants or functions of $x$ only. Multiply both sides by the integrating factor $e^{\\int P\\,dx}$. The left side then becomes the derivative of $y \\times \\text{I.F.}$, so one integration finishes the problem. If the equation is easier with $x$ as the dependent variable, write it as $\\dfrac{dx}{dy} + P_1x = Q_1$ with $P_1$, $Q_1$ functions of $y$ and use $e^{\\int P_1\\,dy}$.',
    f: [
      ['\\dfrac{dy}{dx} + Py = Q', 'Standard form. The coefficient of $\\dfrac{dy}{dx}$ must be $1$ before $P$ and $Q$ are read.'],
      ['\\text{I.F.} = e^{\\int P\\,dx}', 'No constant of integration is needed here.'],
      ['y\\cdot\\text{I.F.} = \\int Q\\cdot\\text{I.F.}\\,dx + C', 'The general solution.'],
      ['\\dfrac{dx}{dy} + P_1x = Q_1,\\quad \\text{I.F.} = e^{\\int P_1\\,dy}', 'Linear in $x$. $P_1$ and $Q_1$ are functions of $y$ only.'],
      ['x\\cdot\\text{I.F.} = \\int Q_1\\cdot\\text{I.F.}\\,dy + C', 'Its general solution.'],
      ['e^{\\log f(x)} = f(x),\\quad e^{-\\log f(x)} = \\dfrac{1}{f(x)}', 'How integrating factors simplify, for example $e^{\\int \\frac{2}{x}dx} = x^2$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find the general solution of $\\dfrac{dy}{dx} + 2y = e^{-x}$.',
        steps: ['Here $P = 2$ and $Q = e^{-x}$.', 'I.F. $= e^{\\int 2\\,dx} = e^{2x}$.', 'Solution: $y\\,e^{2x} = \\int e^{-x}e^{2x}\\,dx + C = \\int e^{x}\\,dx + C$.', 'So $y\\,e^{2x} = e^{x} + C$.'],
        ans: '$y = e^{-x} + Ce^{-2x}$.' },
      { tag: 'Board 3 marks', q: 'Find the particular solution of $x\\dfrac{dy}{dx} - y = x^2$, $x > 0$, given $y = 3$ when $x = 1$.',
        steps: ['Divide by $x$: $\\dfrac{dy}{dx} - \\dfrac{1}{x}y = x$. So $P = -\\dfrac{1}{x}$, $Q = x$.', 'I.F. $= e^{-\\int \\frac{1}{x}dx} = e^{-\\log x} = \\dfrac{1}{x}$.', 'Solution: $y\\cdot\\dfrac{1}{x} = \\int x\\cdot\\dfrac{1}{x}\\,dx + C = x + C$.', 'So $y = x^2 + Cx$.', 'Put $x = 1$, $y = 3$: $3 = 1 + C$, so $C = 2$.'],
        ans: '$y = x^2 + 2x$.' },
      { tag: 'Board 5 marks', q: 'Solve $(x + 3y^2)\\dfrac{dy}{dx} = y$, $y > 0$, given $x = 1$ when $y = 1$.',
        steps: ['The equation is not linear in $y$. Invert it: $\\dfrac{dx}{dy} = \\dfrac{x + 3y^2}{y}$.', 'So $\\dfrac{dx}{dy} - \\dfrac{1}{y}x = 3y$, linear in $x$ with $P_1 = -\\dfrac{1}{y}$, $Q_1 = 3y$.', 'I.F. $= e^{-\\int \\frac{1}{y}dy} = \\dfrac{1}{y}$.', 'Solution: $x\\cdot\\dfrac{1}{y} = \\int 3y\\cdot\\dfrac{1}{y}\\,dy + C = 3y + C$.', 'So $x = 3y^2 + Cy$. Put $x = 1$, $y = 1$: $1 = 3 + C$, so $C = -2$.'],
        ans: '$x = 3y^2 - 2y$.' }
    ],
    rules: [
      ['Make the coefficient of $\\dfrac{dy}{dx}$ equal to $1$ first.', 'Reading $P$ from $x\\dfrac{dy}{dx} + 2y = x^2$ as $2$ is wrong. It is $\\dfrac{2}{x}$.'],
      ['$y$ and $\\dfrac{dy}{dx}$ appear only to the first power and are not multiplied together.', 'If $y^2$ or $\\sin y$ appears, try $\\dfrac{dx}{dy}$: the equation may be linear in $x$.'],
      ['Simplify the integrating factor fully before using it.', '$e^{2\\log x} = x^2$, not $2x$. $e^{-\\log x} = \\dfrac{1}{x}$, not $-x$.']
    ],
    hooks: [
      ['P, I.F., formula, C.', 'Read $P$ and $Q$, find the I.F., write the formula, integrate and add $C$.'],
      ['The I.F. turns the left side into $\\dfrac{d}{dx}(y \\cdot \\text{I.F.})$.', 'That is why the right side is simply integrated.']
    ],
    mist: [
      'Taking the sign of $P$ wrongly: in $\\dfrac{dy}{dx} - \\dfrac{y}{x} = x$, $P = -\\dfrac{1}{x}$.',
      'Forgetting to multiply $Q$ by the I.F. inside the integral.',
      'Dividing by the I.F. at the end but not dividing the constant: $y = x^2 + C$ instead of $y = x^2 + Cx$.',
      'Adding a constant inside the integrating factor.'
    ],
    board: 'A 1-mark MCQ on the integrating factor and a 3 or 5-mark solution, often with $P = \\tan x$, $\\cot x$, $\\dfrac{1}{x}$ or $\\dfrac{2x}{1 + x^2}$, or of the $\\dfrac{dx}{dy}$ type.',
    jee: 'The most used type in JEE Main: solve with a condition and find $y$ at a point. Bernoulli’s equation, which reduces to linear, is enrichment beyond CBSE.',
    sim: 'linear'
  });

  T.push({
    id: 'form', icon: '🏗️', name: 'Forming a differential equation (JEE / enrichment)',
    idea: '<b>JEE / enrichment, beyond CBSE 2025-26.</b> This topic was removed from the rationalised NCERT book. It is the reverse of solving: given a family of curves with arbitrary constants, find the differential equation that the whole family satisfies. Differentiate as many times as there are constants, then eliminate the constants. The order of the result equals the number of independent constants.',
    f: [
      ['n \\text{ constants} \\Rightarrow \\text{differentiate } n \\text{ times}', 'Then eliminate the constants from the $n + 1$ equations.'],
      ['y = mx \\Rightarrow y = x\\dfrac{dy}{dx}', 'Lines through the origin. One constant, order 1.'],
      ['y = Ae^{kx} + Be^{-kx} \\Rightarrow \\dfrac{d^2y}{dx^2} = k^2y', 'Two constants, order 2.'],
      ['x^2 + y^2 = a^2 \\Rightarrow x + y\\dfrac{dy}{dx} = 0', 'Circles centred at the origin.']
    ],
    ex: [
      { tag: 'JEE', q: 'Form the differential equation of the family of lines $y = mx$, where $m$ is an arbitrary constant.',
        steps: ['There is one constant, so differentiate once: $\\dfrac{dy}{dx} = m$.', 'Put this value of $m$ in $y = mx$.', '$y = x\\dfrac{dy}{dx}$.'],
        ans: '$x\\dfrac{dy}{dx} - y = 0$.' },
      { tag: 'JEE', q: 'Form the differential equation of the family $y = Ae^{2x} + Be^{-2x}$.',
        steps: ['Two constants, so differentiate twice.', '$\\dfrac{dy}{dx} = 2Ae^{2x} - 2Be^{-2x}$.', '$\\dfrac{d^2y}{dx^2} = 4Ae^{2x} + 4Be^{-2x} = 4y$.'],
        ans: '$\\dfrac{d^2y}{dx^2} - 4y = 0$.' },
      { tag: 'JEE', q: 'Form the differential equation of the circles $x^2 + y^2 = 2ax$, which touch the $y$-axis at the origin.',
        steps: ['Differentiate: $2x + 2y\\dfrac{dy}{dx} = 2a$.', 'From the family, $2a = \\dfrac{x^2 + y^2}{x}$.', 'So $2x + 2y\\dfrac{dy}{dx} = \\dfrac{x^2 + y^2}{x}$.', 'Multiply by $x$: $2x^2 + 2xy\\dfrac{dy}{dx} = x^2 + y^2$.'],
        ans: '$2xy\\dfrac{dy}{dx} = y^2 - x^2$.' }
    ],
    rules: [
      ['Order of the equation = number of independent constants.', 'Merge constants first: $y = A + B + Cx$ has two, not three.'],
      ['The final equation must contain no arbitrary constant.', 'Fixed numbers given in the family, such as the $2$ in $e^{2x}$, stay.']
    ],
    hooks: [
      ['Differentiate, then eliminate.', 'Solving removes derivatives and brings in constants. Forming does the opposite.']
    ],
    mist: [
      'Leaving the arbitrary constant in the final equation.',
      'Differentiating fewer times than the number of constants.'
    ],
    board: 'Not in the CBSE 2025-26 syllabus. Do not spend board revision time here.',
    jee: 'JEE Main may ask the order and degree of the equation of a family, or the equation itself for lines, circles and parabolas.',
    sim: 'family'
  });
  /*T_MORE*/

  /* ---- Lab 1: order and degree identifier ---- */
  var D1 = '\\dfrac{dy}{dx}', D2 = '\\dfrac{d^2y}{dx^2}', D3 = '\\dfrac{d^3y}{dx^3}';
  var ODQ = [
    { t: D1 + ' + 3y = e^{x}', o: 1, d: 1, hi: D1, why: 'The only derivative is $' + D1 + '$ and it has power $1$. The term $e^{x}$ contains no derivative.' },
    { t: '\\left(' + D2 + '\\right)^{3} + \\left(' + D1 + '\\right)^{4} = x', o: 2, d: 3, hi: D2, why: 'The equation is a polynomial in the derivatives. The highest derivative $' + D2 + '$ has power $3$. The power $4$ sits on a lower derivative and does not count.' },
    { t: D3 + ' + 2' + D2 + ' + y = 0', o: 3, d: 1, hi: D3, why: 'The highest derivative $' + D3 + '$ appears to the first power.' },
    { t: D2 + ' + \\sin\\!\\left(' + D1 + '\\right) = 0', o: 2, d: 0, hi: D2, why: '$' + D1 + '$ is inside a sine, so the equation is not a polynomial in its derivatives.' },
    { t: '\\sqrt{1 + \\left(' + D1 + '\\right)^{2}} = ' + D2, o: 2, d: 2, hi: D2, why: 'Clear the radical by squaring: $1 + \\left(' + D1 + '\\right)^{2} = \\left(' + D2 + '\\right)^{2}$. Now the highest derivative has power $2$.' },
    { t: '\\left(' + D1 + '\\right)^{2} + \\cos y = 0', o: 1, d: 2, hi: D1, why: '$\\cos y$ contains $y$, not a derivative, so it does no harm. The highest derivative $' + D1 + '$ has power $2$.' },
    { t: D3 + ' + \\log\\!\\left(' + D2 + '\\right) = x', o: 3, d: 0, hi: D3, why: '$' + D2 + '$ is inside a logarithm, so the equation is not a polynomial in its derivatives.' },
    { t: '\\left(' + D3 + '\\right)^{2/3} = 2 + ' + D1, o: 3, d: 2, hi: D3, why: 'Clear the fractional power by cubing: $\\left(' + D3 + '\\right)^{2} = \\left(2 + ' + D1 + '\\right)^{3}$. The highest derivative has power $2$.' },
    { t: 'y = x' + D1 + ' + \\dfrac{1}{dy/dx}', o: 1, d: 2, hi: D1, why: 'Multiply through by $' + D1 + '$ to remove it from the denominator: $y' + D1 + ' = x\\left(' + D1 + '\\right)^{2} + 1$. The power is now $2$.' },
    { t: '\\dfrac{d^4y}{dx^4} - \\left(' + D1 + '\\right)^{6} = x^{7}', o: 4, d: 1, hi: '\\dfrac{d^4y}{dx^4}', why: 'The highest derivative $\\dfrac{d^4y}{dx^4}$ has power $1$. The powers $6$ and $7$ belong to a lower derivative and to $x$.' }
  ];
  SIM.ordeg = {
    html: function () {
      if (S.odq !== S.odlast) { S.odshow = 0; S.odlast = S.odq; }
      var p = [], i; for (i = 0; i < ODQ.length; i++) p.push([i, String(i + 1)]);
      return '<p class="oc-small" style="margin:0 0 6px">Choose an equation, say its order and degree to yourself, then reveal.</p><div class="oc-ctl">' + H.pills('odq', p) + '</div>' +
        '<div class="oc-out" id="ordeg-eq" style="margin-top:10px"></div><div class="oc-ctl" style="margin-top:10px">' + H.btn('reveal', S.odshow ? 'Hide the answer' : 'Reveal order and degree', 'or') + H.btn('next', 'Next equation →') + '</div><div class="oc-out" id="ordeg-out" style="margin-top:10px"></div>';
    },
    act: function (name) {
      if (name === 'reveal') S.odshow = S.odshow ? 0 : 1;
      if (name === 'next') { S.odq = (S.odq + 1) % ODQ.length; }
    },
    update: function () {
      var q = ODQ[Math.max(0, Math.min(ODQ.length - 1, Math.round(S.odq) || 0))];
      out('ordeg-eq', '<p style="margin:0 0 6px"><b>Equation ' + (ODQ.indexOf(q) + 1) + ' of ' + ODQ.length + '</b></p><div style="overflow-x:auto;padding:6px 0">' + H.tex(q.t) + '</div>');
      if (!S.odshow) { out('ordeg-out', '<p style="margin:0">Step 1: which is the highest derivative? Step 2: is the equation a polynomial in its derivatives? Step 3: if yes, what is the power of the highest derivative?</p>'); return; }
      out('ordeg-out', row('Highest derivative:', H.tex(q.hi)) + row('Order:', H.tex(String(q.o))) + row('Degree:', q.d ? H.tex(String(q.d)) : '<b style="color:' + RED + '">not defined</b>') + row('Reason:', H.rich(q.why)) +
        (q.d ? row('Order + degree:', H.tex(q.o + ' + ' + q.d + ' = ' + (q.o + q.d))) : row('Order + degree:', 'not defined, because the degree is not defined.')));
    }
  };
  /* ---- Lab 2: slope field and solution curves ---- */
  /* each preset gives the direction (p, q) with dy/dx = q/p, the window and the exact working */
  var FF = {
    x: { lbl: '$\\dfrac{dy}{dx} = x$', t: 'x', type: 'variables separable (integrate directly)', w: [-4, 4, -4, 4], p0: [0, -2], pq: function (x, y) { return [1, x]; },
      sub: function (x, y) { return tn(x); }, gen: 'y = \\dfrac{x^2}{2} + C', C: function (x, y) { return y - x * x / 2; }, cw: function (x, y) { return 'C = ' + tn(y) + ' - \\dfrac{' + tb(x) + '^2}{2}'; }, part: function (c) { return 'y = \\dfrac{x^2}{2} ' + (c < 0 ? '- ' : '+ ') + tn(Math.abs(c)); } },
    y: { lbl: '$\\dfrac{dy}{dx} = y$', t: 'y', type: 'variables separable', w: [-4, 4, -4, 4], p0: [0, 1], pq: function (x, y) { return [1, y]; },
      sub: function (x, y) { return tn(y); }, gen: 'y = Ce^{x}', C: function (x, y) { return y * Math.exp(-x); }, cw: function (x, y) { return 'C = ' + tb(y) + '\\,e^{-' + tb(x) + '}'; }, part: function (c) { return 'y = ' + cf(c, 'e^{x}'); } },
    circ: { lbl: '$\\dfrac{dy}{dx} = -\\dfrac{x}{y}$', t: '-\\dfrac{x}{y}', type: 'variables separable (also homogeneous)', w: [-4, 4, -4, 4], p0: [0, 2], pq: function (x, y) { return [y, -x]; },
      sub: function (x, y) { return '-\\dfrac{' + tn(x) + '}{' + tn(y) + '}'; }, gen: 'x^2 + y^2 = C', C: function (x, y) { return x * x + y * y; }, cw: function (x, y) { return 'C = ' + tb(x) + '^2 + ' + tb(y) + '^2'; }, part: function (c) { return 'x^2 + y^2 = ' + tn(c); } },
    sum: { lbl: '$\\dfrac{dy}{dx} = x + y$', t: 'x + y', type: 'linear, $\\dfrac{dy}{dx} - y = x$ with I.F. $e^{-x}$', w: [-4, 4, -4, 4], p0: [0, 0], pq: function (x, y) { return [1, x + y]; },
      sub: function (x, y) { return tn(x) + ' + ' + tb(y); }, gen: 'y = Ce^{x} - x - 1', C: function (x, y) { return (y + x + 1) * Math.exp(-x); }, cw: function (x, y) { return 'C = (' + tn(y) + ' + ' + tb(x) + ' + 1)\\,e^{-' + tb(x) + '}'; }, part: function (c) { return 'y = ' + (tn(c) === '0' ? '' : cf(c, 'e^{x}') + ' ') + '- x - 1'; } },
    log: { lbl: '$\\dfrac{dy}{dx} = y(1 - y)$', t: 'y(1 - y)', type: 'variables separable (partial fractions)', w: [-4, 4, -1, 2], p0: [0, 0.2], pq: function (x, y) { return [1, y * (1 - y)]; },
      sub: function (x, y) { return tb(y) + '(1 - ' + tb(y) + ')'; }, gen: '\\dfrac{y}{1 - y} = Ce^{x}', C: function (x, y) { return Math.abs(1 - y) < 1e-9 ? NaN : y / (1 - y) * Math.exp(-x); }, cw: function (x, y) { return 'C = \\dfrac{' + tn(y) + '}{1 - ' + tb(y) + '}\\,e^{-' + tb(x) + '}'; }, part: function (c) { return '\\dfrac{y}{1 - y} = ' + tn(c) + '\\,e^{x}'; } }
  };
  function fieldDir(F, x, y) { var v = F.pq(x, y), n = Math.sqrt(v[0] * v[0] + v[1] * v[1]); if (!isFinite(n) || n < 1e-9) return null; return [v[0] / n, v[1] / n]; }
  /* RK4 along the arc length from (x0, y0) in direction sg = +1 or -1; stops at the window edge, at a point where the direction is lost, or when y changes sign for -x/y */
  function fieldTrace(F, x0, y0, sg, half) {
    var w = F.w, pts = [[x0, y0]], x = x0, y = y0, h = 0.02 * sg, i, k1, k2, k3, k4, nx, ny, my = (w[3] - w[2]);
    for (i = 0; i < 3000; i++) {
      k1 = fieldDir(F, x, y); if (!k1) break;
      k2 = fieldDir(F, x + h / 2 * k1[0], y + h / 2 * k1[1]); if (!k2) break;
      k3 = fieldDir(F, x + h / 2 * k2[0], y + h / 2 * k2[1]); if (!k3) break;
      k4 = fieldDir(F, x + h * k3[0], y + h * k3[1]); if (!k4) break;
      nx = x + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); ny = y + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      if (!isFinite(nx) || !isFinite(ny)) break;
      if (half && ny * y0 <= 0) { pts.push([nx, 0]); break; }
      x = nx; y = ny; pts.push([x, y]);
      if (x < w[0] || x > w[1] || y < w[2] - my || y > w[3] + my) break;
    }
    return pts;
  }
  var fieldAx = null;
  function syncSlider(k) { var e = H.$('input[data-k="' + k + '"]'), s = H.$('[data-show="' + k + '"]'); if (e) e.value = S[k]; if (s) s.textContent = H.fx(+S[k], 3); }
  SIM.field = {
    html: function () {
      if (!FF[S.ff]) S.ff = 'x';
      var F = FF[S.ff], w = F.w;
      if (S.ff !== S.fflast) { S.fx0 = F.p0[0]; S.fy0 = F.p0[1]; S.fflast = S.ff; }
      return '<div class="oc-ctl">' + H.pills('ff', [['x', FF.x.lbl], ['y', FF.y.lbl], ['circ', FF.circ.lbl], ['sum', FF.sum.lbl], ['log', FF.log.lbl]]) + '</div>' +
        '<p class="oc-small" style="margin:8px 0 4px">Drag the orange point on the graph, or use the sliders.</p>' +
        H.slider('fx0', 'start $x_0$', w[0], w[1], 0.1) + H.slider('fy0', 'start $y_0$', w[2], w[3], 0.1) + H.canvas('field-cv', 340) + '<div class="oc-out" id="field-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var F = FF[S.ff] || FF.x, w = F.w, C = H.ctx2d('field-cv'); if (!C) return;
      var x0 = Math.max(w[0], Math.min(w[1], +S.fx0 || 0)), y0 = Math.max(w[2], Math.min(w[3], +S.fy0 || 0)), g = C.g, i, j;
      var ax = H.axes(C, { xmin: w[0], xmax: w[1], ymin: w[2], ymax: w[3], xl: 'x', yl: 'y' }); fieldAx = ax;
      var ux = (ax.r - ax.l) / (w[1] - w[0]), uy = (ax.b - ax.t) / (w[3] - w[2]);
      /* direction field: short segments of equal length on a grid */
      var nx = C.w < 480 ? 14 : 20, ny = 12, L = Math.min((ax.r - ax.l) / nx, (ax.b - ax.t) / ny) * 0.36;
      for (i = 0; i <= nx; i++) for (j = 0; j <= ny; j++) {
        var gx = w[0] + (w[1] - w[0]) * i / nx, gy = w[2] + (w[3] - w[2]) * j / ny, v = F.pq(gx, gy), px = v[0] * ux, py = -v[1] * uy, n = Math.sqrt(px * px + py * py);
        if (!isFinite(n) || n < 1e-9) continue;
        H.line(g, ax.X(gx) - px / n * L, ax.Y(gy) - py / n * L, ax.X(gx) + px / n * L, ax.Y(gy) + py / n * L, '#9aa7c7', 1.3);
      }
      /* solution curve through the point */
      var half = S.ff === 'circ', ok = !(half && Math.abs(y0) < 1e-9);
      if (ok) {
        g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip(); g.strokeStyle = OR; g.lineWidth = 2.6;
        [1, -1].forEach(function (sg) { var p = fieldTrace(F, x0, y0, sg, half), k; g.beginPath(); for (k = 0; k < p.length; k++) { if (k) g.lineTo(ax.X(p[k][0]), ax.Y(p[k][1])); else g.moveTo(ax.X(p[k][0]), ax.Y(p[k][1])); } g.stroke(); });
        g.restore();
      }
      H.dot(g, ax.X(x0), ax.Y(y0), '#fff', 8); H.dot(g, ax.X(x0), ax.Y(y0), OR, 6);
      H.labIn(g, '(' + H.fx(x0, 1) + ', ' + H.fx(y0, 1) + ')', ax.X(x0) + 10, Math.max(ax.t + 12, ax.Y(y0) - 10), INK, 'left', 'bold 12px sans-serif', C.w);
      H.drag('field-cv', function (mx, my) {
        var A = fieldAx, G = FF[S.ff] || FF.x; if (!A) return;
        var x = G.w[0] + (mx - A.l) / (A.r - A.l) * (G.w[1] - G.w[0]), y = G.w[3] - (my - A.t) / (A.b - A.t) * (G.w[3] - G.w[2]);
        S.fx0 = Math.round(Math.max(G.w[0], Math.min(G.w[1], x)) * 10) / 10; S.fy0 = Math.round(Math.max(G.w[2], Math.min(G.w[3], y)) * 10) / 10;
        syncSlider('fx0'); syncSlider('fy0'); H.update();
      });
      /* working */
      var o = row('Equation:', H.tex('\\dfrac{dy}{dx} = ' + F.t) + ' &nbsp; Type: ' + H.rich(F.type) + '.');
      if (!ok) { out('field-out', o + row('Slope at the point:', H.rich(Math.abs(x0) < 1e-9 ? 'not defined at $(0,\\ 0)$: both $x$ and $y$ are zero, so the slope is $\\dfrac{0}{0}$ and no solution curve passes through the origin. Move the point.' : 'not defined at $(' + tn(x0) + ',\\ 0)$, because $y = 0$ makes the denominator zero. The tangent there is vertical. Move the point off the $x$-axis.'))); return; }
      var sl = F.pq(x0, y0), slope = sl[1] / sl[0], c = F.C(x0, y0);
      o += row('Slope at the point:', H.tex('\\left.\\dfrac{dy}{dx}\\right|_{(' + tn(x0) + ',\\,' + tn(y0) + ')} = ' + F.sub(x0, y0) + (F.sub(x0, y0) === tn(slope) ? '' : ' = ' + tn(slope))));
      o += row('General solution:', H.tex(F.gen));
      if (S.ff === 'log' && !isFinite(c)) o += row('Through the point:', H.rich('$y = 1$ makes $\\dfrac{dy}{dx} = 0$ everywhere, so the constant solution $y = 1$ passes through the point.'));
      else if (S.ff === 'log' && Math.abs(y0) < 1e-9) o += row('Through the point:', H.rich('$C = 0$, which gives the constant solution $y = 0$.'));
      else o += row('Put the point in:', H.tex(F.cw(x0, y0) + ' = ' + tn(c))) + row('Particular solution:', H.tex(F.part(c)));
      o += '<p class="oc-small" style="margin:8px 0 0">The curve is drawn by a numerical method (RK4) that only follows the slope marks. It agrees with the exact solution.' + (half ? ' For this equation the solution is the half of the circle on the same side of the x-axis as the point.' : '') + '</p>';
      out('field-out', o);
    }
  };
  /* ---- Lab 3: family of curves from the general solution ---- */
  var FAM = {
    line: { lbl: '$y = Cx$', gen: 'y = Cx', de: '\\dfrac{dy}{dx} = \\dfrac{y}{x}', c0: 1, cs: [-3, -2, -1, -0.5, 0, 0.5, 1, 2, 3], f: function (c) { return function (x) { return c * x; }; },
      mem: function (c) { return 'y = ' + cf(c, 'x'); }, C: function (x, y) { return y / x; }, cw: function (x, y) { return 'C = \\dfrac{y}{x} = \\dfrac{' + tn(y) + '}{' + tn(x) + '}'; },
      chk: function (x, y, c) { return '\\dfrac{dy}{dx} = C = ' + tn(c) + ',\\quad \\dfrac{y}{x} = \\dfrac{' + tn(y) + '}{' + tn(x) + '} = ' + tn(y / x); } },
    exp: { lbl: '$y = Ce^{x}$', gen: 'y = Ce^{x}', de: '\\dfrac{dy}{dx} = y', c0: 1, cs: [-3, -2, -1, -0.5, 0.5, 1, 2, 3], f: function (c) { return function (x) { return c * Math.exp(x); }; },
      mem: function (c) { return 'y = ' + cf(c, 'e^{x}'); }, C: function (x, y) { return y * Math.exp(-x); }, cw: function (x, y) { return 'C = y\\,e^{-x} = ' + tb(y) + '\\,e^{-' + tb(x) + '}'; },
      chk: function (x, y, c) { return '\\dfrac{dy}{dx} = Ce^{x} = ' + tn(c * Math.exp(x)) + ',\\quad y = ' + tn(y); } },
    circ: { lbl: '$x^2 + y^2 = C$', gen: 'x^2 + y^2 = C', de: '\\dfrac{dy}{dx} = -\\dfrac{x}{y}', c0: 4, cs: [1, 4, 9, 16],
      mem: function (c) { return 'x^2 + y^2 = ' + tn(c); }, C: function (x, y) { return x * x + y * y; }, cw: function (x, y) { return 'C = x^2 + y^2 = ' + tb(x) + '^2 + ' + tb(y) + '^2'; },
      chk: function (x, y) { return Math.abs(y) < 1e-9 ? '' : '2x + 2y\\dfrac{dy}{dx} = 0 \\Rightarrow \\dfrac{dy}{dx} = -\\dfrac{' + tn(x) + '}{' + tn(y) + '} = ' + tn(-x / y); } },
    par: { lbl: '$y = x^2 + C$', gen: 'y = x^2 + C', de: '\\dfrac{dy}{dx} = 2x', c0: 0, cs: [-4, -3, -2, -1, 0, 1, 2, 3], f: function (c) { return function (x) { return x * x + c; }; },
      mem: function (c) { return 'y = x^2 ' + (c < 0 ? '- ' : '+ ') + tn(Math.abs(c)); }, C: function (x, y) { return y - x * x; }, cw: function (x, y) { return 'C = y - x^2 = ' + tn(y) + ' - ' + tb(x) + '^2'; },
      chk: function (x) { return '\\dfrac{dy}{dx} = 2x = 2(' + tn(x) + ') = ' + tn(2 * x); } }
  };
  var famAx = null;
  function famDraw(C, ax, key, c, col, wd) {
    var g = C.g;
    if (key !== 'circ') { H.curve(C, ax, FAM[key].f(c), col, wd); return; }
    if (!(c > 0)) return;
    var r = Math.sqrt(c), rx = Math.abs(ax.X(r) - ax.X(0)), ry = Math.abs(ax.Y(r) - ax.Y(0));
    g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip(); g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); g.ellipse(ax.X(0), ax.Y(0), rx, ry, 0, 0, 2 * Math.PI); g.stroke(); g.restore();
  }
  SIM.family = {
    html: function () {
      if (!FAM[S.fam]) S.fam = 'line';
      var circ = S.fam === 'circ';
      if (S.fam !== S.famlast) { S.famc = FAM[S.fam].c0; S.famlast = S.fam; }
      return '<div class="oc-ctl">' + H.pills('fam', [['line', FAM.line.lbl], ['exp', FAM.exp.lbl], ['circ', FAM.circ.lbl], ['par', FAM.par.lbl]]) + '</div>' +
        H.slider('famc', 'constant $C$', circ ? 0.5 : -4, circ ? 16 : 4, circ ? 0.5 : 0.1) +
        '<p class="oc-small" style="margin:6px 0 2px">The orange point picks the particular solution. Drag it on the graph or use the sliders.</p>' +
        H.slider('fampx', 'point $x_1$', -3, 3, 0.1) + H.slider('fampy', 'point $y_1$', -3.5, 3.5, 0.1) + H.canvas('family-cv', 340) + '<div class="oc-out" id="family-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var key = FAM[S.fam] ? S.fam : 'line', F = FAM[key], C = H.ctx2d('family-cv'); if (!C) return;
      var g = C.g, xm = Math.max(3, Math.min(8, 4 * (C.w - 46) / (C.h - 34))), c = +S.famc || 0, x1 = Math.max(-3, Math.min(3, +S.fampx || 0)), y1 = Math.max(-3.5, Math.min(3.5, +S.fampy || 0));
      if (key === 'circ') c = Math.max(0.5, Math.min(16, c));
      var ax = H.axes(C, { xmin: -xm, xmax: xm, ymin: -4, ymax: 4, xl: 'x', yl: 'y' }); famAx = ax;
      F.cs.forEach(function (v) { famDraw(C, ax, key, v, '#c9d2e6', 1.2); });
      famDraw(C, ax, key, c, NAVY, 2.6);
      var cp = F.C(x1, y1), has = isFinite(cp) && !(key === 'circ' && cp < 1e-9);
      if (has) famDraw(C, ax, key, cp, OR, 2.4);
      H.dot(g, ax.X(x1), ax.Y(y1), '#fff', 8); H.dot(g, ax.X(x1), ax.Y(y1), OR, 6);
      H.labIn(g, '(' + H.fx(x1, 1) + ', ' + H.fx(y1, 1) + ')', ax.X(x1) + 10, Math.max(ax.t + 12, ax.Y(y1) - 10), INK, 'left', 'bold 12px sans-serif', C.w);
      H.labIn(g, 'navy: C = ' + H.fx(c, 2), ax.r - 6, ax.b - 22, NAVY, 'right', 'bold 12px sans-serif', C.w);
      H.labIn(g, has ? 'orange: C = ' + H.fx(cp, 2) : 'orange: no curve', ax.r - 6, ax.b - 7, OR, 'right', 'bold 12px sans-serif', C.w);
      H.drag('family-cv', function (mx, my) {
        var A = famAx; if (!A) return; var o = A.o;
        var x = o.xmin + (mx - A.l) / (A.r - A.l) * (o.xmax - o.xmin), y = o.ymax - (my - A.t) / (A.b - A.t) * (o.ymax - o.ymin);
        S.fampx = Math.round(Math.max(-3, Math.min(3, x)) * 10) / 10; S.fampy = Math.round(Math.max(-3.5, Math.min(3.5, y)) * 10) / 10;
        syncSlider('fampx'); syncSlider('fampy'); H.update();
      });
      var o = row('General solution (the family):', H.tex(F.gen) + ' &nbsp; one arbitrary constant, so the differential equation has order 1.');
      o += row('Its differential equation:', H.tex(F.de));
      o += row('Member for the slider value:', H.tex('C = ' + tn(c) + ':\\quad ' + F.mem(c)));
      var pt = '(' + tn(x1) + ',\\ ' + tn(y1) + ')';
      if (has) {
        o += row('Particular solution through ' + H.tex(pt) + ':', H.tex(F.cw(x1, y1) + ' = ' + tn(cp)));
        o += row('So:', H.tex(F.mem(cp)));
        var ck = F.chk(x1, y1, cp);
        o += ck ? row('Check the slope at the point:', H.tex(ck) + (key === 'line' || key === 'exp' ? ' &nbsp; The two agree.' : '')) : row('Check the slope at the point:', 'the tangent is vertical here, so the slope is not defined.');
      } else if (key === 'line' && Math.abs(y1) < 1e-9) o += row('Through ' + H.tex(pt) + ':', 'every line of the family passes through the origin, so the point does not fix ' + H.tex('C') + '.');
      else if (key === 'line') o += row('Through ' + H.tex(pt) + ':', 'no member passes through it. ' + H.tex('C = \\dfrac{y}{x}') + ' is not defined when ' + H.tex('x = 0') + '.');
      else o += row('Through ' + H.tex(pt) + ':', H.tex('C = 0') + ' gives only the origin itself, not a curve.');
      out('family-out', o);
    }
  };
  /* ---- Lab 4: growth, decay and Newton's cooling ---- */
  function tbig(x) { if (!isFinite(x)) return '\\text{not defined}'; if (Math.abs(x) < 1e6) return tn(x, 2); var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); return tn(m, 2) + ' \\times 10^{' + e + '}'; }
  SIM.growth = {
    html: function () {
      if (['grow', 'decay', 'cool'].indexOf(S.gmode) < 0) S.gmode = 'grow';
      var h = '<div class="oc-ctl">' + H.pills('gmode', [['grow', 'Growth'], ['decay', 'Decay'], ['cool', 'Newton’s cooling']]) + '</div>' + H.slider('gk', 'rate constant $k$', 0.05, 1, 0.05);
      h += S.gmode === 'cool' ? H.slider('gt0', 'initial temperature $T_0$ (°C)', 30, 100, 1) + H.slider('gts', 'room temperature $T_s$ (°C)', 0, 40, 1) : H.slider('gy0', 'initial value $y_0$', 10, 500, 10);
      return h + H.slider('gt', 'time $t$', 0, 20, 0.5) + H.canvas('growth-cv', 300) + '<div class="oc-out" id="growth-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var C = H.ctx2d('growth-cv'); if (!C) return;
      var g = C.g, k = Math.max(0.05, Math.min(1, +S.gk || 0.05)), t = Math.max(0, Math.min(20, +S.gt || 0)), mode = S.gmode, th = Math.log(2) / k, o = '', ax, f, yt;
      if (mode === 'cool') {
        var T0 = Math.max(30, Math.min(100, +S.gt0 || 30)), Ts = Math.max(0, Math.min(40, +S.gts || 0)), gap = T0 - Ts;
        f = function (x) { return Ts + gap * Math.exp(-k * x); }; yt = f(t);
        ax = H.axes(C, { xmin: 0, xmax: 20, ymin: 0, ymax: 110, xl: 't', yl: 'T (°C)' });
        H.line(g, ax.l, ax.Y(Ts), ax.r, ax.Y(Ts), GREEN, 1.4, [5, 4]); H.labIn(g, 'room: ' + H.fx(Ts, 0) + ' °C', ax.r - 4, ax.Y(Ts) - 5, GREEN, 'right', 'bold 11px sans-serif', C.w);
        H.curve(C, ax, f, NAVY, 2.6);
        if (gap !== 0 && th <= 20) { H.line(g, ax.X(th), ax.Y(f(th)), ax.X(th), ax.b, VIO, 1.2, [4, 4]); H.dot(g, ax.X(th), ax.Y(f(th)), VIO, 4); H.labIn(g, 'gap halves at t = ' + H.fx(th, 2), ax.X(th) + 6, ax.b - 6, VIO, 'left', '11px sans-serif', C.w); }
        o += row('Law:', H.tex('\\dfrac{dT}{dt} = -k(T - T_s) = -' + tn(k) + '(T - ' + tn(Ts) + ')'));
        o += row('Separate and integrate:', H.tex('\\dfrac{dT}{T - ' + tn(Ts) + '} = -' + tn(k) + '\\,dt \\Rightarrow \\log|T - ' + tn(Ts) + '| = -' + tn(k) + 't + C'));
        o += row('At ' + H.tex('t = 0,\\ T = ' + tn(T0)) + ':', H.tex('T - ' + tn(Ts) + ' = ' + tb(gap) + '\\,e^{-' + tn(k) + 't}'));
        o += row('Solved equation:', H.tex('T = ' + tn(Ts) + (gap < 0 ? ' - ' : ' + ') + tn(Math.abs(gap)) + '\\,e^{-' + tn(k) + 't}'));
        o += row('At ' + H.tex('t = ' + tn(t)) + ':', H.tex('T = ' + tn(Ts) + (gap < 0 ? ' - ' : ' + ') + tn(Math.abs(gap)) + '\\,e^{-' + tn(k * t) + '} = ' + tn(yt, 2) + '^\\circ\\text{C}'));
        o += gap === 0 ? row('Note:', 'the body is already at room temperature, so nothing changes.') : row('Time for the gap to halve:', H.tex('t = \\dfrac{\\log 2}{k} = \\dfrac{0.6931}{' + tn(k) + '} = ' + tn(th, 2)) + (gap < 0 ? ' &nbsp; The body is colder than the room, so it warms up by the same law.' : ''));
      } else {
        var y0 = Math.max(10, Math.min(500, +S.gy0 || 10)), sg = mode === 'decay' ? -1 : 1, ks = (sg < 0 ? '-' : '') + tn(k), top = sg > 0 ? y0 * Math.min(Math.exp(20 * k), 20) : y0 * 1.1;
        f = function (x) { return y0 * Math.exp(sg * k * x); }; yt = f(t);
        ax = H.axes(C, { xmin: 0, xmax: 20, ymin: 0, ymax: top, xl: 't', yl: 'y' });
        H.curve(C, ax, f, NAVY, 2.6);
        if (th <= 20) { H.line(g, ax.l, ax.Y(f(th)), ax.X(th), ax.Y(f(th)), VIO, 1.2, [4, 4]); H.line(g, ax.X(th), ax.Y(f(th)), ax.X(th), ax.b, VIO, 1.2, [4, 4]); H.dot(g, ax.X(th), ax.Y(f(th)), VIO, 4); H.labIn(g, (sg > 0 ? 'doubles at t = ' : 'halves at t = ') + H.fx(th, 2), ax.X(th) + 6, ax.b - 6, VIO, 'left', '11px sans-serif', C.w); }
        o += row('Law:', H.tex('\\dfrac{dy}{dt} = ' + ks + 'y') + (sg > 0 ? ' &nbsp; (rate of growth proportional to the amount)' : ' &nbsp; (rate of decay proportional to the amount)'));
        o += row('Separate and integrate:', H.tex('\\dfrac{dy}{y} = ' + ks + '\\,dt \\Rightarrow \\log y = ' + ks + 't + C'));
        o += row('At ' + H.tex('t = 0,\\ y = ' + tn(y0)) + ':', H.tex('C = \\log ' + tn(y0)));
        o += row('Solved equation:', H.tex('y = ' + tn(y0) + '\\,e^{' + ks + 't}'));
        o += row('At ' + H.tex('t = ' + tn(t)) + ':', H.tex('y = ' + tn(y0) + '\\,e^{' + tn(sg * k * t) + '} = ' + tbig(yt)));
        o += row(sg > 0 ? 'Time to double:' : 'Half-life:', H.tex((sg > 0 ? '2y_0 = y_0e^{kt}' : '\\dfrac{y_0}{2} = y_0e^{-kt}') + ' \\Rightarrow t = \\dfrac{\\log 2}{k} = \\dfrac{0.6931}{' + tn(k) + '} = ' + tn(th, 2)) + ' &nbsp; It does not depend on ' + H.tex('y_0') + '.');
      }
      if (ax.Y(yt) >= ax.t - 1) { H.dot(g, ax.X(t), ax.Y(yt), '#fff', 7); H.dot(g, ax.X(t), ax.Y(yt), OR, 5); }
      else H.labIn(g, 'value at t = ' + H.fx(t, 1) + ' is above the graph', ax.l + 8, ax.t + 26, OR, 'left', 'bold 11px sans-serif', C.w);
      out('growth-out', o);
    }
  };
  /* ---- Lab 5: linear equation solver ---- */
  var LQ = [
    { eq: '\\dfrac{dy}{dx} + 2y = e^{-x}', P: '2', Q: 'e^{-x}', ip: '\\int 2\\,dx = 2x', IF: 'e^{2x}', w: 'y\\,e^{2x} = \\int e^{-x}e^{2x}\\,dx + C = e^{x} + C', gen: 'y = e^{-x} + Ce^{-2x}', a: 0, b: 3, x0: 1,
      p: function (x) { return 2; }, q: function (x) { return Math.exp(-x); }, y: function (x, c) { return Math.exp(-x) + c * Math.exp(-2 * x); } },
    { eq: '\\dfrac{dy}{dx} + \\dfrac{y}{x} = x^2', P: '\\dfrac{1}{x}', Q: 'x^2', ip: '\\int \\dfrac{dx}{x} = \\log x', IF: 'e^{\\log x} = x', w: 'xy = \\int x^2\\cdot x\\,dx + C = \\dfrac{x^4}{4} + C', gen: 'y = \\dfrac{x^3}{4} + \\dfrac{C}{x}', a: 0.4, b: 3, x0: 1, pos: 1,
      p: function (x) { return 1 / x; }, q: function (x) { return x * x; }, y: function (x, c) { return x * x * x / 4 + c / x; } },
    { eq: '\\dfrac{dy}{dx} - \\dfrac{y}{x} = x', P: '-\\dfrac{1}{x}', Q: 'x', ip: '-\\int \\dfrac{dx}{x} = -\\log x', IF: 'e^{-\\log x} = \\dfrac{1}{x}', w: '\\dfrac{y}{x} = \\int x\\cdot\\dfrac{1}{x}\\,dx + C = x + C', gen: 'y = x^2 + Cx', a: 0.4, b: 3, x0: 1, pos: 1,
      p: function (x) { return -1 / x; }, q: function (x) { return x; }, y: function (x, c) { return x * x + c * x; } },
    { eq: '\\dfrac{dy}{dx} + \\dfrac{2y}{x} = \\dfrac{1}{x^2}', P: '\\dfrac{2}{x}', Q: '\\dfrac{1}{x^2}', ip: '\\int \\dfrac{2\\,dx}{x} = 2\\log x', IF: 'e^{2\\log x} = x^2', w: 'x^2y = \\int \\dfrac{1}{x^2}\\cdot x^2\\,dx + C = x + C', gen: 'y = \\dfrac{1}{x} + \\dfrac{C}{x^2}', a: 0.4, b: 3, x0: 1, pos: 1,
      p: function (x) { return 2 / x; }, q: function (x) { return 1 / (x * x); }, y: function (x, c) { return 1 / x + c / (x * x); } },
    { eq: '\\dfrac{dy}{dx} + y\\tan x = \\sec x', P: '\\tan x', Q: '\\sec x', ip: '\\int \\tan x\\,dx = \\log\\sec x', IF: 'e^{\\log\\sec x} = \\sec x', w: 'y\\sec x = \\int \\sec^2 x\\,dx + C = \\tan x + C', gen: 'y = \\sin x + C\\cos x', a: 0, b: 1.4, x0: 0.8, trig: 1,
      p: function (x) { return Math.tan(x); }, q: function (x) { return 1 / Math.cos(x); }, y: function (x, c) { return Math.sin(x) + c * Math.cos(x); } },
    { eq: '\\dfrac{dy}{dx} + 2xy = 2x', P: '2x', Q: '2x', ip: '\\int 2x\\,dx = x^2', IF: 'e^{x^2}', w: 'y\\,e^{x^2} = \\int 2x\\,e^{x^2}\\,dx + C = e^{x^2} + C', gen: 'y = 1 + Ce^{-x^2}', a: 0, b: 3, x0: 1,
      p: function (x) { return 2 * x; }, q: function (x) { return 2 * x; }, y: function (x, c) { return 1 + c * Math.exp(-x * x); } }
  ];
  SIM.linear = {
    html: function () {
      var i = Math.max(0, Math.min(LQ.length - 1, Math.round(S.lq) || 0)), L = LQ[i]; S.lq = i;
      if (S.lq !== S.lqlast) { S.lx = L.x0; S.lqlast = S.lq; }
      return '<div class="oc-ctl">' + H.pills('lq', LQ.map(function (q, n) { return [n, '$' + q.eq + '$']; })) + '</div>' +
        H.slider('lc', 'constant $C$', -3, 3, 0.1) + H.slider('lx', 'check at $x$', L.a === 0 ? 0 : L.a, L.b, 0.1) + H.canvas('linear-cv', 260) + '<div class="oc-out" id="linear-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var L = LQ[Math.max(0, Math.min(LQ.length - 1, Math.round(S.lq) || 0))], C = H.ctx2d('linear-cv'); if (!C) return;
      var g = C.g, c = Math.max(-3, Math.min(3, +S.lc || 0)), x = Math.max(L.a, Math.min(L.b, isFinite(+S.lx) ? +S.lx : L.x0)), f = function (t) { return L.y(t, c); }, i, lo = Infinity, hi = -Infinity, v;
      for (i = 0; i <= 60; i++) { v = f(L.a + (L.b - L.a) * i / 60); if (isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }
      if (!isFinite(lo)) { lo = -1; hi = 1; } lo = Math.max(-10, Math.min(0, lo)); hi = Math.min(10, Math.max(1, hi)); var pad = (hi - lo) * 0.08;
      var ax = H.axes(C, { xmin: L.pos ? 0 : L.a, xmax: L.b, ymin: lo - pad, ymax: hi + pad, xl: 'x', yl: 'y' });
      H.curve(C, ax, f, NAVY, 2.6, L.a, L.b);
      var yv = f(x), h = 1e-4, dy = (f(x + h) - f(x - h)) / (2 * h), Pv = L.p(x), Qv = L.q(x), lhs = dy + Pv * yv;
      if (isFinite(yv) && yv >= lo - pad && yv <= hi + pad) { H.dot(g, ax.X(x), ax.Y(yv), '#fff', 7); H.dot(g, ax.X(x), ax.Y(yv), OR, 5); }
      H.labIn(g, 'solution curve for C = ' + H.fx(c, 1), ax.r - 6, ax.t + 14, NAVY, 'right', 'bold 12px sans-serif', C.w);
      var o = row('Equation:', H.tex(L.eq) + (L.pos ? ' &nbsp; (' + H.tex('x > 0') + ')' : L.trig ? ' &nbsp; (' + H.tex('0 \\le x < \\dfrac{\\pi}{2}') + ')' : ''));
      o += row('Compare with ' + H.tex('\\dfrac{dy}{dx} + Py = Q') + ':', H.tex('P = ' + L.P + ',\\quad Q = ' + L.Q));
      o += row('Integrating factor:', H.tex(L.ip + ',\\quad \\text{I.F.} = ' + L.IF));
      o += row('Solution ' + H.tex('y\\cdot\\text{I.F.} = \\int Q\\cdot\\text{I.F.}\\,dx + C') + ':', H.tex(L.w));
      o += row('General solution:', H.tex(L.gen));
      o += '<p style="margin:10px 0 4px"><b>Numerical check at ' + H.tex('x = ' + tn(x) + ',\\ C = ' + tn(c)) + '</b></p>';
      if (![yv, dy, Pv, Qv, lhs].every(isFinite)) o += '<p style="margin:4px 0">The solution is not defined at this point. Move the slider.</p>';
      else {
        o += row('Values:', H.tex('y = ' + tn(yv, 4) + ',\\quad \\dfrac{dy}{dx} = ' + tn(dy, 4) + ',\\quad P = ' + tn(Pv, 4)));
        o += row('L.H.S.:', H.tex('\\dfrac{dy}{dx} + Py = ' + tn(dy, 4) + ' + ' + '(' + tn(Pv, 4) + ')(' + tn(yv, 4) + ') = ' + tn(lhs, 4)));
        o += row('R.H.S.:', H.tex('Q = ' + tn(Qv, 4)) + ' &nbsp; <b style="color:' + (Math.abs(lhs - Qv) < 5e-4 ? GREEN + '">L.H.S. = R.H.S., so the solution satisfies the equation.' : RED + '">The two sides differ.') + '</b>');
        o += '<p class="oc-small" style="margin:8px 0 0">The check works for every value of the constant. That is what makes it the general solution.</p>';
      }
      out('linear-out', o);
    }
  };
  /*SIM_MORE*/

  var START = {
    lead: 'Differential Equations is part of the Calculus unit, the largest unit of the CBSE paper, and it usually brings one 1-mark question and one 3 or 5-mark solution. The whole chapter hangs on one idea: recognise the type of the equation (variables separable, homogeneous or linear) and then follow the fixed method for that type.',
    steps: [
      ['Order and degree.', 'Learn to read them in ten seconds, including the cases where the degree is not defined.'],
      ['General and particular solutions.', 'Practise verifying that a given function satisfies an equation. It is pure differentiation.'],
      ['Variables separable.', 'Get $y$ and $dy$ on one side, $x$ and $dx$ on the other, and integrate. Revise the integrals of Chapter 7 alongside.'],
      ['Word problems.', 'Growth, decay and Newton’s law of cooling are all $\\dfrac{dy}{dt} = ky$ in disguise.'],
      ['Homogeneous equations.', 'Test with $F(\\lambda x, \\lambda y) = F(x, y)$, put $y = vx$ and the equation becomes separable in $v$ and $x$.'],
      ['Linear equations.', 'Write the standard form, read $P$ and $Q$, find the integrating factor and use the solution formula.'],
      ['Mixed practice.', 'Take 20 equations and only name the type of each. Then solve them under time.']
    ],
    note: 'The CBSE 2025-26 syllabus names: definition, order and degree, general and particular solutions of a differential equation, solution by the method of separation of variables, solutions of homogeneous differential equations of first order and first degree, and solutions of linear differential equations of the type $\\dfrac{dy}{dx} + py = q$ and $\\dfrac{dx}{dy} + px = q$. Removed in the rationalised book: formation of a differential equation whose general solution is given.',
    facts: [
      ['\\text{order} = \\text{highest derivative}', 'Degree is its power, when the equation is a polynomial in derivatives'],
      ['\\dfrac{dy}{h(y)} = g(x)\\,dx', 'Variables separable: split, then integrate both sides'],
      ['y = vx \\Rightarrow \\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}', 'The substitution for a homogeneous equation'],
      ['\\text{I.F.} = e^{\\int P\\,dx}', 'Integrating factor of $\\dfrac{dy}{dx} + Py = Q$'],
      ['y\\cdot\\text{I.F.} = \\int Q\\cdot\\text{I.F.}\\,dx + C', 'Solution of the linear equation'],
      ['\\dfrac{dy}{dt} = ky \\Rightarrow y = y_0e^{kt}', 'Growth for $k > 0$, decay for $k < 0$']
    ],
    board: ['One short and one long question', 'A 1-mark MCQ on order, degree, the integrating factor or the number of constants, and a 3 or 5-mark question asking for the general or particular solution of a separable, homogeneous or linear equation, often with an internal choice.'],
    jee: 'JEE Main sets linear and separable equations with an initial condition and asks for the value of $y$ at a second point. Equations reducible to these forms by a substitution also appear.'
  };

  var SIMS = [
    { id: 'ordeg', icon: '🧩', title: 'Order and degree identifier', desc: 'Pick an equation, decide its order and degree, then reveal the answer and the reason.' },
    { id: 'field', icon: '🧭', title: 'Slope field and solution curves', desc: 'Choose $\\dfrac{dy}{dx} = f(x, y)$, drag the starting point and watch the solution curve follow the slope marks.' },
    { id: 'family', icon: '🌈', title: 'Family of curves from the general solution', desc: 'Slide the constant $C$ to move through the family, or drag a point to pick the particular solution through it.' },
    { id: 'growth', icon: '📈', title: 'Growth, decay and Newton’s cooling', desc: 'Change the rate constant and the initial value and read the solved equation with its doubling time or half-life.' },
    { id: 'linear', icon: '🧮', title: 'Linear equation solver', desc: 'Pick an equation $\\dfrac{dy}{dx} + Py = Q$ and see $P$, $Q$, the integrating factor, the general solution and a numerical check.' }
  ];

  var SHEET = [
    { title: 'Which method? Identify the type first', head: ['Type', 'How to recognise it', 'Method'],
      rows: [
        ['Variables separable', '$\\dfrac{dy}{dx} = g(x)\\,h(y)$, a product of a function of $x$ and a function of $y$', 'Separate, integrate both sides, add $C$'],
        ['Homogeneous', '$\\dfrac{dy}{dx} = g\\left(\\dfrac{y}{x}\\right)$, every term of the same degree', 'Put $y = vx$, then separate $v$ and $x$'],
        ['Homogeneous in $\\dfrac{x}{y}$', '$\\dfrac{dx}{dy} = h\\left(\\dfrac{x}{y}\\right)$', 'Put $x = vy$, then separate $v$ and $y$'],
        ['Linear in $y$', '$\\dfrac{dy}{dx} + Py = Q$, with $P$, $Q$ functions of $x$', 'I.F. $= e^{\\int P\\,dx}$, then $y\\cdot\\text{I.F.} = \\int Q\\cdot\\text{I.F.}\\,dx + C$'],
        ['Linear in $x$', '$\\dfrac{dx}{dy} + P_1x = Q_1$, with $P_1$, $Q_1$ functions of $y$', 'I.F. $= e^{\\int P_1\\,dy}$, then $x\\cdot\\text{I.F.} = \\int Q_1\\cdot\\text{I.F.}\\,dy + C$']
      ], note: 'Test in this order: separable, then homogeneous, then linear.' },
    { title: 'Integrating factors that come up again and again', head: ['$P$', '$\\int P\\,dx$', 'I.F.'],
      rows: [
        ['$k$ (constant)', '$kx$', '$e^{kx}$'],
        ['$\\dfrac{1}{x}$', '$\\log x$', '$x$'],
        ['$-\\dfrac{1}{x}$', '$-\\log x$', '$\\dfrac{1}{x}$'],
        ['$\\dfrac{n}{x}$', '$n\\log x$', '$x^{n}$'],
        ['$\\tan x$', '$\\log\\sec x$', '$\\sec x$'],
        ['$\\cot x$', '$\\log\\sin x$', '$\\sin x$'],
        ['$2x$', '$x^2$', '$e^{x^2}$'],
        ['$\\dfrac{2x}{1 + x^2}$', '$\\log(1 + x^2)$', '$1 + x^2$'],
        ['$\\dfrac{1}{x\\log x}$', '$\\log(\\log x)$', '$\\log x$']
      ], note: 'Taken on an interval where each logarithm is defined (for example $x > 0$ for $\\log x$, $x > 1$ for $\\log(\\log x)$, $0 < x < \\dfrac{\\pi}{2}$ for the trigonometric rows).' },
    { title: 'Order and degree at a glance', head: ['Equation', 'Order', 'Degree'],
      rows: [
        ['$\\dfrac{dy}{dx} = e^{x}$', '1', '1'],
        ['$\\left(\\dfrac{dy}{dx}\\right)^{2} + y = x$', '1', '2'],
        ['$\\dfrac{d^2y}{dx^2} + y = 0$', '2', '1'],
        ['$\\left(\\dfrac{d^3y}{dx^3}\\right)^{2} + \\left(\\dfrac{dy}{dx}\\right)^{5} = 0$', '3', '2'],
        ['$\\dfrac{d^2y}{dx^2} = \\cos\\left(\\dfrac{dy}{dx}\\right)$', '2', 'not defined']
      ] }
  ];
  var EXAM = {
    lead: 'Marks in this chapter come from naming the type correctly in the first line and then writing the fixed steps of that method without skipping any.',
    memory: [
      'The definitions of order and degree, and when the degree is not defined.',
      'The three types and their tests: $g(x)h(y)$, a function of $\\dfrac{y}{x}$, and $\\dfrac{dy}{dx} + Py = Q$.',
      'The substitution $y = vx$ with $\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}$, and $x = vy$ with $\\dfrac{dx}{dy} = v + y\\dfrac{dv}{dy}$.',
      'The integrating factor $e^{\\int P\\,dx}$ and the solution $y\\cdot\\text{I.F.} = \\int Q\\cdot\\text{I.F.}\\,dx + C$.',
      'The growth law $\\dfrac{dy}{dt} = ky$, its solution $y = y_0e^{kt}$ and Newton’s law of cooling.',
      'The standard integrals of Chapter 7, above all $\\int\\dfrac{dx}{x}$, $\\int\\dfrac{dx}{1 + x^2}$, $\\int\\tan x\\,dx$ and integration by parts.'
    ],
    board: [
      'Name the type in words: "This is a homogeneous differential equation" or "This is linear, of the form $\\dfrac{dy}{dx} + Py = Q$".',
      'For a homogeneous equation show the test $F(\\lambda x, \\lambda y) = F(x, y)$ if the question says "show that".',
      'For a linear equation write $P$, $Q$ and the I.F. on separate lines. Each carries a step mark.',
      'Write the constant $C$ at the integration step and find its value only after the general solution is complete.',
      'End with the solution in $x$ and $y$, with no $v$ and, for a particular solution, no $C$.',
      'In word problems define the variables, state the law as an equation and give the final answer with units.'
    ],
    jee: [
      'Decide the type in a few seconds. Linear with a condition is the most frequent.',
      'Check whether $\\dfrac{dx}{dy}$ makes the equation linear when $y$ appears in a power or a function.',
      'Look for exact groupings such as $x\\,dy + y\\,dx = d(xy)$. This is beyond CBSE but saves time.',
      'Substitute the condition as early as the general solution allows and carry numbers, not symbols.',
      'Verify an option by differentiating it when solving looks long.'
    ],
    plan: [
      ['Days 1 and 2', 'Order and degree, verification of solutions, and 15 variables-separable equations with conditions. Revise the integrals you get stuck on.'],
      ['Days 3 and 4', 'Homogeneous equations: 10 problems with $y = vx$ and 3 with $x = vy$. Write the test every time.'],
      ['Days 5 and 6', 'Linear equations: 12 problems, including 4 of the $\\dfrac{dx}{dy}$ type. Learn the table of integrating factors.'],
      ['Day 7', 'Word problems on growth, decay and cooling, then a mixed set of 20 equations where you first only name the type. Finish with the sample-paper questions in the Past papers tab.']
    ]
  };

  M12start({ id: 'ch9', n: 9, title: 'Differential Equations', start: START, T: T, SIMS: SIMS,
    S: { odq: 0, odshow: 0, ff: 'x', fx0: 0, fy0: 1, fam: 'line', famc: 1, fampx: 1, fampy: 2, gmode: 'grow', gk: 0.2, gy0: 100, gts: 25, gt0: 80, gt: 5, lq: 0, lc: 1, lx: 1 },
    SIM: SIM, sheet: SHEET, exam: EXAM });
})();
