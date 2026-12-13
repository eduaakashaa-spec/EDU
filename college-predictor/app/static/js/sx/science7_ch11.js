/* Science Studio (Class 7), Chapter 11 Light: Shadows and Reflections: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: NCERT Curiosity Class 7, Chapter 11, and the lesson page static/js/science7_ch11.js. Every ray is a straight line.
   Mirror figures obey the law of reflection (the two angles with the dashed perpendicular are equal: the book does not name this,
   so it is marked enrichment). Shadow and pinhole figures are drawn to scale from the source, object and screen positions.
   Class 7 pages load no KaTeX: plain text only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { card: '#d9a066', cardc: '#7a4a2a', moon: '#c9ccd6', dark: '#3b3b46', glass: '#dcecfb', silver: '#9aa6bf' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // a ray from (x1,y1) to (x2,y2) with an arrowhead half way, pointing the way light travels
  function ray(x1, y1, x2, y2, o) {
    o = o || {}; var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, c = o.c || C.or;
    return F.line(x1, y1, x2, y2, { c: c, w: o.w || 1.6, dash: o.dash }) + (o.noHead ? '' : F.arrow(x1 + (mx - x1) * 0.8, y1 + (my - y1) * 0.8, mx, my, { c: c, w: o.w || 1.6, h: 6 }));
  }
  function sun(x, y, r) {
    var s = F.circ(x, y, r, { fill: '#fff1d6', c: C.amber, w: 1.5 }), k;
    for (k = 0; k < 8; k++) { var a = k * Math.PI / 4; s += F.line(x + (r + 3) * Math.cos(a), y + (r + 3) * Math.sin(a), x + (r + 8) * Math.cos(a), y + (r + 8) * Math.sin(a), { c: C.amber, w: 1.3 }); }
    return s;
  }
  function bulb(x, y) { return F.rect(x - 14, y - 5, 10, 10, { fill: C.f2, c: C.navy, w: 1.2, r: 2 }) + F.circ(x, y, 4, { fill: '#fff1d6', c: C.amber, w: 1.3 }); }
  // a ball lit from the direction (sx, sy): the half facing the light is bright, the other half dark
  function litBall(x, y, r, sx, sy, light, dark) {
    var a = Math.atan2(sy - y, sx - x), p = function (t) { return r1(x + r * Math.cos(t)) + ' ' + r1(y + r * Math.sin(t)); };
    return F.circ(x, y, r, { fill: dark, c: C.navy, w: 1.2 }) + '<path d="M' + p(a - Math.PI / 2) + ' A' + r + ' ' + r + ' 0 0 1 ' + p(a + Math.PI / 2) + ' Z" fill="' + light + '" stroke="none"/>' + F.circ(x, y, r, { c: C.navy, w: 1.2 });
  }
  function hatch(x1, y1, x2, y2, dx, dy) { var s = F.line(x1, y1, x2, y2, { c: C.navy, w: 2.6 }), n = Math.round(Math.hypot(x2 - x1, y2 - y1) / 8), i; for (i = 0; i <= n; i++) { var x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n; s += F.line(x, y, x + dx, y + dy, { c: C.mut, w: 1 }); } return s; }
  function eye(x, y, left) { var d = left ? -1 : 1; return F.path('M' + (x - 9) + ' ' + y + ' Q' + x + ' ' + (y - 7) + ' ' + (x + 9) + ' ' + y + ' Q' + x + ' ' + (y + 7) + ' ' + (x - 9) + ' ' + y + ' Z', { fill: '#ffffff', c: C.navy, w: 1.3 }) + F.dot(x + 4 * d, y, C.navy, 2.6); }

  // ---- figures (each a function, so every place gets its own copy)
  function figLuminous() {
    var s = sun(30, 50, 14) + litBall(150, 24, 10, 30, 50, '#ffffff', K.dark) + litBall(150, 86, 12, 30, 50, C.water, C.f3);
    s += ray(48, 46, 138, 27, { c: C.amber }) + ray(150, 36, 150, 72, { c: C.amber });
    s += N(42, 84, 'Sun: luminous', { b: 1, c: C.amber }) + N(150, 7, 'Moon: non-luminous', { b: 1, c: C.navy }) + N(158, 54, 'reflected', { a: 'start', s: 9.5 }) + N(168, 88, 'Earth', { a: 'start' });
    return F.svg(212, 104, s, 'the Sun gives out its own light; the Moon gives none and only reflects sunlight towards the Earth; the half of the Moon and of the Earth facing the Sun is lit');
  }
  function figStraight() {
    function row(y, shift) {
      var s = bulb(16, y), xs = [60, 100, 140], i;
      for (i = 0; i < 3; i++) { var hy = y + (i === 1 ? shift : 0); s += F.rect(xs[i] - 3, y - 22, 6, hy - y + 20, { fill: K.card, c: K.cardc, w: 1 }) + F.rect(xs[i] - 3, hy + 2, 6, y + 22 - hy - 2, { fill: K.card, c: K.cardc, w: 1 }); }
      s += F.line(180, y - 24, 180, y + 24, { c: C.navy, w: 2.4 });
      if (!shift) s += ray(20, y, 177, y, { c: C.amber }) + F.circ(176, y, 4, { fill: '#fff1d6', c: C.amber, w: 1.2 });
      else s += ray(20, y, 96, y, { c: C.amber });
      return s;
    }
    var s = row(30, 0) + row(88, -12);
    s += N(100, 60, 'holes in one line: spot on the screen', { s: 9 }) + N(100, 118, 'middle card moved: the light is stopped', { s: 9 });
    return F.svg(200, 124, s, 'light from a torch passes through three holes in a straight line and makes a spot on the screen; when the middle card is moved the light is stopped');
  }
  function figMaterials() {
    function col(cx, kind) {
      var s = '', ys = [30, 45, 60], fill = kind === 0 ? K.glass : kind === 1 ? '#ffffff' : K.card;
      ys.forEach(function (y) { s += F.arrow(cx - 34, y, cx - 6, y, { c: C.amber, w: 1.5, h: 5 }); });
      if (kind === 0) ys.forEach(function (y) { s += F.arrow(cx + 6, y, cx + 34, y, { c: C.amber, w: 1.5, h: 5 }); });
      if (kind === 1) [37, 53].forEach(function (y) { s += F.arrow(cx + 6, y, cx + 28, y, { c: C.amber, w: 1, h: 4, dash: 1 }); });
      if (kind === 2) s += F.rect(cx + 4, 20, 32, 50, { fill: C.f2, c: 'none', w: 0 });
      return s + F.rect(cx - 3, 18, 6, 54, { fill: fill, c: kind === 2 ? K.cardc : C.navy, w: 1.2 });
    }
    var s = col(40, 0) + col(124, 1) + col(208, 2);
    s += N(40, 86, 'transparent', { b: 1, c: C.navy }) + N(124, 86, 'translucent', { b: 1, c: C.navy }) + N(208, 86, 'opaque', { b: 1, c: C.navy });
    s += N(40, 98, 'clear glass', { s: 9 }) + N(124, 98, 'tracing paper', { s: 9 }) + N(208, 98, 'cardboard', { s: 9 });
    return F.svg(250, 106, s, 'light passes almost completely through clear glass (transparent), partly through tracing paper (translucent), and not at all through cardboard (opaque)');
  }
  function figShadow() {
    // point source at (14,60), ball centre (80,60) radius 14, screen at x = 170: the edge rays touch the ball
    var sx = 14, sy = 60, bx = 80, r = 14, X = 170, th = Math.asin(r / (bx - sx)), h = (X - sx) * Math.tan(th), h2 = (X - sx) * Math.tan(18 * Math.PI / 180);
    var s = F.rect(X, sy - h, 7, 2 * h, { fill: K.dark, c: 'none', w: 0 }) + F.line(X, 6, X, 114, { c: C.navy, w: 2.4 });
    s += ray(sx, sy, X, sy - h2, { c: C.amber, w: 1 }) + ray(sx, sy, X, sy + h2, { c: C.amber, w: 1 });
    s += ray(sx, sy, X, sy - h, { c: C.or }) + ray(sx, sy, X, sy + h, { c: C.or });
    s += '<circle cx="' + bx + '" cy="' + sy + '" r="' + r + '" fill="' + K.card + '" stroke="' + K.cardc + '" stroke-width="1.4"/>' + bulb(sx, sy);
    s += N(16, 80, 'torch', { s: 9.5 }) + N(80, 86, 'opaque ball', { s: 9.5 }) + N(182, 56, 'shadow', { a: 'start', b: 1, c: C.navy }) + N(182, 70, 'on screen', { a: 'start', s: 9.5 });
    return F.svg(236, 120, s, 'a torch, an opaque ball and a screen: straight rays that just touch the edges of the ball mark the dark shadow on the screen');
  }
  function figShadowSize() {
    // torch at x = 12, screen at x = 150, card half-height 8: shadow half-height = 8 × 138 ÷ (card distance from the torch)
    function row(cy, cx) {
      var h = 8 * (150 - 12) / (cx - 12), s = F.line(150, cy - 34, 150, cy + 34, { c: C.navy, w: 2.2 }) + F.rect(150, cy - h, 6, 2 * h, { fill: K.dark, c: 'none', w: 0 });
      s += ray(12, cy, 150, cy - h, { c: C.or, w: 1.2, noHead: 1 }) + ray(12, cy, 150, cy + h, { c: C.or, w: 1.2, noHead: 1 });
      return s + F.rect(cx - 2, cy - 8, 4, 16, { fill: K.card, c: K.cardc, w: 1 }) + bulb(12, cy);
    }
    var s = row(38, 50) + row(108, 120);
    s += N(160, 32, 'card near torch:', { a: 'start', s: 9.5 }) + N(160, 44, 'big shadow', { a: 'start', b: 1, c: C.navy }) + N(160, 102, 'card near screen:', { a: 'start', s: 9.5 }) + N(160, 114, 'small shadow', { a: 'start', b: 1, c: C.navy });
    return F.svg(252, 146, s, 'drawn to scale with the torch and screen fixed: the card near the torch gives a big shadow, the same card near the screen gives a small shadow');
  }
  function figReflect() {
    // mirror along y = 84; light from (36,24) meets it at (100,84) and leaves towards (164,24): equal angles with the dashed perpendicular
    var s = hatch(30, 84, 170, 84, -6, 7) + F.line(100, 84, 100, 22, { c: C.mut, w: 1, dash: 1 });
    s += ray(36, 24, 100, 84, { c: C.or }) + ray(100, 84, 164, 24, { c: C.or });
    s += F.angle(100, 84, 20, 90, 136.8, '', { c: C.amber }) + F.angle(100, 84, 24, 43.2, 90, '', { c: C.amber });
    s += F.circ(36, 24, 4, { fill: '#fff1d6', c: C.amber, w: 1.3 }) + N(36, 12, 'torch', { s: 9.5 }) + F.circ(166, 22, 5, { fill: '#fff1d6', c: C.amber, w: 1 }) + N(166, 8, 'bright spot', { s: 9.5 });
    s += N(100, 102, 'plane mirror', { b: 1, c: C.navy });
    return F.svg(204, 110, s, 'a ray of light from a torch falls on a plane mirror and is reflected in a new direction; the two marked angles with the dashed perpendicular are equal');
  }
  function figImage() {
    // mirror at x = 100; object 40 in front, image 40 behind; ray from the object top to the eye obeys the law of reflection
    var s = hatch(100, 16, 100, 92, 7, -6);
    s += F.arrow(60, 82, 60, 40, { c: C.navy, w: 2.6, h: 8 }) + F.arrow(140, 82, 140, 40, { c: C.navy, w: 2, h: 8, dash: 1 });
    s += ray(60, 40, 100, 58.7, { c: C.or, w: 1.4 }) + ray(100, 58.7, 20, 96, { c: C.or, w: 1.4 }) + F.line(100, 58.7, 140, 40, { c: C.or, w: 1, dash: 1 });
    s += eye(20, 96, false) + N(60, 28, 'object', { b: 1, c: C.navy }) + N(140, 28, 'image', { b: 1, c: C.navy }) + N(100, 8, 'mirror', { s: 9.5 });
    s += F.arrow(80, 106, 60, 106, { c: C.mut, w: 1, h: 4 }) + F.arrow(80, 106, 100, 106, { c: C.mut, w: 1, h: 4 }) + F.arrow(120, 106, 100, 106, { c: C.mut, w: 1, h: 4 }) + F.arrow(120, 106, 140, 106, { c: C.mut, w: 1, h: 4 });
    s += N(80, 116, '20 cm', { s: 9.5 }) + N(120, 116, '20 cm', { s: 9.5 });
    return F.svg(170, 122, s, 'a pen 20 cm in front of a plane mirror has an image 20 cm behind it, the same size and upright; light from the pen reflects off the mirror into the eye and seems to come from the image');
  }
  function figLateral() {
    var s = F.rect(10, 22, 92, 26, { fill: '#ffffff', c: C.navy, w: 1.3, r: 4 }) + '<text transform="translate(56,36) scale(-1,1)" fill="' + C.bad + '" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="middle">AMBULANCE</text>';
    s += hatch(122, 12, 122, 58, 7, -6);
    s += F.rect(142, 22, 92, 26, { fill: C.f1, c: C.navy, w: 1.3, r: 4 }) + F.lab(188, 36, 'AMBULANCE', { s: 12, b: 1, c: C.bad });
    s += N(56, 70, 'painted on the van', { s: 9.5 }) + N(188, 70, 'seen in a mirror', { s: 9.5 });
    return F.svg(244, 78, s, 'AMBULANCE is painted in reversed letters on the front of the van, so it reads correctly in the rear-view mirror of a vehicle ahead');
  }
  function figPinhole() {
    // object 60 tall at x = 20, pinhole at (80,60), screen at x = 130: image is 50 tall and upside down
    var s = F.path('M80 26 L80 58 M80 62 L80 94 M80 26 L130 26 M80 94 L130 94', { c: C.navy, w: 1.8 }) + F.line(130, 26, 130, 94, { c: C.mut, w: 2.4 });
    s += F.rect(18, 70, 4, 20, { fill: K.card, c: K.cardc, w: 1 }) + F.poly([[20, 30], [8, 70], [32, 70]], { fill: C.ok2, c: C.ok, w: 1.3 });
    var k = 50 / 60;
    s += F.rect(126, 35, 3, r1(20 * k), { fill: K.card, c: K.cardc, w: 0.8 }) + F.poly([[127.5, 85], [127.5 - 12 * k, r1(85 - 40 * k)], [127.5 + 12 * k, r1(85 - 40 * k)]], { fill: C.ok2, c: C.ok, w: 1.1 });
    s += ray(20, 30, 128, 84, { c: C.or, w: 1.3 }) + ray(20, 90, 128, 36, { c: C.bad, w: 1.3 });
    s += N(20, 104, 'object', { s: 9.5 }) + N(80, 104, 'pinhole', { s: 9.5 }) + N(132, 104, 'screen', { s: 9.5 }) + N(140, 56, 'image is', { a: 'start', s: 9.5 }) + N(140, 68, 'upside down', { a: 'start', b: 1, c: C.navy, s: 9.5 });
    return F.svg(210, 112, s, 'light from the top of a tree goes straight through the pinhole to the bottom of the screen and light from the foot reaches the top, so the image is upside down');
  }
  function figPeriscope() {
    // two plane mirrors, both at 45 degrees and parallel: light turns down at mirror 1 and turns back level at mirror 2
    var s = F.path('M50 16 L110 16 L110 90 L146 90 M146 114 L86 114 L86 40 L50 40', { c: C.navy, w: 1.8 });
    s += F.line(86, 16, 110, 40, { c: K.silver, w: 3.2 }) + F.line(86, 90, 110, 114, { c: K.silver, w: 3.2 });
    // the wall top (y = 34) is below the light path (y = 28) but above the straight line from the eye to the object, so the wall hides the object
    s += F.rect(30, 34, 10, 90, { fill: K.card, c: K.cardc, w: 1.2 });
    s += F.circ(16, 28, 6, { fill: C.or2, c: C.or, w: 1.3 }) + F.line(16, 34, 16, 48, { c: C.ok, w: 1.6 });
    s += ray(22, 28, 98, 28, { c: C.or }) + ray(98, 28, 98, 102, { c: C.or }) + ray(98, 102, 154, 102, { c: C.or }) + eye(162, 102, true);
    s += N(116, 22, 'mirror 1', { a: 'start', s: 9.5 }) + N(80, 106, 'mirror 2', { a: 'end', s: 9.5 }) + N(35, 132, 'wall', { s: 9.5 }) + N(162, 118, 'eye', { s: 9.5 });
    return F.svg(184, 138, s, 'a periscope: light from an object behind a wall reflects from mirror 1 down the tube to mirror 2 and then into the eye');
  }
  function figKaleido() {
    var s = F.poly([[60, 14], [24, 76], [96, 76]], { fill: C.f1, c: K.silver, w: 3.4 });
    [[60, 44, C.bad], [52, 58, C.ok], [68, 58, C.amber], [60, 66, C.blue]].forEach(function (p) { s += F.dot(p[0], p[1], p[2], 3.6); });
    s += N(60, 92, 'three mirror strips', { s: 9.5 });
    return F.svg(120, 100, s, 'the end of a kaleidoscope: three mirror strips joined as a triangle around coloured pieces, which are reflected again and again');
  }

  window.SX = {
    studio: 'science7', id: 'ch11',

    sheet: {
      title: 'Light: Shadows and Reflections',
      sub: 'Sources of light, straight-line travel, materials, shadows, mirrors, images, the pinhole camera, periscope and kaleidoscope, on one page.',
      parts: [
        { name: 'Light and shadows', panels: [
          { name: 'Luminous or non-luminous', fig: figLuminous(),
            pts: ['<b>Luminous</b>: gives out its own light (Sun, stars, flame, firefly, lit bulb)', '<b>Non-luminous</b>: no light of its own; we see it by the light it reflects', 'The Moon is non-luminous: moonlight is reflected sunlight', 'LED lamps use much less power; recycle old ones'] },
          { name: 'Light travels in a straight line', fig: figStraight(),
            pts: ['Three holes in one line: a spot on the screen; move one card and it vanishes', 'A flame is seen through a straight pipe, not a bent one', 'We draw light as straight lines with arrows: rays'] },
          { name: 'How much light passes?', fig: figMaterials(),
            pts: ['<b>Transparent</b>: almost all light passes (clear glass, clean water, air)', '<b>Translucent</b>: light passes partly (tracing paper, butter paper, frosted glass)', '<b>Opaque</b>: no light passes (cardboard, wood, metal)'] },
          { name: 'How a shadow forms', fig: figShadow(),
            pts: ['A shadow forms where an object blocks light', 'You need a light source, an object and a screen', 'Opaque objects: dark shadows. Translucent objects: lighter shadows', 'The colour of an opaque object does not change the colour of its shadow'] },
          { name: 'What changes a shadow', fig: figShadowSize(),
            pts: ['Object nearer the light: bigger shadow', 'Object nearer the screen: smaller shadow', 'Tilting the object changes the shape of the shadow', 'Your shadow in sunlight is long in the morning and evening, shortest around noon'] }
        ] },
        { name: 'Mirrors and images', panels: [
          { name: 'Reflection of light', fig: figReflect(),
            pts: ['A mirror changes the direction of light: <b>reflection</b>', 'A <b>plane mirror</b> is a flat mirror', 'Light still travels in straight lines before and after it is reflected', '(enrichment) The two marked angles are always equal'] },
          { name: 'Image in a plane mirror', fig: figImage(),
            pts: ['Same size as the object, and <b>erect</b> (upright)', 'As far behind the mirror as the object is in front', 'It <b>cannot be obtained on a screen</b>', 'Left and right swap: <b>lateral inversion</b>'] },
          { name: 'Lateral inversion', fig: figLateral(),
            pts: ['AMBULANCE is painted reversed on the front of the van', 'In the mirror of the vehicle ahead it reads correctly'] },
          { name: 'Pinhole camera', fig: figPinhole(),
            pts: ['Light passes straight through a tiny hole and forms an image on a screen', 'The image is <b>inverted</b> (upside down) and shows real colours', 'Top goes to bottom because the straight rays cross at the hole'] },
          { name: 'Periscope', fig: figPeriscope(),
            pts: ['Two plane mirrors in a Z-shaped box', 'Light reflects from mirror 1 to mirror 2 and into the eye', 'Used in submarines and tanks, and to look out of bunkers'] },
          { name: 'Kaleidoscope', fig: figKaleido(),
            pts: ['Three rectangular mirror strips of equal width, joined as a triangle', 'Coloured pieces at one end are reflected again and again', 'Turn the tube and the pattern changes'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Mirror image: same size, upright, same distance behind, left-right swapped, not on a screen', 'Pinhole image: upside down and on a screen', 'Shadow size: nearer the light, bigger the shadow'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Calling the Moon or a planet luminous', 'Saying a red ball makes a red shadow', 'Saying a plane mirror image is upside down: that is the pinhole camera', 'Placing the mirror image on the surface of the mirror: it is as far behind as the object is in front', 'Saying only opaque objects make shadows'] },
        { kind: 'key', title: 'Shadow or image?', items: ['A shadow is a dark patch with no colours or details', 'An image shows the colours and details of the object', 'Sunlight takes about 8 minutes and 20 seconds to reach the Earth'] }
      ]
    },

    tips: {
      title: 'Light: Shadows and Reflections',
      tagline: 'Straight lines explain shadows; mirrors turn the lines.',
      about: { text: 'Light travels in <b>straight lines</b>. So an opaque object in its path blocks it and makes a <b>shadow</b>. A mirror changes the direction of light (<b>reflection</b>) and forms an <b>image</b> that is upright, the same size and left-right swapped. In a pinhole camera the straight rays cross at the hole, so the image is upside down.', fig: figReflect() },
      example: { text: 'You stand 2 m in front of a plane mirror. Your image is 2 m behind the mirror, so it is 2 + 2 = <b>4 m</b> from you. Step 1 m closer: you are now 1 m from the mirror, the image is 1 m behind it, and it is 1 + 1 = <b>2 m</b> from you.', fig: figImage() },
      remember: ['Light travels in a straight line', 'Plane mirror image: erect, same size, laterally inverted, not on a screen', 'Pinhole image: inverted, and it does form on a screen'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'Use a ruler for every ray', how: 'Light goes in straight lines, so draw rays with a ruler and put an arrow on each to show the way the light travels.', fig: figStraight(),
          ex: ['Why can your friend not see you behind a pillar?', 'Light from you travels straight and the pillar blocks it'] },
        { icon: 'target', col: 'amber', title: 'Nearer the light, bigger the shadow', how: 'Keep the torch and screen fixed. Draw two straight lines from the torch past the edges of the object; where they meet the screen is the shadow.', fig: figShadowSize(),
          ex: ['Move a card from the torch towards the screen', 'The shadow gets smaller and sharper'] },
        { icon: 'layers', col: 'teal', title: 'Sort by how much light passes', how: 'All light: transparent. Some light: translucent. No light: opaque. More light passing means a fainter shadow.', fig: figMaterials(),
          ex: ['Frosted bathroom glass: translucent, so light enters but you cannot see clearly through it', 'A thick book: opaque, dark shadow'] },
        { icon: 'check', col: 'ok', title: 'Five facts about a mirror image', how: 'Same size, erect, as far behind as in front, left-right swapped, not on a screen. Say all five when asked about the image.', fig: figLateral(),
          ex: ['Raise your right hand in front of a mirror: the image raises its left', 'AMBULANCE is painted reversed so it reads correctly in a mirror'] },
        { icon: 'swap', col: 'or', title: 'Mirror or pinhole?', how: 'Upright and not on a screen: a plane mirror. Upside down and on a screen: a pinhole camera.', fig: figPinhole(),
          ex: ['Tree on tracing paper, crown at the bottom: pinhole camera', 'Your face, upright, behind the glass: plane mirror'] },
        { icon: 'loop', col: 'navy', title: 'Follow the light round a periscope', how: 'Light enters the top window, turns at mirror 1, goes down the tube, turns again at mirror 2, and comes out level into your eye.', fig: figPeriscope(),
          ex: ['Replace the mirrors with cardboard: no clear reflection, so it does not work', 'Two mirrors: periscope. Three mirrors: kaleidoscope'] },
        { icon: 'bulb', col: 'amber', title: 'Does it glow by itself?', how: 'Imagine the object in a completely dark room. If you can still see it, it is luminous. If not, it is non-luminous.', fig: figLuminous(),
          ex: ['A firefly and a candle flame: luminous', 'The Moon, Venus, a mirror, a steel plate: non-luminous'] }
      ],
      checklist: ['Can you sort ten objects into luminous and non-luminous?', 'Can you describe a test that shows light travels in a straight line?', 'Can you give two examples each of transparent, translucent and opaque materials?', 'Can you say how to make a shadow bigger or smaller?', 'Can you list the five features of the image in a plane mirror?', 'Can you explain why a pinhole camera image is upside down?'],
      motto: 'Straight lines in, straight lines out: light only turns at a mirror.'
    }
  };
})();
