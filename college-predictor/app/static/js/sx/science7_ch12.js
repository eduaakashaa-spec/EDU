/* Science Studio (Class 7), Chapter 12 Earth, Moon, and the Sun: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: NCERT Curiosity Class 7, Chapter 12, and the lesson page static/js/science7_ch12.js. Facts are the book's: one rotation in about
   24 hours from West to East (anticlockwise seen from above the North Pole), one revolution in about 365 days and 6 hours on a nearly
   circular orbit, seasons from the tilt and the round shape, solstices around 21 June and 22 December, equinoxes around 21 March and
   23 September, closest to the Sun in January. In every figure the lit half of the Earth and the Moon faces the Sun, the Earth's axis keeps
   the same tilt, a solar eclipse has the Moon in the middle and a lunar eclipse has the Earth in the middle. Sizes and distances are not to
   scale; the shadow cones are worked out from the sizes drawn. New Moon and full Moon days are marked enrichment (the book does not
   discuss phases). Class 7 pages load no KaTeX: plain text only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { land: '#7cc49a', sea: '#8fb8ee', night: '#3b3b46', moon: '#e6e8ee', moond: '#5b6070', red: '#8e2f2f', shade: '#c9ccd6' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function sun(x, y, r) {
    var s = F.circ(x, y, r, { fill: '#fff1d6', c: C.amber, w: 1.5 }), k;
    for (k = 0; k < 12; k++) { var a = k * Math.PI / 6; s += F.line(x + (r + 3) * Math.cos(a), y + (r + 3) * Math.sin(a), x + (r + 8) * Math.cos(a), y + (r + 8) * Math.sin(a), { c: C.amber, w: 1.3 }); }
    return s;
  }
  // a ball lit from the point (sx, sy): the half facing that point is bright, the other half dark
  function litBall(x, y, r, sx, sy, light, dark) {
    var a = Math.atan2(sy - y, sx - x), p = function (t) { return r1(x + r * Math.cos(t)) + ' ' + r1(y + r * Math.sin(t)); };
    return F.circ(x, y, r, { fill: dark, c: C.navy, w: 1.2 }) + '<path d="M' + p(a - Math.PI / 2) + ' A' + r + ' ' + r + ' 0 0 1 ' + p(a + Math.PI / 2) + ' Z" fill="' + light + '" stroke="none"/>' + F.circ(x, y, r, { c: C.navy, w: 1.2 });
  }
  function earth(x, y, r, sx, sy) { return litBall(x, y, r, sx, sy, K.sea, K.night); }
  function moon(x, y, r, sx, sy) { return litBall(x, y, r, sx, sy, K.moon, K.moond); }
  // the axis through (x, y), tilted with its north end to the right by the same angle in every figure
  var TILT = 23.5 * Math.PI / 180;
  function axis(x, y, L) { var dx = L * Math.sin(TILT), dy = L * Math.cos(TILT); return F.line(x - dx, y + dy, x + dx, y - dy, { c: C.bad, w: 1.6 }) + F.lab(x + dx + 3, y - dy - 5, 'N', { s: 9, b: 1, c: C.bad }); }
  // an anticlockwise arrow (as seen on the page) around (x, y) at radius r from angle a1 to a2 in degrees, counted anticlockwise from the right
  function spin(x, y, r, a1, a2, col) {
    var p = function (a) { var t = a * Math.PI / 180; return [r1(x + r * Math.cos(t)), r1(y - r * Math.sin(t))]; }, A = p(a1), B = p(a2), Bb = p(a2 - 8);
    return F.path('M' + A[0] + ' ' + A[1] + ' A' + r + ' ' + r + ' 0 0 0 ' + B[0] + ' ' + B[1], { c: col || C.or, w: 1.6 }) + F.arrow(Bb[0], Bb[1], B[0], B[1], { c: col || C.or, w: 1.6, h: 6 });
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figRotate() {
    var cx = 80, cy = 62, s = '<circle cx="' + cx + '" cy="' + cy + '" r="36" fill="' + K.sea + '" stroke="' + C.navy + '" stroke-width="1.5"/>';
    s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="36" ry="9" fill="none" stroke="' + C.navy + '" stroke-width="1" stroke-dasharray="4 3" transform="rotate(23.5 ' + cx + ' ' + cy + ')"/>';
    s += axis(cx, cy, 50);
    // the near side turns from West (left) to East (right): an arrow along the front of a slightly larger tilted ring
    var pts = [], i, ca = Math.cos(TILT), sa = Math.sin(TILT);
    for (i = 0; i <= 12; i++) { var t = Math.PI * (0.88 - 0.76 * i / 12), u = 46 * Math.cos(t), v = 13 * Math.sin(t); pts.push([r1(cx + u * ca - v * sa), r1(cy + u * sa + v * ca)]); }
    s += F.curve(pts, { c: C.or, w: 1.8 }) + F.arrow(pts[11][0], pts[11][1], pts[12][0], pts[12][1], { c: C.or, w: 1.8, h: 6 });
    s += N(22, 50, 'West', { b: 1, c: C.navy }) + N(140, 80, 'East', { b: 1, c: C.navy }) + N(80, 118, 'one turn: about 24 hours', { s: 9.5 });
    return F.svg(170, 126, s, 'the Earth spins on a tilted axis through the North and South Poles; the near side moves from West to East, and one turn takes about 24 hours');
  }
  function figDayNight() {
    var ex = 128, ey = 58, s = sun(22, 58, 13);
    [32, 84].forEach(function (y) { s += F.arrow(42, y, 84, y, { c: C.amber, w: 1.4, h: 5 }); });
    s += earth(ex, ey, 30, 0, ey) + spin(ex, ey, 38, 60, 120, C.or);
    s += N(ex - 15, ey, 'day', { s: 9.5, b: 1, c: C.navy }) + N(ex + 15, ey, 'night', { s: 9.5, b: 1, c: '#ffffff' });
    s += N(ex, 10, 'sunrise', { s: 9.5 }) + N(ex, 106, 'sunset', { s: 9.5 }) + N(ex - 36, ey, 'noon', { s: 9.5, a: 'end' }) + N(ex + 36, ey, 'midnight', { s: 9.5, a: 'start' });
    return F.svg(220, 124, s + N(110, 120, 'seen from above the North Pole', { s: 9, c: C.mut }), 'seen from above the North Pole, the Earth turns anticlockwise; the half facing the Sun has day and the other half night; a place goes from sunrise to noon, sunset and midnight');
  }
  function figDipper() {
    var px = 112, py = 70, D = [[0, 40], [0, 52], [-14, 54], [-14, 42], [-26, 38], [-38, 36], [-50, 40]], cols = [C.navy, C.or, C.ok], names = ['7 PM', '11 PM', '3 AM'], s = '';
    names.forEach(function (nm, k) {
      var th = k * 60 * Math.PI / 180, c = Math.cos(th), sn = Math.sin(th), P = D.map(function (p) { return [r1(px + p[0] * c + p[1] * sn), r1(py - p[0] * sn + p[1] * c)]; });
      var order = [0, 1, 2, 3, 0, 3, 4, 5, 6], d = 'M' + order.map(function (i) { return P[i][0] + ' ' + P[i][1]; }).join(' L');
      s += F.path(d, { c: cols[k], w: 1 }) + P.map(function (p) { return F.dot(p[0], p[1], cols[k], 2.4); }).join('');
      s += F.dot(12, 108 + 12 * k, cols[k], 3) + N(20, 108 + 12 * k, nm, { a: 'start', s: 9.5 });
    });
    s += F.line(px, py, px, py + 36, { c: C.mut, w: 0.8, dash: 1 }) + spin(px, py, 24, 250, 300, C.mut) + F.circ(px, py, 3.6, { fill: C.amber, c: C.navy, w: 1 }) + N(px - 8, py - 2, 'Pole Star', { a: 'end', b: 1, c: C.navy, s: 9.5 });
    return F.svg(196, 146, s, 'the Big Dipper drawn at 7 PM, 11 PM and 3 AM: it seems to turn anticlockwise around the Pole Star, which hardly moves; its two end stars point to the Pole Star');
  }
  function figOrbit() {
    var cx = 110, cy = 72, R = 52, s = F.circ(cx, cy, R, { c: C.mut, w: 1, dash: 1 }) + sun(cx, cy, 13);
    var pos = [['March', 90], ['June', 180], ['September', 270], ['December', 0]];
    pos.forEach(function (p) { var t = p[1] * Math.PI / 180, x = cx + R * Math.cos(t), y = cy - R * Math.sin(t); s += earth(x, y, 8, cx, cy); });
    s += spin(cx, cy, R, 120, 150, C.or);
    s += N(cx, 8, 'March', { s: 9.5 }) + N(cx - R - 12, cy, 'June', { s: 9.5, a: 'end' }) + N(cx, 138, 'September', { s: 9.5 }) + N(cx + R + 12, cy, 'December', { s: 9.5, a: 'start' });
    return F.svg(226, 146, s, 'top view of the Earth going anticlockwise around the Sun on a nearly circular orbit, shown in March, June, September and December; the half facing the Sun is lit');
  }
  function figSeasons() {
    var s = sun(110, 56, 16), ey = 56;
    [[46, 'June'], [174, 'December']].forEach(function (p) {
      var x = p[0], ca = Math.cos(TILT), sa = Math.sin(TILT);
      s += earth(x, ey, 18, 110, ey) + F.line(x - 18 * ca, ey - 18 * sa, x + 18 * ca, ey + 18 * sa, { c: '#ffffff', w: 0.9, dash: 1 }) + axis(x, ey, 26);
    });
    s += F.arrow(88, 40, 68, 40, { c: C.amber, w: 1.3, h: 5 }) + F.arrow(132, 40, 152, 40, { c: C.amber, w: 1.3, h: 5 });
    s += N(46, 96, 'June', { b: 1, c: C.navy }) + N(46, 108, 'North leans in', { s: 9 }) + N(46, 119, 'summer in India', { s: 9 });
    s += N(174, 96, 'December', { b: 1, c: C.navy }) + N(174, 108, 'North leans away', { s: 9 }) + N(174, 119, 'winter in India', { s: 9 });
    return F.svg(220, 126, s, 'the tilted Earth in June and in December: the axis points the same way all year, so in June the northern half leans towards the Sun (summer in India) and in December it leans away (winter in India)');
  }
  function figDayLength() {
    // 6 px for each hour of a 24 hour day; June and December bars drawn for a place in north India (about 14 h and 10 h of daylight)
    var x0 = 82, k = 6, rows = [['21 March', 12], ['21 June', 14], ['23 September', 12], ['22 December', 10]], s = '';
    rows.forEach(function (r, i) {
      var y = 22 + i * 22;
      s += N(x0 - 6, y, r[0], { a: 'end', s: 9.5, b: i % 2, c: C.navy }) + F.rect(x0, y - 7, r[1] * k, 14, { fill: '#fff1d6', c: C.amber, w: 1 }) + F.rect(x0 + r[1] * k, y - 7, (24 - r[1]) * k, 14, { fill: C.navy, c: C.navy, w: 1 });
    });
    s += F.line(x0 + 12 * k, 8, x0 + 12 * k, 100, { c: C.bad, w: 1, dash: 1 }) + N(x0 + 12 * k, 108, '12 h', { s: 9, c: C.bad });
    s += F.rect(x0, 104, 8, 8, { fill: '#fff1d6', c: C.amber, w: 1 }) + N(x0 + 11, 108, 'day', { a: 'start', s: 9 }) + F.rect(x0 + 104, 104, 8, 8, { fill: C.navy, c: C.navy, w: 1 }) + N(x0 + 115, 108, 'night', { a: 'start', s: 9 });
    return F.svg(236, 116, s, 'day and night through the year in the Northern Hemisphere: 12 hours each at the equinoxes, the longest day on the summer solstice around 21 June and the shortest on the winter solstice around 22 December');
  }
  function figSolar() {
    // Sun r 16 at x 30, Moon r 6 at x 120, Earth r 22 at x 186: the Moon's dark shadow just reaches the Earth (cone length 54)
    var s = '<polygon points="120,54 120,66 164,76.8 164,43.2" fill="' + K.shade + '" opacity=".6"/><polygon points="120,54 120,66 164,61.1 164,58.9" fill="' + K.night + '"/>';
    s += sun(30, 60, 16) + moon(120, 60, 6, 30, 60) + earth(186, 60, 22, 30, 60) + F.circ(164.6, 60, 2.6, { fill: '#000000', c: 'none', w: 0 });
    s += N(30, 96, 'Sun', { b: 1, c: C.amber }) + N(120, 84, 'Moon', { b: 1, c: C.navy }) + N(186, 96, 'Earth', { b: 1, c: C.navy });
    return F.svg(216, 104, s, 'solar eclipse (not to scale): the Moon comes between the Sun and the Earth; its dark shadow covers a small patch of the Earth, where the eclipse is total, with a lighter shadow around it where it is partial');
  }
  function figLunar() {
    // Sun r 26 at x 38, Earth r 14 at x 120, Moon r 4 at x 186: the Earth's dark shadow is about 96 long (ends near x 216), so at x 186 it is about 4.3 wide each side and the Moon sits wholly inside it
    var s = '<polygon points="120,46 120,74 214,119 214,1" fill="' + K.shade + '" opacity=".5"/><polygon points="120,46 120,74 214,60.3 214,59.7" fill="' + K.night + '" opacity=".85"/>';
    s += sun(38, 60, 26) + earth(120, 60, 14, 38, 60) + F.circ(186, 60, 4, { fill: K.red, c: C.navy, w: 1 });
    s += N(38, 106, 'Sun', { b: 1, c: C.amber }) + N(120, 92, 'Earth', { b: 1, c: C.navy }) + N(186, 80, 'Moon', { b: 1, c: C.bad }) + N(186, 92, 'dark red', { s: 9 });
    return F.svg(220, 120, s, 'lunar eclipse (not to scale): the Earth comes between the Sun and the Moon; the full Moon passes into the dark shadow of the Earth and looks dark red');
  }
  function figApparent() {
    // eye at (14,60); the Moon (r 6, 46 away) and the Sun (r 21.7, 166 away) fill the same angle
    var s = F.line(14, 60, 180, 38.3, { c: C.mut, w: 0.9, dash: 1 }) + F.line(14, 60, 180, 81.7, { c: C.mut, w: 0.9, dash: 1 });
    s += sun(180, 60, 21.7) + moon(60, 60, 6, 180, 60) + F.path('M8 60 Q14 54 20 60 Q14 66 8 60 Z', { fill: '#ffffff', c: C.navy, w: 1.2 }) + F.dot(16, 60, C.navy, 1.8);
    s += N(60, 82, 'Moon: small, near', { s: 9 }) + N(180, 104, 'Sun: huge, far', { s: 9 }) + N(14, 44, 'eye', { s: 9 });
    return F.svg(220, 112, s, 'the small nearby Moon and the huge faraway Sun fill the same angle at the eye, so they look about the same size in the sky');
  }
  function figPhases() {
    var cx = 124, cy = 56, s = F.circ(cx, cy, 50, { c: C.mut, w: 1, dash: 1 });
    [30, 56, 82].forEach(function (y) { s += F.arrow(4, y, 30, y, { c: C.amber, w: 1.4, h: 5 }); });
    s += N(22, 100, 'sunlight', { s: 9, c: C.amber });
    s += earth(cx, cy, 14, -500, cy) + moon(cx - 50, cy, 6, -500, cy) + moon(cx + 50, cy, 6, -500, cy);
    s += N(cx - 50, 36, 'new Moon', { s: 9.5, b: 1, c: C.navy }) + N(cx - 50, 80, 'solar eclipse', { s: 9 }) + N(cx + 50, 36, 'full Moon', { s: 9.5, b: 1, c: C.navy }) + N(cx + 50, 80, 'lunar eclipse', { s: 9 });
    return F.svg(220, 108, s, 'enrichment: at new Moon the Moon is between the Sun and the Earth, with its lit half facing away from us; at full Moon the Earth is in the middle and we see the whole lit half; eclipses can happen only on these days');
  }

  window.SX = {
    studio: 'science7', id: 'ch12',

    sheet: {
      title: 'Earth, Moon, and the Sun',
      sub: 'Rotation and day and night, revolution and seasons, solstices and equinoxes, and solar and lunar eclipses, on one page.',
      parts: [
        { name: 'Rotation', panels: [
          { name: 'The Earth spins', fig: figRotate(),
            pts: ['<b>Rotation</b>: spinning around an imaginary line, the <b>axis</b>, through the North and South Poles', 'From above the North Pole it turns anticlockwise: West to East', 'One rotation takes about 24 hours', 'The Sun only seems to move: an <b>apparent motion</b>, like trees seen from a moving train'] },
          { name: 'Day and night', fig: figDayNight(),
            pts: ['The half facing the Sun has day; the other half has night', 'Turning West to East, the Sun appears to rise in the East and set in the West', 'Sunrise comes earlier in Arunachal Pradesh than in Gujarat', 'Day in India means night in the USA'] },
          { name: 'Stars that seem to turn', fig: figDipper(),
            pts: ['The Earth\'s axis points very close to the <b>Pole Star</b> (Dhruva Tara), so it seems almost still', 'The Big Dipper (Saptarishi) seems to circle around it through the night', 'Aryabhata compared this to a man in a moving boat who sees the bank going backwards'] }
        ] },
        { name: 'Revolution and seasons', panels: [
          { name: 'Around the Sun', fig: figOrbit(),
            pts: ['<b>Revolution</b>: moving around another object; the path is the <b>orbit</b>', 'Seen from the top the orbit is nearly circular', 'One revolution takes about 365 days and 6 hours', 'So the stars we see after sunset change from month to month'] },
          { name: 'Why we have seasons', fig: figSeasons(),
            pts: ['The axis is tilted and stays tilted the same way all year', 'June: the North leans to the Sun, rays spread over a smaller area, days longer than 12 hours: summer', 'December: the North leans away: winter. Seasons are opposite in the Southern Hemisphere', '<b>Distance is not the reason</b>: the Earth is closest to the Sun in January'] },
          { name: 'Solstices and equinoxes', fig: figDayLength(),
            pts: ['Around 21 June: longest day (summer solstice)', 'Around 22 December: shortest day (winter solstice)', 'Around 21 March and 23 September: 12 hours of day (equinoxes)', 'At the Equator days stay about 12 hours all year'] }
        ] },
        { name: 'Eclipses', panels: [
          { name: 'Solar eclipse', fig: figSolar(),
            pts: ['The Moon comes between the Sun and the Earth and blocks sunlight', 'Inside the dark shadow: total eclipse. Around it: partial eclipse', 'The shadow moves, so a total eclipse lasts only a few minutes at one place', '<b>Never look at the Sun</b>, not even through sunglasses, binoculars or a telescope'] },
          { name: 'Lunar eclipse', fig: figLunar(),
            pts: ['The Earth comes between the Sun and the Moon; its shadow falls on the full Moon', 'Whole Moon in the shadow: total lunar eclipse. Part of it: partial', 'The Moon looks dark red', 'It is safe to watch with the naked eye'] },
          { name: 'Apparent size', fig: figApparent(),
            pts: ['How big something looks depends on its real size and on its distance', 'The Moon is small but near, the Sun huge but far: they look about the same size', 'Venus is bigger than the Moon but so far away that it looks like a dot'] },
          { name: 'Which days? (enrichment)', fig: figPhases(),
            pts: ['A lunar eclipse can happen only at full Moon (purnima)', 'A solar eclipse can happen only at new Moon (amavasya)', 'Not every full or new Moon has one, because the Moon\'s path is slightly tilted'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Rotation: day and night. Revolution with the tilt: the year and its seasons', 'Who is in the middle? Moon: solar eclipse. Earth: lunar eclipse', 'Dates: 21 March, 21 June, 23 September, 22 December (all "around")'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Saying the Sun travels across the sky: the Earth turns', 'Saying summer comes when the Earth is nearer the Sun', 'Saying revolution causes day and night', 'Putting the Moon in the middle for a lunar eclipse', 'Thinking it is safe to look at the Sun during an eclipse or through sunglasses'] },
        { kind: 'key', title: 'Numbers to remember', items: ['About 24 hours: one rotation', 'About 365 days and 6 hours: one revolution', 'January: the Earth is closest to the Sun'] }
      ]
    },

    tips: {
      title: 'Earth, Moon, and the Sun',
      tagline: 'Spin for the day, orbit and tilt for the year, shadows for eclipses.',
      about: { text: 'The Sun does not really cross our sky. The Earth <b>rotates</b> from West to East in about 24 hours, giving day and night. It <b>revolves</b> around the Sun in about 365 days and 6 hours. Its axis is <b>tilted</b>, so each half of the Earth takes a turn leaning towards the Sun: that gives the <b>seasons</b>. When the Moon or the Earth blocks sunlight, we get an <b>eclipse</b>.', fig: figSeasons() },
      example: { text: 'India plays cricket in Australia in December. Summer or winter clothes? In December the Northern Hemisphere leans away from the Sun, so India has winter. Australia is in the Southern Hemisphere, which leans towards the Sun then, so it is <b>summer</b> there. Pack summer clothes.', fig: figOrbit() },
      remember: ['Rotation: about 24 hours, West to East: day and night', 'Revolution: about 365 days 6 hours; with the tilt it gives seasons', 'Solar eclipse: Moon in the middle. Lunar eclipse: Earth in the middle'],
      tips: [
        { icon: 'loop', col: 'navy', title: 'Rotation for the day, revolution for the year', how: 'Spin on its own axis: rotation, one day. Trip around the Sun: revolution, one year.', fig: figDayNight(),
          ex: ['Day and night: rotation', 'Stars seen after sunset changing month by month: revolution', '(enrichment) 6 hours × 4 years = 24 hours, one extra day: the leap year'] },
        { icon: 'compass', col: 'amber', title: 'West to East, so East first', how: 'The Earth turns from West to East, so places further east turn into the sunlight first. Everything in the sky appears to rise in the East.', fig: figRotate(),
          ex: ['Arunachal Pradesh sees sunrise before Gujarat', 'The Moon and the stars also rise in the East'] },
        { icon: 'globe', col: 'ok', title: 'Tilt, not distance', how: 'Seasons come from the tilt of the axis and the round shape of the Earth. When your half leans to the Sun, rays fall on a smaller area and days are longer.', fig: figSeasons(),
          ex: ['The Earth is closest to the Sun in January', 'Yet January is winter in India: so distance cannot be the reason'] },
        { icon: 'swap', col: 'teal', title: 'Opposite halves, opposite seasons', how: 'When the North leans towards the Sun, the South leans away. Swap the season when you cross the Equator.', fig: figOrbit(),
          ex: ['June: summer in India, winter in Australia', 'December: winter in India, summer in Australia'] },
        { icon: 'clock', col: 'or', title: 'Two solstices, two equinoxes', how: 'Learn the four dates in order through the year. Equinox means equal day and night.', fig: figDayLength(),
          ex: ['21 March and 23 September: 12 hours of day', '21 June: longest day. 22 December: shortest day (Northern Hemisphere)'] },
        { icon: 'target', col: 'navy', title: 'Who is in the middle?', how: 'Write the three names in a line. If the Moon is in the middle it blocks the Sun from us: solar eclipse. If the Earth is in the middle it shades the Moon: lunar eclipse.', fig: figLunar(),
          ex: ['Sun, Moon, Earth: solar eclipse', 'Sun, Earth, Moon: lunar eclipse, the Moon looks dark red'] },
        { icon: 'eye', col: 'amber', title: 'Near and small can hide far and huge', how: 'How big a thing looks depends on its size and its distance. Hold up your thumb: it can cover a whole building far away.', fig: figApparent(),
          ex: ['The small Moon covers the huge Sun because it is much nearer', 'Never look at the Sun, even in an eclipse: join a planetarium viewing event'] }
      ],
      types: { title: 'Sun, Earth and Moon in a line', items: [
        { name: 'Solar eclipse', note: 'Moon in the middle; seen only inside its small shadow', fig: figSolar() },
        { name: 'Lunar eclipse', note: 'Earth in the middle; seen from the whole night side', fig: figLunar() },
        { name: 'Which days? (enrichment)', note: 'solar at new Moon, lunar at full Moon', fig: figPhases() }
      ] },
      checklist: ['Can you explain why the Sun seems to rise in the East?', 'Can you say why the Pole Star seems to stay still?', 'Can you give the times for one rotation and one revolution?', 'Can you explain seasons using the tilt, and say why distance is not the reason?', 'Can you name the dates of the solstices and equinoxes?', 'Can you draw the Sun, Earth and Moon for a solar and a lunar eclipse?'],
      motto: 'The Earth spins, the Earth circles, and shadows make eclipses.'
    }
  };
})();
