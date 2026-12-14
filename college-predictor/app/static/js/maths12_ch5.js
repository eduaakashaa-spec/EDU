/* Maths Studio (Class 12): Chapter 5, Continuity and Differentiability. Content and labs; the page is drawn by maths12_core.js. */
(function () {
  'use strict';
  var H = window.M12H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  /* a number for TeX (hyphen minus, no -0) */
  function n(v, d) { if (!isFinite(v)) return '\\text{not defined}'; var r = +v.toFixed(d == null ? 3 : d); if (r === 0) r = 0; return String(r); }
  function np(v, d) { var s = n(v, d); return s.charAt(0) === '-' ? '(' + s + ')' : s; }
  function clip(C, ax, fn) { var g = C.g; g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip(); fn(g); g.restore(); }
  function ring(g, x, y, col) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 5, 0, 7); g.stroke(); }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function out(id, html) { var o = H.$('#' + id); if (o) o.innerHTML = html; }
  function row(label, body) { return '<p style="margin:4px 0"><b>' + label + '</b> ' + body + '</p>'; }
  /* a short label in the top right corner of the plot, on a white patch so it stays readable over a curve */
  function tag(C, ax, text, col) { var g = C.g; g.font = 'bold 12px sans-serif'; var w = Math.min(g.measureText(text).width, ax.r - ax.l - 12), x = ax.r - 6 - w; g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(x - 5, ax.t + 1, w + 10, 18); g.fillStyle = col; g.textAlign = 'left'; g.fillText(text, x, ax.t + 14, w); }
  var SIM = {};
  var T = [];

  T.push({
    id: 'cont', icon: '🧵', name: 'Continuity at a point and on an interval',
    idea: 'A function is continuous at $x = a$ when its graph can be drawn through that point without lifting the pen. In symbols, three things must agree: the left hand limit, the right hand limit and the value $f(a)$. If any one differs, or does not exist, the function is discontinuous at $a$. A function is continuous on an interval when it is continuous at every point of it, using one-sided limits at the end points of a closed interval.',
    f: [
      ['\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)=f(a)', 'The test for continuity at $x = a$. Write all three and compare.'],
      ['\\text{LHL}=\\lim_{h\\to 0}f(a-h),\\ \\text{RHL}=\\lim_{h\\to 0}f(a+h)', 'How to compute one-sided limits, with $h > 0$.'],
      ['\\lim_{x\\to 0}\\dfrac{\\sin x}{x}=1,\\quad \\lim_{x\\to 0}\\dfrac{\\tan x}{x}=1', 'Standard limits used in “find $k$” questions with trigonometric pieces. $x$ is in radians.'],
      ['\\lim_{x\\to 0}\\dfrac{e^x-1}{x}=1,\\quad \\lim_{x\\to 0}\\dfrac{\\log(1+x)}{x}=1', 'Standard limits for exponential and logarithmic pieces.'],
      ['\\lim_{x\\to 0}\\dfrac{1-\\cos x}{x^2}=\\dfrac{1}{2}', 'Follows from $1-\\cos x = 2\\sin^2\\dfrac{x}{2}$. Saves time in MCQs.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Examine the continuity at $x = 2$ of $f(x)=\\begin{cases} 3x+1, & x\\le 2 \\\\ x^2+3, & x>2 \\end{cases}$',
        steps: ['$\\text{LHL}=\\lim_{x\\to 2^-}(3x+1)=3(2)+1=7$', '$\\text{RHL}=\\lim_{x\\to 2^+}(x^2+3)=4+3=7$', '$f(2)=3(2)+1=7$', 'LHL $=$ RHL $= f(2) = 7$, so the three values agree.'],
        ans: '$f$ is continuous at $x = 2$.' },
      { tag: 'Board 2 marks', q: 'Find $k$ so that $f(x)=\\begin{cases} kx+1, & x\\le 3 \\\\ x^2-2, & x>3 \\end{cases}$ is continuous at $x = 3$.',
        steps: ['$\\text{LHL}=\\lim_{x\\to 3^-}(kx+1)=3k+1$, and $f(3)=3k+1$', '$\\text{RHL}=\\lim_{x\\to 3^+}(x^2-2)=9-2=7$', 'For continuity, $3k+1=7$', '$3k=6 \\Rightarrow k=2$'],
        ans: '$k = 2$.' },
      { tag: 'Board 3 marks', q: 'Find $k$ if $f(x)=\\begin{cases} \\dfrac{1-\\cos 4x}{x^2}, & x\\ne 0 \\\\ k, & x=0 \\end{cases}$ is continuous at $x = 0$.',
        steps: ['Use $1-\\cos 4x = 2\\sin^2 2x$.', '$\\lim_{x\\to 0}\\dfrac{2\\sin^2 2x}{x^2}=\\lim_{x\\to 0}2\\left(\\dfrac{\\sin 2x}{2x}\\right)^2\\cdot 4$', '$=2\\cdot 1\\cdot 4=8$', 'For continuity, $f(0)=\\lim_{x\\to 0}f(x)$, so $k=8$.'],
        ans: '$k = 8$.' }
    ],
    rules: [
      ['Check three numbers every time: LHL, RHL and $f(a)$.', 'If the formula is the same on both sides of $a$ (as in $\\dfrac{\\sin kx}{x}$ for $x \\ne 0$), one two-sided limit is enough.'],
      ['Polynomials, $\\sin x$, $\\cos x$, $e^x$ and $|x|$ are continuous everywhere.', '$\\tan x$, $\\log x$ and rational functions are continuous only on their domains.'],
      ['The greatest integer function $[x]$ is discontinuous at every integer.', 'Between two consecutive integers it is constant, so it is continuous there.']
    ],
    hooks: [
      ['Left, right, at: all three meet.', 'Continuity at $a$ means LHL $=$ RHL $= f(a)$.'],
      ['Pen test.', 'If you must lift the pen at $a$, the function is discontinuous at $a$.']
    ],
    mist: ['Showing LHL $=$ RHL and stopping. The limit existing is not enough: it must also equal $f(a)$.', 'Putting $x = a$ into the wrong piece. Read the inequality signs to see which piece owns $x = a$.', 'Using $\\dfrac{\\sin 2x}{x}\\to 1$. It tends to $2$: make the angle and the denominator match first.'],
    board: 'One MCQ or a 2-mark question: test continuity at a joining point, or find the constant $k$ (sometimes two constants $a$, $b$) that makes a piecewise function continuous.',
    jee: 'Continuity of functions built from $[x]$, $|x|$, $\\{x\\}$ and limits such as $1^{\\infty}$ forms, and counting the points of discontinuity in an interval.',
    sim: 'cont'
  });
  T.push({
    id: 'alg', icon: '➕', name: 'Algebra of continuous functions',
    idea: 'You rarely need limits to prove continuity. If $f$ and $g$ are continuous at a point, so are $f+g$, $f-g$, $fg$ and $\\dfrac{f}{g}$ (where $g \\ne 0$). A continuous function of a continuous function is also continuous. So a function built from polynomials, $\\sin$, $\\cos$, $e^x$, $\\log$ and $|x|$ is continuous wherever it is defined, and the only points to check by limits are the joining points of a piecewise definition.',
    f: [
      ['(f\\pm g),\\ (fg)\\ \\text{continuous at } c', 'When $f$ and $g$ are both continuous at $c$.'],
      ['\\dfrac{f}{g}\\ \\text{continuous at } c \\text{ if } g(c)\\ne 0', 'So a rational function is continuous except where its denominator is zero.'],
      ['(f\\circ g)\\ \\text{continuous at } c', 'When $g$ is continuous at $c$ and $f$ is continuous at $g(c)$.'],
      ['|f(x)|\\ \\text{continuous}', 'When $f$ is continuous, because $|x|$ is continuous and $|f|$ is a composite.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Show that $f(x)=\\sin(x^2)$ is continuous at every real number.',
        steps: ['Write $f = h\\circ g$ with $g(x)=x^2$ and $h(x)=\\sin x$.', '$g$ is a polynomial, so it is continuous for all real $x$.', '$h(x)=\\sin x$ is continuous for all real $x$.', 'A composite of continuous functions is continuous.'],
        ans: '$f(x)=\\sin(x^2)$ is continuous on $\\mathbb{R}$.' },
      { tag: 'Board 2 marks', q: 'For which real $x$ is $f(x)=\\dfrac{x^2-9}{x^2-5x+6}$ continuous?',
        steps: ['$x^2-5x+6=(x-2)(x-3)$, which is zero at $x=2$ and $x=3$.', 'Numerator and denominator are polynomials, so both are continuous everywhere.', 'A quotient of continuous functions is continuous where the denominator is not zero.', '$f$ is not defined at $x=2$ and $x=3$, so it cannot be continuous there.'],
        ans: 'Continuous at every real $x$ except $x = 2$ and $x = 3$.' },
      { tag: 'Board 3 marks', q: 'Find $a$ and $b$ so that $f(x)=\\begin{cases} 3, & x\\le 1 \\\\ ax+b, & 1<x<5 \\\\ 11, & x\\ge 5 \\end{cases}$ is continuous.',
        steps: ['Each piece is a polynomial, so only $x=1$ and $x=5$ need checking.', 'At $x=1$: LHL $=3$, RHL $=a+b$, so $a+b=3$.', 'At $x=5$: LHL $=5a+b$, RHL $=11$, so $5a+b=11$.', 'Subtract: $4a=8 \\Rightarrow a=2$, then $b=3-2=1$.'],
        ans: '$a = 2$, $b = 1$.' }
    ],
    rules: [
      ['Name the building blocks and quote the algebra: “sum, product, quotient or composite of continuous functions”.', 'For a quotient you must also say the denominator is not zero at the point.'],
      ['Only joining points need a limit check in a piecewise function.', 'Also check points where a piece itself breaks, such as a zero of a denominator inside its own interval.']
    ],
    hooks: [
      ['Continuous in, continuous out.', 'Add, subtract, multiply, divide (by non-zero) or compose continuous functions and the result is continuous.']
    ],
    mist: ['Calling a rational function “continuous everywhere” without removing the zeros of the denominator.', 'Solving for two constants from one joining point. Two unknowns need two joining points, one equation from each.'],
    board: 'A 2-mark or 3-mark question: find two constants $a$ and $b$ from two joining points, or justify continuity of a composite such as $|\\cos x|$ or $\\sin|x|$.',
    jee: 'Continuity of composites $f(g(x))$ where $g$ is piecewise: find the points where $g$ breaks and where $g(x)$ hits a break of $f$.',
    sim: 'cont'
  });

  T.push({
    id: 'diff', icon: '📐', name: 'Differentiability and its link with continuity',
    idea: "The derivative of $f$ at $c$ is the limit of the slope of the chord through $(c, f(c))$. It exists only when the left hand derivative and the right hand derivative are equal and finite. Every differentiable function is continuous, but a continuous function need not be differentiable: $|x|$ is continuous at $0$ yet has a corner there. A graph fails to be differentiable at a jump, a corner or a vertical tangent.",
    f: [
      ["f'(c)=\\lim_{h\\to 0}\\dfrac{f(c+h)-f(c)}{h}", 'Definition of the derivative at $x = c$ (first principle).'],
      ["Lf'(c)=\\lim_{h\\to 0^-}\\dfrac{f(c+h)-f(c)}{h}", 'Left hand derivative. The right hand derivative $Rf^{\\prime}(c)$ uses $h \\to 0^+$.'],
      ["Lf'(c)=Rf'(c)\\ \\Rightarrow\\ f \\text{ differentiable at } c", 'Both must exist, be finite and be equal.'],
      ['\\text{differentiable}\\Rightarrow\\text{continuous}', 'The converse is false: $|x|$ at $x = 0$.'],
      ["(uv)'=u'v+uv',\\quad \\left(\\dfrac{u}{v}\\right)'=\\dfrac{u'v-uv'}{v^2}", 'Product and quotient rules from Class 11, used throughout the chapter.']
    ],
    ex: [
      { tag: 'Board 3 marks', q: 'Show that $f(x)=|x-3|$ is continuous but not differentiable at $x = 3$.',
        steps: ['$\\lim_{x\\to 3}|x-3|=0=f(3)$, so $f$ is continuous at $3$.', "$Lf'(3)=\\lim_{h\\to 0^-}\\dfrac{|h|-0}{h}=\\lim_{h\\to 0^-}\\dfrac{-h}{h}=-1$", "$Rf'(3)=\\lim_{h\\to 0^+}\\dfrac{|h|-0}{h}=\\lim_{h\\to 0^+}\\dfrac{h}{h}=1$", "$Lf'(3)\\ne Rf'(3)$, so the derivative does not exist at $3$."],
        ans: '$f$ is continuous at $x = 3$ but not differentiable there (a corner).' },
      { tag: 'Board 3 marks', q: 'Find $a$ and $b$ if $f(x)=\\begin{cases} x^2+1, & x\\le 1 \\\\ ax+b, & x>1 \\end{cases}$ is differentiable at $x = 1$.',
        steps: ['Differentiable implies continuous: LHL $=2$, RHL $=a+b$, so $a+b=2$.', "$Lf'(1)=\\dfrac{d}{dx}(x^2+1)$ at $x=1$, which is $2(1)=2$.", "$Rf'(1)=\\dfrac{d}{dx}(ax+b)=a$", "$Lf'(1)=Rf'(1)\\Rightarrow a=2$, then $b=2-2=0$."],
        ans: '$a = 2$, $b = 0$.' },
      { tag: 'JEE', q: 'Is $f(x)=x|x|$ differentiable at $x = 0$? Find $f^{\\prime}(x)$.',
        steps: ['$f(x)=x^2$ for $x\\ge 0$ and $f(x)=-x^2$ for $x<0$, with $f(0)=0$.', "$Rf'(0)=\\lim_{h\\to 0^+}\\dfrac{h^2-0}{h}=\\lim_{h\\to 0^+}h=0$", "$Lf'(0)=\\lim_{h\\to 0^-}\\dfrac{-h^2-0}{h}=\\lim_{h\\to 0^-}(-h)=0$", "Both are $0$, so $f'(0)=0$.", "For $x>0$, $f'(x)=2x$. For $x<0$, $f'(x)=-2x$."],
        ans: "Yes. $f'(x)=2|x|$ for all real $x$." }
    ],
    rules: [
      ['To test differentiability at a joining point, first test continuity.', 'If the function is not continuous there, stop: it cannot be differentiable.'],
      ['Corner, jump or vertical tangent means not differentiable.', '$x|x|$ and $x^3$ look “pointed” in a table of values but are smooth: always compute both one-sided derivatives.'],
      ['$|x-a|$ is not differentiable at $x = a$.', '$(x-a)|x-a|$ is differentiable at $a$, because the extra factor is zero there.']
    ],
    hooks: [
      ['D implies C, not C implies D.', 'Differentiable $\\Rightarrow$ continuous. Counterexample for the converse: $|x|$ at $0$.'],
      ['Two slopes must shake hands.', 'Left slope $=$ right slope, both finite.']
    ],
    mist: ['Matching only the derivatives of the two pieces and forgetting the continuity equation. You need both to find two constants.', 'Writing $\\dfrac{|h|}{h}=1$ for all $h$. For $h<0$ it is $-1$.', 'Saying $x^{1/3}$ is differentiable at $0$ because the graph has no corner. Its tangent is vertical, so the slope is not finite.'],
    board: 'A 3-mark question: show a function is continuous but not differentiable at a point, or find constants so that a piecewise function is differentiable. MCQs ask for the number of points of non-differentiability of $|x-1|+|x-2|$ type functions.',
    jee: 'Counting points of non-differentiability of functions with $|\\ |$, $[\\ ]$, max and min, and finding constants for differentiability of piecewise functions with trigonometric or exponential pieces.',
    sim: 'diffy', sim2: 'tan'
  });
  T.push({
    id: 'chain', icon: '🔗', name: 'Derivatives of composite functions: the chain rule',
    idea: 'A composite function is a function inside a function, such as $\\sin(x^2+5)$. Call the inside $u$. Then $y$ depends on $u$ and $u$ depends on $x$, and the rates multiply. In practice you differentiate the outer function keeping the inside unchanged, then multiply by the derivative of the inside. With three layers you multiply three derivatives.',
    f: [
      ['\\dfrac{dy}{dx}=\\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}', 'Chain rule with $y=f(u)$ and $u=g(x)$.'],
      ["\\dfrac{d}{dx}f(g(x))=f'(g(x))\\,g'(x)", 'The same rule in function notation: outer derivative at the inside, times inner derivative.'],
      ['\\dfrac{dy}{dx}=\\dfrac{dy}{du}\\cdot\\dfrac{du}{dv}\\cdot\\dfrac{dv}{dx}', 'Three layers, for example $\\cos^3(2x+1)$.'],
      ['\\dfrac{d}{dx}u^n=n\\,u^{n-1}\\dfrac{du}{dx}', 'Power of a function. With $n=\\dfrac{1}{2}$: $\\dfrac{d}{dx}\\sqrt{u}=\\dfrac{1}{2\\sqrt{u}}\\dfrac{du}{dx}$.'],
      ['\\dfrac{d}{dx}\\sin(ax+b)=a\\cos(ax+b)', 'A linear inside only multiplies by $a$. The same holds for $\\cos$, $e^{ax+b}$ and so on.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Differentiate $y=\\sin(x^2+5)$ with respect to $x$.',
        steps: ['Let $u=x^2+5$, so $y=\\sin u$.', '$\\dfrac{dy}{du}=\\cos u$ and $\\dfrac{du}{dx}=2x$', '$\\dfrac{dy}{dx}=\\cos u\\cdot 2x$', 'Put $u$ back: $\\dfrac{dy}{dx}=2x\\cos(x^2+5)$'],
        ans: '$\\dfrac{dy}{dx}=2x\\cos(x^2+5)$' },
      { tag: 'Board 2 marks', q: 'Differentiate $y=\\sqrt{3x^2+2x+1}$ with respect to $x$.',
        steps: ['Let $u=3x^2+2x+1$, so $y=\\sqrt{u}$.', '$\\dfrac{dy}{du}=\\dfrac{1}{2\\sqrt{u}}$ and $\\dfrac{du}{dx}=6x+2$', '$\\dfrac{dy}{dx}=\\dfrac{6x+2}{2\\sqrt{3x^2+2x+1}}$', 'Cancel $2$: $\\dfrac{dy}{dx}=\\dfrac{3x+1}{\\sqrt{3x^2+2x+1}}$'],
        ans: '$\\dfrac{dy}{dx}=\\dfrac{3x+1}{\\sqrt{3x^2+2x+1}}$' },
      { tag: 'Board 3 marks', q: 'Differentiate $y=\\cos^3(2x+1)$ with respect to $x$.',
        steps: ['Three layers: $y=u^3$, $u=\\cos v$, $v=2x+1$.', '$\\dfrac{dy}{du}=3u^2$, $\\dfrac{du}{dv}=-\\sin v$, $\\dfrac{dv}{dx}=2$', '$\\dfrac{dy}{dx}=3u^2\\cdot(-\\sin v)\\cdot 2$', '$=-6\\cos^2(2x+1)\\sin(2x+1)$'],
        ans: '$\\dfrac{dy}{dx}=-6\\cos^2(2x+1)\\sin(2x+1)$' }
    ],
    rules: [
      ['Differentiate from the outside in, and never change the inside while differentiating the outside.', 'Stop only when the innermost function is $x$ itself.'],
      ['$\\sin^2 x$ means $(\\sin x)^2$: the power is the outer function.', '$\\sin x^2$ means $\\sin(x^2)$: here the sine is the outer function.'],
      ['Angles in degrees need a conversion first.', '$\\sin x^{\\circ}=\\sin\\dfrac{\\pi x}{180}$, so its derivative is $\\dfrac{\\pi}{180}\\cos x^{\\circ}$.']
    ],
    hooks: [
      ['Peel the onion.', 'One layer at a time from the outside, multiplying the derivatives of the layers.'],
      ['The $du$ cancels.', '$\\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}$ looks like a fraction product, which helps you remember the order.']
    ],
    mist: ['Forgetting the inner derivative: writing $\\dfrac{d}{dx}\\sin(x^2)=\\cos(x^2)$ without the factor $2x$.', 'Differentiating the inside as well as the outside in one step, such as $\\cos(2x)$ for $\\dfrac{d}{dx}\\sin(x^2)$.', 'Dropping the minus sign from $\\dfrac{d}{dx}\\cos u=-\\sin u\\dfrac{du}{dx}$.'],
    board: 'Rarely asked alone. It is the tool inside every 2-mark and 3-mark derivative, and MCQs test one quick chain such as $\\dfrac{d}{dx}\\sec(\\tan\\sqrt{x})$.',
    jee: "Derivative of $f(g(x))$ at a point from given values of $f$, $g$, $f'$ and $g'$, and derivatives of inverse functions using $g'(f(x))\\,f'(x)=1$.",
    sim: 'chain'
  });

  T.push({
    id: 'impl', icon: '🧩', name: 'Implicit functions and inverse trigonometric functions',
    idea: 'When $x$ and $y$ are tied by one equation such as $x^2+xy+y^2=7$ and $y$ is not isolated, differentiate both sides with respect to $x$. Every term in $y$ is a function of $x$, so the chain rule adds a factor $\\dfrac{dy}{dx}$. Then collect the $\\dfrac{dy}{dx}$ terms and solve. The derivatives of inverse trigonometric functions come from the same idea: $y=\\sin^{-1}x$ means $\\sin y=x$. For expressions such as $\\tan^{-1}\\dfrac{2x}{1-x^2}$, substitute first so that the expression collapses.',
    f: [
      ['\\dfrac{d}{dx}y^n=n\\,y^{n-1}\\dfrac{dy}{dx}', 'Any function of $y$ picks up $\\dfrac{dy}{dx}$. Example: $\\dfrac{d}{dx}\\sin y=\\cos y\\dfrac{dy}{dx}$.'],
      ['\\dfrac{d}{dx}(xy)=y+x\\dfrac{dy}{dx}', 'Product rule on a mixed term.'],
      ['\\dfrac{d}{dx}\\sin^{-1}x=\\dfrac{1}{\\sqrt{1-x^2}}', 'For $-1<x<1$. $\\dfrac{d}{dx}\\cos^{-1}x$ is the negative of this.'],
      ['\\dfrac{d}{dx}\\tan^{-1}x=\\dfrac{1}{1+x^2}', 'For all real $x$. $\\dfrac{d}{dx}\\cot^{-1}x$ is the negative of this.'],
      ['\\dfrac{d}{dx}\\sec^{-1}x=\\dfrac{1}{|x|\\sqrt{x^2-1}}', 'For $|x|>1$. $\\dfrac{d}{dx}\\operatorname{cosec}^{-1}x$ is the negative of this.'],
      ['\\dfrac{dy}{dx}=\\dfrac{1}{dx/dy}', 'When $x$ is given as a function of $y$ and $\\dfrac{dx}{dy}\\ne 0$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find $\\dfrac{dy}{dx}$ at the point $(1, 2)$ if $x^2+xy+y^2=7$.',
        steps: ['Differentiate both sides: $2x+y+x\\dfrac{dy}{dx}+2y\\dfrac{dy}{dx}=0$', 'Collect: $(x+2y)\\dfrac{dy}{dx}=-(2x+y)$', '$\\dfrac{dy}{dx}=-\\dfrac{2x+y}{x+2y}$', 'At $(1,2)$: $\\dfrac{dy}{dx}=-\\dfrac{2+2}{1+4}=-\\dfrac{4}{5}$'],
        ans: '$\\dfrac{dy}{dx}=-\\dfrac{2x+y}{x+2y}$, which is $-\\dfrac{4}{5}$ at $(1,2)$.' },
      { tag: 'Board 3 marks', q: 'Differentiate $y=\\tan^{-1}\\dfrac{2x}{1-x^2}$ for $-1<x<1$.',
        steps: ['Put $x=\\tan\\theta$, with $-\\dfrac{\\pi}{4}<\\theta<\\dfrac{\\pi}{4}$.', '$\\dfrac{2x}{1-x^2}=\\dfrac{2\\tan\\theta}{1-\\tan^2\\theta}=\\tan 2\\theta$', '$2\\theta$ lies in $\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$, so $y=\\tan^{-1}(\\tan 2\\theta)=2\\theta$', '$y=2\\tan^{-1}x$', '$\\dfrac{dy}{dx}=\\dfrac{2}{1+x^2}$'],
        ans: '$\\dfrac{dy}{dx}=\\dfrac{2}{1+x^2}$' },
      { tag: 'Board 3 marks', q: 'If $\\sin y=x\\sin(a+y)$, prove that $\\dfrac{dy}{dx}=\\dfrac{\\sin^2(a+y)}{\\sin a}$.',
        steps: ['Isolate $x$: $x=\\dfrac{\\sin y}{\\sin(a+y)}$', '$\\dfrac{dx}{dy}=\\dfrac{\\cos y\\sin(a+y)-\\sin y\\cos(a+y)}{\\sin^2(a+y)}$', 'Numerator $=\\sin\\big((a+y)-y\\big)=\\sin a$', '$\\dfrac{dx}{dy}=\\dfrac{\\sin a}{\\sin^2(a+y)}$', 'Take the reciprocal: $\\dfrac{dy}{dx}=\\dfrac{\\sin^2(a+y)}{\\sin a}$'],
        ans: '$\\dfrac{dy}{dx}=\\dfrac{\\sin^2(a+y)}{\\sin a}$, as required.' }
    ],
    rules: [
      ['Every $y$-term carries $\\dfrac{dy}{dx}$ after differentiation.', 'A pure $x$-term does not, and a constant gives $0$.'],
      ['Simplify an inverse trigonometric expression by substitution before differentiating.', 'State the range of $\\theta$, because $\\tan^{-1}(\\tan 2\\theta)=2\\theta$ only when $2\\theta$ is in the principal value branch.'],
      ['If the “prove that” answer has no $x$, isolate $x$ and find $\\dfrac{dx}{dy}$ first.', 'Then take the reciprocal. Direct implicit differentiation also works but is longer.']
    ],
    hooks: [
      ['“co” functions carry the minus.', 'The derivatives of $\\cos^{-1}x$, $\\cot^{-1}x$ and $\\operatorname{cosec}^{-1}x$ are the negatives of those of $\\sin^{-1}x$, $\\tan^{-1}x$ and $\\sec^{-1}x$.'],
      ['$2x$ over $1\\pm x^2$: think $\\tan\\theta$.', '$\\sqrt{1-x^2}$: think $x=\\sin\\theta$. $\\sqrt{1+x^2}$: think $x=\\tan\\theta$.']
    ],
    mist: ['Writing $\\dfrac{d}{dx}(y^2)=2y$ and losing the factor $\\dfrac{dy}{dx}$.', 'Treating $xy$ as a single term and writing its derivative as $\\dfrac{dy}{dx}$ only.', 'Reading $\\sin^{-1}x$ as $\\dfrac{1}{\\sin x}$. It is the inverse function, not the reciprocal.'],
    board: 'A 2-mark or 3-mark question: $\\dfrac{dy}{dx}$ for an implicit relation, a “prove that” such as the $\\sin y=x\\sin(a+y)$ type, or an inverse trigonometric expression simplified by substitution.',
    jee: 'Derivative of one inverse trigonometric expression with respect to another, and slopes of implicit curves at a given point. The interval of $x$ decides the simplified form, so check the branch.',
    sim: 'chain'
  });
  T.push({
    id: 'explog', icon: '📈', name: 'Exponential and logarithmic functions, logarithmic differentiation',
    idea: 'The exponential function $e^x$ is its own derivative, and its inverse, the natural logarithm $\\log x$, has derivative $\\dfrac{1}{x}$. In NCERT, $\\log x$ without a base means $\\log_e x$. When a function has a variable both in the base and in the power, such as $x^{\\sin x}$, neither the power rule nor the exponential rule applies. Take logarithms of both sides first, then differentiate implicitly. The same trick turns long products and quotients into sums.',
    f: [
      ['\\dfrac{d}{dx}e^x=e^x,\\quad \\dfrac{d}{dx}e^{ax}=a\\,e^{ax}', 'Exponential function and its chain-rule form.'],
      ['\\dfrac{d}{dx}\\log x=\\dfrac{1}{x}', 'Natural logarithm, for $x>0$. With an inside: $\\dfrac{d}{dx}\\log u=\\dfrac{1}{u}\\dfrac{du}{dx}$.'],
      ['\\dfrac{d}{dx}a^x=a^x\\log a', 'Constant base $a>0$, variable power.'],
      ['\\dfrac{d}{dx}\\log_a x=\\dfrac{1}{x\\log a}', 'From the change of base $\\log_a x=\\dfrac{\\log x}{\\log a}$.'],
      ['y=u^v\\Rightarrow \\log y=v\\log u', 'First step of logarithmic differentiation, valid for $u>0$.'],
      ["\\dfrac{dy}{dx}=u^v\\left[v'\\log u+\\dfrac{v\\,u'}{u}\\right]", 'Result for $y=u^v$ with $u$, $v$ functions of $x$. Derive it each time in a board answer.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Differentiate $y=e^{3x}\\log 2x$ with respect to $x$, for $x>0$.',
        steps: ['Product rule: $\\dfrac{dy}{dx}=\\dfrac{d}{dx}(e^{3x})\\cdot\\log 2x+e^{3x}\\cdot\\dfrac{d}{dx}(\\log 2x)$', '$\\dfrac{d}{dx}e^{3x}=3e^{3x}$', '$\\dfrac{d}{dx}\\log 2x=\\dfrac{1}{2x}\\cdot 2=\\dfrac{1}{x}$', '$\\dfrac{dy}{dx}=3e^{3x}\\log 2x+\\dfrac{e^{3x}}{x}$'],
        ans: '$\\dfrac{dy}{dx}=e^{3x}\\left(3\\log 2x+\\dfrac{1}{x}\\right)$' },
      { tag: 'Board 3 marks', q: 'Differentiate $y=x^{\\sin x}$ with respect to $x$, for $x>0$.',
        steps: ['Take logarithms: $\\log y=\\sin x\\cdot\\log x$', 'Differentiate: $\\dfrac{1}{y}\\dfrac{dy}{dx}=\\cos x\\log x+\\dfrac{\\sin x}{x}$', 'Multiply by $y$: $\\dfrac{dy}{dx}=y\\left(\\cos x\\log x+\\dfrac{\\sin x}{x}\\right)$', 'Replace $y$ by $x^{\\sin x}$.'],
        ans: '$\\dfrac{dy}{dx}=x^{\\sin x}\\left(\\cos x\\log x+\\dfrac{\\sin x}{x}\\right)$' },
      { tag: 'Board 3 marks', q: 'If $x^y=e^{x-y}$, prove that $\\dfrac{dy}{dx}=\\dfrac{\\log x}{(1+\\log x)^2}$.',
        steps: ['Take logarithms: $y\\log x=(x-y)\\log e=x-y$', '$y(1+\\log x)=x\\Rightarrow y=\\dfrac{x}{1+\\log x}$', 'Quotient rule: $\\dfrac{dy}{dx}=\\dfrac{(1+\\log x)\\cdot 1-x\\cdot\\dfrac{1}{x}}{(1+\\log x)^2}$', 'Numerator $=1+\\log x-1=\\log x$'],
        ans: '$\\dfrac{dy}{dx}=\\dfrac{\\log x}{(1+\\log x)^2}$, as required.' }
    ],
    rules: [
      ['Variable in base and power: take $\\log$ first.', 'For a sum such as $y=x^x+(\\sin x)^x$, do not take $\\log$ of the whole sum. Put $y=u+v$ and differentiate $u$ and $v$ separately.'],
      ['$x^n$ uses the power rule and $a^x$ uses $a^x\\log a$.', '$x^x$ uses neither: its derivative is $x^x(1+\\log x)$.'],
      ['$\\log$ of a product becomes a sum, of a quotient a difference, of a power a multiple.', 'There is no rule for $\\log(u+v)$.']
    ],
    hooks: [
      ['$e^x$ copies itself.', 'Differentiate $e^x$ any number of times and it stays $e^x$.'],
      ['Log brings the power down.', '$\\log u^v=v\\log u$ turns a hard power into an easy product.']
    ],
    mist: ['Writing $\\dfrac{d}{dx}x^x=x\\cdot x^{x-1}$. The power rule needs a constant power.', 'Forgetting to multiply back by $y$ after differentiating $\\log y$.', 'Writing $\\dfrac{d}{dx}\\log 2x=\\dfrac{1}{2x}$ and missing the inner derivative $2$.'],
    board: 'A 3-mark question on logarithmic differentiation: $y=x^{\\sin x}+(\\sin x)^{\\cos x}$ type sums, or a “prove that” from a relation such as $x^y=e^{x-y}$ or $x^y=y^x$.',
    jee: 'Derivatives of $f(x)^{g(x)}$ at a point, limits of the $1^{\\infty}$ form handled through $e$ and $\\log$, and functional equations whose solution is exponential.',
    sim: 'tan'
  });

  T.push({
    id: 'param', icon: '🌀', name: 'Derivatives of functions in parametric forms',
    idea: 'Sometimes $x$ and $y$ are both given in terms of a third variable $t$ (or $\\theta$), called a parameter. Each value of $t$ gives one point of the curve. To find the slope you do not need to eliminate $t$: differentiate $x$ and $y$ with respect to $t$ and divide. The answer is usually left in terms of the parameter.',
    f: [
      ['\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}', 'For $x=f(t)$, $y=g(t)$, wherever $\\dfrac{dx}{dt}\\ne 0$.'],
      ['\\dfrac{d^2y}{dx^2}=\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)\\cdot\\dfrac{dt}{dx}', 'Second derivative in parametric form: differentiate $\\dfrac{dy}{dx}$ with respect to $t$, then divide by $\\dfrac{dx}{dt}$.'],
      ['x=a\\cos t,\\ y=b\\sin t:\\ \\dfrac{dy}{dx}=-\\dfrac{b}{a}\\cot t', 'Ellipse (circle when $a=b$).'],
      ['x=at^2,\\ y=2at:\\ \\dfrac{dy}{dx}=\\dfrac{1}{t}', 'Parabola $y^2=4ax$, for $t\\ne 0$.'],
      ['\\dfrac{du}{dv}=\\dfrac{du/dx}{dv/dx}', 'Derivative of one function with respect to another function, using $x$ as the parameter.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find $\\dfrac{dy}{dx}$ if $x=at^2$ and $y=2at$, $t\\ne 0$.',
        steps: ['$\\dfrac{dx}{dt}=2at$', '$\\dfrac{dy}{dt}=2a$', '$\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}=\\dfrac{2a}{2at}$'],
        ans: '$\\dfrac{dy}{dx}=\\dfrac{1}{t}$' },
      { tag: 'Board 3 marks', q: 'Find $\\dfrac{dy}{dx}$ at $\\theta=\\dfrac{\\pi}{2}$ if $x=a(\\theta-\\sin\\theta)$ and $y=a(1-\\cos\\theta)$.',
        steps: ['$\\dfrac{dx}{d\\theta}=a(1-\\cos\\theta)$', '$\\dfrac{dy}{d\\theta}=a\\sin\\theta$', '$\\dfrac{dy}{dx}=\\dfrac{\\sin\\theta}{1-\\cos\\theta}$', 'Half angles: $\\dfrac{2\\sin\\frac{\\theta}{2}\\cos\\frac{\\theta}{2}}{2\\sin^2\\frac{\\theta}{2}}=\\cot\\dfrac{\\theta}{2}$', 'At $\\theta=\\dfrac{\\pi}{2}$: $\\cot\\dfrac{\\pi}{4}=1$'],
        ans: '$\\dfrac{dy}{dx}=\\cot\\dfrac{\\theta}{2}$, which is $1$ at $\\theta=\\dfrac{\\pi}{2}$.' },
      { tag: 'Board 3 marks', q: 'Find $\\dfrac{dy}{dx}$ at $\\theta=\\dfrac{\\pi}{6}$ if $x=2\\cos^3\\theta$ and $y=2\\sin^3\\theta$.',
        steps: ['$\\dfrac{dx}{d\\theta}=6\\cos^2\\theta\\cdot(-\\sin\\theta)=-6\\cos^2\\theta\\sin\\theta$', '$\\dfrac{dy}{d\\theta}=6\\sin^2\\theta\\cos\\theta$', '$\\dfrac{dy}{dx}=\\dfrac{6\\sin^2\\theta\\cos\\theta}{-6\\cos^2\\theta\\sin\\theta}=-\\tan\\theta$', 'At $\\theta=\\dfrac{\\pi}{6}$: $-\\tan\\dfrac{\\pi}{6}=-\\dfrac{1}{\\sqrt{3}}$'],
        ans: '$\\dfrac{dy}{dx}=-\\tan\\theta$, which is $-\\dfrac{1}{\\sqrt{3}}$ at $\\theta=\\dfrac{\\pi}{6}$.' }
    ],
    rules: [
      ['$y$ on top, $x$ below: $\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}$.', 'Not defined where $\\dfrac{dx}{dt}=0$. There the tangent is vertical if $\\dfrac{dy}{dt}\\ne 0$.'],
      ['Simplify with half-angle or double-angle identities before substituting a value.', 'Leave the general answer in terms of the parameter unless the question asks for $x$ and $y$.'],
      ['For $\\dfrac{d^2y}{dx^2}$, divide by $\\dfrac{dx}{dt}$ a second time.', 'It is not $\\dfrac{d^2y/dt^2}{d^2x/dt^2}$.']
    ],
    hooks: [
      ['Divide the two speeds.', 'Slope $=$ (rate of $y$) $\\div$ (rate of $x$), both with respect to the same parameter.']
    ],
    mist: ['Inverting the ratio and writing $\\dfrac{dx/dt}{dy/dt}$.', 'Finding $\\dfrac{d^2y}{dx^2}$ by differentiating $\\dfrac{dy}{dx}$ with respect to $t$ and stopping, without multiplying by $\\dfrac{dt}{dx}$.', 'Substituting the value of $\\theta$ before differentiating.'],
    board: 'A 2-mark or 3-mark question: $\\dfrac{dy}{dx}$ at a given value of the parameter for cycloid-type or $\\cos^3$, $\\sin^3$ curves, or the derivative of one function with respect to another.',
    jee: '$\\dfrac{d^2y}{dx^2}$ at a given parameter value, and the derivative of one inverse trigonometric expression with respect to another.',
    sim: 'para'
  });
  T.push({
    id: 'second', icon: '🔁', name: 'Second order derivatives',
    idea: "Differentiate $\\dfrac{dy}{dx}$ once more and you get the second order derivative, written $\\dfrac{d^2y}{dx^2}$, $y''$ or $y_2$. It measures how fast the slope itself is changing. Board questions usually ask you to prove a relation connecting $y$, $y_1$ and $y_2$. The clean way is to remove roots and fractions from the first derivative before differentiating again.",
    f: [
      ['\\dfrac{d^2y}{dx^2}=\\dfrac{d}{dx}\\left(\\dfrac{dy}{dx}\\right)', "Definition. Other notations: $y''$, $y_2$, $f''(x)$, $D^2y$."],
      ["(uv)''=u''v+2u'v'+uv''", 'Second derivative of a product, from applying the product rule twice.'],
      ['y=e^{mx}\\Rightarrow y_1=m\\,e^{mx},\\ y_2=m^2e^{mx}', 'Each differentiation multiplies by $m$.'],
      ['y=\\sin mx\\Rightarrow y_2=-m^2\\sin mx', 'So $y_2+m^2y=0$. The same holds for $\\cos mx$ and for $A\\sin mx+B\\cos mx$.'],
      ['\\dfrac{d^2y}{dx^2}=\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)\\div\\dfrac{dx}{dt}', 'Parametric form.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find $\\dfrac{d^2y}{dx^2}$ if $y=x^3\\log x$, $x>0$.',
        steps: ['$\\dfrac{dy}{dx}=3x^2\\log x+x^3\\cdot\\dfrac{1}{x}=3x^2\\log x+x^2$', '$\\dfrac{d^2y}{dx^2}=6x\\log x+3x^2\\cdot\\dfrac{1}{x}+2x$', '$=6x\\log x+3x+2x$'],
        ans: '$\\dfrac{d^2y}{dx^2}=6x\\log x+5x=x(6\\log x+5)$' },
      { tag: 'Board 3 marks', q: 'If $y=2e^{4x}+5e^{-x}$, show that $\\dfrac{d^2y}{dx^2}-3\\dfrac{dy}{dx}-4y=0$.',
        steps: ['$\\dfrac{dy}{dx}=8e^{4x}-5e^{-x}$', '$\\dfrac{d^2y}{dx^2}=32e^{4x}+5e^{-x}$', 'LHS $=(32e^{4x}+5e^{-x})-3(8e^{4x}-5e^{-x})-4(2e^{4x}+5e^{-x})$', 'Coefficient of $e^{4x}$: $32-24-8=0$', 'Coefficient of $e^{-x}$: $5+15-20=0$'],
        ans: 'LHS $=0=$ RHS, so the relation holds.' },
      { tag: 'Board 5 marks', q: 'If $y=(\\sin^{-1}x)^2$, prove that $(1-x^2)\\dfrac{d^2y}{dx^2}-x\\dfrac{dy}{dx}=2$.',
        steps: ['$y_1=\\dfrac{2\\sin^{-1}x}{\\sqrt{1-x^2}}$', 'Clear the root: $\\sqrt{1-x^2}\\,y_1=2\\sin^{-1}x$', 'Square: $(1-x^2)y_1^2=4(\\sin^{-1}x)^2=4y$', 'Differentiate: $(1-x^2)\\,2y_1y_2-2x\\,y_1^2=4y_1$', 'Divide by $2y_1$: $(1-x^2)y_2-x\\,y_1=2$'],
        ans: '$(1-x^2)\\dfrac{d^2y}{dx^2}-x\\dfrac{dy}{dx}=2$, as required.' }
    ],
    rules: [
      ['Before the second differentiation, cross-multiply to remove fractions and square to remove roots.', 'After squaring you will divide by $2y_1$ at the end, which assumes $y_1\\ne 0$.'],
      ['In “prove that” questions, substitute into the left side and reduce it to the right side.', 'Do not start from the relation you are asked to prove.']
    ],
    hooks: [
      ['$y$, $y_1$, $y_2$.', 'Short notation for $y$, $\\dfrac{dy}{dx}$ and $\\dfrac{d^2y}{dx^2}$. It keeps long proofs readable.'],
      ['Slope of the slope.', '$y_2>0$ means the slope is increasing, which is used for maxima and minima in Chapter 6.']
    ],
    mist: ['Writing $\\dfrac{d^2y}{dx^2}$ as $\\left(\\dfrac{dy}{dx}\\right)^2$. One is a second derivative, the other is a square.', 'Using the quotient rule twice on a root expression when one cross-multiplication would do.', 'Dropping the chain-rule factor $y_2$ when differentiating $y_1^2$: its derivative is $2y_1y_2$.'],
    board: 'A 3-mark or 5-mark “prove that” linking $y$, $y_1$ and $y_2$ for functions such as $(\\sin^{-1}x)^2$, $e^{a\\cos^{-1}x}$, $A\\cos(\\log x)+B\\sin(\\log x)$ and sums of exponentials.',
    jee: "The value of $\\dfrac{d^2y}{dx^2}$ at a point for implicit and parametric curves, and $\\dfrac{d^2x}{dy^2}=-\\dfrac{y''}{(y')^3}$ for inverse functions.",
    sim: 'tan'
  });

  T.push({
    id: 'mvt', icon: '🎯', name: 'Rolle’s theorem and the Mean Value Theorem (JEE / enrichment, beyond CBSE 2025-26)',
    idea: '<b>This topic is not in the rationalised NCERT book and is not examined by CBSE in 2025-26.</b> NTA also dropped it from the JEE Main syllabus in 2024, so it is kept short here for JEE Advanced and for understanding. Both theorems need the same two conditions: $f$ continuous on $[a,b]$ and differentiable on $(a,b)$. Rolle’s theorem adds $f(a)=f(b)$ and promises a point with a horizontal tangent. The Mean Value Theorem promises a point where the tangent is parallel to the chord joining the end points.',
    f: [
      ["f(a)=f(b)\\Rightarrow f'(c)=0 \\text{ for some } c\\in(a,b)", 'Rolle’s theorem, for $f$ continuous on $[a,b]$ and differentiable on $(a,b)$.'],
      ["f'(c)=\\dfrac{f(b)-f(a)}{b-a} \\text{ for some } c\\in(a,b)", 'Mean Value Theorem (Lagrange), under the same two conditions.'],
      ["f'(x)=0 \\text{ on } (a,b)\\Rightarrow f \\text{ constant}", 'A consequence of the Mean Value Theorem.']
    ],
    ex: [
      { tag: 'JEE / enrichment', q: 'Verify Rolle’s theorem for $f(x)=x^2-4x+3$ on $[1,3]$.',
        steps: ['$f$ is a polynomial: continuous on $[1,3]$ and differentiable on $(1,3)$.', '$f(1)=1-4+3=0$ and $f(3)=9-12+3=0$, so $f(1)=f(3)$.', "$f'(x)=2x-4$", "$f'(c)=0\\Rightarrow 2c-4=0\\Rightarrow c=2$", '$c=2$ lies in $(1,3)$.'],
        ans: 'Rolle’s theorem is verified with $c = 2$.' },
      { tag: 'JEE / enrichment', q: 'Find $c$ of the Mean Value Theorem for $f(x)=x^3-3x$ on $[0,2]$.',
        steps: ['$f$ is a polynomial, so both conditions hold.', '$f(0)=0$ and $f(2)=8-6=2$', '$\\dfrac{f(2)-f(0)}{2-0}=\\dfrac{2}{2}=1$', "$f'(c)=3c^2-3=1\\Rightarrow c^2=\\dfrac{4}{3}$", '$c=\\pm\\dfrac{2}{\\sqrt{3}}$, and only $\\dfrac{2}{\\sqrt{3}}\\approx 1.155$ lies in $(0,2)$.'],
        ans: '$c=\\dfrac{2}{\\sqrt{3}}$' }
    ],
    rules: [
      ['Check the conditions before using either theorem.', 'If a condition fails the theorem says nothing: the conclusion may or may not hold.'],
      ['$c$ must lie strictly inside $(a,b)$.', 'Reject roots of the equation that fall outside the interval or at the end points.']
    ],
    hooks: [
      ['Chord and tangent run parallel.', 'Mean Value Theorem: somewhere the tangent has the slope of the chord. Rolle is the case where the chord is horizontal.']
    ],
    mist: ['Applying Rolle’s theorem to $|x|$ on $[-1,1]$. It is not differentiable at $0$, so the theorem does not apply.', 'Writing these theorems in a CBSE 2025-26 board answer as if they were in the syllabus.'],
    board: 'Not asked. Both theorems were removed from the rationalised textbook and are not in the CBSE 2025-26 syllabus.',
    jee: 'Finding $c$ for a given function and interval, using Rolle’s theorem to count roots of $f^{\\prime}(x)=0$, and inequalities proved with the Mean Value Theorem.',
    sim: 'tan'
  });
  /*@T*/
  /* ---------- Lab 1: continuity tester ---------- */
  var CP = {
    a: { a: 2, def: '\\begin{cases} kx+1, & x\\le 2 \\\\ x^2-1, & x>2 \\end{cases}', win: { xmin: -2, xmax: 5, ymin: -6, ymax: 12 },
      fl: function (x, k) { return k * x + 1; }, fr: function (x) { return x * x - 1; },
      L: function (k) { return 2 * k + 1; }, R: function () { return 3; }, V: function (k) { return 2 * k + 1; },
      lt: function (k) { return 'k(2)+1=' + n(2 * k + 1); }, rt: function () { return '2^2-1=3'; }, vt: function (k) { return 'k(2)+1=' + n(2 * k + 1); },
      solve: '2k+1=3\\ \\Rightarrow\\ k=1', kk: 1 },
    b: { a: 1, def: '\\begin{cases} kx^2, & x\\le 1 \\\\ 2x+1, & x>1 \\end{cases}', win: { xmin: -3, xmax: 4, ymin: -6, ymax: 12 },
      fl: function (x, k) { return k * x * x; }, fr: function (x) { return 2 * x + 1; },
      L: function (k) { return k; }, R: function () { return 3; }, V: function (k) { return k; },
      lt: function (k) { return 'k(1)^2=' + n(k); }, rt: function () { return '2(1)+1=3'; }, vt: function (k) { return 'k(1)^2=' + n(k); },
      solve: 'k=3', kk: 3 },
    c: { a: 0, def: '\\begin{cases} \\dfrac{\\sin kx}{x}, & x\\ne 0 \\\\ 2, & x=0 \\end{cases}', win: { xmin: -6, xmax: 6, ymin: -4, ymax: 6 },
      fl: function (x, k) { return Math.abs(x) < 1e-9 ? k : Math.sin(k * x) / x; }, fr: function (x, k) { return Math.abs(x) < 1e-9 ? k : Math.sin(k * x) / x; },
      L: function (k) { return k; }, R: function (k) { return k; }, V: function () { return 2; },
      lt: function (k) { return k === 0 ? '0\\ \\text{(the function is } 0 \\text{ for } x\\ne 0)' : 'k\\cdot\\lim_{x\\to 0}\\dfrac{\\sin kx}{kx}=' + n(k); }, rt: function (k) { return n(k) + '\\ \\text{(same formula)}'; }, vt: function () { return '2'; },
      solve: 'k=2', kk: 2 }
  };
  SIM.cont = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('cp', [['a', 'Line and parabola'], ['b', 'Parabola and line'], ['c', '$\\dfrac{\\sin kx}{x}$ with $f(0)=2$']]) + '</div>' +
        H.slider('ck', 'constant $k$', -3, 5, 0.25) + H.canvas('cont-cv', 300) + '<div class="oc-out" id="cont-out"></div>';
    },
    update: function () {
      var P = CP[S.cp] || CP.a, k = +S.ck, a = P.a, L = P.L(k), R = P.R(k), V = P.V(k), ok = Math.abs(L - R) < 1e-9 && Math.abs(L - V) < 1e-9;
      var C = H.ctx2d('cont-cv');
      if (C) {
        var ax = H.axes(C, { xmin: P.win.xmin, xmax: P.win.xmax, ymin: P.win.ymin, ymax: P.win.ymax, xl: 'x', yl: 'y' }), g = C.g;
        H.line(g, ax.X(a), ax.t, ax.X(a), ax.b, '#c9d1e3', 1, [4, 4]);
        H.curve(C, ax, function (x) { return P.fl(x, k); }, NAVY, 2.4, P.win.xmin, a);
        H.curve(C, ax, function (x) { return P.fr(x, k); }, OR, 2.4, a, P.win.xmax);
        clip(C, ax, function () {
          if (S.cp === 'c') { if (!ok) ring(g, ax.X(a), ax.Y(L), NAVY); H.dot(g, ax.X(a), ax.Y(V), GREEN, 5); }
          else { if (!ok) ring(g, ax.X(a), ax.Y(R), OR); H.dot(g, ax.X(a), ax.Y(V), NAVY, 5); }
        });
        H.labIn(g, 'x = ' + H.fx(a), ax.X(a) + 6, ax.b - 6, GREY, 'left', '11px sans-serif', C.w);
        tag(C, ax, ok ? 'continuous: no break' : 'break at the joining point', ok ? GREEN : RED);
      }
      out('cont-out',
        row('Function:', H.tex('f(x)=' + P.def) + ' with ' + H.tex('k=' + n(k))) +
        row('Left hand limit:', H.tex('\\lim_{x\\to ' + a + '^-}f(x)=' + P.lt(k))) +
        row('Right hand limit:', H.tex('\\lim_{x\\to ' + a + '^+}f(x)=' + P.rt(k))) +
        row('Value:', H.tex('f(' + a + ')=' + P.vt(k))) +
        row('Verdict:', ok ? '<b style="color:' + GREEN + '">Continuous at ' + H.tex('x=' + a) + '.</b> All three are equal to ' + H.tex(n(V)) + '.'
          : '<b style="color:' + RED + '">Not continuous at ' + H.tex('x=' + a) + '.</b> ' + (Math.abs(L - R) > 1e-9 ? 'The left and right limits differ, so the limit does not exist.' : 'The limit exists but is not equal to the value ' + H.tex('f(' + a + ')') + '.')) +
        row('For continuity:', H.tex(P.solve) + (ok ? '' : '. Slide ' + H.tex('k') + ' to ' + H.tex(String(P.kk)) + ' and watch the gap close.')));
    }
  };
  /* ---------- Lab 2: differentiable or not ---------- */
  function cbrt(x) { return x < 0 ? -Math.pow(-x, 1 / 3) : Math.pow(x, 1 / 3); }
  var DF = {
    abs: { name: '|x|', f: function (x) { return Math.abs(x); }, ymin: -1, ymax: 3,
      lr: function (c) { return c === 0 ? [-1, 1] : c < 0 ? [-1, -1] : [1, 1]; },
      why: function (c) { return c === 0 ? 'Corner at $x=0$: the slope jumps from $-1$ to $1$.' : 'Away from $0$ the graph is a straight line of slope ' + (c < 0 ? '$-1$' : '$1$') + '.'; } },
    xabs: { name: 'x|x|', f: function (x) { return x * Math.abs(x); }, ymin: -5, ymax: 5,
      lr: function (c) { return [2 * Math.abs(c), 2 * Math.abs(c)]; },
      why: function (c) { return c === 0 ? 'No corner: both pieces $-x^2$ and $x^2$ arrive at $0$ with slope $0$.' : 'Here $f^{\\prime}(x)=2|x|$, the same from both sides.'; } },
    cbrt: { name: 'x^{1/3}', f: cbrt, ymin: -2, ymax: 2,
      lr: function (c) { var d = c === 0 ? Infinity : 1 / (3 * Math.pow(Math.abs(c), 2 / 3)); return [d, d]; },
      why: function (c) { return c === 0 ? 'Vertical tangent at $x=0$: the slope grows without bound, so it is not a finite number.' : 'Here $f^{\\prime}(x)=\\dfrac{1}{3x^{2/3}}$, the same from both sides.'; } },
    gint: { name: '[x]', f: function (x) { return Math.floor(x + 1e-12); }, ymin: -3, ymax: 3,
      lr: function (c) { return Math.abs(c - Math.round(c)) < 1e-9 ? [Infinity, 0] : [0, 0]; },
      why: function (c) { return Math.abs(c - Math.round(c)) < 1e-9 ? 'Jump at an integer: $[x]$ is not continuous here, so it cannot be differentiable.' : 'Between integers $[x]$ is constant, so the slope is $0$.'; } }
  };
  SIM.diffy = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('df', [['abs', '$|x|$'], ['xabs', '$x|x|$'], ['cbrt', '$x^{1/3}$'], ['gint', '$[x]$']]) + '</div>' +
        H.slider('dp', 'point $c$', -2, 2, 0.5) + H.canvas('diffy-cv', 300) + '<div class="oc-out" id="diffy-out"></div>';
    },
    update: function () {
      var P = DF[S.df] || DF.abs, c = +S.dp, fc = P.f(c), lr = P.lr(c), Ld = lr[0], Rd = lr[1], h = 0.01;
      var ql = (P.f(c - h) - fc) / (-h), qr = (P.f(c + h) - fc) / h;
      var ok = isFinite(Ld) && isFinite(Rd) && Math.abs(Ld - Rd) < 1e-9;
      var C = H.ctx2d('diffy-cv');
      if (C) {
        var ax = H.axes(C, { xmin: -3, xmax: 3, ymin: P.ymin, ymax: P.ymax, xl: 'x', yl: 'y' }), g = C.g, i;
        if (S.df === 'gint') {
          clip(C, ax, function () { for (i = -3; i < 3; i++) H.line(g, ax.X(i), ax.Y(i), ax.X(i + 1), ax.Y(i), NAVY, 2.4); });
          for (i = -2; i <= 2; i++) { ring(g, ax.X(i), ax.Y(i - 1), NAVY); H.dot(g, ax.X(i), ax.Y(i), NAVY, 4); }
        } else H.curve(C, ax, P.f, NAVY, 2.4);
        clip(C, ax, function () {
          var px = ax.X(c), py = ax.Y(fc), sx = ax.X(1) - ax.X(0), sy = ax.Y(0) - ax.Y(1), len = 90;
          function half(m, dir, col) {
            var dx, dy; if (!isFinite(m)) { dx = 0; dy = -dir * len; } else { var ux = sx, uy = -m * sy, q = Math.sqrt(ux * ux + uy * uy); dx = dir * ux / q * len; dy = dir * uy / q * len; }
            H.line(g, px, py, px + dx, py + dy, col, 4);
          }
          half(Ld, -1, GREEN); half(Rd, 1, OR);
        });
        H.dot(g, ax.X(c), ax.Y(fc), INK, 5);
        tag(C, ax, 'green: left slope, orange: right slope', GREY);
      }
      var sl = function (v) { return isFinite(v) ? n(v, 3) : '\\text{not finite}'; };
      out('diffy-out',
        row('Function and point:', H.tex('f(x)=' + P.name) + ', ' + H.tex('c=' + n(c)) + ', ' + H.tex('f(c)=' + n(fc, 4))) +
        row('Chord slope from the left', '(with ' + H.tex('h=-0.01') + '): ' + H.tex('\\dfrac{f(c+h)-f(c)}{h}=' + n(ql, 3))) +
        row('Chord slope from the right', '(with ' + H.tex('h=0.01') + '): ' + H.tex('\\dfrac{f(c+h)-f(c)}{h}=' + n(qr, 3))) +
        row('Limits as ' + H.tex('h\\to 0') + ':', H.tex("Lf'(c)=" + sl(Ld) + ",\\quad Rf'(c)=" + sl(Rd))) +
        row('Verdict:', ok ? '<b style="color:' + GREEN + '">Differentiable at ' + H.tex('c=' + n(c)) + '</b>, with ' + H.tex("f'(c)=" + n(Ld, 3)) + '.'
          : '<b style="color:' + RED + '">Not differentiable at ' + H.tex('c=' + n(c)) + '.</b>') +
        '<p style="margin:4px 0">' + H.rich(P.why(c)) + '</p>');
    }
  };
  /* ---------- Lab 3: tangent and derivative ---------- */
  var TF = {
    sq: { ft: 'x^2', dt: '2x', f: function (x) { return x * x; }, d: function (x) { return 2 * x; }, lo: -3, hi: 3, w: [-3.2, 3.2, -1, 9.5], dw: [-7, 7],
      sub: function (x) { return '2(' + n(x, 2) + ')'; } },
    sin: { ft: '\\sin x', dt: '\\cos x', f: Math.sin, d: Math.cos, lo: -6, hi: 6, w: [-6.4, 6.4, -2, 2], dw: [-2, 2], pi: true,
      sub: function (x) { return '\\cos(' + n(x, 2) + ')'; } },
    exp: { ft: 'e^x', dt: 'e^x', f: Math.exp, d: Math.exp, lo: -3, hi: 2, w: [-3.2, 2.4, -1, 9], dw: [-1, 9],
      sub: function (x) { return 'e^{' + n(x, 2) + '}'; } },
    log: { ft: '\\log x', dt: '\\dfrac{1}{x}', f: function (x) { return x > 0 ? Math.log(x) : NaN; }, d: function (x) { return x > 0 ? 1 / x : NaN; }, lo: 0.2, hi: 6, w: [-0.5, 6.5, -3, 3], dw: [-1, 6],
      sub: function (x) { return '\\dfrac{1}{' + n(x, 2) + '}'; } },
    cub: { ft: 'x^3-3x', dt: '3x^2-3', f: function (x) { return x * x * x - 3 * x; }, d: function (x) { return 3 * x * x - 3; }, lo: -2.2, hi: 2.2, w: [-2.6, 2.6, -5, 5], dw: [-4, 13],
      sub: function (x) { return '3(' + n(x, 2) + ')^2-3'; } }
  };
  SIM.tan = {
    html: function () {
      var P = TF[S.tf] || TF.sq; S.tx = clamp(+S.tx, P.lo, P.hi);
      return '<div class="oc-ctl">' + H.pills('tf', [['sq', '$x^2$'], ['sin', '$\\sin x$'], ['exp', '$e^x$'], ['log', '$\\log x$'], ['cub', '$x^3-3x$']]) + '</div>' +
        H.slider('tx', 'point $x$', P.lo, P.hi, 0.1) + '<p class="oc-small" style="margin:2px 0 6px">You can also drag the point on the upper graph. Here ' + H.tex('\\log x') + ' is the natural logarithm.</p>' +
        H.canvas('tan-cv', 260) + '<p class="oc-small" style="margin:8px 0 4px">Derivative graph ' + H.tex("y=f'(x)") + ', traced up to the chosen point:</p>' + H.canvas('tan-cv2', 180) + '<div class="oc-out" id="tan-out"></div>';
    },
    update: function () {
      var P = TF[S.tf] || TF.sq, x = clamp(+S.tx, P.lo, P.hi), y = P.f(x), m = P.d(x);
      var C = H.ctx2d('tan-cv');
      if (C) {
        var ax = H.axes(C, { xmin: P.w[0], xmax: P.w[1], ymin: P.w[2], ymax: P.w[3], xl: 'x', yl: 'y', pi: !!P.pi }), g = C.g;
        H.curve(C, ax, P.f, NAVY, 2.4, S.tf === 'log' ? 0.02 : undefined);
        clip(C, ax, function () { H.line(g, ax.X(P.w[0]), ax.Y(y + m * (P.w[0] - x)), ax.X(P.w[1]), ax.Y(y + m * (P.w[1] - x)), OR, 2); H.dot(g, ax.X(x), ax.Y(y), OR, 6); });
        tag(C, ax, 'slope of tangent = ' + H.fx(m, 3), OR);
        H.drag('tan-cv', function (mx) {
          var Q = TF[S.tf] || TF.sq, cv = H.$('#tan-cv'), wd = (cv ? cv.clientWidth : 300) - 46, v = Q.w[0] + (mx - 34) / (wd > 1 ? wd : 1) * (Q.w[1] - Q.w[0]); v = clamp(Math.round(v * 10) / 10, Q.lo, Q.hi); S.tx = v;
          var inp = H.$('input[data-k="tx"]'), sh = H.$('[data-show="tx"]'); if (inp) inp.value = v; if (sh) sh.textContent = H.fx(v, 3); H.update();
        });
      }
      var C2 = H.ctx2d('tan-cv2');
      if (C2) {
        var a2 = H.axes(C2, { xmin: P.w[0], xmax: P.w[1], ymin: P.dw[0], ymax: P.dw[1], xl: 'x', yl: 'f′', pi: !!P.pi }), g2 = C2.g;
        H.curve(C2, a2, P.d, '#c9d1e3', 1.6, P.lo, P.hi);
        H.curve(C2, a2, P.d, VIO, 2.6, P.lo, x);
        clip(C2, a2, function () { H.line(g2, a2.X(x), a2.Y(0), a2.X(x), a2.Y(m), VIO, 1, [3, 3]); H.dot(g2, a2.X(x), a2.Y(m), VIO, 5); });
      }
      var c0 = y - m * x;
      out('tan-out',
        row('Function:', H.tex('f(x)=' + P.ft) + ', so ' + H.tex("f'(x)=" + P.dt)) +
        row('Point:', H.tex('x=' + n(x, 2)) + ', ' + H.tex('f(x)=' + n(y, 3))) +
        row('Slope of the tangent:', H.tex("f'(" + n(x, 2) + ')=' + P.sub(x) + '=' + n(m, 3))) +
        row('Tangent line:', H.tex('y-' + np(y, 3) + '=' + n(m, 3) + '\\,(x-' + np(x, 2) + ')') + ', that is ' + H.tex('y=' + n(m, 3) + 'x' + (c0 < 0 ? '-' : '+') + n(Math.abs(c0), 3))) +
        '<p style="margin:4px 0">' + (Math.abs(m) < 0.05 ? 'The tangent is (almost) horizontal: the derivative graph crosses or touches zero here.' : m > 0 ? 'The slope is positive: the curve is rising and the derivative graph is above the axis.' : 'The slope is negative: the curve is falling and the derivative graph is below the axis.') + '</p>');
    }
  };
  /* ---------- Lab 4: chain rule builder ---------- */
  var CO = {
    sin: { t: '\\sin u', dt: '\\cos u', f: Math.sin, d: Math.cos, of: function (gx) { return '\\sin(' + gx + ')'; }, dof: function (gx) { return '\\cos(' + gx + ')'; }, dnum: function (u) { return '\\cos(' + n(u) + ')'; } },
    sq: { t: 'u^2', dt: '2u', f: function (u) { return u * u; }, d: function (u) { return 2 * u; }, of: function (gx) { return '(' + gx + ')^2'; }, dof: function (gx) { return '2(' + gx + ')'; }, dnum: function (u) { return '2(' + n(u) + ')'; } },
    exp: { t: 'e^{u}', dt: 'e^{u}', f: Math.exp, d: Math.exp, of: function (gx) { return 'e^{' + gx + '}'; }, dof: function (gx) { return 'e^{' + gx + '}'; }, dnum: function (u) { return 'e^{' + n(u) + '}'; } },
    log: { t: '\\log u', dt: '\\dfrac{1}{u}', f: function (u) { return u > 0 ? Math.log(u) : NaN; }, d: function (u) { return u > 0 ? 1 / u : NaN; }, of: function (gx) { return '\\log(' + gx + ')'; }, dof: function (gx) { return '\\dfrac{1}{' + gx + '}'; }, dnum: function (u) { return '\\dfrac{1}{' + n(u) + '}'; } }
  };
  var CI = {
    lin: { t: '3x+1', dt: '3', g: function (x) { return 3 * x + 1; }, d: function () { return 3; }, dnum: function () { return '3'; } },
    sq: { t: 'x^2', dt: '2x', g: function (x) { return x * x; }, d: function (x) { return 2 * x; }, dnum: function (x) { return '2(' + n(x, 2) + ')'; } },
    cos: { t: '\\cos x', dt: '-\\sin x', g: Math.cos, d: function (x) { return -Math.sin(x); }, dnum: function (x) { return '-\\sin(' + n(x, 2) + ')'; } }
  };
  SIM.chain = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 4px">Outer function ' + H.tex('y=f(u)') + ':</p><div class="oc-ctl">' + H.pills('co', [['sin', '$\\sin u$'], ['sq', '$u^2$'], ['exp', '$e^u$'], ['log', '$\\log u$']]) + '</div>' +
        '<p class="oc-small" style="margin:6px 0 4px">Inner function ' + H.tex('u=g(x)') + ':</p><div class="oc-ctl">' + H.pills('ci', [['lin', '$3x+1$'], ['sq', '$x^2$'], ['cos', '$\\cos x$']], undefined, 'or') + '</div>' +
        H.slider('cx', 'check at $x$', -2, 2, 0.1) + H.canvas('chain-cv', 250) + '<div class="oc-out" id="chain-out"></div>';
    },
    update: function () {
      var O = CO[S.co] || CO.sin, I = CI[S.ci] || CI.lin, x = +S.cx, u = I.g(x), F = function (t) { return O.f(I.g(t)); };
      var y = O.f(u), dyu = O.d(u), dux = I.d(x), m = dyu * dux, def = isFinite(y) && isFinite(m);
      var C = H.ctx2d('chain-cv');
      if (C) {
        var lo = Infinity, hi = -Infinity, i, v;
        for (i = 0; i <= 100; i++) { v = F(-2.5 + 5 * i / 100); if (isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }
        if (!isFinite(lo)) { lo = -1; hi = 1; }
        lo = Math.max(lo, -6); hi = Math.min(hi, 10); if (hi - lo < 1) { hi = lo + 1; } var pad = (hi - lo) * 0.12; lo -= pad; hi += pad;
        var ax = H.axes(C, { xmin: -2.5, xmax: 2.5, ymin: lo, ymax: hi, xl: 'x', yl: 'y' }), g = C.g;
        H.curve(C, ax, F, NAVY, 2.4);
        if (def) clip(C, ax, function () { H.line(g, ax.X(-2.5), ax.Y(y + m * (-2.5 - x)), ax.X(2.5), ax.Y(y + m * (2.5 - x)), OR, 2); H.dot(g, ax.X(x), ax.Y(y), OR, 6); });
        tag(C, ax, def ? 'tangent slope = ' + H.fx(m, 3) : 'not defined at this x', def ? OR : RED);
      }
      var html = row('Function:', H.tex('y=' + O.of(I.t)) + ', with ' + H.tex('y=' + O.t) + ' and ' + H.tex('u=' + I.t)) +
        row('Two links:', H.tex('\\dfrac{dy}{du}=' + O.dt + ',\\qquad \\dfrac{du}{dx}=' + I.dt)) +
        row('Chain rule:', H.tex('\\dfrac{dy}{dx}=\\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}=' + O.dof(I.t) + '\\cdot\\left(' + I.dt + '\\right)'));
      if (!def) html += row('At ' + H.tex('x=' + n(x, 2)) + ':', H.tex('u=' + n(u)) + '. Here ' + H.tex('\\log u') + ' is not defined because ' + H.tex('u\\le 0') + ', so there is no derivative at this point. Move the slider.');
      else {
        var hh = 0.0001, num = (F(x + hh) - F(x - hh)) / (2 * hh);
        html += row('At ' + H.tex('x=' + n(x, 2)) + ':', H.tex('u=' + n(u)) + ', ' + H.tex('\\dfrac{dy}{du}=' + O.dnum(u) + '=' + n(dyu)) + ', ' + H.tex('\\dfrac{du}{dx}=' + (I.dnum(x) === n(dux) ? '' : I.dnum(x) + '=') + n(dux))) +
          row('Product:', H.tex('\\dfrac{dy}{dx}=' + np(dyu) + '\\times' + np(dux) + '=' + n(m))) +
          row('Numerical check:', H.tex('\\dfrac{y(x+h)-y(x-h)}{2h}=' + (isFinite(num) ? n(num) : '\\text{not defined}')) + ' with ' + H.tex('h=0.0001') + (isFinite(num) ? '. It agrees with the chain rule value (up to rounding).' : '.'));
      }
      out('chain-out', html);
    }
  };
  /* ---------- Lab 5: parametric curve ---------- */
  var PC = {
    ell: { eq: 'x=3\\cos t,\\ y=2\\sin t', lo: 0, hi: 6.25, w: [-4.5, 4.5, -3, 3],
      x: function (t) { return 3 * Math.cos(t); }, y: function (t) { return 2 * Math.sin(t); }, dx: function (t) { return -3 * Math.sin(t); }, dy: function (t) { return 2 * Math.cos(t); },
      dxt: '-3\\sin t', dyt: '2\\cos t', closed: '-\\dfrac{2}{3}\\cot t', note: 'Ellipse $\\dfrac{x^2}{9}+\\dfrac{y^2}{4}=1$.' },
    cyc: { eq: 'x=t-\\sin t,\\ y=1-\\cos t', lo: 0, hi: 6.25, w: [-0.5, 7, -1, 3.5],
      x: function (t) { return t - Math.sin(t); }, y: function (t) { return 1 - Math.cos(t); }, dx: function (t) { return 1 - Math.cos(t); }, dy: function (t) { return Math.sin(t); },
      dxt: '1-\\cos t', dyt: '\\sin t', closed: '\\cot\\dfrac{t}{2}', note: 'Cycloid: the path of a point on a rolling circle of radius $1$.' },
    par: { eq: 'x=t^2,\\ y=2t', lo: -2, hi: 2, w: [-1, 5, -4.5, 4.5],
      x: function (t) { return t * t; }, y: function (t) { return 2 * t; }, dx: function (t) { return 2 * t; }, dy: function () { return 2; },
      dxt: '2t', dyt: '2', closed: '\\dfrac{1}{t}', note: 'Parabola $y^2=4x$.' }
  };
  SIM.para = {
    html: function () {
      var P = PC[S.pc] || PC.ell; S.pt = clamp(+S.pt, P.lo, P.hi);
      return '<div class="oc-ctl">' + H.pills('pc', [['ell', 'Ellipse'], ['cyc', 'Cycloid'], ['par', 'Parabola']]) + '</div>' +
        H.slider('pt', 'parameter $t$', P.lo, P.hi, 0.05) + H.canvas('para-cv', 300) + '<div class="oc-out" id="para-out"></div>';
    },
    update: function () {
      var P = PC[S.pc] || PC.ell, t = clamp(+S.pt, P.lo, P.hi), x = P.x(t), y = P.y(t), dx = P.dx(t), dy = P.dy(t);
      var vert = Math.abs(dx) < 5e-4, flat0 = Math.abs(dy) < 1e-6, m = vert ? NaN : dy / dx;
      var C = H.ctx2d('para-cv');
      if (C) {
        var ax = H.axes(C, { xmin: P.w[0], xmax: P.w[1], ymin: P.w[2], ymax: P.w[3], xl: 'x', yl: 'y' }), g = C.g, i, s;
        clip(C, ax, function () {
          g.strokeStyle = NAVY; g.lineWidth = 2.4; g.beginPath();
          for (i = 0; i <= 300; i++) { s = P.lo + (P.hi - P.lo) * i / 300; if (i) g.lineTo(ax.X(P.x(s)), ax.Y(P.y(s))); else g.moveTo(ax.X(P.x(s)), ax.Y(P.y(s))); }
          g.stroke();
          if (!(vert && flat0)) {
            var ux = dx * (ax.X(1) - ax.X(0)), uy = -dy * (ax.Y(0) - ax.Y(1)), q = Math.sqrt(ux * ux + uy * uy) || 1, L = C.w + C.h, px = ax.X(x), py = ax.Y(y);
            H.line(g, px - ux / q * L, py - uy / q * L, px + ux / q * L, py + uy / q * L, OR, 2);
            H.arrow(g, px, py, px + ux / q * 64, py + uy / q * 64, GREEN, 3);
          }
          H.dot(g, ax.X(x), ax.Y(y), OR, 6);
        });
        tag(C, ax, 'green arrow: increasing t', GREEN);
      }
      var last;
      if (vert && flat0) last = row('Slope:', H.tex('\\dfrac{dx}{dt}=0') + ' and ' + H.tex('\\dfrac{dy}{dt}=0') + ' together, so ' + H.tex('\\dfrac{dy}{dx}') + ' is not defined at this ' + H.tex('t') + ' (the curve has a sharp point here).');
      else if (vert) last = row('Slope:', H.tex('\\dfrac{dx}{dt}=0') + ', so ' + H.tex('\\dfrac{dy}{dx}') + ' is not defined here. The tangent is vertical.');
      else last = row('Slope:', H.tex('\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}=\\dfrac{' + n(dy) + '}{' + n(dx) + '}=' + n(m)) + '. In general ' + H.tex('\\dfrac{dy}{dx}=' + P.closed) + '.');
      out('para-out',
        row('Curve:', H.tex(P.eq) + '. ' + H.rich(P.note)) +
        row('Point at ' + H.tex('t=' + n(t, 2)) + ':', H.tex('(x,y)=(' + n(x) + ',\\ ' + n(y) + ')')) +
        row('Rates:', H.tex('\\dfrac{dx}{dt}=' + P.dxt + '=' + n(dx)) + ', ' + H.tex('\\dfrac{dy}{dt}=' + P.dyt + '=' + n(dy))) + last);
    }
  };

  M12start({
    id: 'ch5', n: 5, title: 'Continuity and Differentiability',
    start: {
      lead: 'This chapter is the differentiation toolkit for the whole calculus unit, which carries 35 of the 80 theory marks. The one idea it hangs on is the limit: continuity asks whether the limit equals the value, and the derivative is the limit of the slope of a chord. Every later chapter (applications of derivatives, integrals, differential equations) assumes you can differentiate any function quickly and correctly.',
      steps: [
        ['Start with continuity.', 'Learn the three-part test LHL $=$ RHL $= f(a)$ and practise “find $k$” questions on piecewise functions.'],
        ['Link it to differentiability.', 'Compute left and right derivatives at a joining point and learn why $|x|$ is continuous but not differentiable at $0$.'],
        ['Master the chain rule.', 'It is used inside every other method in the chapter. Differentiate from the outside in, one layer at a time.'],
        ['Do implicit functions and inverse trigonometric functions.', 'Differentiate both sides with respect to $x$ and collect the $\\dfrac{dy}{dx}$ terms. Simplify inverse trigonometric expressions by substitution before differentiating.'],
        ['Add exponential and logarithmic functions.', 'Then logarithmic differentiation for $u^v$ and for long products and quotients.'],
        ['Finish with parametric forms and second order derivatives.', 'Most 3-mark and 5-mark “prove that” questions come from here.'],
        ['Use the five labs.', 'Predict the answer, move the control, and compare with the working shown.']
      ],
      note: 'CBSE 2025-26 names: continuity and differentiability, chain rule, derivatives of inverse trigonometric functions such as $\\sin^{-1}x$, $\\cos^{-1}x$ and $\\tan^{-1}x$, derivative of implicit functions, exponential and logarithmic functions and their derivatives, logarithmic differentiation, derivatives of functions in parametric forms, and second order derivatives. Rolle’s theorem and the Mean Value Theorem were removed in the rationalised book. They appear here only as a short JEE enrichment topic.',
      facts: [
        ['\\lim_{x\\to a}f(x)=f(a)', 'Continuity at $x = a$'],
        ['\\dfrac{dy}{dx}=\\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}', 'Chain rule'],
        ['\\dfrac{d}{dx}\\sin^{-1}x=\\dfrac{1}{\\sqrt{1-x^2}}', 'Inverse sine, for $-1 < x < 1$'],
        ['\\dfrac{d}{dx}\\tan^{-1}x=\\dfrac{1}{1+x^2}', 'Inverse tangent, for all real $x$'],
        ['\\dfrac{d}{dx}a^x=a^x\\log a', 'Exponential with base $a > 0$. For $a = e$ it is $e^x$.'],
        ['\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}', 'Parametric form, when $\\dfrac{dx}{dt}\\ne 0$']
      ],
      board: ['About 8 to 10 marks in a paper', 'Expect MCQs on continuity and quick derivatives, a 2-mark or 3-mark derivative (implicit, logarithmic or parametric) and often a “prove that” question on second order derivatives.'],
      jee: 'JEE Main combines this chapter with limits: differentiability of functions with $|x|$, $[x]$ and max/min, derivatives of inverse trigonometric expressions by substitution, and higher derivatives of implicit and parametric curves.'
    },
    T: T,
    SIMS: [
      { id: 'cont', icon: '🧵', title: 'Continuity tester', desc: 'Slide the constant $k$ in a piecewise function and watch the left limit, right limit and value at the joining point.' },
      { id: 'diffy', icon: '📐', title: 'Differentiable or not?', desc: 'Pick $|x|$, $x|x|$, $x^{1/3}$ or $[x]$ and a point, and compare the left and right derivatives there.' },
      { id: 'tan', icon: '📈', title: 'Tangent and derivative', desc: 'Move a point along a curve and see the tangent, its slope and the derivative graph traced below.' },
      { id: 'chain', icon: '🔗', title: 'Chain rule builder', desc: 'Choose an outer and an inner function and see $\\dfrac{dy}{du}$, $\\dfrac{du}{dx}$, their product and a numerical check.' },
      { id: 'para', icon: '🌀', title: 'Parametric curve', desc: 'Slide $t$ along an ellipse, a cycloid or a parabola and read $\\dfrac{dx}{dt}$, $\\dfrac{dy}{dt}$ and $\\dfrac{dy}{dx}$ with the tangent.' }
    ],
    S: { cp: 'a', ck: 2, df: 'abs', dp: 0, tf: 'sq', tx: 1, co: 'sin', ci: 'lin', cx: 0.5, pc: 'ell', pt: 1 },
    SIM: SIM,
    sheet: [
      { title: 'Standard derivatives', head: ['Function $y$', '$\\dfrac{dy}{dx}$', 'Valid for'], rows: [
        ['$x^n$', '$n\\,x^{n-1}$', 'real $n$, where defined'],
        ['$\\sin x$', '$\\cos x$', 'all real $x$'],
        ['$\\cos x$', '$-\\sin x$', 'all real $x$'],
        ['$\\tan x$', '$\\sec^2 x$', '$x\\ne (2n+1)\\dfrac{\\pi}{2}$'],
        ['$\\cot x$', '$-\\operatorname{cosec}^2 x$', '$x\\ne n\\pi$'],
        ['$\\sec x$', '$\\sec x\\tan x$', '$x\\ne (2n+1)\\dfrac{\\pi}{2}$'],
        ['$\\operatorname{cosec} x$', '$-\\operatorname{cosec} x\\cot x$', '$x\\ne n\\pi$'],
        ['$e^x$', '$e^x$', 'all real $x$'],
        ['$a^x$', '$a^x\\log a$', '$a>0$'],
        ['$\\log x$', '$\\dfrac{1}{x}$', '$x>0$'],
        ['$\\log_a x$', '$\\dfrac{1}{x\\log a}$', '$x>0$, $a>0$, $a\\ne 1$']
      ], note: 'With an inside function $u$ in place of $x$, multiply each result by $\\dfrac{du}{dx}$.' },
      { title: 'Derivatives of inverse trigonometric functions', head: ['Function $y$', '$\\dfrac{dy}{dx}$', 'Valid for'], rows: [
        ['$\\sin^{-1}x$', '$\\dfrac{1}{\\sqrt{1-x^2}}$', '$-1<x<1$'],
        ['$\\cos^{-1}x$', '$-\\dfrac{1}{\\sqrt{1-x^2}}$', '$-1<x<1$'],
        ['$\\tan^{-1}x$', '$\\dfrac{1}{1+x^2}$', 'all real $x$'],
        ['$\\cot^{-1}x$', '$-\\dfrac{1}{1+x^2}$', 'all real $x$'],
        ['$\\sec^{-1}x$', '$\\dfrac{1}{|x|\\sqrt{x^2-1}}$', '$|x|>1$'],
        ['$\\operatorname{cosec}^{-1}x$', '$-\\dfrac{1}{|x|\\sqrt{x^2-1}}$', '$|x|>1$']
      ] },
      { title: 'Substitutions that simplify before differentiating', head: ['Expression contains', 'Substitute', 'Because'], rows: [
        ['$\\sqrt{1-x^2}$', '$x=\\sin\\theta$ or $x=\\cos\\theta$', '$1-\\sin^2\\theta=\\cos^2\\theta$'],
        ['$\\sqrt{1+x^2}$ or $1+x^2$', '$x=\\tan\\theta$', '$1+\\tan^2\\theta=\\sec^2\\theta$'],
        ['$\\sqrt{x^2-1}$', '$x=\\sec\\theta$', '$\\sec^2\\theta-1=\\tan^2\\theta$'],
        ['$\\dfrac{2x}{1-x^2}$, $\\dfrac{2x}{1+x^2}$, $\\dfrac{1-x^2}{1+x^2}$', '$x=\\tan\\theta$', 'they become $\\tan 2\\theta$, $\\sin 2\\theta$, $\\cos 2\\theta$'],
        ['$3x-4x^3$ or $4x^3-3x$', '$x=\\sin\\theta$ or $x=\\cos\\theta$', 'they become $\\sin 3\\theta$ or $\\cos 3\\theta$'],
        ['$\\sqrt{\\dfrac{1-\\cos x}{1+\\cos x}}$', 'half-angle formulas', 'it becomes $\\left|\\tan\\dfrac{x}{2}\\right|$']
      ], note: 'State the interval of $\\theta$ so that the inverse function cancels correctly.' }
    ],
    exam: {
      lead: 'Marks in this chapter are lost to missing steps and sign slips, not to hard ideas, so write each rule you use and check the inner derivative every time.',
      memory: [
        'The continuity test $\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)=f(a)$ and the standard limits $\\dfrac{\\sin x}{x}\\to 1$, $\\dfrac{e^x-1}{x}\\to 1$, $\\dfrac{\\log(1+x)}{x}\\to 1$.',
        'The definitions of the left hand and right hand derivatives, and the example $|x|$ for “continuous but not differentiable”.',
        'The chain rule in both notations.',
        'All six inverse trigonometric derivatives with their signs.',
        'The derivatives of $e^x$, $a^x$, $\\log x$ and $\\log_a x$, and the steps of logarithmic differentiation for $u^v$.',
        'The parametric formulas for $\\dfrac{dy}{dx}$ and $\\dfrac{d^2y}{dx^2}$.'
      ],
      board: [
        'For continuity, write LHL, RHL and $f(a)$ on three separate lines, then the conclusion in words.',
        'For “find $k$”, state “since $f$ is continuous at $x=a$” before equating. That sentence carries a mark.',
        'In logarithmic differentiation, show the line “taking logarithm on both sides” and the line with $\\dfrac{1}{y}\\dfrac{dy}{dx}$.',
        'In “prove that” questions on second order derivatives, clear roots and fractions first, differentiate once more, then simplify to the required form.',
        'In substitution questions on inverse trigonometric functions, write the range of $\\theta$ that justifies the simplification.',
        'Leave parametric answers in the simplest trigonometric form, for example $\\cot\\dfrac{\\theta}{2}$ and not $\\dfrac{\\sin\\theta}{1-\\cos\\theta}$.'
      ],
      jee: [
        'For differentiability of piecewise functions, write two equations at once: continuity and equal one-sided derivatives.',
        '$|g(x)|$ can fail to be differentiable only where $g(x)=0$. It is still differentiable there if $g^{\\prime}$ is also zero at that point.',
        'For the derivative of one function with respect to another, differentiate both with respect to $x$ and divide.',
        'Check the interval before simplifying $\\sin^{-1}(2x\\sqrt{1-x^2})$ or $\\tan^{-1}\\dfrac{2x}{1-x^2}$. Outside the standard interval the answer changes by a constant and sometimes in sign.',
        'Rolle’s theorem and the Mean Value Theorem are beyond CBSE 2025-26 and the current JEE Main syllabus, but remain in JEE Advanced: revise the conditions and one example of each.'
      ],
      plan: [
        ['Days 1 and 2', 'Continuity and differentiability at a point. Do ten “find the constant” questions and five left and right derivative questions. Use the first two labs.'],
        ['Days 3 and 4', 'Chain rule, implicit functions and inverse trigonometric functions. Do twenty mixed derivatives against the clock, then check each with the chain rule lab idea: outer derivative times inner derivative.'],
        ['Days 5 and 6', 'Exponential and logarithmic functions, logarithmic differentiation and parametric forms. Write out five full board-style solutions.'],
        ['Day 7', 'Second order derivatives: five “prove that” questions. Finish with the past-paper questions in the Past papers tab and the formula sheet from memory.']
      ]
    }
  });
})();
