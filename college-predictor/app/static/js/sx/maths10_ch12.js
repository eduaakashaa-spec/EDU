/* Maths Studio (CBSE Class 10), Chapter 12 Surface Areas and Volumes: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function P(d, fill, c, w, dash) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (c || 'none') + '" stroke-width="' + (w || 1.6) + '"' + (dash ? ' stroke-dasharray="4 3"' : '') + ' stroke-linejoin="round"/>'; }
  var RED = 'rgba(194,58,58,.22)', HOLE = '#ffffff';
  // a vertical cylinder body from ty (top) to by (bottom), half-widths rx, ry; the top ellipse is left to the caller
  function cylBody(cx, ty, by, rx, ry, fill) {
    return P('M' + (cx - rx) + ' ' + ty + ' L' + (cx - rx) + ' ' + by + ' A' + rx + ' ' + ry + ' 0 0 0 ' + (cx + rx) + ' ' + by + ' L' + (cx + rx) + ' ' + ty + ' Z', fill || C.f1) +
      F.line(cx - rx, ty, cx - rx, by) + F.line(cx + rx, ty, cx + rx, by) + F.arcBack(cx, by, rx, ry) + F.arcFront(cx, by, rx, ry);
  }
  // a cone standing on the ellipse at y = by, apex at ay (front half of the base ellipse drawn)
  function coneUp(cx, ay, by, rx, ry, fill) {
    return P('M' + (cx - rx) + ' ' + by + ' L' + cx + ' ' + ay + ' L' + (cx + rx) + ' ' + by + ' A' + rx + ' ' + ry + ' 0 0 1 ' + (cx - rx) + ' ' + by + ' Z', fill || C.f2, C.navy, 1.6);
  }
  // a hemisphere hanging below the ellipse at y = ty (a bowl)
  function bowl(cx, ty, r, fill) { return P('M' + (cx - r) + ' ' + ty + ' A' + r + ' ' + r + ' 0 0 0 ' + (cx + r) + ' ' + ty + ' Z', fill || C.f1, C.navy, 1.6); }
  // a dome standing on the ellipse at y = by
  function dome(cx, by, r, fill) { return P('M' + (cx - r) + ' ' + by + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + by + ' Z', fill || C.f1, C.navy, 1.6); }
  // a vertical dimension line with a label
  function dimV(x, y1, y2, t, o) { return F.arrow(x, y1 + 1, x, y2 - 1, { c: C.mut, w: 1, h: 4, both: 1 }) + M(x + 6, (y1 + y2) / 2, t, Object.assign({ a: 'start', s: 11 }, o || {})); }
  function dimH(x1, x2, y, t, o) { return F.arrow(x1 + 1, y, x2 - 1, y, { c: C.mut, w: 1, h: 4, both: 1 }) + M((x1 + x2) / 2, y + 10, t, Object.assign({ s: 11 }, o || {})); }
  function add(svg, extra) { return svg.replace(/<\/svg>$/, extra + '</svg>'); }

  // ---- figures (each a function, so every place gets its own copy)
  function figCyl() { return add(F.cylinder({ r: 'r', h: 'h' }), ''); }
  function figCone() { return F.cone({ r: 'r', h: 'h', l: 'l' }); }
  function figHemi() {
    var s = F.circ(46, 52, 30, { fill: C.f1 }) + F.arcBack(46, 52, 30, 8) + F.arcFront(46, 52, 30, 8) + F.line(46, 52, 76, 52, { c: C.or, w: 1.4 }) + F.dot(46, 52) + M(61, 44, 'r', { s: 12 });
    s += F.ell(140, 40, 30, 8, '#f7f9fe') + bowl(140, 40, 30, C.f1) + F.ell(140, 40, 30, 8, '#f7f9fe') + F.line(140, 40, 170, 40, { c: C.or, w: 1.4 }) + F.dot(140, 40) + M(155, 32, 'r', { s: 12 });
    s += T(46, 98, 'sphere', { s: 10.5 }) + T(140, 98, 'hemisphere', { s: 10.5 });
    return F.svg(190, 108, s, 'a sphere and a hemisphere of radius r');
  }
  function figBox() { return F.cuboid({ l: 'l', b: 'b', h: 'h', label: 'a cuboid of length l, breadth b and height h' }); }
  // slant height from the right triangle inside a cone
  function figSlant() {
    var s = F.poly([[30, 104], [30, 20], [92, 104]], { fill: C.f1 }) + F.path('M30 96 h8 v8', { c: C.navy, w: 1 });
    s += M(22, 62, 'h', { s: 12 }) + M(61, 114, 'r', { s: 12 }) + M(70, 56, 'l', { s: 12 });
    s += T(150, 44, 'l² = r² + h²', { c: C.or, s: 10.5 }) + T(150, 66, '7, 24 → 25', { s: 10.5 }) + T(150, 84, 'l for surface', { s: 10, b: 0, c: C.ink }) + T(150, 98, 'h for volume', { s: 10, b: 0, c: C.ink });
    return F.svg(196, 122, s, 'the height h, radius r and slant height l of a cone make a right triangle, so l squared is r squared plus h squared');
  }
  // cone inside a cylinder with the same base and height
  function figThird() {
    var cx = 70, rx = 40, ry = 10, ty = 20, by = 104, s = cylBody(cx, ty, by, rx, ry, C.f1) + F.ell(cx, ty, rx, ry, '#f7f9fe');
    s += P('M' + (cx - rx) + ' ' + by + ' L' + cx + ' ' + ty + ' L' + (cx + rx) + ' ' + by, 'rgba(255,107,10,.22)', C.or, 1.5) + F.arcFront(cx, by, rx, ry, { c: C.or });
    s += T(160, 44, 'same r, h', { s: 10.5 }) + T(160, 64, 'cone : cylinder', { s: 10, b: 0, c: C.ink }) + T(160, 82, '= 1 : 3', { c: C.or });
    return F.svg(210, 122, s, 'a cone with the same base and height as a cylinder holds one-third of it');
  }
  // the paint test: joined faces are hidden
  function figHidden() {
    var s = coneUp(48, 12, 54, 30, 8, C.f2) + P('M18 54 A30 8 0 0 1 78 54', 'none', C.bad, 1.3, 1);
    s += bowl(48, 76, 30, C.f1) + F.ell(48, 76, 30, 8, RED, C.bad);
    s += F.arrow(98, 64, 118, 64, { c: C.or, w: 1.6 }) + coneUp(160, 20, 64, 26, 7, C.f2) + bowl(160, 64, 26, C.f1) + coneUp(160, 20, 64, 26, 7, C.f2);
    s += T(48, 118, 'red faces hidden', { s: 10, c: C.bad }) + T(160, 106, 'paint: 2 curves', { s: 10, c: C.navy });
    return F.svg(212, 126, s, 'a cone and a hemisphere joined at their circular faces: the two circles are hidden, so only the two curved surfaces count');
  }
  // tent: cone on a cylinder (r 2 m, cylinder 2.1 m, slant 2.8 m), drawn to scale 22 px per metre
  function figTent() {
    var cx = 72, rx = 44, ry = 11, ty = 64, by = 110, ay = ty - 43, s = cylBody(cx, ty, by, rx, ry, C.f1);
    s += coneUp(cx, ay, ty, rx, ry, C.f2) + F.arcBack(cx, ty, rx, ry);
    s += F.line(cx, by, cx + rx, by, { c: C.or, w: 1.4 }) + F.dot(cx, by) + M(cx + rx / 2, by - 8, '2 m', { s: 11 });
    s += dimV(cx + rx + 8, ty, by, '2.1 m') + M(cx + rx / 2 + 12, (ay + ty) / 2 - 4, 'l = 2.8 m', { s: 11, a: 'start' });
    return F.svg(206, 126, s, 'a tent: a cone of slant height 2.8 m on a cylinder of radius 2 m and height 2.1 m, drawn to scale');
  }
  // cube with a hemisphere on top (NCERT block: edge 5 cm, dome diameter 4.2 cm), 14 px per cm
  function figCubeDome(o) {
    o = o || {}; var a = 70, x0 = 18, y0 = 48, dx = 30, dy = 20, s = '';
    s += F.poly([[x0, y0], [x0 + a, y0], [x0 + a, y0 + a], [x0, y0 + a]], { fill: C.f1 }) + F.poly([[x0, y0], [x0 + a, y0], [x0 + a + dx, y0 - dy], [x0 + dx, y0 - dy]], { fill: '#f7f9fe' }) + F.poly([[x0 + a, y0], [x0 + a + dx, y0 - dy], [x0 + a + dx, y0 + a - dy], [x0 + a, y0 + a]], { fill: C.f2 });
    var cx = x0 + (a + dx) / 2, cy = y0 - dy / 2, r = 29.4;
    s += F.ell(cx, cy, r, 7, RED, C.bad) + dome(cx, cy, r, C.f1) + F.arcFront(cx, cy, r, 7) + F.line(cx, cy, cx + r, cy, { c: C.or, w: 1.3 }) + F.dot(cx, cy);
    s += M(x0 + a / 2, y0 + a + 11, o.a || 'a', { s: 11 }) + M(cx + r / 2, cy - 7, o.r || 'r', { s: 11 });
    s += T(178, 50, '6a²', { s: 10.5 }) + T(178, 66, '− πr² + 2πr²', { s: 10.5 }) + T(178, 86, '= 6a² + πr²', { c: C.or, s: 10.5 });
    return F.svg(226, 140, s, 'a cube with a hemisphere on its top face: the covered circle pi r squared is lost and the dome 2 pi r squared is gained');
  }
  // vessel: hemispherical bowl with a cylinder on it (r 7 cm, total 13 cm), about 5.7 px per cm
  function figVessel() {
    var cx = 70, r = 40, ry = 10, ty = 22, jy = ty + 34, s = bowl(cx, jy, r, C.f1) + cylBody(cx, ty, jy, r, ry, C.f1).replace(/<path d="M[^"]*A[^"]*" fill="none"[^>]*stroke-dasharray[^>]*\/>/, '');
    s += F.ell(cx, ty, r, ry, '#f7f9fe') + F.arcFront(cx, jy, r, ry, { c: C.mut }) + F.line(cx, ty, cx + r, ty, { c: C.or, w: 1.3 }) + F.dot(cx, ty) + M(cx + r / 2, ty + 6, '7', { s: 11 });
    s += dimV(cx + r + 10, ty, jy + r, '13') + dimV(cx - r - 26, ty, jy, '6', { c: C.or });
    s += T(176, 50, 'cylinder', { s: 10.5 }) + T(176, 64, '13 − 7 = 6', { s: 10.5, c: C.or }) + T(176, 86, 'then add', { s: 10, b: 0, c: C.ink });
    return F.svg(214, 116, s, 'a vessel: a hemisphere of radius 7 cm with a cylinder on it, total height 13 cm, so the cylinder is 6 cm tall');
  }
  // cylinder with a hemisphere scooped from each end, side section (r 3.5 cm, h 10 cm), 11 px per cm
  function figScoop() {
    var x1 = 24, x2 = 134, yt = 24, yb = 101, r = 38.5, s = F.rect(x1, yt, x2 - x1, yb - yt, { fill: C.f2, c: C.navy, w: 1.6 });
    s += P('M' + x1 + ' ' + yt + ' A' + r + ' ' + r + ' 0 0 1 ' + x1 + ' ' + yb + ' Z', HOLE, C.or, 1.5, 1) + P('M' + x2 + ' ' + yt + ' A' + r + ' ' + r + ' 0 0 0 ' + x2 + ' ' + yb + ' Z', HOLE, C.or, 1.5, 1);
    s += dimH(x1, x2, yb + 8, '10') + F.line(x1, (yt + yb) / 2, x1 + r, (yt + yb) / 2, { c: C.or, w: 1.2 }) + M(x1 + r / 2, (yt + yb) / 2 - 8, '3.5', { s: 10.5 });
    s += T(178, 40, 'side view', { s: 10, b: 0, c: C.ink }) + T(178, 60, 'ends gone,', { s: 10.5 }) + T(178, 76, 'bowls added', { s: 10.5, c: C.or });
    return F.svg(222, 124, s, 'side view of a wooden cylinder of length 10 cm and radius 3.5 cm with a hemisphere scooped out of each end');
  }
  // cylinder with a cone of the same base and height hollowed out
  function figConeHole() {
    var cx = 62, rx = 34, ry = 9, ty = 18, by = 104, s = cylBody(cx, ty, by, rx, ry, C.f1) + F.ell(cx, ty, rx, ry, '#ffffff');
    s += P('M' + (cx - rx) + ' ' + ty + ' L' + cx + ' ' + by + ' L' + (cx + rx) + ' ' + ty, 'none', C.or, 1.5, 1);
    s += M(cx + rx / 2 + 12, (ty + by) / 2 - 6, 'l', { s: 12 }) + dimV(cx + rx + 8, ty, by, 'h') + M(cx - rx / 2, ty - 7, 'r', { s: 11 }) + F.line(cx - rx, ty, cx, ty, { c: C.or, w: 1.2 });
    s += T(162, 38, 'surface:', { s: 10.5 }) + T(162, 54, '2πrh + πr² + πrl', { s: 10, c: C.or }) + T(162, 76, 'volume left:', { s: 10.5 }) + T(162, 92, '⅔ πr²h', { s: 10.5, c: C.or });
    return F.svg(216, 120, s, 'a cylinder with a cone of the same base and height hollowed out: the top circle becomes the opening');
  }
  // juice glass with a raised hemispherical bottom
  function figGlass() {
    var cx = 62, rx = 32, ry = 8, ty = 14, by = 104, s = P('M' + (cx - rx) + ' ' + (ty + 10) + ' L' + (cx - rx) + ' ' + by + ' A' + rx + ' ' + ry + ' 0 0 0 ' + (cx + rx) + ' ' + by + ' L' + (cx + rx) + ' ' + (ty + 10) + ' Z', 'rgba(255,107,10,.25)');
    s += dome(cx, by, rx, '#ffffff') + F.line(cx - rx, ty, cx - rx, by) + F.line(cx + rx, ty, cx + rx, by) + F.arcFront(cx, by, rx, ry) + F.ell(cx, ty, rx, ry, 'none');
    s += dimV(cx + rx + 8, ty, by, '10') + M(cx, by - 12, 'r', { s: 11 });
    s += T(160, 38, 'apparent = πr²h', { s: 10.5 }) + T(160, 58, 'actual =', { s: 10.5 }) + T(160, 74, 'πr²h − ⅔πr³', { s: 10.5, c: C.or });
    return F.svg(212, 122, s, 'a glass whose bottom has a raised hemisphere: the actual capacity is the cylinder minus the hemisphere');
  }
  // 1 litre is a 10 cm cube
  function figLitre() { return add(F.cube({ a: '10' }), T(6, 9, '1 L = 1000 cm³', { c: C.or, s: 11, a: 'start' })); }
  // toy: a cone on a hemisphere; o.k = cone height over radius (to scale), o.h, o.r labels, o.H total height label
  function figToy(o) {
    o = o || {}; var cx = 86, r = 40, ry = 10, k = o.k || 1.6, jy = 12 + Math.round(r * k), s = bowl(cx, jy, r, C.f1) + coneUp(cx, 12, jy, r, ry, C.f2);
    s += F.line(cx, 12, cx, jy, { c: C.navy, w: 1.1, dash: 1 }) + F.line(cx, jy, cx + r, jy, { c: C.or, w: 1.4 }) + F.dot(cx, jy) + F.path('M' + cx + ' ' + (jy - 7) + ' h7 v7', { c: C.navy, w: 1 });
    s += M(cx + r / 2, jy + 9, o.r || 'r', { s: 11 }) + F.arrow(cx - r - 10, 13, cx - r - 10, jy - 1, { c: C.mut, w: 1, h: 4, both: 1 }) + M(cx - r - 16, (12 + jy) / 2, o.h || 'h', { a: 'end', s: 11 });
    if (o.H) s += dimV(cx + r + 10, 12, jy + r, o.H);
    return F.svg(o.H ? 188 : 162, jy + r + 8, s, o.label || 'a toy: a cone standing on a hemisphere of the same radius');
  }
  function figCapsule(o) { o = o || {}; return F.capsule({ r: o.r || 'r', h: o.h || 'h' }); }

  window.SX = {
    studio: 'maths10', id: 'ch12',

    sheet: {
      title: 'Surface Areas and Volumes',
      sub: 'The six basic solids and combinations of any two of them: toys, capsules, tents, vessels and scooped-out blocks.',
      parts: [
        { name: 'The basic solids', panels: [
          { name: 'Cylinder', fig: figCyl(), f: ['CSA $= 2\\pi r h$', 'TSA $= 2\\pi r (r + h)$', '$V = \\pi r^{2} h$'],
            pts: ['TSA adds two circles to the curved surface'] },
          { name: 'Cone', fig: figCone(), f: ['$l = \\sqrt{r^{2} + h^{2}}$', 'CSA $= \\pi r l$, TSA $= \\pi r (l + r)$', '$V = \\frac{1}{3}\\pi r^{2} h$'],
            pts: ['$r = 7$, $h = 24$: $l = 25$, CSA $= 550$ cm², $V = 1232$ cm³'] },
          { name: 'Sphere and hemisphere', fig: figHemi(), f: ['Sphere: $4\\pi r^{2}$, $\\frac{4}{3}\\pi r^{3}$', 'Hemisphere: CSA $2\\pi r^{2}$, TSA $3\\pi r^{2}$, $V = \\frac{2}{3}\\pi r^{3}$'],
            pts: ['$r = 7$ cm hemisphere: CSA $308$, TSA $462$ cm², $V = \\frac{2156}{3} \\approx 718.67$ cm³'] },
          { name: 'Cube and cuboid', fig: figBox(), f: ['Cuboid: TSA $= 2(lb + bh + hl)$, $V = lbh$', 'Cube: TSA $= 6a^{2}$, $V = a^{3}$'],
            pts: ['Two equal cubes joined face to face make a $2a \\times a \\times a$ cuboid: TSA $10a^{2}$'] },
          { name: 'Cone and cylinder', fig: figThird(), f: ['$\\frac{1}{3}\\pi r^{2} h : \\pi r^{2} h = 1 : 3$'],
            pts: ['Same base and same height: the cone holds one-third'] }
        ] },
        { name: 'Combinations of two solids', panels: [
          { name: 'Surface: visible faces only', fig: figHidden(), f: ['Toy: TSA $= \\pi r l + 2\\pi r^{2}$'],
            pts: ['The joined circles are hidden', '$r = 7$, $h = 24$: $550 + 308 = 858$ cm²'] },
          { name: 'Capsule', fig: figCapsule(), f: ['Surface $= 2\\pi r h + 4\\pi r^{2}$', '$V = \\pi r^{2} h + \\frac{4}{3}\\pi r^{3}$'],
            pts: ['Length 14 mm, diameter 5 mm: cylinder $= 14 - 5 = 9$ mm, surface $= 220$ mm²'] },
          { name: 'Tent', given: 'cone on a cylinder, no floor', fig: figTent(), f: ['Canvas $= 2\\pi r h + \\pi r l$'],
            pts: ['$r = 2$ m: $26.4 + 17.6 = 44$ m²; at ₹ 500 per m², ₹ 22000'] },
          { name: 'Cube with a hemisphere', fig: figCubeDome(), f: ['TSA $= 6a^{2} + \\pi r^{2}$'],
            pts: ['NCERT: $a = 5$ cm, $r = 2.1$ cm: $150 + 13.86 = 163.86$ cm²', 'Largest dome: diameter $= a$'] },
          { name: 'Volumes add', fig: figVessel(), f: ['$V = V_{1} + V_{2}$'],
            pts: ['Vessel: $\\frac{2156}{3} + 924 = \\frac{4928}{3} \\approx 1642.67$ cm³', 'Find each height first: $13 - 7 = 6$ cm'] },
          { name: 'Scooped out', fig: figScoop(), f: ['$V$ left $=$ whole $-$ part removed', 'Surface: $-$ opening $+$ inner curved surface'],
            pts: ['$r = 3.5$, $h = 10$: TSA $= 220 + 154 = 374$ cm², $V = 385 - 179.67 = 205.33$ cm³'] },
          { name: 'Cone hollowed from a cylinder', fig: figConeHole(), f: ['TSA $= 2\\pi r h + \\pi r^{2} + \\pi r l$', '$V = \\frac{2}{3}\\pi r^{2} h$'],
            pts: ['$r = 7$, $h = 24$: $1056 + 154 + 550 = 1760$ cm², $V = 2464$ cm³'] },
          { name: 'Capacity and cost', fig: figGlass(), f: ['$1\\ \\text{L} = 1000\\ \\text{cm}^{3}$', '$1\\ \\text{m}^{3} = 1000\\ \\text{L}$', 'Cost $=$ area $\\times$ rate'],
            pts: ['$r = 3.5$, $h = 10$: apparent $385$, actual $385 - 89.83 = 295.17$ cm³'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Surface areas do not simply add; volumes do', 'Two hemispheres of the same radius make a sphere', 'Hemisphere on a face: $-\\pi r^{2} + 2\\pi r^{2} = +\\pi r^{2}$', 'Keep $\\pi = \\frac{22}{7}$ as a fraction so the 7s cancel'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Adding the TSAs of the parts, which counts the hidden faces', 'Using the total height for one part', 'Using $h$ in place of $l$ in $\\pi r l$', 'Taking a hemisphere\'s volume as $\\frac{4}{3}\\pi r^{3}$', 'Dividing cm³ by 100 instead of 1000 for litres'] },
        { kind: 'key', title: 'Units', items: ['$1\\ \\text{m}^{2} = 10000\\ \\text{cm}^{2}$', '$1\\ \\text{m}^{3} = 10^{6}\\ \\text{cm}^{3} = 1000\\ \\text{L}$', '$1\\ \\text{cm}^{3} = 1\\ \\text{mL}$'] }
      ]
    },

    tips: {
      title: 'Surface Areas and Volumes',
      tagline: 'Paint only what shows; fill everything inside.',
      about: { text: 'Every solid in this chapter joins <b>two</b> of the cube, cuboid, cylinder, cone, sphere and hemisphere. Two rules do all the work. <b>Surface area:</b> add only the faces you could paint from outside; the joined faces are hidden. <b>Volume:</b> add the parts, and subtract any part scooped out.', fig: figToy() },
      example: { text: 'NCERT Example: a top is a cone on a hemisphere, total height 5 cm, diameter 3.5 cm. $r = 1.75$, cone height $= 5 - 1.75 = 3.25$, $l = \\sqrt{1.75^{2} + 3.25^{2}} \\approx 3.7$ cm. Area $= 2\\pi r^{2} + \\pi r l = 19.25 + 20.35 = 39.6$ cm².', fig: figToy({ k: 3.25 / 1.75, h: '3.25', r: '1.75', H: '5', label: 'the NCERT top: a cone of height 3.25 cm on a hemisphere of radius 1.75 cm, total height 5 cm, drawn to scale' }) },
      remember: ['Sketch the solid and write every radius and height, including the ones you work out', 'Slant height $l$ for surface, height $h$ for volume', 'End with the unit: cm², cm³, litres or ₹'],
      tips: [
        { icon: 'eye', col: 'navy', title: 'The paint test', how: 'Dip the solid in paint in your mind. Only the faces that get wet count. The circles where two solids are glued stay dry.', fig: figHidden(),
          ex: ['Toy: cone $r = 7$, $h = 24$ on a hemisphere of $r = 7$', '$\\pi r l + 2\\pi r^{2} = 550 + 308 = 858$ cm²; the join circle is not added'] },
        { icon: 'layers', col: 'or', title: 'Count the flat faces', how: 'CSA is the curved part. TSA adds the flat circles: two for a cylinder, one for a cone, one for a hemisphere, none for a sphere.', fig: figHemi(),
          ex: ['Hemisphere $r = 7$ cm: CSA $= 2\\pi r^{2} = 308$ cm²', 'TSA $= 3\\pi r^{2} = 462$ cm²: the flat circle adds $154$'] },
        { icon: 'ruler', col: 'ok', title: 'Find the hidden lengths first', how: 'Subtract the radii of hemispherical ends from the total length or height before you use any formula.', fig: figCapsule({ r: '2.5', h: '9' }),
          ex: ['Capsule: length 14 mm, diameter 5 mm: cylinder $= 14 - 2.5 - 2.5 = 9$ mm', 'Surface $= 2\\pi r h + 4\\pi r^{2} = \\frac{990}{7} + \\frac{550}{7} = 220$ mm²'] },
        { icon: 'plus', col: 'teal', title: 'Volumes simply add', how: 'Nothing is hidden inside a joint, so the volume of a combination is the sum of the volumes of its parts.', fig: figVessel(),
          ex: ['Vessel: hemisphere $r = 7$, total height 13, so cylinder $h = 6$', '$\\frac{2156}{3} + 924 = \\frac{4928}{3} \\approx 1642.67$ cm³'] },
        { icon: 'swap', col: 'vio', title: 'Cover a circle, add a dome', how: 'A hemisphere on a flat face hides $\\pi r^{2}$ and adds $2\\pi r^{2}$. Net change: $+\\pi r^{2}$. The same holds when a hemisphere is scooped out of a face.', fig: figCubeDome({ a: '5', r: '2.1' }),
          ex: ['NCERT block: cube edge 5 cm, dome diameter 4.2 cm', 'TSA $= 6 \\times 25 + \\frac{22}{7} \\times 2.1^{2} = 150 + 13.86 = 163.86$ cm²'] },
        { icon: 'drop', col: 'amber', title: 'Lose the lid, gain the bowl', how: 'Scooping takes away the flat opening and adds the inside curved surface. The volume always goes down; the surface can go up.', fig: figScoop(),
          ex: ['Cube of side 14 cm, largest hemisphere scooped from one face: $r = 7$', 'Surface $= 1176 + 154 = 1330$ cm²; volume $= 2744 - \\frac{2156}{3} \\approx 2025.33$ cm³'] },
        { icon: 'scale', col: 'navy', title: 'Two-thirds is left', how: 'A cone holds one-third of a cylinder with the same base and height. Hollow it out and two-thirds of the cylinder is left.', fig: figThird(),
          ex: ['Cylinder $r = 7$, $h = 24$: $\\pi r^{2} h = 3696$ cm³', 'Left after the cone is removed: $\\frac{2}{3} \\times 3696 = 2464$ cm³'] },
        { icon: 'coin', col: 'or', title: 'Units before the rate', how: 'Match the units of the area or volume to the rate before you multiply. $1\\ \\text{L} = 1000\\ \\text{cm}^{3}$ and $1\\ \\text{m}^{3} = 1000\\ \\text{L}$.', fig: figLitre(),
          ex: ['Tank: cylinder $r = 1.4$ m, $h = 2$ m, with a hemispherical bottom', '$12.32 + 5.749 \\approx 18.069$ m³, about $18069$ litres'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Surface area of a toy or capsule', note: 'add the visible curved surfaces: 2 or 3 marks', fig: figCapsule() },
        { name: 'Tent or dome with a cost', note: 'canvas or paint area $\\times$ rate', fig: figTent() },
        { name: 'Scooped-out solid', note: 'volume down, surface may go up: 3 marks', fig: figConeHole() }
      ] },
      checklist: ['Can you write CSA, TSA and volume of all six solids from memory?', 'Can you find the slant height of a cone?', 'Can you list the visible surfaces of a toy, capsule, tent or block with a dome?', 'Can you find the volume of a combination and of a scooped-out solid?', 'Can you change cm³ to litres and use a rate per m²?'],
      motto: 'Paint the outside, fill the inside.'
    },

    map: {
      title: 'Surface Areas and Volumes',
      theme: 'Glue hides faces; volumes add',
      big: 'A combined solid is two simple solids joined. Its surface area is only the faces that still show, because the joined faces are hidden. Its volume is the sum of the parts, minus any part scooped out.',
      hub: { name: 'A combined solid', fig: figToy(), f: ['Surface $=$ visible faces only', 'Volume $= V_{1} + V_{2}$', 'Scooped: $V$ whole $-$ $V$ hollow'] },
      nodes: [
        { name: 'Cylinder', fig: figCyl(), key: '$2\\pi r h$; $\\pi r^{2} h$', note: 'TSA adds two circles.' },
        { name: 'Cone', fig: figSlant(), key: '$\\pi r l$; $\\frac{1}{3}\\pi r^{2} h$', note: '$l = \\sqrt{r^{2} + h^{2}}$.' },
        { name: 'Sphere and hemisphere', fig: figHemi(), key: '$4\\pi r^{2}$, $2\\pi r^{2}$; $\\frac{4}{3}\\pi r^{3}$, $\\frac{2}{3}\\pi r^{3}$', note: 'Solid hemisphere TSA $= 3\\pi r^{2}$.' },
        { name: 'Cube and cuboid', key: '$6a^{2}$, $a^{3}$; $2(lb + bh + hl)$, $lbh$', note: 'Flat faces only.' },
        { name: 'Surface of a combination', fig: figHidden(), key: 'add the visible faces', note: 'Toy, capsule, tent, block with a dome.' },
        { name: 'Volume of a combination', fig: figVessel(), key: '$V_{1} + V_{2}$', note: 'Work out each height first.' },
        { name: 'Scooped-out solids', fig: figScoop(), key: '$V$ whole $-$ $V$ hollow', note: 'Surface loses the opening, gains the bowl.' },
        { name: 'Cost and capacity', fig: figGlass(), key: '$1\\ \\text{L} = 1000\\ \\text{cm}^{3}$', note: 'Cost $=$ area or volume $\\times$ rate.' }
      ],
      links: [[0, 4, 'curved surfaces join'], [1, 4, 'cone tops a toy or tent'], [2, 4, 'domes and ends'], [3, 4, 'a block with a dome'], [4, 5, 'surface hides faces, volume does not'], [5, 6, 'subtract instead of add'], [5, 7, 'capacity in litres'], [4, 7, 'paint or canvas cost']],
      flow: { title: 'How to solve a combined solid', steps: ['Sketch it and name the two solids', 'Write every radius and height; subtract to find hidden heights', 'Surface: list the faces that show, then add', 'Volume: add the parts, subtract any hollow', 'Convert units, then apply any rate'] },
      numbers: [['$\\frac{22}{7}$', 'value of $\\pi$ unless told otherwise'], ['$1 : 3$', 'cone to cylinder, same base and height'], ['$3\\pi r^{2}$', 'TSA of a solid hemisphere'], ['$1000$', 'cm³ in a litre, and litres in a m³'], ['$25$', 'slant height of a cone with $r = 7$, $h = 24$']],
      connect: { before: ['Class 9: surface areas and volumes of single solids', 'Chapter 11: areas of circles'], after: ['Class 12: areas under curves by integration', 'Physics: density $= \\frac{\\text{mass}}{\\text{volume}}$'] }
    }
  };
})();
