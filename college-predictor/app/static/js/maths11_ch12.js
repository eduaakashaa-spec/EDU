/* Maths Studio (Class 11): Chapter 12, Limits and Derivatives. Content and labs; the page is drawn by maths11_core.js. */
(function () {
  'use strict';
  var H = window.M11H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  var SIM = {}, T = [];
  /* KaTeX keeps a 1px absolutely positioned MathML copy of each formula. Inside a wide table in an .oc-scroll box those copies escape the box
     (its containing block is outside it) and make the whole page scroll sideways on phones. Making the scroll box the containing block keeps them inside.
     The shared fix belongs in organic_guide.css (.oc .oc-scroll{position:relative}); this line is harmless once that is there. */
  (function () { var st = document.createElement('style'); st.textContent = '.oc .oc-scroll{position:relative}'; document.head.appendChild(st); })();

  /* ---------- small helpers ---------- */
  /* a number for TeX (hyphen minus, no -0) */
  function n(v, d) { if (!isFinite(v)) return '\\text{not defined}'; var r = +v.toFixed(d == null ? 3 : d); if (r === 0) r = 0; return String(r); }
  function np(v, d) { var s = n(v, d); return s.charAt(0) === '-' ? '(' + s + ')' : s; }
  /* a value for a table of values: 9 significant figures, powers of ten for huge values, plain text with a true minus sign */
  function sig(v) {
    if (!isFinite(v)) return 'not defined';
    if (Math.abs(v) >= 1e7) { var e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e); return (String(+m.toFixed(3)) + ' × 10^' + e).replace('-', '−'); }
    var r = +v.toPrecision(9); if (Math.abs(r) < 1e-12) r = 0; return String(r).replace('-', '−');
  }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function out(id, html) { var o = H.$('#' + id); if (o) o.innerHTML = html; }
  function row(label, body) { return '<p style="margin:4px 0">' + (label ? '<b>' + label + '</b> ' : '') + body + '</p>'; }
  function clip(C, ax, fn) { var g = C.g; g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip(); fn(g); g.restore(); }
  function ring(g, x, y, col) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 5, 0, 7); g.stroke(); }
  function tag(C, ax, text, col) { var g = C.g; g.font = 'bold 12px sans-serif'; var w = Math.min(g.measureText(text).width, ax.r - ax.l - 12), x = ax.r - 6 - w; g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(x - 5, ax.t + 1, w + 10, 18); g.fillStyle = col; g.textAlign = 'left'; g.fillText(text, x, ax.t + 14, w); }
  function tbl(head, rows) { return '<div class="oc-scroll" style="margin:8px 0"><table class="oc-tbl" style="font:500 13px \'JetBrains Mono\',monospace"><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }
  /* a y-window that fits f on [a, b], clipped to [lo, hi] */
  function fit(f, a, b, lo, hi) {
    var mn = Infinity, mx = -Infinity, i, v;
    for (i = 0; i <= 120; i++) { v = f(a + (b - a) * i / 120); if (isFinite(v) && v > lo && v < hi) { mn = Math.min(mn, v); mx = Math.max(mx, v); } }
    if (!isFinite(mn)) { mn = -1; mx = 1; } if (mx - mn < 1) { mn -= 0.5; mx += 0.5; } var p = (mx - mn) * 0.12; return [mn - p, mx + p];
  }

  /* ---------- topics ---------- */
  T.push({
    id: 'idea', icon: '🎯', name: 'The idea of a limit: left and right hand limits',
    idea: '$\\lim_{x\\to a}f(x)=L$ means: as $x$ comes closer and closer to $a$, from both sides but never equal to $a$, the values $f(x)$ come as close to $L$ as we like. What happens <i>at</i> $a$ plays no part: $f(a)$ may be different from $L$, or not defined at all. Coming from values less than $a$ gives the left hand limit (LHL), from values greater than $a$ the right hand limit (RHL). The limit exists only when both exist and are equal. A table of values on both sides is the quickest way to guess a limit; algebra then proves it.',
    f: [
      ['\\lim_{x\\to a}f(x)=L', '$f(x)$ approaches $L$ as $x$ approaches $a$, with $x\\ne a$.'],
      ['\\lim_{x\\to a^-}f(x)=\\lim_{h\\to 0}f(a-h)', 'Left hand limit, with $h>0$: values of $x$ just less than $a$.'],
      ['\\lim_{x\\to a^+}f(x)=\\lim_{h\\to 0}f(a+h)', 'Right hand limit, with $h>0$: values of $x$ just greater than $a$.'],
      ['\\text{LHL}=\\text{RHL}=L\\iff \\lim_{x\\to a}f(x)=L', 'The limit exists only when the two one-sided limits are equal.'],
      ['\\dfrac{0}{0}\\ \\text{is not a number}', 'Getting $\\dfrac{0}{0}$ on substituting means “more work needed”, not “no limit”.']
    ],
    ex: [
      { tag: 'Class 11 exam, 2 marks', q: 'Find the left and right hand limits of $f(x)=\\dfrac{|x|}{x}$ at $x=0$. Does $\\lim_{x\\to 0}f(x)$ exist?',
        steps: ['For $x<0$, $|x|=-x$, so $f(x)=\\dfrac{-x}{x}=-1$. Hence LHL $=-1$.', 'For $x>0$, $|x|=x$, so $f(x)=1$. Hence RHL $=1$.', 'LHL $\\ne$ RHL.'],
        ans: 'LHL $=-1$, RHL $=1$, so $\\lim_{x\\to 0}f(x)$ does not exist.' },
      { tag: 'Class 11 exam, 3 marks', q: 'Let $f(x)=\\begin{cases} 2x+3, & x\\le 0 \\\\ 3(x+1), & x>0 \\end{cases}$. Find $\\lim_{x\\to 0}f(x)$ and $\\lim_{x\\to 1}f(x)$.',
        steps: ['At $0$: LHL $=\\lim_{x\\to 0^-}(2x+3)=3$ and RHL $=\\lim_{x\\to 0^+}3(x+1)=3$.', 'They are equal, so $\\lim_{x\\to 0}f(x)=3$.', 'Near $x=1$ (on both sides) only the second piece applies: $\\lim_{x\\to 1}3(x+1)=6$.'],
        ans: '$\\lim_{x\\to 0}f(x)=3$ and $\\lim_{x\\to 1}f(x)=6$.' },
      { tag: 'Class 11 exam, 3 marks', q: 'Find $k$ so that $\\lim_{x\\to 2}f(x)$ exists, where $f(x)=kx+1$ for $x<2$ and $f(x)=x^2-1$ for $x\\ge 2$.',
        steps: ['LHL $=\\lim_{x\\to 2^-}(kx+1)=2k+1$', 'RHL $=\\lim_{x\\to 2^+}(x^2-1)=3$', 'For the limit to exist, $2k+1=3$, so $k=1$.'],
        ans: '$k=1$, and then the limit is $3$.' }
    ],
    rules: [
      ['The value $f(a)$ does not decide the limit.', 'For polynomials and the usual functions at points of their domain, the limit does equal the value, which is why substitution works there.'],
      ['A limit exists only when LHL $=$ RHL.', 'If the function is defined on one side only, as $\\sqrt{x}$ near $0$, only that one-sided limit can be asked for.'],
      ['A table of values suggests the limit; it does not prove it.', 'In a written answer, use algebra or a standard result. A table is only a check.']
    ],
    hooks: [
      ['Approach, never arrive.', '$x\\to a$ means $x$ gets close to $a$ but is never equal to $a$.'],
      ['Two roads to one village.', 'LHL and RHL are two roads to the same point. The limit exists only when both roads lead to the same value.']
    ],
    mist: ['Saying “the limit does not exist” because $f(a)$ is not defined, as for $\\dfrac{x^2-4}{x-2}$ at $2$. The limit is $4$.', 'Using the same piece of a piecewise function for both sides of the joining point.', 'Writing $\\dfrac{0}{0}=1$ or $\\dfrac{0}{0}=0$. It is indeterminate: the expression must be simplified first.'],
    board: 'Short questions on left and right hand limits of piecewise and modulus functions, and “find $k$ so that the limit exists”.',
    jee: 'One-sided limits of functions built from $[x]$, $\\{x\\}$, $|x|$ and $\\dfrac{1}{x}$, and conditions on constants for a limit to exist.',
    sim: 'table'
  });
  T.push({
    id: 'alg', icon: '➗', name: 'Algebra of limits: polynomials and rational functions',
    idea: 'Limits behave well with arithmetic: the limit of a sum, difference, product or quotient is the sum, difference, product or quotient of the limits, provided those limits exist (and the limit in the denominator is not zero). So for a polynomial the limit is just its value. For a rational function, substitute first. If you get a number, that is the limit. If you get $\\dfrac{0}{0}$, the numerator and denominator share a factor $(x-a)$: factorise and cancel, rationalise a root, or use the standard result for $\\dfrac{x^n-a^n}{x-a}$.',
    f: [
      ['\\lim(f\\pm g)=\\lim f\\pm\\lim g', 'When both limits exist.'],
      ['\\lim(f\\,g)=\\lim f\\cdot\\lim g,\\quad \\lim\\dfrac{f}{g}=\\dfrac{\\lim f}{\\lim g}', 'The quotient rule needs $\\lim g\\ne 0$.'],
      ['\\lim_{x\\to a}p(x)=p(a)', 'For any polynomial $p$.'],
      ['\\lim_{x\\to a}\\dfrac{p(x)}{q(x)}=\\dfrac{p(a)}{q(a)}', 'For a rational function, when $q(a)\\ne 0$.'],
      ['\\lim_{x\\to a}\\dfrac{x^n-a^n}{x-a}=n\\,a^{n-1}', 'For every positive integer $n$; also for rational $n$ when $a>0$.']
    ],
    ex: [
      { tag: 'Class 11 exam, 2 marks', q: 'Evaluate $\\lim_{x\\to 2}\\dfrac{x^3-8}{x^2-4}$.',
        steps: ['Substituting $x=2$ gives $\\dfrac{0}{0}$.', 'Factorise: $\\dfrac{(x-2)(x^2+2x+4)}{(x-2)(x+2)}$', 'Cancel $(x-2)$, which is not zero because $x\\ne 2$: $\\dfrac{x^2+2x+4}{x+2}$', 'Substitute: $\\dfrac{4+4+4}{4}=3$'],
        ans: '$3$' },
      { tag: 'Class 11 exam, 2 marks', q: 'Evaluate $\\lim_{x\\to 1}\\dfrac{x^{15}-1}{x^{10}-1}$.',
        steps: ['Divide the numerator and denominator by $x-1$: $\\dfrac{\\dfrac{x^{15}-1}{x-1}}{\\dfrac{x^{10}-1}{x-1}}$', 'Use $\\lim_{x\\to a}\\dfrac{x^n-a^n}{x-a}=na^{n-1}$ with $a=1$: the numerator tends to $15$ and the denominator to $10$.', 'Limit $=\\dfrac{15}{10}$'],
        ans: '$\\dfrac{3}{2}$' },
      { tag: 'Class 11 exam, 3 marks', q: 'Evaluate $\\lim_{x\\to 0}\\dfrac{\\sqrt{1+x}-1}{x}$.',
        steps: ['Substituting gives $\\dfrac{0}{0}$.', 'Multiply the numerator and denominator by $\\sqrt{1+x}+1$: $\\dfrac{(1+x)-1}{x(\\sqrt{1+x}+1)}=\\dfrac{x}{x(\\sqrt{1+x}+1)}$', 'Cancel $x$: $\\dfrac{1}{\\sqrt{1+x}+1}$', 'Substitute: $\\dfrac{1}{1+1}$'],
        ans: '$\\dfrac{1}{2}$' }
    ],
    rules: [
      ['Substitute first.', '$\\dfrac{0}{0}$ means simplify further. A non-zero number over $0$ means the limit is not a real number.'],
      ['Cancelling $(x-a)$ is allowed while finding the limit.', 'It works because $x\\ne a$ as $x\\to a$. It would not be allowed at $x=a$ itself.'],
      ['A root in a $\\dfrac{0}{0}$ form: multiply by the conjugate.', 'Multiply the numerator and the denominator, not just one of them.']
    ],
    hooks: [
      ['$\\dfrac{0}{0}$ is a signal, not an answer.', 'It tells you a common factor is hiding. Find it and cancel it.'],
      ['$n\\,a^{n-1}$ looks like a derivative.', 'It is the derivative of $x^n$ at $x=a$, which you will meet later in this chapter.']
    ],
    mist: ['Writing $\\lim_{x\\to a}\\dfrac{x^n-a^n}{x-a}=n\\,a^{n}$. The power drops by one.', 'Multiplying only the numerator by the conjugate.', 'Applying the quotient rule for limits when the denominator tends to $0$.'],
    board: 'Short questions evaluating limits of polynomials and rational functions by substitution, factorising, rationalising or the $\\dfrac{x^n-a^n}{x-a}$ result.',
    jee: 'Limits that need two steps (rationalise, then factorise), limits at infinity found by dividing by the highest power of $x$, and the $\\dfrac{x^n-a^n}{x-a}$ result with fractional $n$.',
    sim: 'method', sim2: 'table'
  });
  T.push({
    id: 'trig', icon: '📐', name: 'Limits of trigonometric functions',
    idea: 'The key result is $\\lim_{x\\to 0}\\dfrac{\\sin x}{x}=1$, with $x$ in radians. It is proved by comparing areas in a unit circle: for a small positive angle $x$, the triangle inside the sector has area $\\dfrac{1}{2}\\sin x$, the sector has area $\\dfrac{x}{2}$ and the outer triangle has area $\\dfrac{1}{2}\\tan x$. This gives $\\cos x<\\dfrac{\\sin x}{x}<1$, and since $\\cos x\\to 1$, the ratio is squeezed to $1$ (the sandwich theorem). Every other trigonometric limit is reduced to this one.',
    f: [
      ['g\\le f\\le h,\\ \\lim g=\\lim h=L\\Rightarrow \\lim f=L', 'Sandwich (squeeze) theorem.'],
      ['\\cos x<\\dfrac{\\sin x}{x}<1', 'For $0<|x|<\\dfrac{\\pi}{2}$, from the areas of two triangles and a sector.'],
      ['\\lim_{x\\to 0}\\dfrac{\\sin x}{x}=1', '$x$ in radians. Also $\\lim_{x\\to 0}\\dfrac{\\tan x}{x}=1$.'],
      ['\\lim_{x\\to 0}\\dfrac{1-\\cos x}{x}=0', 'Write $1-\\cos x=2\\sin^2\\dfrac{x}{2}$.'],
      ['\\lim_{x\\to 0}\\dfrac{\\sin ax}{bx}=\\dfrac{a}{b}', 'Make the angle and the denominator match, then use the standard limit.']
    ],
    ex: [
      { tag: 'Class 11 exam, 2 marks', q: 'Evaluate $\\lim_{x\\to 0}\\dfrac{\\sin 4x}{\\sin 2x}$.',
        steps: ['Write $\\dfrac{\\sin 4x}{\\sin 2x}=\\dfrac{\\sin 4x}{4x}\\cdot\\dfrac{2x}{\\sin 2x}\\cdot\\dfrac{4x}{2x}$', 'As $x\\to 0$, $4x\\to 0$ and $2x\\to 0$, so the first two factors tend to $1$.', 'The last factor is $2$.'],
        ans: '$2$' },
      { tag: 'Class 11 exam, 2 marks', q: 'Evaluate $\\lim_{x\\to 0}\\dfrac{1-\\cos 2x}{x^2}$.',
        steps: ['$1-\\cos 2x=2\\sin^2 x$', '$\\dfrac{2\\sin^2 x}{x^2}=2\\left(\\dfrac{\\sin x}{x}\\right)^2$', 'As $x\\to 0$ this tends to $2\\cdot 1^2$'],
        ans: '$2$' },
      { tag: 'Class 11 exam, 3 marks', q: 'Evaluate $\\lim_{x\\to 0}(\\operatorname{cosec} x-\\cot x)$.',
        steps: ['$\\operatorname{cosec} x-\\cot x=\\dfrac{1-\\cos x}{\\sin x}$', '$=\\dfrac{2\\sin^2\\frac{x}{2}}{2\\sin\\frac{x}{2}\\cos\\frac{x}{2}}=\\tan\\dfrac{x}{2}$', 'As $x\\to 0$, $\\tan\\dfrac{x}{2}\\to 0$'],
        ans: '$0$' }
    ],
    rules: [
      ['$\\dfrac{\\sin \\theta}{\\theta}\\to 1$ when the angle $\\theta\\to 0$ and is in radians.', 'With degrees, $\\dfrac{\\sin x^\\circ}{x}\\to\\dfrac{\\pi}{180}$. And as $x\\to\\infty$, $\\dfrac{\\sin x}{x}\\to 0$, not $1$.'],
      ['Turn $1-\\cos$ into $2\\sin^2$ of half the angle.', 'If the denominator is only $x$, the limit of $\\dfrac{1-\\cos x}{x}$ is $0$; it is $\\dfrac{1}{2}$ only with $x^2$ below.']
    ],
    hooks: [
      ['The angle on top must match the bottom.', '$\\dfrac{\\sin 5x}{5x}\\to 1$, but $\\dfrac{\\sin 5x}{x}\\to 5$.'],
      ['Sandwich.', 'Trapped between two functions that meet at $1$, the middle one has nowhere else to go.']
    ],
    mist: ['Writing $\\lim_{x\\to 0}\\dfrac{\\sin 2x}{x}=1$. It is $2$.', 'Cancelling “sin” as if it were a number: $\\dfrac{\\sin 4x}{\\sin 2x}=\\dfrac{4x}{2x}$. The answer happens to be right, but the step earns no marks.', 'Using a calculator in degree mode to check a radian limit.'],
    board: 'Short questions on $\\dfrac{\\sin ax}{\\sin bx}$, $\\dfrac{1-\\cos ax}{x^2}$, $\\dfrac{\\tan ax}{x}$ types and $\\operatorname{cosec} x-\\cot x$ type expressions reduced with identities.',
    jee: 'Trigonometric limits combined with algebra, limits of the form $\\dfrac{\\tan x-\\sin x}{x^3}$, and limits that need an identity before the standard result applies.',
    sim: 'sinx', sim2: 'method'
  });
  T.push({
    id: 'explog', icon: '📈', name: 'Limits of exponential and logarithmic functions',
    idea: 'The CBSE 2025-26 syllabus names limits of exponential and logarithmic functions. The rationalised textbook gives them little space, so ask your teacher how much your school paper uses; JEE uses them often. Here $e\\approx 2.718$ and $\\log x$ means the natural logarithm $\\log_e x$. Two results do almost all the work: $\\dfrac{e^x-1}{x}\\to 1$ and $\\dfrac{\\log(1+x)}{x}\\to 1$ as $x\\to 0$. As with $\\sin x$, make the expression in the exponent (or inside the log) match the denominator.',
    f: [
      ['\\lim_{x\\to 0}\\dfrac{e^x-1}{x}=1', 'The basic exponential limit.'],
      ['\\lim_{x\\to 0}\\dfrac{\\log(1+x)}{x}=1', 'The basic logarithmic limit, natural logarithm.'],
      ['\\lim_{x\\to 0}\\dfrac{a^x-1}{x}=\\log a', 'For $a>0$. With $a=e$ it gives the first result.'],
      ['\\lim_{x\\to 0}\\dfrac{e^{kx}-1}{x}=k', 'Match the exponent: $\\dfrac{e^{kx}-1}{kx}\\cdot k$.'],
      ['\\lim_{x\\to 0}(1+x)^{1/x}=e', 'JEE. The $1^\\infty$ form.']
    ],
    ex: [
      { tag: 'Class 11 exam, 2 marks', q: 'Evaluate $\\lim_{x\\to 0}\\dfrac{e^{3x}-1}{x}$.',
        steps: ['Write $\\dfrac{e^{3x}-1}{x}=\\dfrac{e^{3x}-1}{3x}\\cdot 3$', 'As $x\\to 0$, $3x\\to 0$, so $\\dfrac{e^{3x}-1}{3x}\\to 1$.'],
        ans: '$3$' },
      { tag: 'Class 11 exam, 2 marks', q: 'Evaluate $\\lim_{x\\to 0}\\dfrac{\\log(1+2x)}{x}$.',
        steps: ['Write it as $\\dfrac{\\log(1+2x)}{2x}\\cdot 2$', 'As $x\\to 0$, $2x\\to 0$, so the first factor tends to $1$.'],
        ans: '$2$' },
      { tag: 'Class 11 exam, 3 marks', q: 'Evaluate $\\lim_{x\\to 2}\\dfrac{e^x-e^2}{x-2}$.',
        steps: ['Put $x=2+h$; then $h\\to 0$.', '$\\dfrac{e^{2+h}-e^2}{h}=e^2\\cdot\\dfrac{e^h-1}{h}$', 'As $h\\to 0$, $\\dfrac{e^h-1}{h}\\to 1$.'],
        ans: '$e^2$' }
    ],
    rules: [
      ['Match the exponent with the denominator: $\\dfrac{e^{kx}-1}{x}\\to k$.', 'If the denominator has a higher power, such as $\\dfrac{e^x-1}{x^2}$, there is no finite limit: the left and right values run off in opposite directions.'],
      ['Shift the point to $0$ when $x\\to a\\ne 0$: put $x=a+h$.', 'Not needed when plain substitution gives a number, as in $\\lim_{x\\to 1}e^x=e$.']
    ],
    hooks: [
      ['Same as sine: match and multiply.', '$\\dfrac{\\sin kx}{x}\\to k$, $\\dfrac{e^{kx}-1}{x}\\to k$, $\\dfrac{\\log(1+kx)}{x}\\to k$.']
    ],
    mist: ['Writing $\\lim_{x\\to 0}\\dfrac{e^x-1}{x}=0$ because $e^0-1=0$. That is $\\dfrac{0}{0}$, and the limit is $1$.', 'Reading $\\log$ as base $10$. In these limits it is the natural logarithm.'],
    board: 'If your school includes these, expect short limits of the $\\dfrac{e^{kx}-1}{x}$ and $\\dfrac{\\log(1+kx)}{x}$ types.',
    jee: 'Combinations with trigonometric limits, $1^\\infty$ forms via $e^{\\lim (f-1)g}$, and limits that need a shift of the point to $0$.',
    sim: 'method', sim2: 'table'
  });
  T.push({
    id: 'deriv', icon: '📏', name: 'The derivative: a rate of change and the slope of a tangent',
    idea: 'A stone dropped from a tall building falls $s=4.9t^2$ metres in $t$ seconds. Its average speed between $t$ and $t+h$ is $\\dfrac{s(t+h)-s(t)}{h}$. As $h$ shrinks, this average settles to one number: the speed at the instant $t$. Geometrically, the average is the slope of a secant through two points of the graph, and as the second point slides onto the first, the secant turns into the tangent. That limit is the derivative. Finding it straight from the definition is called differentiating from first principles.',
    f: [
      ["f'(a)=\\lim_{h\\to 0}\\dfrac{f(a+h)-f(a)}{h}", 'Derivative of $f$ at $x=a$, when this limit exists.'],
      ["f'(x)=\\lim_{h\\to 0}\\dfrac{f(x+h)-f(x)}{h}", 'Derivative as a function: first principles. Also written $\\dfrac{d}{dx}f(x)$ or $\\dfrac{dy}{dx}$.'],
      ['\\dfrac{f(a+h)-f(a)}{h}', 'Slope of the secant, or the average rate of change over $[a, a+h]$.'],
      ["v(t)=s'(t)=\\lim_{h\\to 0}\\dfrac{s(t+h)-s(t)}{h}", 'Instantaneous velocity is the derivative of distance.'],
      ['\\dfrac{d}{dx}x^n=n\\,x^{n-1}', 'For every positive integer $n$ (and more generally). $\\dfrac{d}{dx}c=0$ for a constant.']
    ],
    ex: [
      { tag: 'Class 11 exam, 3 marks', q: 'Find the derivative of $\\sin x$ from first principles.',
        steps: ["$f'(x)=\\lim_{h\\to 0}\\dfrac{\\sin(x+h)-\\sin x}{h}$", 'Use $\\sin C-\\sin D=2\\cos\\dfrac{C+D}{2}\\sin\\dfrac{C-D}{2}$: the numerator is $2\\cos\\left(x+\\dfrac{h}{2}\\right)\\sin\\dfrac{h}{2}$', '$=\\lim_{h\\to 0}\\cos\\left(x+\\dfrac{h}{2}\\right)\\cdot\\dfrac{\\sin\\frac{h}{2}}{\\frac{h}{2}}$', '$=\\cos x\\cdot 1$'],
        ans: "$\\dfrac{d}{dx}\\sin x=\\cos x$" },
      { tag: 'Class 11 exam, 3 marks', q: 'Find the derivative of $f(x)=\\dfrac{1}{x}$ from first principles.',
        steps: ["$f'(x)=\\lim_{h\\to 0}\\dfrac{1}{h}\\left(\\dfrac{1}{x+h}-\\dfrac{1}{x}\\right)$", '$=\\lim_{h\\to 0}\\dfrac{1}{h}\\cdot\\dfrac{x-(x+h)}{x(x+h)}=\\lim_{h\\to 0}\\dfrac{-1}{x(x+h)}$', '$=-\\dfrac{1}{x^2}$'],
        ans: "$f'(x)=-\\dfrac{1}{x^2}$, for $x\\ne 0$." },
      { tag: 'Class 11 exam, 2 marks', q: 'A stone falls $s=4.9t^2$ metres in $t$ seconds. Find its speed at $t=2$ s.',
        steps: ['$\\dfrac{s(2+h)-s(2)}{h}=\\dfrac{4.9(4+4h+h^2)-4.9(4)}{h}=4.9(4+h)$', 'As $h\\to 0$, this tends to $4.9\\times 4$'],
        ans: '$19.6$ m/s' }
    ],
    rules: [
      ['Simplify until $h$ cancels, then let $h\\to 0$.', 'If you put $h=0$ first you get $\\dfrac{0}{0}$, which tells you nothing.'],
      ['Derivative $=$ slope of the tangent $=$ instantaneous rate.', 'At a corner, such as $|x|$ at $0$, the left and right slopes differ and there is no derivative there.']
    ],
    hooks: [
      ['Rise over run, with the run shrinking to zero.', 'The secant slope $\\dfrac{\\Delta y}{\\Delta x}$ becomes the tangent slope $\\dfrac{dy}{dx}$.'],
      ['Speedometer, not timetable.', 'Average speed comes from the timetable; the derivative is what the speedometer shows at one instant.']
    ],
    mist: ['Writing $f(x+h)$ as $f(x)+h$. For $f(x)=x^2$, $f(x+h)=x^2+2xh+h^2$.', 'Dropping the limit sign in the middle lines of a first principles answer.', 'Forgetting units in a rate question: speed is in m/s, not m.'],
    board: 'A 3-mark question: the derivative from first principles of $x^2$, $\\dfrac{1}{x}$, $\\sqrt{x}$, $\\sin x$, $\\cos x$ or a simple combination, or the derivative at a point from the definition.',
    jee: 'Limits that are derivatives in disguise, such as $\\lim_{h\\to 0}\\dfrac{f(a+2h)-f(a)}{h}=2f\'(a)$, and derivatives at a point from given values.',
    sim: 'sec', sim2: 'speed'
  });
  T.push({
    id: 'rules', icon: '✖️', name: 'Algebra of derivatives: sum, product and quotient rules',
    idea: 'Once the derivatives of $x^n$, $\\sin x$ and $\\cos x$ are known, rules build the rest. The derivative of a sum is the sum of the derivatives and constants come out. A product is not as simple: when $u$ and $v$ both change, the area $uv$ grows by a strip $v\\,\\Delta u$ and a strip $u\\,\\Delta v$, which is why $(uv)^{\\prime}=u^{\\prime}v+uv^{\\prime}$. The quotient rule follows, with a minus sign and $v^2$ below.',
    f: [
      ["(u\\pm v)'=u'\\pm v',\\quad (cu)'=c\\,u'", 'Sum, difference and constant multiple.'],
      ["(uv)'=u'v+uv'", 'Product rule (Leibniz rule).'],
      ["\\left(\\dfrac{u}{v}\\right)'=\\dfrac{u'v-uv'}{v^2}", 'Quotient rule, where $v\\ne 0$.'],
      ['\\dfrac{d}{dx}\\sin x=\\cos x,\\quad \\dfrac{d}{dx}\\cos x=-\\sin x', 'From first principles.'],
      ['\\dfrac{d}{dx}\\tan x=\\sec^2 x', 'From the quotient rule on $\\dfrac{\\sin x}{\\cos x}$. Similarly $\\dfrac{d}{dx}\\sec x=\\sec x\\tan x$.'],
      ['\\dfrac{d}{dx}(a_nx^n+\\dots+a_1x+a_0)=na_nx^{n-1}+\\dots+a_1', 'Polynomials, term by term.']
    ],
    ex: [
      { tag: 'Class 11 exam, 2 marks', q: 'Differentiate $x^2\\sin x$ with respect to $x$.',
        steps: ['Product rule with $u=x^2$ and $v=\\sin x$.', "$u'=2x$ and $v'=\\cos x$", "$(uv)'=2x\\sin x+x^2\\cos x$"],
        ans: '$2x\\sin x+x^2\\cos x$' },
      { tag: 'Class 11 exam, 2 marks', q: 'Differentiate $\\dfrac{x+1}{x-1}$ with respect to $x$, for $x\\ne 1$.',
        steps: ["$u=x+1$, $v=x-1$, $u'=1$, $v'=1$", "$\\dfrac{u'v-uv'}{v^2}=\\dfrac{(x-1)-(x+1)}{(x-1)^2}$"],
        ans: '$-\\dfrac{2}{(x-1)^2}$' },
      { tag: 'Class 11 exam, 3 marks', q: 'Prove that $\\dfrac{d}{dx}\\tan x=\\sec^2 x$.',
        steps: ['$\\tan x=\\dfrac{\\sin x}{\\cos x}$, with $u=\\sin x$ and $v=\\cos x$.', "$\\dfrac{u'v-uv'}{v^2}=\\dfrac{\\cos x\\cos x-\\sin x(-\\sin x)}{\\cos^2 x}$", '$=\\dfrac{\\cos^2x+\\sin^2x}{\\cos^2 x}=\\dfrac{1}{\\cos^2x}$'],
        ans: '$\\sec^2 x$, wherever $\\cos x\\ne 0$.' }
    ],
    rules: [
      ['The derivative of a product is not the product of the derivatives.', "$(uv)'=u'v+uv'$. Only when one factor is a constant does it reduce to $c\\,u'$."],
      ['In the quotient rule the term with $u^{\\prime}$ comes first.', 'Order matters because of the minus sign. In the product rule the order does not matter.'],
      ['Simplify before differentiating.', '$\\dfrac{x^2+1}{x}=x+\\dfrac{1}{x}$ needs no quotient rule at all.']
    ],
    hooks: [
      ['Product: first d-second plus second d-first.', "$u\\,v' + v\\,u'$, in either order."],
      ['Quotient: low d-high minus high d-low, over low squared.', "With $v$ as “low” (denominator) and $u$ as “high”: $\\dfrac{v\\,u'-u\\,v'}{v^2}$."]
    ],
    mist: ["Writing $(uv)'=u'v'$ or $\\left(\\dfrac{u}{v}\\right)'=\\dfrac{u'}{v'}$.", 'Swapping the terms in the quotient rule numerator, which flips the sign of the answer.', 'Forgetting the minus sign in $\\dfrac{d}{dx}\\cos x=-\\sin x$.'],
    board: 'Short questions: derivatives of polynomials, of products and quotients of polynomial and trigonometric functions, and proofs of standard derivatives such as $\\tan x$ and $\\sec x$.',
    jee: 'Derivatives of products and quotients at a point, $\\dfrac{d}{dx}$ of expressions that simplify first, and the value of a derivative from given values of $u$, $v$, $u^{\\prime}$, $v^{\\prime}$.',
    sim: 'rules'
  });
  T.push({
    id: 'chain', icon: '🔗', name: 'Chain rule for composite functions (JEE, not in CBSE 2025-26)',
    idea: '<b>The chain rule is listed as deleted from the CBSE 2025-26 Class 11 syllabus, so it is not tested in the school exam.</b> It is essential for JEE and returns in Class 12. A composite function is a function of a function, such as $\\sin(x^2)$. Differentiate the outer function keeping the inside as it is, then multiply by the derivative of the inside.',
    f: [
      ["\\dfrac{d}{dx}f(g(x))=f'(g(x))\\,g'(x)", 'JEE. Outer derivative at the inside, times the inner derivative.'],
      ['\\dfrac{dy}{dx}=\\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}', 'JEE. The same rule with $y=f(u)$, $u=g(x)$.'],
      ['\\dfrac{d}{dx}\\sin(ax+b)=a\\cos(ax+b)', 'JEE. A linear inside only multiplies by $a$.'],
      ['\\dfrac{d}{dx}(ax+b)^n=na(ax+b)^{n-1}', 'JEE. In the school exam, expand or use the product rule instead.']
    ],
    ex: [
      { tag: 'JEE', q: 'Differentiate $\\sin(x^2)$.',
        steps: ['Outer: $\\sin u$ with $u=x^2$. Its derivative is $\\cos u$.', 'Inner: $\\dfrac{du}{dx}=2x$', 'Multiply: $\\cos(x^2)\\cdot 2x$'],
        ans: '$2x\\cos(x^2)$' },
      { tag: 'JEE', q: 'Differentiate $(3x+1)^5$.',
        steps: ['Outer: $u^5$ with $u=3x+1$, derivative $5u^4$.', 'Inner: $\\dfrac{du}{dx}=3$', 'Multiply: $5(3x+1)^4\\cdot 3$'],
        ans: '$15(3x+1)^4$' }
    ],
    rules: [
      ['Differentiate from the outside in, and multiply.', 'Stop only when the innermost function is $x$ itself.'],
      ['In a 2025-26 school paper, avoid needing the chain rule.', 'For $\\sin 2x$ write $2\\sin x\\cos x$ and use the product rule; for $(x+1)^2$ expand first.']
    ],
    hooks: [
      ['Peel the onion.', 'One layer at a time from the outside, multiplying the derivatives of the layers.']
    ],
    mist: ['Forgetting the inner derivative: $\\dfrac{d}{dx}\\sin(x^2)=\\cos(x^2)$ is wrong.', 'Using the chain rule in a 2025-26 school answer without showing an allowed method.'],
    board: 'Not tested in 2025-26: the chain rule is listed as deleted from the Class 11 syllabus. Rewrite composite expressions with identities or expand them instead.',
    jee: 'Used in nearly every JEE derivative and in the Class 12 calculus chapters.',
    sim: 'rules'
  });

  /* ---------- Lab 1: limit from a table of values ---------- */
  var LF = {
    hole: { t: '\\dfrac{x^2-4}{x-2}', a: 2, f: function (x) { return x === 2 ? NaN : (x * x - 4) / (x - 2); }, val: 'not defined', fa: NaN, L: 4, R: 4, w: [-1, 5, -1, 7.5],
      note: 'For $x\\ne 2$, $\\dfrac{x^2-4}{x-2}=x+2$. The graph is a line with one point missing.' },
    val: { t: '\\begin{cases} x^2, & x\\ne 1 \\\\ 3, & x=1 \\end{cases}', a: 1, f: function (x) { return x === 1 ? 3 : x * x; }, fa: 3, L: 1, R: 1, w: [-1.2, 2.4, -0.6, 4],
      note: 'The limit is $1$ but the value is $3$: the value at the point plays no part in the limit.' },
    jump: { t: '\\dfrac{|x|}{x}', a: 0, f: function (x) { return x === 0 ? NaN : Math.abs(x) / x; }, fa: NaN, L: -1, R: 1, w: [-3, 3, -2, 2],
      note: 'Left of $0$ every value is $-1$, right of $0$ every value is $1$.' },
    blow: { t: '\\dfrac{1}{x^2}', a: 0, f: function (x) { return x === 0 ? NaN : 1 / (x * x); }, fa: NaN, L: Infinity, R: Infinity, w: [-3, 3, -1, 10],
      note: 'The values grow without bound on both sides, so there is no finite limit. People write $\\lim_{x\\to 0}\\dfrac{1}{x^2}=\\infty$ only to describe this behaviour.' },
    sin: { t: '\\dfrac{\\sin x}{x}', a: 0, f: function (x) { return x === 0 ? NaN : Math.sin(x) / x; }, fa: NaN, L: 1, R: 1, w: [-7, 7, -0.5, 1.4],
      note: '$x$ is in radians. The geometric proof is in the next lab.' }
  };
  SIM.table = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('lf', [['hole', '$\\dfrac{x^2-4}{x-2}$ at $2$'], ['val', 'value $\\ne$ limit'], ['jump', '$\\dfrac{|x|}{x}$ at $0$'], ['blow', '$\\dfrac{1}{x^2}$ at $0$'], ['sin', '$\\dfrac{\\sin x}{x}$ at $0$']]) + '</div>' +
        H.slider('tk', 'rows: $h$ down to $10^{-k}$, $k=$', 1, 6, 1) + H.canvas('table-cv', 260) + '<div id="table-tb"></div><div class="oc-out" id="table-out"></div>';
    },
    update: function () {
      var P = LF[S.lf] || LF.hole, a = P.a, k = Math.round(+S.tk) || 1, rows = [], i, h;
      for (i = 1; i <= k; i++) { h = Math.pow(10, -i); rows.push([sig(a - h), sig(P.f(a - h)), sig(a + h), sig(P.f(a + h))]); }
      var C = H.ctx2d('table-cv');
      if (C) {
        var ax = H.axes(C, { xmin: P.w[0], xmax: P.w[1], ymin: P.w[2], ymax: P.w[3], xl: 'x', yl: 'y' }), g = C.g;
        H.line(g, ax.X(a), ax.t, ax.X(a), ax.b, '#c9d1e3', 1, [4, 4]);
        H.curve(C, ax, P.f, NAVY, 2.4, P.w[0], a - 1e-9); H.curve(C, ax, P.f, NAVY, 2.4, a + 1e-9, P.w[1]);
        clip(C, ax, function () {
          if (isFinite(P.L)) ring(g, ax.X(a), ax.Y(P.L), NAVY);
          if (isFinite(P.R) && P.R !== P.L) ring(g, ax.X(a), ax.Y(P.R), NAVY);
          if (isFinite(P.fa)) H.dot(g, ax.X(a), ax.Y(P.fa), GREEN, 5);
          for (i = 1; i <= k; i++) { h = Math.pow(10, -i); var yl = P.f(a - h), yr = P.f(a + h); if (isFinite(yl)) H.dot(g, ax.X(a - h), ax.Y(clamp(yl, P.w[2], P.w[3])), VIO, 3.5); if (isFinite(yr)) H.dot(g, ax.X(a + h), ax.Y(clamp(yr, P.w[2], P.w[3])), OR, 3.5); }
        });
        var exists = isFinite(P.L) && P.L === P.R;
        tag(C, ax, exists ? 'limit = ' + P.L : 'no limit', exists ? GREEN : RED);
      }
      var tb = H.$('#table-tb'); if (tb) tb.innerHTML = tbl(['x (left)', 'f(x)', 'x (right)', 'f(x)'], rows);
      var lhl = isFinite(P.L) ? n(P.L) : '\\text{grows without bound}', rhl = isFinite(P.R) ? n(P.R) : '\\text{grows without bound}', v;
      if (isFinite(P.L) && P.L === P.R) v = '<b style="color:' + GREEN + '">LHL = RHL, so the limit exists and equals ' + H.tex(n(P.L)) + '.</b>';
      else if (isFinite(P.L) && isFinite(P.R)) v = '<b style="color:' + RED + '">LHL ' + H.tex('\\ne') + ' RHL, so the limit does not exist.</b>';
      else v = '<b style="color:' + RED + '">No finite limit.</b>';
      out('table-out',
        row('Function:', H.tex('f(x)=' + P.t) + ', approaching ' + H.tex('x=' + a)) +
        row('Left hand limit:', H.tex('\\lim_{x\\to ' + a + '^-}f(x)=' + lhl) + ' (violet dots)') +
        row('Right hand limit:', H.tex('\\lim_{x\\to ' + a + '^+}f(x)=' + rhl) + ' (orange dots)') +
        row('Value at the point:', H.tex('f(' + a + ')') + (isFinite(P.fa) ? ' ' + H.tex('=' + n(P.fa)) + ' (green dot)' : ' is not defined (open circle). The table never uses ' + H.tex('x=' + a) + '.')) +
        row('Verdict:', v) + '<p style="margin:4px 0">' + H.rich(P.note) + '</p>');
    }
  };

  /* ---------- Lab 2: which method? ---------- */
  var ML = {
    sub: { t: 'x^2+2x-1', a: 3, L: 14, f: function (x) { return x * x + 2 * x - 1; }, w: [0, 5, -2, 36], m: 'Direct substitution',
      s: ['Substitute $x=3$: $9+6-1=14$.', 'The result is a real number, not $\\dfrac{0}{0}$, so there is nothing more to do.', 'For a polynomial the limit is always the value.', 'Limit $=14$'] },
    fac: { t: '\\dfrac{x^3-8}{x^2-4}', a: 2, L: 3, f: function (x) { return Math.abs(x - 2) < 1e-12 ? NaN : (x * x * x - 8) / (x * x - 4); }, w: [-1, 4.5, 0, 6], m: 'Factorise and cancel',
      s: ['Substitute $x=2$: $\\dfrac{8-8}{4-4}=\\dfrac{0}{0}$. Indeterminate: do more work.', 'Factorise: $\\dfrac{(x-2)(x^2+2x+4)}{(x-2)(x+2)}$', 'Cancel $(x-2)$, which is not zero while $x\\to 2$: $\\dfrac{x^2+2x+4}{x+2}$', 'Substitute now: $\\dfrac{4+4+4}{4}=3$'] },
    rat: { t: '\\dfrac{\\sqrt{1+x}-1}{x}', a: 0, L: 0.5, f: function (x) { return x === 0 || x < -1 ? NaN : (Math.sqrt(1 + x) - 1) / x; }, w: [-1, 3, 0, 1.1], m: 'Rationalise',
      s: ['Substitute $x=0$: $\\dfrac{1-1}{0}=\\dfrac{0}{0}$.', 'Multiply the numerator and denominator by $\\sqrt{1+x}+1$: $\\dfrac{(1+x)-1}{x(\\sqrt{1+x}+1)}$', 'Cancel $x$: $\\dfrac{1}{\\sqrt{1+x}+1}$', 'Substitute: $\\dfrac{1}{1+1}=\\dfrac{1}{2}$'] },
    std: { t: '\\dfrac{x^{10}-1}{x-1}', a: 1, L: 10, f: function (x) { return x === 1 ? NaN : (Math.pow(x, 10) - 1) / (x - 1); }, w: [0, 1.25, -1, 30], m: 'Standard result $\\dfrac{x^n-a^n}{x-a}$',
      s: ['Substitute $x=1$: $\\dfrac{0}{0}$.', 'Recognise $\\dfrac{x^n-a^n}{x-a}$ with $n=10$ and $a=1$.', 'Use $\\lim_{x\\to a}\\dfrac{x^n-a^n}{x-a}=n\\,a^{n-1}$.', 'Limit $=10\\cdot 1^{9}=10$'] },
    trig: { t: '\\dfrac{\\sin 3x}{\\sin 5x}', a: 0, L: 0.6, f: function (x) { return x === 0 ? NaN : Math.sin(3 * x) / Math.sin(5 * x); }, w: [-0.55, 0.55, -0.2, 2.2], m: 'Standard limit $\\dfrac{\\sin\\theta}{\\theta}\\to 1$',
      s: ['Substitute $x=0$: $\\dfrac{0}{0}$.', 'Match each sine with its angle: $\\dfrac{\\sin 3x}{3x}\\cdot\\dfrac{5x}{\\sin 5x}\\cdot\\dfrac{3x}{5x}$', 'As $x\\to 0$ the first two factors tend to $1$.', 'Limit $=\\dfrac{3}{5}$'] },
    exp: { t: '\\dfrac{e^{2x}-1}{x}', a: 0, L: 2, f: function (x) { return x === 0 ? NaN : (Math.exp(2 * x) - 1) / x; }, w: [-1.5, 1.5, -0.5, 8], m: 'Standard limit $\\dfrac{e^{y}-1}{y}\\to 1$',
      s: ['Substitute $x=0$: $\\dfrac{e^0-1}{0}=\\dfrac{0}{0}$.', 'Match the exponent: $\\dfrac{e^{2x}-1}{2x}\\cdot 2$', 'With $y=2x\\to 0$, $\\dfrac{e^{y}-1}{y}\\to 1$.', 'Limit $=1\\cdot 2=2$'] },
    inf: { t: '\\dfrac{x^2+1}{x-1}', a: 1, L: NaN, f: function (x) { return x === 1 ? NaN : (x * x + 1) / (x - 1); }, w: [-2, 4, -14, 16], m: 'Not $\\dfrac{0}{0}$: no finite limit',
      s: ['Substitute $x=1$: $\\dfrac{2}{0}$, a non-zero number over zero.', 'This is not $\\dfrac{0}{0}$, so no common factor will cancel.', 'Just left of $1$ the values are large and negative; just right of $1$ they are large and positive.', 'The limit does not exist as a real number.'] }
  };
  SIM.method = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('ml', [['sub', '$x^2+2x-1$'], ['fac', '$\\dfrac{x^3-8}{x^2-4}$'], ['rat', '$\\dfrac{\\sqrt{1+x}-1}{x}$'], ['std', '$\\dfrac{x^{10}-1}{x-1}$'], ['trig', '$\\dfrac{\\sin 3x}{\\sin 5x}$'], ['exp', '$\\dfrac{e^{2x}-1}{x}$'], ['inf', '$\\dfrac{x^2+1}{x-1}$']]) + '</div>' +
        H.slider('ms', 'steps shown', 1, 4, 1) + '<p class="oc-small" style="margin:0 0 6px">Decide the method before you reveal the steps.</p>' + H.canvas('method-cv', 250) + '<div class="oc-out" id="method-out"></div>';
    },
    update: function () {
      var P = ML[S.ml] || ML.fac, k = clamp(Math.round(+S.ms) || 1, 1, 4), a = P.a, d = 0.001, fl = P.f(a - d), fr = P.f(a + d);
      var C = H.ctx2d('method-cv');
      if (C) {
        var ax = H.axes(C, { xmin: P.w[0], xmax: P.w[1], ymin: P.w[2], ymax: P.w[3], xl: 'x', yl: 'y' }), g = C.g;
        H.line(g, ax.X(a), ax.t, ax.X(a), ax.b, '#c9d1e3', 1, [4, 4]);
        H.curve(C, ax, P.f, NAVY, 2.4, P.w[0], a - 1e-9); H.curve(C, ax, P.f, NAVY, 2.4, a + 1e-9, P.w[1]);
        clip(C, ax, function () { if (k >= 4 && isFinite(P.L)) { if (S.ml === 'sub') H.dot(g, ax.X(a), ax.Y(P.L), OR, 6); else ring(g, ax.X(a), ax.Y(P.L), OR); } });
        tag(C, ax, k >= 4 ? (isFinite(P.L) ? 'limit = ' + H.fx(P.L, 3) : 'no finite limit') : 'what is the limit?', k >= 4 ? (isFinite(P.L) ? GREEN : RED) : GREY);
      }
      var h = row('Find:', H.tex('\\lim_{x\\to ' + a + '}' + P.t)) + row('Method:', k >= 2 ? H.rich(P.m) : '<i>shown from step 2</i>');
      h += '<ol class="oc-steps" style="margin:6px 0">' + P.s.slice(0, k).map(function (s) { return '<li>' + H.rich(s) + '</li>'; }).join('') + '</ol>';
      if (k >= 4) h += row('Numerical check:', H.tex('f(' + n(a - d, 3) + ')\\approx ' + n(fl, 4) + ',\\quad f(' + n(a + d, 3) + ')\\approx ' + n(fr, 4)) + (isFinite(P.L) ? '. Both sides agree with the answer.' : '. The two sides run off in opposite directions.'));
      out('method-out', h);
    }
  };

  /* ---------- Lab 3: sin x / x on the unit circle ---------- */
  SIM.sinx = {
    html: function () {
      var deg = S.su === 'deg';
      return '<div class="oc-ctl">' + H.pills('su', [['rad', 'Angle in radians'], ['deg', 'Angle in degrees']]) + '</div>' +
        (deg ? H.slider('sd', 'angle in degrees $x=$', 1, 85, 1) : H.slider('sx', 'angle in radians $x=$', 0.02, 1.5, 0.01)) +
        H.canvas('sinx-cv', 300) + '<div class="oc-out" id="sinx-out"></div>';
    },
    update: function () {
      var deg = S.su === 'deg', x = deg ? (+S.sd) * Math.PI / 180 : +S.sx, s = Math.sin(x), c = Math.cos(x), t = Math.tan(x);
      var C = H.ctx2d('sinx-cv');
      if (C) {
        var g = C.g, R = Math.min(C.h - 50, (C.w - 60) * 0.8), ox = 30, oy = C.h - 25, X = function (u) { return ox + u * R; }, Y = function (v) { return oy - v * R; };
        H.line(g, ox, oy, C.w - 8, oy, INK, 1.2); H.line(g, ox, oy, ox, 6, INK, 1.2);
        g.strokeStyle = '#c9d1e3'; g.lineWidth = 1.2; g.beginPath(); g.arc(ox, oy, R, -Math.PI / 2, 0); g.stroke();
        g.fillStyle = 'rgba(255,107,10,.16)'; g.beginPath(); g.moveTo(ox, oy); g.arc(ox, oy, R, -x, 0); g.closePath(); g.fill();
        g.save(); g.beginPath(); g.rect(0, 0, C.w, C.h); g.clip();
        H.line(g, X(1), oy, X(1), Math.max(4, Y(t)), VIO, 3);
        H.line(g, ox, oy, X(1), Math.max(4, Y(t)), '#b9a6ea', 1.2);
        g.restore();
        H.line(g, ox, oy, X(c), Y(s), NAVY, 1.6);
        H.line(g, X(c), Y(s), X(c), oy, GREEN, 3);
        g.strokeStyle = OR; g.lineWidth = 3; g.beginPath(); g.arc(ox, oy, R, -x, 0); g.stroke();
        H.dot(g, X(c), Y(s), NAVY, 4); H.dot(g, X(1), oy, NAVY, 4);
        H.labIn(g, 'sin x', X(c) - 6, (Y(s) + oy) / 2, GREEN, 'right', 'bold 12px sans-serif', C.w);
        H.labIn(g, Y(t) < 6 ? 'tan x (off the top)' : 'tan x', X(1) + 6, Math.max(16, (Math.max(4, Y(t)) + oy) / 2), VIO, 'left', 'bold 12px sans-serif', C.w);
        H.labIn(g, 'arc = x', X(Math.cos(x / 2)) + 6, Y(Math.sin(x / 2)) - 4, OR, 'left', 'bold 12px sans-serif', C.w);
        H.labIn(g, 'O', ox - 4, oy + 16, GREY, 'left', 'bold 11px sans-serif', C.w); H.labIn(g, '1', X(1) - 3, oy + 16, GREY, 'left', '11px sans-serif', C.w);
      }
      var tb = [0.1, 0.01, 0.001].map(function (v) { return deg ? 'x=' + v + ':\\ \\dfrac{\\sin ' + v + '^\\circ}{' + v + '}\\approx ' + (Math.sin(v * Math.PI / 180) / v).toFixed(6) : 'x=' + v + ':\\ \\dfrac{\\sin x}{x}\\approx ' + (Math.sin(v) / v).toFixed(6); }).join(',\\quad ');
      var h = row('Angle:', H.tex('x=' + (deg ? n(+S.sd, 0) + '^\\circ=' + n(x, 4) + '\\text{ rad}' : n(x, 2) + '\\text{ rad}')));
      h += row('Lengths:', H.tex('\\sin x\\approx ' + n(s, 4) + '\\ <\\ x\\approx ' + n(x, 4) + '\\ <\\ \\tan x\\approx ' + n(t, 4)) + ' (green, orange arc, violet).');
      h += row('Areas:', H.tex('\\tfrac{1}{2}\\sin x\\ <\\ \\tfrac{1}{2}x\\ <\\ \\tfrac{1}{2}\\tan x') + ' (small triangle, sector, large triangle). Divide by ' + H.tex('\\tfrac{1}{2}\\sin x') + ' and take reciprocals:');
      h += row('Sandwich:', H.tex('\\cos x\\approx ' + n(c, 4) + '\\ <\\ \\dfrac{\\sin x}{x}\\approx ' + n(s / x, 4) + '\\ <\\ 1'));
      if (deg) h += row('In degrees:', H.tex('\\dfrac{\\sin x^\\circ}{x}\\approx ' + n(Math.sin(x) / (+S.sd), 6)) + '. Near 0 this tends to ' + H.tex('\\dfrac{\\pi}{180}\\approx 0.017453') + ', not 1: ' + H.tex(tb) + '. The result ' + H.tex('\\dfrac{\\sin x}{x}\\to 1') + ' needs radians.');
      else h += row('Closer to 0:', H.tex(tb) + '. As ' + H.tex('x\\to 0') + ', ' + H.tex('\\cos x\\to 1') + ', so the ratio is squeezed to ' + H.tex('1') + '.');
      out('sinx-out', h);
    }
  };

  /* ---------- Lab 4: secant to tangent ---------- */
  var SF = {
    sq: { t: 'x^2', dt: '2a', f: function (x) { return x * x; }, d: function (a) { return 2 * a; }, lo: -2, hi: 2, w: [-3.6, 3.6, -1.5, 10] },
    cube: { t: 'x^3', dt: '3a^2', f: function (x) { return x * x * x; }, d: function (a) { return 3 * a * a; }, lo: -1.5, hi: 1.5, w: [-3.2, 3.2, -6, 6] },
    sin: { t: '\\sin x', dt: '\\cos a', f: Math.sin, d: Math.cos, lo: -3, hi: 3, w: [-4.6, 4.6, -1.6, 1.6] },
    rec: { t: '\\dfrac{1}{x}', dt: '-\\dfrac{1}{a^2}', f: function (x) { return x > 0 ? 1 / x : NaN; }, d: function (a) { return -1 / (a * a); }, lo: 0.5, hi: 3, w: [-0.3, 4.6, -0.6, 5.5] }
  };
  SIM.sec = {
    html: function () {
      var P = SF[S.sf] || SF.sq; S.sa = clamp(+S.sa, P.lo, P.hi);
      return '<div class="oc-ctl">' + H.pills('sf', [['sq', '$x^2$'], ['cube', '$x^3$'], ['sin', '$\\sin x$'], ['rec', '$\\dfrac{1}{x}$']]) + '</div>' +
        H.slider('sa', 'point $a$', P.lo, P.hi, 0.1) + H.slider('sh', 'gap $h$', -1.5, 1.5, 0.05) + '<p class="oc-small" style="margin:0 0 6px">' + H.rich('Slide $h$ towards $0$ from either side and watch the orange secant turn into the green tangent.') + '</p>' +
        H.canvas('sec-cv', 290) + '<div class="oc-out" id="sec-out"></div>';
    },
    update: function () {
      var P = SF[S.sf] || SF.sq, a = clamp(+S.sa, P.lo, P.hi), h = +S.sh, lim = false;
      if (S.sf === 'rec' && a + h < 0.2) { h = +(0.2 - a).toFixed(2); lim = true; }
      if (Math.abs(h) < 1e-9) h = 0;
      var fa = P.f(a), fb = P.f(a + h), m = P.d(a), q = h === 0 ? NaN : (fb - fa) / h;
      var C = H.ctx2d('sec-cv');
      if (C) {
        var ax = H.axes(C, { xmin: P.w[0], xmax: P.w[1], ymin: P.w[2], ymax: P.w[3], xl: 'x', yl: 'y' }), g = C.g;
        H.curve(C, ax, P.f, NAVY, 2.4, S.sf === 'rec' ? 0.05 : undefined);
        clip(C, ax, function () {
          H.line(g, ax.X(P.w[0]), ax.Y(fa + m * (P.w[0] - a)), ax.X(P.w[1]), ax.Y(fa + m * (P.w[1] - a)), GREEN, 1.6, [6, 4]);
          if (h !== 0) {
            H.line(g, ax.X(P.w[0]), ax.Y(fa + q * (P.w[0] - a)), ax.X(P.w[1]), ax.Y(fa + q * (P.w[1] - a)), OR, 2.2);
            H.line(g, ax.X(a), ax.Y(fa), ax.X(a + h), ax.Y(fa), GREY, 1, [3, 3]); H.line(g, ax.X(a + h), ax.Y(fa), ax.X(a + h), ax.Y(fb), GREY, 1, [3, 3]);
            H.dot(g, ax.X(a + h), ax.Y(fb), OR, 5);
          }
          H.dot(g, ax.X(a), ax.Y(fa), INK, 5);
        });
        tag(C, ax, h === 0 ? 'h = 0: only the tangent is left' : 'secant ' + H.fx(q, 3) + ', tangent ' + H.fx(m, 3), h === 0 ? GREEN : OR);
      }
      var rows = [0.1, 0.01, 0.001].map(function (e) { return [sig(-e), sig((P.f(a - e) - fa) / -e), sig(e), sig((P.f(a + e) - fa) / e)]; });
      var hh = row('Points:', H.tex('P(' + n(a, 2) + ',\\ ' + n(fa, 4) + ')') + (h !== 0 ? ' and ' + H.tex('Q(' + n(a + h, 2) + ',\\ ' + n(fb, 4) + ')') : '') + (lim ? '. (' + H.tex('h') + ' was limited so that ' + H.tex('Q') + ' stays on the branch ' + H.tex('x>0') + '.)' : ''));
      if (h === 0) hh += row('Secant slope:', 'with ' + H.tex('h=0') + ' the points coincide and ' + H.tex('\\dfrac{f(a+h)-f(a)}{h}=\\dfrac{0}{0}') + ' is <b>not defined</b>. The derivative is the <i>limit</i> as ' + H.tex('h\\to 0') + ', never the value at ' + H.tex('h=0') + '.');
      else hh += row('Secant slope:', H.tex('\\dfrac{f(a+h)-f(a)}{h}=\\dfrac{' + n(fb, 4) + '-' + np(fa, 4) + '}{' + n(h, 2) + '}=' + n(q, 4)));
      hh += row('Tangent slope:', H.tex("f'(a)=" + P.dt + '=' + n(m, 4)) + ' for ' + H.tex('f(x)=' + P.t) + (h !== 0 ? '. Difference: ' + H.tex(n(Math.abs(q - m), 4)) + '.' : '.'));
      out('sec-out', hh + '<p class="oc-small" style="margin:6px 0 0">Secant slopes for small gaps on both sides:</p>' + tbl(['h', 'slope', 'h', 'slope'], rows));
    }
  };

  /* ---------- Lab 5: average and instantaneous speed ---------- */
  SIM.speed = {
    html: function () {
      return '<p style="margin:0 0 6px">A stone is dropped from a tall building. In ' + H.tex('t') + ' seconds it falls ' + H.tex('s=4.9t^2') + ' metres.</p>' +
        H.slider('vt', 'time $t$ (s)', 0, 3.5, 0.1) + H.slider('vh', 'interval $h$ (s)', 0.01, 1, 0.01) + H.canvas('speed-cv', 280) + '<div class="oc-out" id="speed-out"></div>';
    },
    update: function () {
      var t = +S.vt, h = +S.vh, s = function (u) { return 4.9 * u * u; }, avg = 4.9 * (2 * t + h), v = 9.8 * t;
      var C = H.ctx2d('speed-cv');
      if (C) {
        var ax = H.axes(C, { xmin: 0, xmax: 4.6, ymin: 0, ymax: 105, xl: 't (s)', yl: 's (m)' }), g = C.g;
        H.curve(C, ax, s, NAVY, 2.4, 0, 4.6);
        clip(C, ax, function () {
          H.line(g, ax.X(0), ax.Y(s(t) - v * t), ax.X(4.6), ax.Y(s(t) + v * (4.6 - t)), GREEN, 1.6, [6, 4]);
          H.line(g, ax.X(0), ax.Y(s(t) - avg * t), ax.X(4.6), ax.Y(s(t) + avg * (4.6 - t)), OR, 2.2);
          H.dot(g, ax.X(t), ax.Y(s(t)), INK, 5); H.dot(g, ax.X(t + h), ax.Y(s(t + h)), OR, 5);
        });
        tag(C, ax, 'average ' + avg.toFixed(2) + ' m/s, at t: ' + v.toFixed(2) + ' m/s', OR);
      }
      var rows = [1, 0.1, 0.01, 0.001].map(function (e) { return [sig(e), sig(s(t + e) - s(t)), sig(4.9 * (2 * t + e))]; });
      out('speed-out',
        row('Distance fallen:', H.tex('s(' + n(t, 2) + ')=4.9(' + n(t, 2) + ')^2=' + n(s(t), 3)) + ' m and ' + H.tex('s(' + n(t + h, 2) + ')=' + n(s(t + h), 3)) + ' m') +
        row('Average speed:', H.tex('\\dfrac{s(t+h)-s(t)}{h}=\\dfrac{4.9(2th+h^2)}{h}=4.9(2t+h)=' + n(avg, 3)) + ' m/s') +
        row('Let ' + H.tex('h\\to 0') + ':', H.tex("s'(t)=4.9(2t)=9.8t=" + n(v, 3)) + ' m/s. The orange secant becomes the green tangent.') +
        '<p class="oc-small" style="margin:6px 0 0">Average speed over shorter and shorter intervals from ' + H.tex('t=' + n(t, 2)) + ' s:</p>' + tbl(['h (s)', 'distance (m)', 'average (m/s)'], rows) +
        (t === 0 ? '<p style="margin:4px 0">At ' + H.tex('t=0') + ' the stone is just released: its speed is ' + H.tex('0') + ' even though the average over any interval is positive.</p>' : ''));
    }
  };

  /* ---------- Lab 6: product, quotient and chain rules ---------- */
  var RU = {
    sq: { t: 'x^2', dt: '2x', f: function (x) { return x * x; }, d: function (x) { return 2 * x; }, of: function (s) { return '\\left(' + s + '\\right)^2'; }, dof: function (s) { return '2\\left(' + s + '\\right)'; } },
    sin: { t: '\\sin x', dt: '\\cos x', f: Math.sin, d: Math.cos, of: function (s) { return '\\sin\\left(' + s + '\\right)'; }, dof: function (s) { return '\\cos\\left(' + s + '\\right)'; } },
    lin: { t: 'x+1', dt: '1', f: function (x) { return x + 1; }, d: function () { return 1; }, of: function (s) { return '\\left(' + s + '\\right)+1'; }, dof: function () { return '1'; } }
  };
  var RV = {
    cos: { t: '\\cos x', dt: '-\\sin x', f: Math.cos, d: function (x) { return -Math.sin(x); } },
    x: { t: 'x', dt: '1', f: function (x) { return x; }, d: function () { return 1; } },
    q: { t: 'x^2+1', dt: '2x', f: function (x) { return x * x + 1; }, d: function (x) { return 2 * x; } }
  };
  SIM.rules = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('rm', [['prod', 'Product $uv$'], ['quot', 'Quotient $\\dfrac{u}{v}$'], ['chain', 'Chain $u(v(x))$ (JEE)']]) + '</div>' +
        '<p class="oc-small" style="margin:4px 0">' + H.tex('u') + ':</p><div class="oc-ctl">' + H.pills('ru', [['sq', '$x^2$'], ['sin', '$\\sin x$'], ['lin', '$x+1$']], undefined, 'or') + '</div>' +
        '<p class="oc-small" style="margin:4px 0">' + H.tex('v') + ':</p><div class="oc-ctl">' + H.pills('rv', [['cos', '$\\cos x$'], ['x', '$x$'], ['q', '$x^2+1$']]) + '</div>' +
        H.slider('rx', 'check at $x$', -2, 2, 0.1) + H.canvas('rules-cv', 250) + '<div class="oc-out" id="rules-out"></div>';
    },
    update: function () {
      var U = RU[S.ru] || RU.sq, V = RV[S.rv] || RV.cos, mode = S.rm || 'prod', x = +S.rx; if (Math.abs(x) < 1e-9) x = 0;
      var F, y, d, wrong, sym, wsym, name, ok = true, why = '';
      var u = U.f(x), v = V.f(x), du = U.d(x), dv = V.d(x);
      if (mode === 'quot') {
        F = function (t) { var w = V.f(t); return Math.abs(w) < 1e-12 ? NaN : U.f(t) / w; };
        name = '\\dfrac{' + U.t + '}{' + V.t + '}';
        sym = "\\dfrac{u'v-uv'}{v^2}=\\dfrac{(" + U.dt + ')(' + V.t + ')-(' + U.t + ')(' + V.dt + ')}{(' + V.t + ')^2}';
        if (Math.abs(v) < 1e-12) { ok = false; why = 'Here ' + H.tex('v(' + n(x, 2) + ')=0') + ', so ' + H.tex('\\dfrac{u}{v}') + ' is not defined at this point and has no derivative. Move the slider.'; }
        d = (du * v - u * dv) / (v * v); wrong = Math.abs(dv) < 1e-12 ? NaN : du / dv; wsym = "\\dfrac{u'}{v'}";
      } else if (mode === 'chain') {
        F = function (t) { return U.f(V.f(t)); };
        name = U.of(V.t);
        sym = "u'(v(x))\\cdot v'(x)=" + U.dof(V.t) + '\\cdot\\left(' + V.dt + '\\right)';
        d = U.d(v) * dv; wrong = U.d(v); wsym = "u'(v(x))\\ \\text{alone}";
      } else {
        F = function (t) { return U.f(t) * V.f(t); };
        name = '(' + U.t + ')(' + V.t + ')';
        sym = "u'v+uv'=(" + U.dt + ')(' + V.t + ')+(' + U.t + ')(' + V.dt + ')';
        d = du * v + u * dv; wrong = du * dv; wsym = "u'v'";
      }
      y = F(x);
      var C = H.ctx2d('rules-cv');
      if (C) {
        var yr = fit(F, -2.5, 2.5, -12, 12), ax = H.axes(C, { xmin: -2.5, xmax: 2.5, ymin: yr[0], ymax: yr[1], xl: 'x', yl: 'y' }), g = C.g;
        H.curve(C, ax, F, NAVY, 2.4);
        if (ok && isFinite(y)) clip(C, ax, function () { H.line(g, ax.X(-2.5), ax.Y(y + d * (-2.5 - x)), ax.X(2.5), ax.Y(y + d * (2.5 - x)), OR, 2); H.dot(g, ax.X(x), ax.Y(y), OR, 6); });
        tag(C, ax, ok ? 'tangent slope = ' + H.fx(d, 3) : 'not defined at this x', ok ? OR : RED);
      }
      var hh = row('Function:', H.tex('y=' + name)) + row('Rule:', H.tex("\\dfrac{dy}{dx}=" + sym));
      if (!ok) hh += row('', why);
      else {
        var e = 1e-5, num = (F(x + e) - F(x - e)) / (2 * e);
        hh += row('At ' + H.tex('x=' + n(x, 2)) + ':', H.tex('u=' + n(u) + ',\\ v=' + n(v) + ",\\ u'=" + n(du) + ",\\ v'=" + n(dv)) + (mode === 'chain' ? ', ' + H.tex("u'(v(x))=" + n(U.d(v))) : ''));
        hh += row('Correct value:', H.tex("\\dfrac{dy}{dx}=" + n(d, 4)));
        hh += row('Numerical check:', H.tex('\\dfrac{y(x+h)-y(x-h)}{2h}\\approx ' + n(num, 4)) + ' with ' + H.tex('h=0.00001') + '.');
        hh += '<p style="margin:4px 0;color:' + RED + '"><b>The tempting wrong rule</b> ' + H.tex(wsym) + ' gives ' + (isFinite(wrong) ? H.tex(n(wrong, 4)) : 'a value that is not defined here') + (isFinite(wrong) && Math.abs(wrong - d) < 1e-6 ? ', which happens to agree at this point only. Move ' + H.tex('x') + ' and it fails.' : ', which does not match.') + '</p>';
      }
      if (mode === 'chain') hh += '<p class="oc-small" style="margin:4px 0">JEE only: the chain rule is deleted from the CBSE 2025-26 Class 11 syllabus.</p>';
      out('rules-out', hh);
    }
  };

  M11start({
    id: 'ch12', n: 12, title: 'Limits and Derivatives',
    start: {
      lead: 'This chapter opens calculus. A limit asks what value a function is heading for as $x$ comes close to a point, even when the function is not defined at the point. The derivative is one special limit: the slope of a secant as its two points merge, which is also the instantaneous rate of change, like the speedometer reading of a car on the Mumbai-Pune expressway. Almost all of Class 12 calculus and a large part of JEE Main build on the two ideas here.',
      steps: [
        ['Get the idea of a limit.', 'Use the table lab: approach the point from both sides and compare LHL, RHL and the value.'],
        ['Learn the algebra of limits.', 'Substitute first; for $\\dfrac{0}{0}$ factorise, rationalise, or use $\\dfrac{x^n-a^n}{x-a}\\to na^{n-1}$.'],
        ['Master $\\dfrac{\\sin x}{x}\\to 1$.', 'See the area proof in the unit-circle lab, then reduce every trigonometric limit to it.'],
        ['Add the exponential and logarithmic limits.', 'Match the exponent with the denominator, as with sine.'],
        ['Define the derivative.', 'Secant to tangent, average to instantaneous speed. Practise first principles for $x^2$, $\\dfrac{1}{x}$, $\\sqrt{x}$, $\\sin x$, $\\cos x$.'],
        ['Use the rules.', 'Sum, product and quotient rules with polynomials and trigonometric functions. The chain rule is for JEE only this year.'],
        ['Use the six labs.', 'Predict the answer, move the control, and compare with the working shown.']
      ],
      note: 'CBSE 2025-26 names: the derivative as a rate of change and as the slope of a tangent, the intuitive idea of a limit, limits of polynomials and rational functions, trigonometric, exponential and logarithmic functions, the definition of the derivative, and the derivative of sum, difference, product and quotient of polynomial and trigonometric functions. The chain rule (derivatives of composite functions) is listed as deleted for 2025-26; it appears here only as a topic marked JEE and one mode of the rules lab.',
      facts: [
        ['\\text{LHL}=\\text{RHL}', 'needed for a limit to exist'],
        ['\\lim_{x\\to a}\\dfrac{x^n-a^n}{x-a}=na^{n-1}', 'standard algebraic limit'],
        ['\\lim_{x\\to 0}\\dfrac{\\sin x}{x}=1', '$x$ in radians'],
        ['\\lim_{x\\to 0}\\dfrac{e^x-1}{x}=1', 'standard exponential limit'],
        ["f'(x)=\\lim_{h\\to 0}\\dfrac{f(x+h)-f(x)}{h}", 'the derivative from first principles'],
        ["(uv)'=u'v+uv'", 'product rule; quotient rule $\\dfrac{u\'v-uv\'}{v^2}$']
      ],
      board: ['A high-value calculus chapter', 'Expect short limit evaluations (factorise, rationalise, trigonometric), a first principles derivative, and derivatives by the product and quotient rules. It is the only calculus chapter in Class 11.'],
      jee: 'JEE Main tests limits heavily: standard limits combined with algebra, indeterminate forms and limits at infinity. Derivatives from this chapter feed straight into the Class 12 calculus questions.'
    },
    T: T,
    SIMS: [
      { id: 'table', icon: '🎯', title: 'Limit from a table of values', desc: 'Approach a point from the left and the right with smaller and smaller gaps, and compare LHL, RHL and the value at the point.' },
      { id: 'method', icon: '🧮', title: 'Which method for this limit?', desc: 'Seven limits: substitution, factorising, rationalising, standard results, and one with no finite limit. Reveal the steps one at a time.' },
      { id: 'sinx', icon: '📐', title: 'Why $\\dfrac{\\sin x}{x}\\to 1$', desc: 'Shrink the angle in a unit circle and watch $\\sin x$, the arc $x$ and $\\tan x$ squeeze the ratio to $1$. Switch to degrees to see why radians matter.' },
      { id: 'sec', icon: '📏', title: 'Secant becomes tangent', desc: 'Slide the gap $h$ to $0$ from either side and watch the secant slope approach the derivative.' },
      { id: 'speed', icon: '🪨', title: 'Average and instantaneous speed', desc: 'A falling stone: average speed over shorter and shorter intervals settles to the speed at one instant.' },
      { id: 'rules', icon: '✖️', title: 'Product, quotient and chain rules', desc: 'Pick $u$ and $v$, see the rule, its value at a point, a numerical check, and the tempting wrong rule.' }
    ],
    S: { lf: 'hole', tk: 3, ml: 'fac', ms: 1, su: 'rad', sx: 0.8, sd: 30, sf: 'sq', sa: 1, sh: 1, vt: 2, vh: 0.5, rm: 'prod', ru: 'sq', rv: 'cos', rx: 1 },
    SIM: SIM,
    sheet: [
      { title: 'Standard limits', head: ['Limit', 'Value', 'Condition'], rows: [
        ['$\\lim_{x\\to a}\\dfrac{x^n-a^n}{x-a}$', '$na^{n-1}$', '$n$ a positive integer, or rational with $a>0$'],
        ['$\\lim_{x\\to 0}\\dfrac{\\sin x}{x}$', '$1$', '$x$ in radians'],
        ['$\\lim_{x\\to 0}\\dfrac{\\tan x}{x}$', '$1$', '$x$ in radians'],
        ['$\\lim_{x\\to 0}\\dfrac{1-\\cos x}{x}$', '$0$', 'and $\\dfrac{1-\\cos x}{x^2}\\to\\dfrac{1}{2}$'],
        ['$\\lim_{x\\to 0}\\dfrac{e^x-1}{x}$', '$1$', 'natural base $e$'],
        ['$\\lim_{x\\to 0}\\dfrac{\\log(1+x)}{x}$', '$1$', 'natural logarithm'],
        ['$\\lim_{x\\to 0}\\dfrac{a^x-1}{x}$', '$\\log a$', '$a>0$']
      ] },
      { title: 'What substitution tells you', head: ['On substituting', 'Meaning', 'Next step'], rows: [
        ['a real number', 'that is the limit', 'stop (polynomials, and rational functions with non-zero denominator)'],
        ['$\\dfrac{0}{0}$', 'indeterminate', 'factorise, rationalise or use a standard limit'],
        ['non-zero over $0$', 'no finite limit', 'check the signs of the left and right values']
      ] },
      { title: 'Standard derivatives', head: ['$f(x)$', "$f'(x)$", 'Note'], rows: [
        ['$x^n$', '$nx^{n-1}$', 'constant $c$ gives $0$'],
        ['$\\sin x$', '$\\cos x$', 'from first principles'],
        ['$\\cos x$', '$-\\sin x$', 'note the minus sign'],
        ['$\\tan x$', '$\\sec^2 x$', 'quotient rule on $\\dfrac{\\sin x}{\\cos x}$'],
        ['$\\cot x$', '$-\\operatorname{cosec}^2 x$', ''],
        ['$\\sec x$', '$\\sec x\\tan x$', ''],
        ['$\\operatorname{cosec} x$', '$-\\operatorname{cosec} x\\cot x$', '']
      ], note: 'With the sum, product and quotient rules these give the derivative of any polynomial and trigonometric expression in the syllabus.' }
    ],
    exam: {
      lead: 'Marks here go to clear method: show the substitution that gives $\\dfrac{0}{0}$, the step that removes it, and the standard result you use. In first principles answers, keep the limit sign on every line until $h$ is gone.',
      memory: [
        'The meaning of LHL and RHL, and the condition LHL $=$ RHL for a limit to exist.',
        'The standard limits for $\\dfrac{x^n-a^n}{x-a}$, $\\dfrac{\\sin x}{x}$, $\\dfrac{1-\\cos x}{x}$, $\\dfrac{e^x-1}{x}$ and $\\dfrac{\\log(1+x)}{x}$.',
        'The definition of the derivative at a point and as a function.',
        'The derivatives of $x^n$ and of the six trigonometric functions.',
        'The sum, product and quotient rules, with the order in the quotient rule.'
      ],
      board: [
        'For a limit, first write what substitution gives, then the simplification, then the limit.',
        'Name the standard result when you use it, for example “using $\\lim_{x\\to 0}\\dfrac{\\sin x}{x}=1$”.',
        'For first principles, start from $\\lim_{h\\to 0}\\dfrac{f(x+h)-f(x)}{h}$, simplify until $h$ cancels, then let $h\\to 0$.',
        'For piecewise functions, compute LHL and RHL separately and state whether they are equal.',
        'In the quotient rule, write $u$, $v$, $u^{\\prime}$, $v^{\\prime}$ first, then substitute.',
        'Avoid the chain rule this year: expand or use identities so that only the allowed rules are needed.'
      ],
      jee: [
        'Indeterminate forms beyond $\\dfrac{0}{0}$: $\\dfrac{\\infty}{\\infty}$, $\\infty-\\infty$ and $1^\\infty$.',
        'Limits at infinity: divide by the highest power of $x$.',
        'Recognise limits that are derivatives in disguise, such as $\\lim_{h\\to 0}\\dfrac{f(a+h)-f(a-h)}{2h}$.',
        'Expansions of $\\sin x$, $\\cos x$, $e^x$ and $\\log(1+x)$ near $0$ make harder limits quick.',
        'The chain rule is essential for JEE even though it is deleted from the 2025-26 school syllabus.'
      ],
      plan: [
        ['Days 1 and 2', 'Idea of a limit, LHL and RHL, algebra of limits. Use the table and method labs; do fifteen rational-function limits.'],
        ['Day 3', 'Trigonometric limits with the unit-circle lab. Do fifteen limits of the $\\dfrac{\\sin ax}{bx}$ and $1-\\cos$ types.'],
        ['Day 4', 'Exponential and logarithmic limits, then mixed revision of all limit types.'],
        ['Days 5 and 6', 'Derivative from first principles: $x^2$, $x^3$, $\\dfrac{1}{x}$, $\\sqrt{x}$, $\\sin x$, $\\cos x$. Use the secant and speed labs.'],
        ['Day 7', 'Product and quotient rules: twenty derivatives, checking a few with the rules lab. Finish with the formula sheet from memory.']
      ]
    }
  });
})();
