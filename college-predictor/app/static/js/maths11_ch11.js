/* Maths Studio (Class 11): Chapter 11, Introduction to Three Dimensional Geometry. Content and labs; the page is drawn by maths11_core.js. */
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
  function tn(v) { var r = +(+v).toFixed(3); if (r === 0) r = 0; return String(r); }
  function isInt(v) { return Math.abs(v - Math.round(v)) < 1e-9; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function dotv(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function par(v) { return v < 0 ? '(' + tn(v) + ')' : tn(v); }
  function tup(v) { return '(' + v.map(tn).join(',\\ ') + ')'; }
  function plain(v) { return '(' + v.map(function (c) { return tn(c).replace('-', '−'); }).join(', ') + ')'; }
  /* square root of a whole number in simplest surd form, as TeX */
  function surd(N) {
    N = Math.round(N); if (N <= 0) return '0';
    var k = 1, m = N, i;
    for (i = Math.floor(Math.sqrt(N)); i > 1; i--) { if (N % (i * i) === 0) { k = i; m = N / (i * i); break; } }
    if (m === 1) return String(k);
    return (k > 1 ? k : '') + '\\sqrt{' + m + '}';
  }
  function rootEq(N) { var r = surd(N); return r === '\\sqrt{' + Math.round(N) + '}' ? '' : '=' + r; }
  function approx(N) { var r = Math.sqrt(N); return isInt(r) ? '' : ' \\approx ' + r.toFixed(3); }
  function out(id, html) { var o = H.$('#' + id); if (o) o.innerHTML = html; }
  function row(label, body) { return '<p style="margin:4px 0">' + (label ? '<b>' + (label.indexOf('<') > -1 ? label : H.rich(label)) + '</b> ' : '') + body + '</p>'; }
  function tag(C, text, col) { var g = C.g; g.font = 'bold 12px sans-serif'; var w = Math.min(g.measureText(text).width, C.w - 16), x = C.w - 8 - w; g.fillStyle = 'rgba(255,255,255,.92)'; g.fillRect(x - 5, 4, w + 10, 18); g.fillStyle = col; g.textAlign = 'left'; g.fillText(text, x, 17, w); }

  /* where a point is: an octant, a coordinate plane, an axis or the origin */
  var OCT = { '+++': 'I', '-++': 'II', '--+': 'III', '+-+': 'IV', '++-': 'V', '-+-': 'VI', '---': 'VII', '+--': 'VIII' };
  function where(p) {
    var z = p.filter(function (c) { return c === 0; }).length, nm = ['x', 'y', 'z'], i;
    if (z === 3) return { key: 'none', text: 'the origin', oct: '' };
    if (z === 2) { for (i = 0; i < 3; i++) if (p[i] !== 0) return { key: 'none', text: 'the ' + nm[i] + '-axis', oct: '' }; }
    if (z === 1) { if (p[0] === 0) return { key: 'none', text: 'the YZ-plane', oct: '' }; if (p[1] === 0) return { key: 'none', text: 'the ZX-plane', oct: '' }; return { key: 'none', text: 'the XY-plane', oct: '' }; }
    var s = p.map(function (c) { return c > 0 ? '+' : '-'; }).join('');
    return { key: OCT[s], text: 'octant ' + OCT[s], oct: OCT[s], signs: s };
  }
  function signs(p) { return '(' + p.map(function (c) { return c > 0 ? '+' : c < 0 ? '-' : '0'; }).join(',\\ ') + ')'; }

  /* a fixed oblique projection: x comes towards the viewer (down-left), y goes right, z goes up */
  function view(C, R) { var s = Math.min((C.w - 24) / (3.1 * R), (C.h - 44) / (2.8 * R)), cx = C.w / 2, cy = C.h / 2; return function (p) { return [cx + s * (p[1] - 0.55 * p[0]), cy - s * (p[2] - 0.4 * p[0])]; }; }
  function seg3(g, pr, A, B, col, wd, dash) { var a = pr(A), b = pr(B); H.line(g, a[0], a[1], b[0], b[1], col, wd, dash); }
  function axes3(C, pr, R, hi) {
    var g = C.g, i, k, e, o, q, names = ['x', 'y', 'z'];
    g.fillStyle = 'rgba(14,58,138,.05)'; g.beginPath();
    [[R, R, 0], [R, -R, 0], [-R, -R, 0], [-R, R, 0]].forEach(function (p, j) { var s = pr(p); if (j) g.lineTo(s[0], s[1]); else g.moveTo(s[0], s[1]); }); g.closePath(); g.fill();
    for (k = 0; k < 3; k++) {
      e = [0, 0, 0]; e[k] = R; o = pr(mul(e, -1)); q = pr(e);
      H.arrow(g, o[0], o[1], q[0], q[1], hi === k ? OR : '#9aa5bd', hi === k ? 2.6 : 1.2);
      H.labIn(g, names[k], q[0] + (k === 0 ? -12 : 6), q[1] + (k === 2 ? 4 : 14), INK, 'left', 'italic bold 13px serif', C.w);
      if (R <= 8) for (i = -R + 1; i < R; i++) { if (!i) continue; e = [0, 0, 0]; e[k] = i; o = pr(e); H.dot(g, o[0], o[1], '#9aa5bd', 1.4); }
    }
    var O = pr([0, 0, 0]); H.labIn(g, 'O', O[0] + 5, O[1] + 13, GREY, 'left', 'bold 11px sans-serif', C.w);
  }
  function pt3(C, pr, p, col, label, r) {
    var g = C.g, s = pr(p); H.dot(g, s[0], s[1], col, r || 4.5);
    if (label) H.labIn(g, label, s[0] + 7, Math.max(13, s[1] - 7), col, 'left', 'bold 12px sans-serif', C.w);
  }
  /* the 12 edges of the box with opposite corners A and B, faces parallel to the coordinate planes */
  function box3(C, pr, A, B, col, wd, dash) {
    var c = [], i;
    for (i = 0; i < 8; i++) c.push([i & 1 ? B[0] : A[0], i & 2 ? B[1] : A[1], i & 4 ? B[2] : A[2]]);
    for (i = 0; i < 8; i++) [1, 2, 4].forEach(function (bit) { if (!(i & bit)) seg3(C.g, pr, c[i], c[i | bit], col, wd, dash); });
  }
  /* the part of the line a + t d inside the cube |x|, |y|, |z| <= R, as [t0, t1] */
  function clipT(a, d, R) {
    var t0 = -1e9, t1 = 1e9, i, u, v, w;
    for (i = 0; i < 3; i++) {
      if (Math.abs(d[i]) < 1e-12) { if (Math.abs(a[i]) > R) return null; continue; }
      u = (-R - a[i]) / d[i]; v = (R - a[i]) / d[i]; if (u > v) { w = u; u = v; v = w; }
      t0 = Math.max(t0, u); t1 = Math.min(t1, v);
    }
    return t0 < t1 ? [t0, t1] : null;
  }
  function line3(C, pr, a, d, R, col, wd) { var c = clipT(a, d, R); if (c) seg3(C.g, pr, add(a, mul(d, c[0])), add(a, mul(d, c[1])), col, wd); }
  function bound(pts, lo, hi) { var m = 0; pts.forEach(function (p) { p.forEach(function (c) { m = Math.max(m, Math.abs(c)); }); }); return Math.min(hi, Math.max(lo, Math.ceil(m) + 1)); }

  /* ---------- topics ---------- */
  T.push({
    id: 'axes', icon: '🧭', name: 'Coordinate axes and coordinate planes',
    idea: 'On a page you need two numbers to fix a point. A bird in a room, or a fan hanging from the ceiling, needs three: how far along, how far across and how high. Take a point $O$, the origin, and three lines through it that are mutually perpendicular: the $x$-axis, the $y$-axis and the $z$-axis. Each pair of axes fixes a plane: the $XY$-plane, the $YZ$-plane and the $ZX$-plane, called the coordinate planes. These three planes cut space into eight parts called octants.',
    f: [
      ['XY\\text{-plane}:\\ z=0,\\quad YZ\\text{-plane}:\\ x=0,\\quad ZX\\text{-plane}:\\ y=0', 'A coordinate plane sets the one missing coordinate to zero.'],
      ['x\\text{-axis}:\\ y=0,\\ z=0', 'An axis needs two coordinates zero. The $y$-axis has $z=x=0$ and the $z$-axis has $x=y=0$.'],
      ['O=(0,0,0)', 'The origin lies on all three axes and all three coordinate planes.'],
      ['(x,y,0),\\ (0,y,z),\\ (x,0,z)', 'General points of the $XY$, $YZ$ and $ZX$ planes.'],
      ['(x,0,0),\\ (0,y,0),\\ (0,0,z)', 'General points of the $x$, $y$ and $z$ axes.']
    ],
    ex: [
      { tag: 'Class 11 exam, 1 mark', q: 'Name the coordinate plane or axis on which each point lies: $A(3,-2,0)$, $B(0,0,-5)$, $C(0,4,7)$.',
        steps: ['$A$ has $z=0$ and $x$, $y$ not zero, so $A$ is in the $XY$-plane.', '$B$ has $x=0$ and $y=0$, so $B$ is on the $z$-axis.', '$C$ has $x=0$ only, so $C$ is in the $YZ$-plane.'],
        ans: '$A$: $XY$-plane, $B$: $z$-axis, $C$: $YZ$-plane.' },
      { tag: 'Class 11 exam, 1 mark', q: 'A point is on the $x$-axis. What are its $y$ and $z$ coordinates? Write the coordinates of a general point in the $ZX$-plane.',
        steps: ['On the $x$-axis the point is $0$ units from both the $ZX$-plane and the $XY$-plane.', 'So $y=0$ and $z=0$; the point is $(x,0,0)$.', 'In the $ZX$-plane only the $y$ coordinate is fixed: $y=0$.'],
        ans: '$y=0$ and $z=0$. A general point of the $ZX$-plane is $(x,0,z)$.' }
    ],
    rules: [
      ['A plane is named by the two axes it contains, and its equation sets the third coordinate to zero.', 'The equation of the $XY$-plane is $z=0$. The pair $x=0,\\ y=0$ is not a plane: it is the $z$-axis.'],
      ['Points on an axis have two zero coordinates; points on a plane have one.', 'The origin has all three zero and lies on every axis and plane at once.']
    ],
    hooks: [
      ['Missing letter rule.', 'The $XY$-plane has no $z$ in its name, so its equation is $z=0$. The same for $YZ\\to x=0$ and $ZX\\to y=0$.'],
      ['Corner of your classroom.', 'Two edges along the floor and the vertical edge are the three axes; the floor and the two walls are the coordinate planes.']
    ],
    mist: ['Writing the equation of the $XY$-plane as $x=0$ or as $x=0,\\ y=0$.', 'Calling a point such as $(0,4,7)$ a point “on the $y$-axis” because $x$ is zero. Two coordinates must be zero for an axis.', 'Drawing the three axes without a right angle between each pair. All three are mutually perpendicular.'],
    board: 'Short answers: name the plane or axis on which a point lies, write the equation of a coordinate plane, or give the coordinates of a general point on an axis.',
    jee: 'Rarely alone. The same picture is the base of the Class 12 chapters on vectors and three dimensional geometry, where lines and planes are written in this frame.',
    sim: 'plot'
  });
  T.push({
    id: 'coord', icon: '📍', name: 'Coordinates of a point',
    idea: 'Drop perpendiculars from a point $P$ to the three coordinate planes. The signed lengths of these perpendiculars are its coordinates: $x$ is the distance from the $YZ$-plane, $y$ the distance from the $ZX$-plane and $z$ the distance from the $XY$-plane, with a sign that says which side of the plane $P$ is on. Equivalently, the point $(x, y, z)$ is the far corner of a box (a cuboid) with one corner at $O$ and edges $x$, $y$, $z$ along the axes.',
    f: [
      ['P(x,y,z)', '$x$, $y$, $z$ are the signed distances of $P$ from the $YZ$, $ZX$ and $XY$ planes.'],
      ['\\text{foot on } XY: (x,y,0),\\ \\ YZ: (0,y,z),\\ \\ ZX: (x,0,z)', 'Feet of the perpendiculars from $P$ to the coordinate planes: put the missing coordinate to zero.'],
      ['\\text{foot on the } x\\text{-axis}: (x,0,0)', 'Similarly $(0,y,0)$ on the $y$-axis and $(0,0,z)$ on the $z$-axis.'],
      ['\\text{distance from } XY\\text{-plane}=|z|', 'From the $YZ$-plane it is $|x|$ and from the $ZX$-plane it is $|y|$.'],
      ['\\text{distance from the } x\\text{-axis}=\\sqrt{y^2+z^2}', 'An application of the distance formula from $P$ to its foot $(x,0,0)$. Similarly $\\sqrt{z^2+x^2}$ and $\\sqrt{x^2+y^2}$.']
    ],
    ex: [
      { tag: 'Class 11 exam, 2 marks', q: 'Find the feet of the perpendiculars from $P(3,-4,5)$ to the three coordinate planes and to the three axes.',
        steps: ['On the $XY$-plane put $z=0$: $(3,-4,0)$.', 'On the $YZ$-plane put $x=0$: $(0,-4,5)$. On the $ZX$-plane put $y=0$: $(3,0,5)$.', 'On the $x$-axis keep only $x$: $(3,0,0)$. On the $y$-axis: $(0,-4,0)$. On the $z$-axis: $(0,0,5)$.'],
        ans: 'Planes: $(3,-4,0)$, $(0,-4,5)$, $(3,0,5)$. Axes: $(3,0,0)$, $(0,-4,0)$, $(0,0,5)$.' },
      { tag: 'Class 11 exam, 2 marks', q: 'Find the distances of $P(3,-4,5)$ from the $XY$-plane and from the $x$-axis.',
        steps: ['Distance from the $XY$-plane is $|z|=|5|=5$.', 'The foot on the $x$-axis is $M(3,0,0)$.', '$PM=\\sqrt{(3-3)^2+(-4-0)^2+(5-0)^2}=\\sqrt{16+25}=\\sqrt{41}$'],
        ans: '$5$ units from the $XY$-plane and $\\sqrt{41}$ units from the $x$-axis.' },
      { tag: 'Class 11 exam, 3 marks', q: 'A box has one corner at the origin, edges along the positive axes, and the opposite corner at $P(2,3,4)$. Write the coordinates of all eight corners.',
        steps: ['Each corner takes, for each axis, either $0$ or the coordinate of $P$.', 'On the $XY$-plane ($z=0$): $(0,0,0)$, $(2,0,0)$, $(0,3,0)$, $(2,3,0)$.', 'On the top face ($z=4$): $(0,0,4)$, $(2,0,4)$, $(0,3,4)$, $(2,3,4)$.'],
        ans: '$(0,0,0)$, $(2,0,0)$, $(0,3,0)$, $(0,0,4)$, $(2,3,0)$, $(2,0,4)$, $(0,3,4)$ and $(2,3,4)$.' }
    ],
    rules: [
      ['Distance from a coordinate plane is the absolute value of the missing coordinate.', 'Distance from an axis is not a single coordinate: from the $x$-axis it is $\\sqrt{y^2+z^2}$, using the two coordinates that are not $x$.'],
      ['To find a foot of a perpendicular, set the coordinates you are dropping to zero.', 'Keep the signs of the coordinates that stay: the foot of $(3,-4,5)$ on $XY$ is $(3,-4,0)$, not $(3,4,0)$.']
    ],
    hooks: [
      ['Along, across, up.', 'Walk $x$ along the $x$-axis, then $y$ parallel to the $y$-axis, then climb $z$. The order of walking does not change where you end.'],
      ['The axis ignores its own letter.', 'Distance from the $x$-axis uses $y$ and $z$ only.']
    ],
    mist: ['Saying the distance of $(3,-4,5)$ from the $x$-axis is $3$. That is its distance from the $YZ$-plane.', 'Giving a negative distance. Coordinates can be negative; distances cannot, so take $|z|$.', 'Mixing up which plane a coordinate measures from: $x$ is the distance from the $YZ$-plane, not from the $x$-axis.'],
    board: 'Writing coordinates of feet of perpendiculars, corners of a box, and distances of a point from the coordinate planes.',
    jee: 'Distances from the axes, $\\sqrt{y^2+z^2}$ type, and images of a point in a coordinate plane: the image of $(x,y,z)$ in the $XY$-plane is $(x,y,-z)$.',
    sim: 'plot', sim2: 'axd'
  });
  T.push({
    id: 'oct', icon: '🧊', name: 'Octants and the signs of coordinates',
    idea: 'The three coordinate planes cut space into eight octants. The signs of $x$, $y$ and $z$ tell you the octant at once. NCERT numbers them I to IV above the $XY$-plane (where $z>0$), going round the $z$-axis as the quadrants do in two dimensions, and V to VIII directly below them. A point with any zero coordinate lies on a coordinate plane, so it is in no octant.',
    f: [
      ['\\text{I}(+,+,+),\\ \\text{II}(-,+,+),\\ \\text{III}(-,-,+),\\ \\text{IV}(+,-,+)', 'The four octants above the $XY$-plane, $z>0$, in the order of the quadrants.'],
      ['\\text{V}(+,+,-),\\ \\text{VI}(-,+,-),\\ \\text{VII}(-,-,-),\\ \\text{VIII}(+,-,-)', 'The four octants below, $z<0$. Octant V is directly below I, VI below II and so on.'],
      ['2\\times 2\\times 2=8', 'Each coordinate has two possible signs, so there are eight octants.'],
      ['x=0\\ \\text{or}\\ y=0\\ \\text{or}\\ z=0\\Rightarrow \\text{no octant}', 'The point is on a coordinate plane (or an axis).']
    ],
    ex: [
      { tag: 'Class 11 exam, 1 mark', q: 'Name the octants in which the points $(-3,1,2)$, $(-3,1,-2)$, $(4,-2,-5)$ and $(-4,-2,-5)$ lie.',
        steps: ['$(-3,1,2)$: signs $(-,+,+)$, octant II.', '$(-3,1,-2)$: signs $(-,+,-)$, octant VI.', '$(4,-2,-5)$: signs $(+,-,-)$, octant VIII.', '$(-4,-2,-5)$: signs $(-,-,-)$, octant VII.'],
        ans: 'II, VI, VIII and VII.' },
      { tag: 'Class 11 exam, 1 mark', q: 'How many octants have exactly two negative coordinates? Name them.',
        steps: ['Choose which coordinate is positive: $x$, $y$ or $z$. That is $3$ choices.', '$(+,-,-)$ is VIII, $(-,+,-)$ is VI, $(-,-,+)$ is III.'],
        ans: 'Three octants: III, VI and VIII.' }
    ],
    rules: [
      ['Read the signs, then read the table.', 'If any coordinate is zero, do not name an octant: the point is on a plane or an axis.'],
      ['The octant below is the octant above plus four (I and V, II and VI, III and VII, IV and VIII).', 'This works only with the NCERT numbering. If a question uses another numbering, go by the signs it gives.']
    ],
    hooks: [
      ['Upstairs like the quadrants, downstairs add four.', 'I to IV go round like quadrants with $z$ positive; V to VIII are the same four, below the floor.'],
      ['Floor is the $XY$-plane.', 'Above the floor $z>0$, below it $z<0$.']
    ],
    mist: ['Placing $(2,0,-3)$ in octant VIII. It has $y=0$, so it is in the $ZX$-plane and in no octant.', 'Numbering the lower octants in the wrong order, for example calling $(-,+,-)$ octant VII.'],
    board: 'One-mark questions: name the octant of given points, or the signs of the coordinates in a given octant.',
    jee: 'Used inside other questions, for example locating the image of a point or the region where a set of points lies.',
    sim: 'oct'
  });
  T.push({
    id: 'dist', icon: '📏', name: 'Distance between two points',
    idea: 'Put $P(x_1,y_1,z_1)$ and $Q(x_2,y_2,z_2)$ at opposite corners of a box with faces parallel to the coordinate planes. Its edges are $|x_2-x_1|$, $|y_2-y_1|$ and $|z_2-z_1|$. Pythagoras on the bottom face gives the face diagonal, and Pythagoras once more, with the vertical edge, gives the space diagonal $PQ$. So the three dimensional distance formula is the two dimensional one with a $z$-term added.',
    f: [
      ['PQ=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}', 'Distance between $P(x_1,y_1,z_1)$ and $Q(x_2,y_2,z_2)$.'],
      ['OP=\\sqrt{x^2+y^2+z^2}', 'Distance of $P(x,y,z)$ from the origin.'],
      ['PQ^2=(\\text{face diagonal})^2+(z_2-z_1)^2', 'Two steps of Pythagoras: the box diagonal.'],
      ['\\text{diagonal of a cube of side } a = a\\sqrt{3}', 'The case $|x_2-x_1|=|y_2-y_1|=|z_2-z_1|=a$.']
    ],
    ex: [
      { tag: 'Class 11 exam, 2 marks', q: 'Find the distance between $P(1,-3,4)$ and $Q(-4,1,2)$.',
        steps: ['$x_2-x_1=-4-1=-5$, $y_2-y_1=1-(-3)=4$, $z_2-z_1=2-4=-2$', '$PQ^2=(-5)^2+4^2+(-2)^2=25+16+4=45$', '$PQ=\\sqrt{45}=3\\sqrt{5}$'],
        ans: '$PQ=3\\sqrt{5}$ units.' },
      { tag: 'Class 11 exam, 2 marks', q: 'Find the distance of the point $(2,-1,2)$ from the origin.',
        steps: ['$OP=\\sqrt{2^2+(-1)^2+2^2}$', '$=\\sqrt{4+1+4}=\\sqrt{9}=3$'],
        ans: '$3$ units.' },
      { tag: 'Class 11 exam, 3 marks', q: 'Find $x$ if the distance between $(x,2,3)$ and $(1,-2,3)$ is $5$.',
        steps: ['$(x-1)^2+(2+2)^2+(3-3)^2=5^2$', '$(x-1)^2+16=25$', '$(x-1)^2=9$, so $x-1=3$ or $x-1=-3$'],
        ans: '$x=4$ or $x=-2$.' }
    ],
    rules: [
      ['The order of the points does not matter, because each difference is squared.', 'Keep both terms in one bracket from the same axis: $(x_2-x_1)$, never $(x_2-y_1)$.'],
      ['Square both sides before solving for an unknown coordinate, and expect two answers.', 'Keep only one if the question restricts the point, for example to the positive side of an axis.']
    ],
    hooks: [
      ['Two dimensions plus a $z$-term.', '$\\sqrt{\\Delta x^2+\\Delta y^2}$ becomes $\\sqrt{\\Delta x^2+\\Delta y^2+\\Delta z^2}$.'],
      ['Floor diagonal, then climb.', 'Pythagoras on the floor of the box, then Pythagoras up the wall.']
    ],
    mist: ['Sign slips with double negatives: $1-(-3)=4$, not $-2$.', 'Forgetting the square root at the end and reporting $PQ^2$ as the distance.', 'Dropping one root when solving $(x-1)^2=9$.'],
    board: 'A 2-mark distance calculation, or a 3-mark question that uses the formula to find an unknown coordinate.',
    jee: 'The distance formula is the tool inside Class 12 three dimensional geometry: shortest distances, perpendicular feet and spheres all reduce to it.',
    sim: 'box'
  });
  T.push({
    id: 'apps', icon: '🔺', name: 'Using the distance formula: collinear points, triangles and loci',
    idea: 'Most questions in this chapter use the distance formula to prove something. Three points are collinear when the two smaller distances add up to the largest one. A triangle is right angled when the squares of two sides add to the square of the third, and isosceles or equilateral when sides are equal. The set of points $P$ that satisfy a distance condition, such as $PA=PB$, is found by writing the condition with the formula and simplifying: that equation is the locus.',
    f: [
      ['AB+BC=AC\\Rightarrow A,\\ B,\\ C \\text{ collinear}', '$B$ lies between $A$ and $C$. Compare the two smaller distances with the largest.'],
      ['AB^2+BC^2=AC^2\\Rightarrow \\angle B=90^\\circ', 'Converse of Pythagoras. Work with the squares to avoid roots.'],
      ['AB=BC=CA', 'Equilateral triangle. Two equal sides give an isosceles triangle.'],
      ['PA=PB \\iff PA^2=PB^2', 'Square first: the $x^2$, $y^2$, $z^2$ terms cancel and a plane equation is left.'],
      ['AB=CD,\\ BC=DA \\text{ and } AC\\ne BD', 'Opposite sides equal, diagonals unequal: a parallelogram that is not a rectangle.']
    ],
    ex: [
      { tag: 'Class 11 exam, 3 marks', q: 'Show that $A(-2,3,5)$, $B(1,2,3)$ and $C(7,0,-1)$ are collinear.',
        steps: ['$AB=\\sqrt{3^2+(-1)^2+(-2)^2}=\\sqrt{14}$', '$BC=\\sqrt{6^2+(-2)^2+(-4)^2}=\\sqrt{56}=2\\sqrt{14}$', '$AC=\\sqrt{9^2+(-3)^2+(-6)^2}=\\sqrt{126}=3\\sqrt{14}$', '$AB+BC=\\sqrt{14}+2\\sqrt{14}=3\\sqrt{14}=AC$'],
        ans: '$AB+BC=AC$, so $A$, $B$, $C$ are collinear, with $B$ between $A$ and $C$.' },
      { tag: 'Class 11 exam, 3 marks', q: 'Show that $A(0,7,-10)$, $B(1,6,-6)$ and $C(4,9,-6)$ are the vertices of a right angled isosceles triangle.',
        steps: ['$AB^2=1^2+(-1)^2+4^2=18$', '$BC^2=3^2+3^2+0^2=18$', '$CA^2=(-4)^2+(-2)^2+(-4)^2=36$', '$AB=BC$, and $AB^2+BC^2=18+18=36=CA^2$'],
        ans: 'Isosceles with $AB=BC=3\\sqrt{2}$ and right angled at $B$.' },
      { tag: 'Class 11 exam, 3 marks', q: 'Find the equation of the set of points $P$ that are equidistant from $A(1,2,3)$ and $B(3,2,-1)$.',
        steps: ['$PA^2=PB^2$: $(x-1)^2+(y-2)^2+(z-3)^2=(x-3)^2+(y-2)^2+(z+1)^2$', 'Expand and cancel $x^2$, $y^2$, $z^2$ and the $y$ terms: $-2x+1-6z+9=-6x+9+2z+1$', '$4x-8z=0$', 'Check with the midpoint $(2,2,1)$: $2-2(1)=0$. It satisfies the equation, as it must.'],
        ans: '$x-2z=0$.' }
    ],
    rules: [
      ['For collinearity, add the two smaller distances and compare with the largest.', 'If the sum is larger, the points form a triangle; it can never be smaller.'],
      ['For angles, compare squares of sides, not the sides.', 'Name the vertex of the right angle: it is opposite the longest side.'],
      ['For a locus, square the distance condition first and then expand.', 'The $x^2$ terms cancel only for $PA=PB$. For $PA+PB=k$ you must isolate one root and square twice.']
    ],
    hooks: [
      ['Short plus short equals long: a straight line.', 'Three points are collinear exactly when the two shorter distances add up to the longest.'],
      ['Equal distances give the perpendicular bisector plane.', 'The set $PA=PB$ is the plane through the midpoint of $AB$, perpendicular to $AB$.']
    ],
    mist: ['Adding the wrong pair of distances for collinearity. Always add the two smaller ones.', 'Comparing $AB^2+BC^2$ with $AC$ instead of $AC^2$.', 'Leaving a locus equation unsimplified. Collect terms and divide by a common factor.'],
    board: 'The longest questions of the chapter, usually 3 marks: prove collinearity, classify a triangle or a quadrilateral, or find the equation of a locus defined by distances.',
    jee: 'Loci such as $PA+PB=k$ or $PA=2PB$ (a sphere), the incentre and circumcentre of a triangle in space, and the distance of a point from a line in Class 12.',
    sim: 'tri'
  });
  T.push({
    id: 'sect', icon: '✂️', name: 'Section formula, midpoint and centroid (JEE, not in CBSE 2025-26)',
    idea: '<b>The section formula in three dimensions is listed as deleted from the CBSE 2025-26 Class 11 syllabus, so it is not tested in the school exam.</b> It is still part of JEE Main and is used in Class 12. It works exactly as in two dimensions, one coordinate at a time. The point $R$ dividing $PQ$ internally in the ratio $m:n$ is a weighted average: $Q$ is weighted by $m$ and $P$ by $n$. For external division the sign of $n$ changes.',
    f: [
      ['R=\\left(\\dfrac{mx_2+nx_1}{m+n},\\ \\dfrac{my_2+ny_1}{m+n},\\ \\dfrac{mz_2+nz_1}{m+n}\\right)', 'JEE. $R$ divides $PQ$ internally in the ratio $m:n$.'],
      ['R=\\left(\\dfrac{mx_2-nx_1}{m-n},\\ \\dfrac{my_2-ny_1}{m-n},\\ \\dfrac{mz_2-nz_1}{m-n}\\right)', 'JEE. External division, $m\\ne n$.'],
      ['M=\\left(\\dfrac{x_1+x_2}{2},\\ \\dfrac{y_1+y_2}{2},\\ \\dfrac{z_1+z_2}{2}\\right)', 'JEE. Midpoint: the case $m=n=1$.'],
      ['G=\\left(\\dfrac{x_1+x_2+x_3}{3},\\ \\dfrac{y_1+y_2+y_3}{3},\\ \\dfrac{z_1+z_2+z_3}{3}\\right)', 'JEE. Centroid of a triangle.'],
      ['YZ\\text{-plane divides } PQ \\text{ in the ratio } -x_1:x_2', 'JEE. Put $x=0$ in the section formula. A positive ratio means internal division, a negative ratio external. Similarly $-y_1:y_2$ for $ZX$ and $-z_1:z_2$ for $XY$.']
    ],
    ex: [
      { tag: 'JEE', q: 'Find the point that divides the join of $P(1,-2,3)$ and $Q(3,4,-5)$ internally in the ratio $2:3$.',
        steps: ['$m=2$, $n=3$, $m+n=5$', '$x=\\dfrac{2(3)+3(1)}{5}=\\dfrac{9}{5}$, $y=\\dfrac{2(4)+3(-2)}{5}=\\dfrac{2}{5}$', '$z=\\dfrac{2(-5)+3(3)}{5}=-\\dfrac{1}{5}$'],
        ans: '$\\left(\\dfrac{9}{5},\\ \\dfrac{2}{5},\\ -\\dfrac{1}{5}\\right)$' },
      { tag: 'JEE', q: 'In what ratio does the $YZ$-plane divide the join of $(-2,4,7)$ and $(3,-5,8)$? Find the point of division.',
        steps: ['Let the ratio be $k:1$. The $x$ coordinate of the point is $\\dfrac{3k-2}{k+1}$.', 'On the $YZ$-plane $x=0$: $3k-2=0$, so $k=\\dfrac{2}{3}$: the ratio is $2:3$, internally.', '$y=\\dfrac{2(-5)+3(4)}{5}=\\dfrac{2}{5}$, $z=\\dfrac{2(8)+3(7)}{5}=\\dfrac{37}{5}$'],
        ans: '$2:3$ internally, at $\\left(0,\\ \\dfrac{2}{5},\\ \\dfrac{37}{5}\\right)$.' },
      { tag: 'JEE', q: 'Find the centroid of the triangle with vertices $(1,2,3)$, $(-2,4,5)$ and $(4,0,-2)$.',
        steps: ['$x=\\dfrac{1-2+4}{3}=1$', '$y=\\dfrac{2+4+0}{3}=2$', '$z=\\dfrac{3+5-2}{3}=2$'],
        ans: '$G(1,2,2)$' }
    ],
    rules: [
      ['Cross-multiply: $m$ goes with the far point $Q$, $n$ with the near point $P$.', 'In external division the point lies outside $PQ$, on the side of the point with the larger weight.'],
      ['To find the ratio in which a plane divides a segment, take the ratio $k:1$ and use the one coordinate the plane fixes.', 'A negative $k$ means the plane meets the line extended, outside the segment.']
    ],
    hooks: [
      ['Cross weights.', 'In $\\dfrac{mx_2+nx_1}{m+n}$ the ratio numbers cross over: $m$ with the second point, $n$ with the first.'],
      ['Midpoint is the average, centroid is the average of three.', 'Add the coordinates and divide by how many points there are.']
    ],
    mist: ['Writing $\\dfrac{mx_1+nx_2}{m+n}$, which divides in the ratio $n:m$ instead of $m:n$.', 'Writing a section formula answer in a CBSE 2025-26 school paper as if it were required. It is deleted for this year; use it only for JEE.'],
    board: 'Not tested in 2025-26: the section formula is listed as deleted from the Class 11 syllabus. Midpoints may still appear inside distance questions as plain averages.',
    jee: 'Ratio in which a coordinate plane divides a segment, centroid and midpoint conditions, and the section formula inside Class 12 vector and line questions.',
    sim: 'sect'
  });

  /* ---------- Lab 1: plot a point ---------- */
  SIM.plot = {
    html: function () {
      return H.slider('px', '$x$', -5, 5, 1) + H.slider('py', '$y$', -5, 5, 1) + H.slider('pz', '$z$', -5, 5, 1) +
        H.canvas('plot-cv', 380) + '<p class="oc-small" style="margin:6px 0 0">' + H.rich('Dashed box: walk $x$ along, $y$ across, then $z$ up. Grey dots are the feet of the perpendiculars on the three coordinate planes.') + '</p><div class="oc-out" id="plot-out"></div>';
    },
    update: function () {
      var P = [+S.px, +S.py, +S.pz], w = where(P), C = H.ctx2d('plot-cv');
      if (C) {
        var pr = view(C, 5.5), g = C.g;
        axes3(C, pr, 6);
        if (w.text !== 'the origin') {
          box3(C, pr, [0, 0, 0], P, '#b8c1d6', 1, [3, 3]);
          seg3(g, pr, [0, 0, 0], [P[0], 0, 0], RED, 2.4); seg3(g, pr, [P[0], 0, 0], [P[0], P[1], 0], GREEN, 2.4); seg3(g, pr, [P[0], P[1], 0], P, NAVY, 2.4);
          [[P[0], P[1], 0], [0, P[1], P[2]], [P[0], 0, P[2]]].forEach(function (F) { seg3(g, pr, P, F, 'rgba(255,107,10,.5)', 1, [2, 3]); pt3(C, pr, F, '#9aa5bd', '', 3); });
        }
        pt3(C, pr, P, OR, 'P' + plain(P), 5.5);
        tag(C, w.oct ? 'octant ' + w.oct : 'on ' + w.text, w.oct ? NAVY : VIO);
      }
      out('plot-out',
        row('Point:', H.tex('P' + tup(P)) + ': walk ' + H.tex(tn(P[0])) + ' along the ' + H.tex('x') + '-axis (red), ' + H.tex(tn(P[1])) + ' parallel to the ' + H.tex('y') + '-axis (green), then ' + H.tex(tn(P[2])) + ' parallel to the ' + H.tex('z') + '-axis (blue).') +
        row('Where:', 'signs ' + H.tex(signs(P)) + ', so ' + H.tex('P') + ' is ' + (w.oct ? 'in <b>octant ' + w.oct + '</b>.' : 'on <b>' + w.text + '</b>, so it is in no octant.')) +
        row('Feet on the planes:', H.tex('XY:\\ ' + tup([P[0], P[1], 0]) + ',\\quad YZ:\\ ' + tup([0, P[1], P[2]]) + ',\\quad ZX:\\ ' + tup([P[0], 0, P[2]]))) +
        row('Distances from the planes:', H.tex('XY:\\ |z|=' + tn(Math.abs(P[2])) + ',\\quad YZ:\\ |x|=' + tn(Math.abs(P[0])) + ',\\quad ZX:\\ |y|=' + tn(Math.abs(P[1])))) +
        row('Distance from the origin:', H.tex('OP=\\sqrt{' + par(P[0]) + '^2+' + par(P[1]) + '^2+' + par(P[2]) + '^2}=' + surd(dotv(P, P)) + approx(dotv(P, P)))));
    }
  };

  /* ---------- Lab 2: octant quiz ---------- */
  var QP = [[3, -2, 5], [-4, -1, -2], [-3, 2, 1], [2, 5, -3], [4, 1, 2], [-2, 3, -4], [1, -1, -1], [-5, -2, 4], [0, 3, -2], [2, -3, 0], [-1, 4, 3], [5, -4, -2]];
  SIM.oct = {
    html: function () {
      var P = QP[(+S.oq || 0) % QP.length];
      return '<p style="margin:4px 0 8px">In which octant is ' + H.tex('P' + tup(P)) + '? Read the signs, then pick.</p>' +
        '<div class="oc-ctl">' + H.pills('og', [['I', 'I'], ['II', 'II'], ['III', 'III'], ['IV', 'IV'], ['V', 'V'], ['VI', 'VI'], ['VII', 'VII'], ['VIII', 'VIII'], ['none', 'On a plane or axis']]) + '</div>' +
        '<div class="oc-btns" style="margin:4px 0 10px">' + H.btn('next', 'Next point →', 'or') + '</div>' + H.canvas('oct-cv', 320) + '<div class="oc-out" id="oct-out"></div>';
    },
    act: function (a) { if (a === 'next') { S.oq = ((+S.oq || 0) + 1) % QP.length; S.og = ''; } },
    update: function () {
      var P = QP[(+S.oq || 0) % QP.length], w = where(P), guess = S.og, done = guess !== '' && guess != null, right = guess === (w.oct || 'none');
      var C = H.ctx2d('oct-cv');
      if (C) {
        var pr = view(C, 6), g = C.g;
        axes3(C, pr, 6);
        [['I', [3, 3, 3]], ['II', [-3, 3, 3]], ['III', [-3, -3, 3]], ['IV', [3, -3, 3]], ['V', [3, 3, -3]], ['VI', [-3, 3, -3]], ['VII', [-3, -3, -3]], ['VIII', [3, -3, -3]]].forEach(function (o) {
          var s = pr(o[1]); H.lab(g, o[0], s[0], s[1], done && o[0] === w.oct ? OR : '#b8c1d6', 'center', 'bold 13px sans-serif');
        });
        if (done) { box3(C, pr, [0, 0, 0], P, '#b8c1d6', 1, [3, 3]); pt3(C, pr, P, OR, 'P' + plain(P), 5.5); tag(C, right ? 'correct' : 'not quite: see the signs', right ? GREEN : RED); }
        else tag(C, 'make your guess first', GREY);
      }
      var why = 'Signs ' + H.tex(signs(P)) + (w.oct ? ': octant <b>' + w.oct + '</b>' + '.' : ': a coordinate is zero, so ' + H.tex('P') + ' is on <b>' + w.text + '</b> and in no octant.');
      var tip = w.oct ? (P[2] > 0 ? ' Above the ' + H.tex('XY') + '-plane ' + H.tex('(z>0)') + ', so one of I to IV, read like the quadrants from ' + H.tex('(x,y)') + '.' : ' Below the ' + H.tex('XY') + '-plane ' + H.tex('(z<0)') + ', so one of V to VIII: the octant directly above, plus four.') : '';
      out('oct-out', !done ? row('Point ' + ((+S.oq || 0) % QP.length + 1) + ' of ' + QP.length + ':', 'choose an octant above. The answer and the box drawing appear after you choose.')
        : row(right ? '<span style="color:' + GREEN + '">Correct.</span>' : '<span style="color:' + RED + '">Not this one.</span>', why + tip) + (right ? '' : row('', 'You chose ' + (guess === 'none' ? '“on a plane or axis”' : 'octant ' + guess) + '. Press “Next point” for another, or pick again.')));
    }
  };

  /* ---------- Lab 3: distance as a box diagonal ---------- */
  SIM.box = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 2px"><b>P</b></p>' + H.slider('qa1', '$x_1$', -4, 4, 1) + H.slider('qb1', '$y_1$', -4, 4, 1) + H.slider('qc1', '$z_1$', -4, 4, 1) +
        '<p class="oc-small" style="margin:6px 0 2px"><b>Q</b></p>' + H.slider('qa2', '$x_2$', -4, 4, 1) + H.slider('qb2', '$y_2$', -4, 4, 1) + H.slider('qc2', '$z_2$', -4, 4, 1) +
        H.canvas('box-cv', 340) + '<div class="oc-out" id="box-out"></div>';
    },
    update: function () {
      var P = [+S.qa1, +S.qb1, +S.qc1], Q = [+S.qa2, +S.qb2, +S.qc2], d = sub(Q, P), F = [Q[0], Q[1], P[2]], E = [Q[0], P[1], P[2]], f2 = d[0] * d[0] + d[1] * d[1], N = f2 + d[2] * d[2];
      var C = H.ctx2d('box-cv');
      if (C) {
        var pr = view(C, 5), g = C.g;
        axes3(C, pr, 5);
        box3(C, pr, P, Q, '#c9d1e3', 1, [3, 3]);
        seg3(g, pr, P, E, RED, 3); seg3(g, pr, E, F, GREEN, 3); seg3(g, pr, F, Q, NAVY, 3);
        seg3(g, pr, P, F, VIO, 1.6, [5, 3]);
        if (N > 0) seg3(g, pr, P, Q, OR, 3.2);
        pt3(C, pr, P, INK, 'P' + plain(P)); pt3(C, pr, Q, OR, 'Q' + plain(Q));
        tag(C, 'PQ = ' + Math.sqrt(N).toFixed(3), OR);
      }
      out('box-out',
        row('Edges of the box:', H.tex('x_2-x_1=' + tn(Q[0]) + '-' + par(P[0]) + '=' + tn(d[0])) + ' (red), ' + H.tex('y_2-y_1=' + tn(Q[1]) + '-' + par(P[1]) + '=' + tn(d[1])) + ' (green), ' + H.tex('z_2-z_1=' + tn(Q[2]) + '-' + par(P[2]) + '=' + tn(d[2])) + ' (blue)') +
        row('Step 1, floor diagonal (violet):', H.tex(par(d[0]) + '^2+' + par(d[1]) + '^2=' + tn(f2))) +
        row('Step 2, space diagonal (orange):', H.tex('PQ^2=' + tn(f2) + '+' + par(d[2]) + '^2=' + tn(N))) +
        row('Distance:', H.tex('PQ=\\sqrt{' + tn(N) + '}' + rootEq(N) + approx(N)) + (N === 0 ? '. The two points are the same, so the distance is zero.' : '.')) +
        '<p style="margin:4px 0">Both steps are Pythagoras. Together they give ' + H.tex('PQ=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}') + '. Swap ' + H.tex('P') + ' and ' + H.tex('Q') + ': every difference changes sign but every square stays the same.</p>');
    }
  };

  /* ---------- Lab 4: distance from an axis or a plane ---------- */
  var AT = {
    x: { lab: '$x$-axis', foot: function (p) { return [p[0], 0, 0]; }, used: 'y^2+z^2', axis: 0, wrong: 'x' },
    y: { lab: '$y$-axis', foot: function (p) { return [0, p[1], 0]; }, used: 'z^2+x^2', axis: 1, wrong: 'y' },
    z: { lab: '$z$-axis', foot: function (p) { return [0, 0, p[2]]; }, used: 'x^2+y^2', axis: 2, wrong: 'z' },
    xy: { lab: '$XY$-plane', foot: function (p) { return [p[0], p[1], 0]; }, used: 'z^2' },
    yz: { lab: '$YZ$-plane', foot: function (p) { return [0, p[1], p[2]]; }, used: 'x^2' },
    zx: { lab: '$ZX$-plane', foot: function (p) { return [p[0], 0, p[2]]; }, used: 'y^2' },
    o: { lab: 'origin', foot: function () { return [0, 0, 0]; }, used: 'x^2+y^2+z^2' }
  };
  SIM.axd = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('dt', [['x', '$x$-axis'], ['y', '$y$-axis'], ['z', '$z$-axis'], ['xy', '$XY$-plane'], ['yz', '$YZ$-plane'], ['zx', '$ZX$-plane'], ['o', 'origin']]) + '</div>' +
        H.slider('ex', '$x$', -5, 5, 1) + H.slider('ey', '$y$', -5, 5, 1) + H.slider('ez', '$z$', -5, 5, 1) + H.canvas('axd-cv', 330) + '<div class="oc-out" id="axd-out"></div>';
    },
    update: function () {
      var A = AT[S.dt] || AT.x, P = [+S.ex, +S.ey, +S.ez], F = A.foot(P), d = sub(P, F), N = dotv(d, d);
      var C = H.ctx2d('axd-cv');
      if (C) {
        var pr = view(C, 6), g = C.g;
        axes3(C, pr, 6, A.axis);
        if (S.dt === 'xy' || S.dt === 'yz' || S.dt === 'zx') {
          var k = S.dt === 'xy' ? 2 : S.dt === 'yz' ? 0 : 1, cs = [[5, 5], [5, -5], [-5, -5], [-5, 5]];
          g.fillStyle = 'rgba(255,107,10,.12)'; g.beginPath();
          cs.forEach(function (c, j) { var p = [0, 0, 0], o = [0, 1, 2].filter(function (i) { return i !== k; }); p[o[0]] = c[0]; p[o[1]] = c[1]; var s = pr(p); if (j) g.lineTo(s[0], s[1]); else g.moveTo(s[0], s[1]); }); g.closePath(); g.fill();
        }
        box3(C, pr, [0, 0, 0], P, '#d7dcea', 1, [3, 3]);
        if (N > 0) seg3(g, pr, P, F, OR, 3);
        pt3(C, pr, F, VIO, 'foot' + plain(F), 4);
        pt3(C, pr, P, INK, 'P' + plain(P), 5);
        tag(C, 'distance = ' + Math.sqrt(N).toFixed(3), OR);
      }
      var h = row('Foot of the perpendicular on the ' + A.lab + ':', H.tex(tup(F))) +
        row('Distance:', H.tex('\\sqrt{(' + tn(P[0]) + '-' + par(F[0]) + ')^2+(' + tn(P[1]) + '-' + par(F[1]) + ')^2+(' + tn(P[2]) + '-' + par(F[2]) + ')^2}=\\sqrt{' + tn(N) + '}' + rootEq(N) + approx(N))) +
        row('Shortcut:', H.tex('\\sqrt{' + A.used + '}') + ' using the coordinates of ' + H.tex('P') + '.');
      if (A.wrong) h += '<p style="margin:4px 0;color:' + RED + '"><b>Common slip:</b> the answer is not ' + H.tex('|' + A.wrong + '|=' + tn(Math.abs(P[A.axis]))) + '. That is the distance from the plane perpendicular to this axis. The distance from an axis uses the other two coordinates.</p>';
      else if (S.dt !== 'o') h += '<p style="margin:4px 0">From a coordinate plane the distance is just the size of the missing coordinate, so no square root is needed.</p>';
      out('axd-out', h);
    }
  };

  /* ---------- Lab 5: collinear or triangle ---------- */
  var TP = {
    col: { name: 'Collinear set', A: [2, 3, 4], B: [-1, -2, 1], C: [5, 8, 7] },
    right: { name: 'Right isosceles', A: [0, 7, -10], B: [1, 6, -6], C: [4, 9, -6] },
    equi: { name: 'Equilateral', A: [1, 0, 0], B: [0, 1, 0], C: [0, 0, 1] },
    iso: { name: 'Isosceles', A: [0, 0, 0], B: [2, 0, 0], C: [1, 3, 1] },
    sca: { name: 'Scalene', A: [1, 0, 0], B: [0, 2, 0], C: [0, 0, 3] }
  };
  SIM.tri = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('tp', [['col', 'Set 1'], ['right', 'Set 2'], ['equi', 'Set 3'], ['iso', 'Set 4'], ['sca', 'Set 5']]) + '</div>' +
        H.slider('tz', 'move $C$ up or down by', -3, 3, 1) + '<p class="oc-small" style="margin:0 0 6px">Predict the shape before reading the verdict. Then move ' + H.tex('C') + ' and see whether the property survives.</p>' +
        H.canvas('tri-cv', 330) + '<div class="oc-out" id="tri-out"></div>';
    },
    update: function () {
      var P = TP[S.tp] || TP.col, A = P.A, B = P.B, Cc = [P.C[0], P.C[1], P.C[2] + (+S.tz)];
      var ab = dotv(sub(B, A), sub(B, A)), bc = dotv(sub(Cc, B), sub(Cc, B)), ca = dotv(sub(A, Cc), sub(A, Cc)), cr = cross(sub(B, A), sub(Cc, A)), col = cr[0] === 0 && cr[1] === 0 && cr[2] === 0;
      var C = H.ctx2d('tri-cv');
      if (C) {
        var R = bound([A, B, Cc], 4, 12), pr = view(C, R), g = C.g;
        axes3(C, pr, R);
        seg3(g, pr, A, B, NAVY, 2.4); seg3(g, pr, B, Cc, NAVY, 2.4); seg3(g, pr, Cc, A, NAVY, 2.4);
        pt3(C, pr, A, OR, 'A'); pt3(C, pr, B, GREEN, 'B'); pt3(C, pr, Cc, VIO, 'C');
        tag(C, col ? 'collinear' : 'a triangle', col ? RED : GREEN);
      }
      var sides = [['AB', ab, 'C'], ['BC', bc, 'A'], ['CA', ca, 'B']].sort(function (p, q) { return p[1] - q[1]; });
      var s0 = sides[0], s1 = sides[1], s2 = sides[2], h = '';
      h += row('Points:', H.tex('A' + tup(A) + ',\\ B' + tup(B) + ',\\ C' + tup(Cc)));
      h += row('Squares of the sides:', H.tex('AB^2=' + ab + ',\\quad BC^2=' + bc + ',\\quad CA^2=' + ca));
      h += row('Sides:', H.tex('AB=' + surd(ab) + ',\\quad BC=' + surd(bc) + ',\\quad CA=' + surd(ca)));
      if (s0[1] === 0) h += row('Verdict:', 'two of the points coincide, so there is no triangle. Move ' + H.tex('C') + '.');
      else if (col) h += row('Collinearity test:', H.tex(s0[0] + '+' + s1[0] + '=' + surd(s0[1]) + '+' + surd(s1[1]) + '=' + surd(s2[1]) + '=' + s2[0])) + row('Verdict:', '<b style="color:' + RED + '">Collinear.</b> The two shorter distances add up to the longest, so ' + H.tex(s2[2]) + ' lies between the other two points.');
      else {
        var sum = s0[1] + s1[1], kind = s2[1] === sum ? 'right angled at ' + H.tex(s2[2]) : s2[1] > sum ? 'obtuse angled at ' + H.tex(s2[2]) : 'acute angled';
        var eq = ab === bc && bc === ca ? 'equilateral' : (ab === bc || bc === ca || ca === ab) ? 'isosceles' : 'scalene';
        h += row('Collinearity test:', H.tex(s0[0] + '+' + s1[0] + '\\approx ' + (Math.sqrt(s0[1]) + Math.sqrt(s1[1])).toFixed(3) + ' > ' + Math.sqrt(s2[1]).toFixed(3) + '\\approx ' + s2[0]) + ', so the points are not collinear.');
        h += row('Angle test:', H.tex(s0[0] + '^2+' + s1[0] + '^2=' + s0[1] + '+' + s1[1] + '=' + sum + (s2[1] === sum ? '=' : s2[1] > sum ? '<' : '>') + s2[1] + '=' + s2[0] + '^2'));
        h += row('Verdict:', '<b style="color:' + GREEN + '">A ' + eq + ' triangle, ' + kind + '.</b>');
      }
      out('tri-out', h);
    }
  };

  /* ---------- Lab 6: section formula (JEE) ---------- */
  var SP = [1, -2, 3], SQ = [3, 4, -5];
  SIM.sect = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 6px"><b>JEE only:</b> the section formula is deleted from the CBSE 2025-26 Class 11 syllabus.</p><div class="oc-ctl">' + H.pills('sm', [['in', 'Internal division'], ['ex', 'External division']]) + '</div>' +
        H.slider('sk', '$m$', 1, 5, 1) + H.slider('sl', '$n$', 1, 5, 1) + H.canvas('sect-cv', 320) + '<div class="oc-out" id="sect-out"></div>';
    },
    update: function () {
      var m = +S.sk, nn = +S.sl, ex = S.sm === 'ex', den = ex ? m - nn : m + nn, ok = den !== 0, num = [0, 1, 2].map(function (i) { return ex ? m * SQ[i] - nn * SP[i] : m * SQ[i] + nn * SP[i]; }), R = ok ? num.map(function (v) { return v / den; }) : null;
      var C = H.ctx2d('sect-cv');
      if (C) {
        var Rv = bound(ok ? [SP, SQ, R] : [SP, SQ], 6, 40), pr = view(C, Rv), g = C.g;
        axes3(C, pr, Rv);
        line3(C, pr, SP, sub(SQ, SP), Rv, 'rgba(14,58,138,.35)', 1.2);
        seg3(g, pr, SP, SQ, NAVY, 3);
        pt3(C, pr, SP, INK, 'P(1, −2, 3)'); pt3(C, pr, SQ, GREEN, 'Q(3, 4, −5)');
        if (ok) pt3(C, pr, R, OR, 'R', 6);
        tag(C, ok ? (ex ? 'R outside PQ' : 'R between P and Q') : 'no such point', ok ? OR : RED);
      }
      var s = ex ? '-' : '+', h = row('Points:', H.tex('P(1,-2,3),\\ Q(3,4,-5)') + ', ratio ' + H.tex(m + ':' + nn) + (ex ? ' externally' : ' internally'));
      if (!ok) h += row('Result:', 'External division in the ratio ' + H.tex(m + ':' + nn) + ' would need ' + H.tex('PR=RQ') + ' with ' + H.tex('R') + ' outside the segment, which no point satisfies. The formula has ' + H.tex('m-n=0') + ' in the denominator, so it is not defined. Choose ' + H.tex('m\\ne n') + '.');
      else {
        h += row('Formula:', H.tex('x=\\dfrac{m x_2 ' + s + ' n x_1}{m ' + s + ' n}=\\dfrac{' + m + '(3)' + s + nn + '(1)}{' + den + '}=' + H.frac(num[0], den)));
        h += row('', H.tex('y=\\dfrac{' + m + '(4)' + s + nn + '(-2)}{' + den + '}=' + H.frac(num[1], den) + ',\\qquad z=\\dfrac{' + m + '(-5)' + s + nn + '(3)}{' + den + '}=' + H.frac(num[2], den)));
        h += row('Point:', H.tex('R\\left(' + num.map(function (v) { return H.frac(v, den); }).join(',\\ ') + '\\right)'));
        var pr2 = Math.sqrt(dotv(sub(R, SP), sub(R, SP))), rq = Math.sqrt(dotv(sub(SQ, R), sub(SQ, R)));
        h += row('Check with distances:', H.tex('PR\\approx ' + pr2.toFixed(3) + ',\\ RQ\\approx ' + rq.toFixed(3) + ',\\ \\dfrac{PR}{RQ}\\approx ' + (pr2 / rq).toFixed(3)) + ' and ' + H.tex('\\dfrac{m}{n}\\approx ' + (m / nn).toFixed(3)) + '.');
      }
      h += row('Where the coordinate planes cut the line $PQ$:', H.tex('YZ:\\ -x_1:x_2=-1:3') + ' (external), ' + H.tex('ZX:\\ -y_1:y_2=2:4=1:2') + ' (internal), ' + H.tex('XY:\\ -z_1:z_2=-3:-5=3:5') + ' (internal).');
      out('sect-out', h);
    }
  };

  M11start({
    id: 'ch11', n: 11, title: 'Introduction to Three Dimensional Geometry',
    start: {
      lead: 'Everything so far in coordinate geometry lived on a flat page. This short chapter adds a third axis so that you can locate any point in space, from a ceiling fan in your room to an aircraft over Chennai, with three numbers. It has only three ideas: axes and planes, coordinates of a point, and the distance formula. They are easy marks in the school exam and the foundation for vectors and three dimensional geometry in Class 12.',
      steps: [
        ['Build the picture.', 'Draw the three axes, the three coordinate planes and the eight octants. Use the first lab until you can place any point by hand.'],
        ['Learn the octant signs.', 'I to IV above the $XY$-plane like the quadrants, V to VIII directly below. Do the octant quiz until you get ten in a row.'],
        ['Feet of perpendiculars and distances from planes.', 'Set the dropped coordinates to zero. Distance from a plane is the size of the missing coordinate.'],
        ['The distance formula.', 'Derive it once as a box diagonal, then use it for distances, unknown coordinates, collinearity, triangles and loci.'],
        ['JEE only: the section formula.', 'Deleted for the 2025-26 school exam, but needed for JEE Main and Class 12.'],
        ['Use the six labs.', 'Predict the answer, move the control, and compare with the working shown.']
      ],
      note: 'CBSE 2025-26 names: coordinate axes and coordinate planes in three dimensions, coordinates of a point, and the distance between two points. The section formula is listed as deleted for 2025-26; it appears here only as a topic and a lab marked JEE.',
      facts: [
        ['XY:\\ z=0,\\ YZ:\\ x=0,\\ ZX:\\ y=0', 'Equations of the coordinate planes'],
        ['\\text{I}(+,+,+),\\ \\text{VII}(-,-,-)', 'Octants follow the signs of $(x,y,z)$'],
        ['(x,y,0)', 'Foot of the perpendicular from $(x,y,z)$ on the $XY$-plane'],
        ['PQ=\\sqrt{\\Delta x^2+\\Delta y^2+\\Delta z^2}', 'Distance between two points'],
        ['OP=\\sqrt{x^2+y^2+z^2}', 'Distance from the origin'],
        ['\\sqrt{y^2+z^2}', 'Distance of $(x,y,z)$ from the $x$-axis']
      ],
      board: ['A short, scoring chapter', 'Expect one-mark questions on octants, axes and coordinate planes, and a longer question that uses the distance formula: an unknown coordinate, collinearity, the type of a triangle or the equation of a locus.'],
      jee: 'JEE Main tests three dimensional geometry mostly through the Class 12 chapter. From this chapter, the distance formula, the section formula and the ratio in which a coordinate plane divides a segment are the pieces that keep coming back.'
    },
    T: T,
    SIMS: [
      { id: 'plot', icon: '📍', title: 'Plot a point in space', desc: 'Set $x$, $y$, $z$ and see the point as the corner of a box, with its octant, the feet of the perpendiculars and its distance from the origin.' },
      { id: 'oct', icon: '🧊', title: 'Octant quiz', desc: 'Read the signs of a point and name its octant, or say it lies on a coordinate plane. The box drawing appears after you answer.' },
      { id: 'box', icon: '📏', title: 'Distance as a box diagonal', desc: 'Move two points and watch the distance build up in two steps of Pythagoras: floor diagonal, then space diagonal.' },
      { id: 'axd', icon: '📐', title: 'Distance from an axis or a plane', desc: 'Pick an axis, a plane or the origin and see the foot of the perpendicular and the distance. Learn why the distance from the $x$-axis is not $|x|$.' },
      { id: 'tri', icon: '🔺', title: 'Collinear or triangle?', desc: 'Five sets of three points. Compute the sides and decide: collinear, right angled, isosceles, equilateral or scalene.' },
      { id: 'sect', icon: '✂️', title: 'Section formula (JEE)', desc: 'Divide a segment in the ratio $m:n$ internally or externally and check the point with distances.' }
    ],
    S: { px: 3, py: 4, pz: 2, og: '', oq: 0, qa1: 1, qb1: -3, qc1: 4, qa2: -3, qb2: 1, qc2: 2, dt: 'x', ex: 3, ey: -4, ez: 5, tp: 'col', tz: 0, sm: 'in', sk: 2, sl: 3 },
    SIM: SIM,
    sheet: [
      { title: 'Octants and signs (NCERT numbering)', head: ['Octant', '$x$', '$y$', '$z$'], rows: [
        ['I', '$+$', '$+$', '$+$'], ['II', '$-$', '$+$', '$+$'], ['III', '$-$', '$-$', '$+$'], ['IV', '$+$', '$-$', '$+$'],
        ['V', '$+$', '$+$', '$-$'], ['VI', '$-$', '$+$', '$-$'], ['VII', '$-$', '$-$', '$-$'], ['VIII', '$+$', '$-$', '$-$']
      ], note: 'A point with any zero coordinate is on a coordinate plane and in no octant.' },
      { title: 'Feet of perpendiculars and distances from $P(x,y,z)$', head: ['To', 'Foot', 'Distance'], rows: [
        ['$XY$-plane ($z=0$)', '$(x,y,0)$', '$|z|$'], ['$YZ$-plane ($x=0$)', '$(0,y,z)$', '$|x|$'], ['$ZX$-plane ($y=0$)', '$(x,0,z)$', '$|y|$'],
        ['$x$-axis', '$(x,0,0)$', '$\\sqrt{y^2+z^2}$'], ['$y$-axis', '$(0,y,0)$', '$\\sqrt{z^2+x^2}$'], ['$z$-axis', '$(0,0,z)$', '$\\sqrt{x^2+y^2}$'], ['origin', '$(0,0,0)$', '$\\sqrt{x^2+y^2+z^2}$']
      ] },
      { title: 'Proving shapes with the distance formula', head: ['To show', 'Check', 'Note'], rows: [
        ['Collinear', 'two smaller distances add to the largest', 'the middle point is opposite the largest distance'],
        ['Right angled', 'squares of two sides add to the square of the third', 'the right angle is opposite the longest side'],
        ['Isosceles / equilateral', 'two / three sides equal', 'compare the squares, no roots needed'],
        ['Parallelogram', 'both pairs of opposite sides equal', 'a rectangle also has equal diagonals'],
        ['Locus $PA=PB$', 'write $PA^2=PB^2$ and expand', 'the squares cancel and a plane equation is left']
      ] }
    ],
    exam: {
      lead: 'The chapter is small, so the marks here should be full marks. They are lost to sign slips in the distance formula and to confusing a plane with an axis.',
      memory: [
        'The equations of the three coordinate planes and the three axes.',
        'The sign pattern of all eight octants in the NCERT order.',
        'Feet of perpendiculars on the planes and axes, and distances from the planes.',
        'The distance formula between two points and from the origin, and how it comes from a box diagonal.',
        'For JEE: the section formula, the midpoint and the centroid.'
      ],
      board: [
        'Write the formula first, then substitute with brackets around negative numbers: $(1-(-3))^2$.',
        'Leave distances in simplest surd form, such as $3\\sqrt{5}$, unless the question asks for a decimal.',
        'For collinearity, write all three distances, then the sentence “$AB+BC=AC$, hence $A$, $B$, $C$ are collinear”.',
        'For a right angle, compare squares and name the vertex of the right angle.',
        'For a locus, square both sides before expanding, and simplify the final equation.',
        'When solving for an unknown coordinate, give both values if both are valid.'
      ],
      jee: [
        'The ratio in which a coordinate plane divides $PQ$: $-x_1:x_2$ for the $YZ$-plane, and similarly for the others. A negative ratio means external division.',
        'Centroid and midpoint conditions give quick linear equations for unknown vertices.',
        'Loci such as $PA=2PB$ give a sphere, and $PA+PB=$ constant gives an ellipsoid; square carefully.',
        'Distance from an axis is $\\sqrt{\\text{sum of squares of the other two coordinates}}$.',
        'This chapter feeds Class 12 three dimensional geometry, which carries most of the JEE questions on the topic.'
      ],
      plan: [
        ['Day 1', 'Axes, planes, octants and coordinates. Do the plot lab and the octant quiz, then twenty quick “which octant” and “which plane” questions.'],
        ['Day 2', 'Distance formula: ten distances, five unknown-coordinate questions, then collinearity and triangles with the triangle lab.'],
        ['Day 3', 'Loci from distance conditions, the formula sheet from memory, and for JEE aspirants the section formula lab and ten ratio questions.']
      ]
    }
  });
})();
