/* Science Studio (Class 7, NCERT Curiosity), Chapter 8 Measurement of Time and Motion: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the Curiosity chapter and the lesson page static/js/science7_ch8.js: early timekeepers, the Ghatika-yantra (24 min = 1 ghati,
   60 ghatis = 1 day), the simple pendulum, oscillation and time period (length matters, mass does not), the second and how to write
   s, min, h, speed = distance ÷ time in m/s and km/h, average speed, speedometer and odometer, uniform and non-uniform linear motion.
   Every number was recomputed: 3.6 km in 15 min = 3600 m ÷ 900 s = 4 m/s = 14.4 km/h; 1 m/s = 3.6 km/h; 72 km/h = 20 m/s;
   10 oscillations in 20 s gives 2 s; Train X 20 km every 10 min, Train Y 20, 15, 15, 25, 20, 25 km: both 120 km in 1 h.
   The dot figures are drawn to scale. Plain text only (no KaTeX). */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { sand: '#e7cf8f', wax: '#fff6dc', brass: '#d9a066', bob: '#8fa2c6', track: '#f3ead8' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function flame(cx, by, h) { return '<path d="M' + cx + ' ' + by + ' C' + (cx - 6) + ' ' + (by - 4) + ' ' + (cx - 5) + ' ' + r1(by - h * 0.6) + ' ' + cx + ' ' + (by - h) + ' C' + (cx + 5) + ' ' + r1(by - h * 0.6) + ' ' + (cx + 6) + ' ' + (by - 4) + ' ' + cx + ' ' + by + ' Z" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.2"/>'; }
  function hatch(x1, x2, y) { var s = F.line(x1, y, x2, y, { c: C.ink, w: 1.8 }), x; for (x = x1 + 4; x <= x2; x += 7) s += F.line(x, y, x - 5, y - 6, { c: C.mut, w: 1 }); return s; }
  // a pendulum hung at (px, py), thread length L, at angle deg from the vertical (positive to the right); bob radius r
  function bobAt(px, py, L, deg) { var a = deg * Math.PI / 180; return [r1(px + L * Math.sin(a)), r1(py + L * Math.cos(a))]; }
  // an arrowhead on a swing arc of radius R at angle deg, pointing the way deg grows (sgn 1) or shrinks (sgn -1)
  function headAt(px, py, R, deg, sgn, col) {
    var a = deg * Math.PI / 180, p = bobAt(px, py, R, deg), dx = sgn * Math.cos(a), dy = -sgn * Math.sin(a), bx = p[0] - 8 * dx, by = p[1] - 8 * dy;
    return '<path d="M' + p[0] + ' ' + p[1] + ' L' + r1(bx - 3.5 * dy) + ' ' + r1(by + 3.5 * dx) + ' L' + r1(bx + 3.5 * dy) + ' ' + r1(by - 3.5 * dx) + ' Z" fill="' + col + '"/>';
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figOld() {
    var s = '';
    // sundial
    s += '<ellipse cx="30" cy="62" rx="22" ry="7" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.3"/>' + F.poly([[30, 62], [30, 36], [44, 62]], { fill: C.f2, c: C.navy, w: 1.2 }) + F.line(30, 62, 14, 66, { c: C.mut, w: 2 });
    // water clock
    s += F.rect(76, 26, 26, 22, { fill: C.water, c: C.navy, w: 1.3, r: 3 }) + F.line(89, 48, 89, 54, { c: C.blue, w: 1.4 }) + F.rect(76, 54, 26, 16, { fill: '#ffffff', c: C.navy, w: 1.3, r: 3 }) + F.rect(77, 62, 24, 7, { fill: C.water, c: 'none', w: 0 });
    // hourglass
    s += F.line(128, 26, 156, 26, { c: '#7a5a34', w: 2.4 }) + F.line(128, 70, 156, 70, { c: '#7a5a34', w: 2.4 });
    s += F.path('M132 26 L152 26 L142 48 L152 70 L132 70 L142 48 Z', { c: C.navy, w: 1.3, fill: '#ffffff' }) + F.poly([[136, 70], [148, 70], [142, 60]], { fill: K.sand, c: 'none', w: 0 }) + F.poly([[136, 32], [148, 32], [142, 44]], { fill: K.sand, c: 'none', w: 0 });
    // candle clock
    s += F.rect(191, 34, 14, 36, { fill: K.wax, c: C.navy, w: 1.2, r: 2 }) + F.line(198, 34, 198, 29, { c: C.ink, w: 1.2 }) + flame(198, 30, 14);
    [42, 50, 58].forEach(function (y) { s += F.line(191, y, 197, y, { c: C.bad, w: 1 }); });
    s += N(30, 84, 'sundial', { s: 9 }) + N(89, 84, 'water clock', { s: 9 }) + N(142, 84, 'hourglass', { s: 9 }) + N(198, 84, 'candle clock', { s: 9 });
    s += N(30, 96, 'shadow moves', { s: 8.5, c: C.mut }) + N(89, 96, 'water flows', { s: 8.5, c: C.mut }) + N(142, 96, 'sand falls', { s: 8.5, c: C.mut }) + N(198, 96, 'candle burns', { s: 8.5, c: C.mut });
    return F.svg(230, 104, s, 'four early timekeepers: a sundial reads a moving shadow, a water clock uses flowing water, an hourglass uses falling sand and a candle clock uses a burning candle');
  }
  function figGhati() {
    var s = F.beakerFrag(20, 24, 120, 60, { level: 0.7 });
    s += '<path d="M56 44 Q80 70 104 44 Z" fill="' + K.brass + '" stroke="#7a4a2a" stroke-width="1.3"/>' + F.circ(80, 56, 1.6, { fill: C.navy, c: C.navy, w: 0.5 });
    s += F.arrow(80, 76, 80, 62, { c: C.blue, w: 1.2, h: 4 }) + N(80, 12, 'bowl with a fine hole', { s: 9.5, b: 1, c: C.navy });
    s += N(196, 32, 'fills slowly', { s: 9.5 }) + N(196, 45, 'and sinks in', { s: 9.5 }) + T(196, 60, '24 min', { s: 11, c: C.or });
    s += N(196, 76, '= 1 ghati', { s: 9.5, b: 1, c: C.navy }) + N(140, 100, '60 ghatis = 1 day of 24 h', { s: 9.5, b: 1, c: C.navy });
    return F.svg(244, 108, s, 'the Ghatika-yantra: a bowl with a fine hole floats on water, slowly fills and sinks in 24 minutes, one ghati; 60 ghatis make a day of 24 hours');
  }
  function figPend() {
    var px = 110, py = 18, L = 76, A = bobAt(px, py, L, -26), B = bobAt(px, py, L, 26), O = bobAt(px, py, L, 0);
    var s = hatch(80, 140, py);
    s += F.line(px, py, A[0], A[1], { c: C.mut, w: 1, dash: 1 }) + F.line(px, py, B[0], B[1], { c: C.mut, w: 1, dash: 1 }) + F.line(px, py, O[0], O[1], { c: C.ink, w: 1.4 });
    s += '<path d="M' + A[0] + ' ' + A[1] + ' A' + L + ' ' + L + ' 0 0 0 ' + B[0] + ' ' + B[1] + '" fill="none" stroke="' + C.or + '" stroke-width="1.2" stroke-dasharray="3 3"/>';
    s += F.circ(A[0], A[1], 6, { fill: '#ffffff', c: C.mut, w: 1, dash: 1 }) + F.circ(B[0], B[1], 6, { fill: '#ffffff', c: C.mut, w: 1, dash: 1 }) + F.circ(O[0], O[1], 7, { fill: K.bob, c: C.navy, w: 1.4 });
    s += T(A[0] - 12, A[1] + 2, 'A', { a: 'end' }) + T(B[0] + 12, B[1] + 2, 'B', { a: 'start' }) + T(O[0], O[1] + 16, 'O', {});
    s += N(150, 10, 'rigid support', { s: 9.5, a: 'start' }) + N(184, 44, 'thread', { s: 9, a: 'start', c: C.mut }) + F.line(181, 44, 112, 50, { c: C.mut, w: 0.7 });
    s += N(30, 70, 'extreme', { s: 9 }) + N(190, 70, 'extreme', { s: 9 }) + N(150, 112, 'mean position, bob', { s: 9, a: 'start' });
    return F.svg(240, 120, s, 'a simple pendulum: a bob hung by a thread from a rigid support swings between the extreme positions A and B through the mean position O');
  }
  function figOsc() {
    var px = 110, py = 16, L = 70, A = bobAt(px, py, L, -28), B = bobAt(px, py, L, 28), O = bobAt(px, py, L, 0), s = hatch(84, 136, py);
    s += F.line(px, py, O[0], O[1], { c: C.ink, w: 1.3 }) + F.circ(O[0], O[1], 6, { fill: K.bob, c: C.navy, w: 1.3 });
    var Ri = L + 12, a1 = bobAt(px, py, Ri, -4), a2 = bobAt(px, py, Ri, -26), b1 = bobAt(px, py, Ri, 4), b2 = bobAt(px, py, Ri, 26);
    s += '<path d="M' + a1[0] + ' ' + a1[1] + ' A' + Ri + ' ' + Ri + ' 0 0 1 ' + a2[0] + ' ' + a2[1] + '" fill="none" stroke="' + C.or + '" stroke-width="1.4"/>' + headAt(px, py, Ri, -26, -1, C.or);
    s += '<path d="M' + b1[0] + ' ' + b1[1] + ' A' + Ri + ' ' + Ri + ' 0 0 0 ' + b2[0] + ' ' + b2[1] + '" fill="none" stroke="' + C.blue + '" stroke-width="1.4"/>' + headAt(px, py, Ri, 26, 1, C.blue);
    s += F.circ(A[0], A[1], 4, { fill: '#ffffff', c: C.mut, w: 1 }) + F.circ(B[0], B[1], 4, { fill: '#ffffff', c: C.mut, w: 1 });
    s += T(A[0] - 10, A[1], 'A', { a: 'end' }) + T(B[0] + 10, B[1], 'B', { a: 'start' }) + T(O[0], O[1] + 26, 'O', {});
    s += N(120, 122, 'O → A → O → B → O = one oscillation', { s: 9.5, b: 1, c: C.navy });
    return F.svg(240, 130, s, 'one oscillation: the bob goes from the mean position O to A, back through O to B, and back to O');
  }
  function figLength() {
    var s = hatch(10, 230, 10);
    // L is measured from the support to the centre of the bob (the length that sets the time period)
    function pend(px, L, r, fill) { var p = bobAt(px, 10, L, 0); return F.line(px, 10, p[0], p[1] - r, { c: C.ink, w: 1.3 }) + F.circ(p[0], p[1], r, { fill: fill, c: C.navy, w: 1.3 }); }
    s += pend(34, 40, 6, K.bob) + pend(80, 76, 6, K.bob) + pend(150, 58, 5, '#ffffff') + pend(196, 58, 9, '#5d6a86');
    s += N(57, 106, 'longer thread:', { s: 9, b: 1, c: C.or }) + N(57, 118, 'longer time period', { s: 9 });
    s += N(173, 106, 'heavier bob:', { s: 9, b: 1, c: C.navy }) + N(173, 118, 'same time period', { s: 9 });
    s += F.line(116, 18, 116, 120, { c: C.f3, w: 1, dash: 1 });
    return F.svg(240, 124, s, 'two pendulums of different lengths: the longer one has a longer time period; two pendulums of the same length with light and heavy bobs have the same time period');
  }
  function figUnits() {
    var s = F.rect(8, 10, 50, 26, { fill: C.f1, c: C.navy, w: 1.3, r: 6 }) + T(33, 23, '1 h', {});
    s += F.arrow(62, 23, 88, 23, { c: C.or, w: 1.4, h: 5 }) + N(75, 13, '× 60', { s: 9, b: 1, c: C.or });
    s += F.rect(92, 10, 60, 26, { fill: C.f1, c: C.navy, w: 1.3, r: 6 }) + T(122, 23, '60 min', {});
    s += F.arrow(156, 23, 182, 23, { c: C.or, w: 1.4, h: 5 }) + N(169, 13, '× 60', { s: 9, b: 1, c: C.or });
    s += F.rect(186, 10, 60, 26, { fill: C.or2, c: C.or, w: 1.3, r: 6 }) + T(216, 23, '3600 s', { c: C.or });
    s += F.rect(8, 50, 238, 22, { fill: C.ok2, c: C.ok, w: 1.1, r: 6 }) + N(16, 61, 'right:  5 s    20 min    2 h', { a: 'start', s: 9.5, b: 1, c: C.ok });
    s += F.rect(8, 78, 238, 22, { fill: '#fde4e4', c: C.bad, w: 1.1, r: 6 }) + N(16, 89, 'wrong:  5 sec    20 mins    2 hrs    5s', { a: 'start', s: 9.5, b: 1, c: C.bad });
    return F.svg(254, 106, s, '1 hour is 60 minutes and 3600 seconds; write the symbols as 5 s, 20 min and 2 h, not sec, mins, hrs or with no space');
  }
  function figRace() {
    var s = F.rect(8, 20, 226, 56, { fill: K.track, c: C.mut, w: 1, r: 4 }) + F.line(8, 48, 234, 48, { c: '#ffffff', w: 2 });
    s += F.line(214, 20, 214, 76, { c: C.navy, w: 2, dash: 1 }) + N(214, 12, 'finish', { s: 9, b: 1, c: C.navy });
    s += F.line(20, 20, 20, 76, { c: C.mut, w: 1.2 }) + N(20, 12, 'start', { s: 9, c: C.mut });
    s += F.arrow(20, 34, 176, 34, { c: C.or, w: 2, h: 7 }) + F.circ(182, 34, 6, { fill: C.or2, c: C.or, w: 1.3 });
    s += F.arrow(20, 62, 126, 62, { c: C.navy, w: 2, h: 7 }) + F.circ(132, 62, 6, { fill: C.f1, c: C.navy, w: 1.3 });
    s += N(121, 92, 'same time, more distance: faster', { s: 9.5, b: 1, c: C.or });
    return F.svg(242, 100, s, 'two runners after the same time: the one who has covered more distance is faster');
  }
  function figTri() {
    var s = F.poly([[90, 8], [20, 104], [160, 104]], { fill: C.f1, c: C.navy, w: 1.8 }) + F.line(46, 68, 134, 68, { c: C.navy, w: 1.4 });
    s += T(90, 48, 'distance', { s: 10.5, c: C.or }) + T(66, 88, 'speed', { s: 10 }) + T(114, 88, 'time', { s: 10 }) + N(90, 88, '×', { s: 11, b: 1, c: C.mut });
    s += N(176, 30, 'cover what you want:', { a: 'start', s: 9, b: 1, c: C.navy });
    s += N(176, 48, 'S = D ÷ T', { a: 'start', s: 9.5 }) + N(176, 64, 'D = S × T', { a: 'start', s: 9.5 }) + N(176, 80, 'T = D ÷ S', { a: 'start', s: 9.5 });
    return F.svg(290, 112, s, 'a memory triangle with distance on top and speed times time below: speed is distance divided by time, distance is speed times time, time is distance divided by speed');
  }
  function figConvert() {
    var s = F.rect(10, 12, 70, 28, { fill: C.f1, c: C.navy, w: 1.3, r: 8 }) + T(45, 26, 'm/s', {}) + F.rect(170, 12, 70, 28, { fill: C.or2, c: C.or, w: 1.3, r: 8 }) + T(205, 26, 'km/h', { c: C.or });
    s += F.arrow(86, 20, 164, 20, { c: C.or, w: 1.5, h: 6 }) + N(125, 11, '× 3.6', { s: 10, b: 1, c: C.or });
    s += F.arrow(164, 34, 86, 34, { c: C.navy, w: 1.5, h: 6 }) + N(125, 46, '÷ 3.6', { s: 10, b: 1, c: C.navy });
    s += F.grid(30, 58, [95, 95], 16, [['m/s', 'km/h'], ['5', '18'], ['10', '36'], ['20', '72']], { s: 9.5 });
    return F.svg(250, 126, s, 'to change m/s into km/h multiply by 3.6, and to change km/h into m/s divide by 3.6; 5 m/s is 18 km/h, 10 m/s is 36 km/h and 20 m/s is 72 km/h');
  }
  function figTrains() {
    var x0 = 24, k = 1.75, X = [0, 20, 40, 60, 80, 100, 120], Yd = [20, 15, 15, 25, 20, 25], Y = [0], i, s = '';
    for (i = 0; i < Yd.length; i++) Y.push(Y[i] + Yd[i]);
    s += F.line(x0, 26, x0 + 120 * k, 26, { c: C.f3, w: 3 }) + F.line(x0, 62, x0 + 120 * k, 62, { c: C.f3, w: 3 });
    X.forEach(function (d) { s += F.circ(x0 + d * k, 26, 4, { fill: C.navy, c: C.navy, w: 1 }); });
    Y.forEach(function (d) { s += F.circ(x0 + d * k, 62, 4, { fill: C.or, c: C.or, w: 1 }); });
    s += T(x0, 12, 'Train X: 20 km every 10 min', { s: 9.5, a: 'start' }) + T(x0, 48, 'Train Y: 20, 15, 15, 25, 20, 25 km', { s: 9.5, a: 'start', c: C.or });
    s += N(x0, 76, '0 km', { s: 8.5, c: C.mut }) + N(x0 + 120 * k, 76, '120 km', { s: 8.5, c: C.mut });
    s += N(127, 92, 'X: uniform motion.  Y: non-uniform motion.', { s: 9, b: 1, c: C.navy }) + N(127, 105, 'Both cover 120 km in 1 h: average speed 120 km/h', { s: 9 });
    return F.svg(254, 112, s, 'positions of two trains every 10 minutes, drawn to scale: Train X moves 20 km each time, uniform motion; Train Y moves 20, 15, 15, 25, 20 and 25 km, non-uniform; both cover 120 km in 1 hour');
  }
  function figDots() {
    var s = '', x0 = 20, i, u = [0, 30, 60, 90, 120, 150, 180], g = [0, 12, 30, 54, 84, 120, 162];
    s += F.line(x0, 22, x0 + 190, 22, { c: C.f3, w: 2.4 }) + F.line(x0, 62, x0 + 190, 62, { c: C.f3, w: 2.4 });
    for (i = 0; i < u.length; i++) s += F.circ(x0 + u[i], 22, 3.6, { fill: C.navy, c: C.navy, w: 1 }) + F.circ(x0 + g[i], 62, 3.6, { fill: C.or, c: C.or, w: 1 });
    s += N(x0, 38, 'equal gaps in equal times: uniform', { s: 9, a: 'start', b: 1, c: C.navy });
    s += N(x0, 78, 'gaps grow: speeding up, non-uniform', { s: 9, a: 'start', b: 1, c: C.or });
    s += N(115, 94, 'one dot every second', { s: 9, c: C.mut });
    return F.svg(230, 100, s, 'dots dropped every second: equal gaps mean uniform linear motion; growing gaps mean the speed is increasing, which is non-uniform motion');
  }
  function figMeters() {
    var cx = 52, cy = 54, r = 38, s = '', i;
    s += '<path d="M' + (cx - r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy + '" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.6"/>';
    for (i = 0; i <= 6; i++) { var a = Math.PI - i * Math.PI / 6; s += F.line(cx + (r - 6) * Math.cos(a), cy - (r - 6) * Math.sin(a), cx + r * Math.cos(a), cy - r * Math.sin(a), { c: C.navy, w: 1.2 }); }
    var na = Math.PI - 2 * Math.PI / 6;
    s += F.line(cx, cy, cx + (r - 10) * Math.cos(na), cy - (r - 10) * Math.sin(na), { c: C.bad, w: 2 }) + F.dot(cx, cy, C.navy, 3);
    s += N(cx, cy + 12, 'km/h', { s: 9, c: C.mut }) + N(cx, cy + 28, 'speedometer', { s: 9.5, b: 1, c: C.navy }) + N(cx, cy + 40, 'shows speed', { s: 9 });
    s += F.rect(124, 30, 96, 24, { fill: '#ffffff', c: C.navy, w: 1.4, r: 4 });
    ['0', '1', '2', '3', '4', '7'].forEach(function (d, j) { s += F.rect(128 + j * 15, 34, 13, 16, { fill: C.ink, c: 'none', w: 0, r: 2 }) + F.lab(134.5 + j * 15, 42.5, d, { s: 10, b: 1, c: '#ffffff' }); });
    s += N(172, cy + 12, 'km', { s: 9, c: C.mut }) + N(172, cy + 28, 'odometer', { s: 9.5, b: 1, c: C.navy }) + N(172, cy + 40, 'shows distance', { s: 9 });
    return F.svg(234, 104, s, 'a speedometer shows the speed of a vehicle in km/h, and an odometer shows the distance it has travelled in km');
  }

  window.SX = {
    studio: 'science7', id: 'ch8',

    sheet: {
      title: 'Measurement of Time and Motion',
      sub: 'Old and new timekeepers, the simple pendulum, units of time, speed, average speed, and uniform and non-uniform motion.',
      parts: [
        { name: 'Measuring time', panels: [
          { name: 'Time before clocks', fig: figOld(),
            pts: ['Repeating events in nature (day and night, Moon phases, seasons) gave calendars', 'Sundials, water clocks, hourglasses and candle clocks told the time within a day', 'A sundial does not work at night or on a cloudy day'] },
          { name: 'Ghatika-yantra', fig: figGhati(), f: ['1 ghati = 24 min', '60 ghatis = 1 day (24 h)'],
            pts: ['A bowl with a fine hole floats on water, fills and sinks', 'Each sinking was announced with drums, conch shells or a gong', 'Samrat Yantra in Jaipur: the world’s largest stone sundial'] },
          { name: 'The simple pendulum', fig: figPend(),
            pts: ['A bob hung from a rigid support by a long thread', 'Mean position O (at rest); extreme positions A and B', 'Its to and fro motion is oscillatory and periodic'] },
          { name: 'Oscillation and time period', fig: figOsc(), f: ['Time period = time for 10 oscillations ÷ 10'],
            pts: ['One oscillation: O → A → O → B → O (or A → B → A)', 'A to B is only half an oscillation', 'Example: 10 oscillations in 20 s, so time period = 2 s'] },
          { name: 'What changes the time period?', fig: figLength(),
            pts: ['Longer pendulum: longer time period', 'Heavier or lighter bob: same time period', 'Same length at one place: same time period, so a pendulum can run a clock (Huygens, 1656)'] },
          { name: 'Units of time', fig: figUnits(), f: ['60 s = 1 min', '60 min = 1 h'],
            pts: ['SI unit of time: the second (s)', 'Small letters, no plural s, a space after the number', 'Quartz and atomic clocks count very fast vibrations'] }
        ] },
        { name: 'Measuring motion', panels: [
          { name: 'Speed', fig: figRace(), f: ['Speed = distance ÷ time'],
            pts: ['Speed: distance covered in unit time', 'SI unit: metre per second (m/s); also kilometre per hour (km/h)', '3.6 km in 15 min = 3600 m ÷ 900 s = 4 m/s'] },
          { name: 'Three forms', fig: figTri(), f: ['Distance = speed × time', 'Time = distance ÷ speed'],
            pts: ['Bus at 50 km/h for 2 h: 100 km', 'Train at 90 km/h for 360 km: 4 h', 'Use matching units: km with h, m with s'] },
          { name: 'Average speed', fig: figMeters(), f: ['Average speed = total distance ÷ total time'],
            pts: ['60 km, 70 km, 50 km in three hours: 180 km ÷ 3 h = 60 km/h', 'Speedometer: speed in km/h. Odometer: distance in km'] },
          { name: 'm/s and km/h', fig: figConvert(), f: ['1 m/s = 3.6 km/h'],
            pts: ['1 m/s = 3600 m in 1 h = 3.6 km/h', '72 km/h ÷ 3.6 = 20 m/s'] },
          { name: 'Uniform and non-uniform motion', fig: figTrains(),
            pts: ['Linear motion: along a straight line', 'Uniform: equal distances in equal intervals of time (constant speed)', 'Non-uniform: unequal distances in equal intervals of time', 'A train speeds up, may run steadily, then slows down'] }
        ] }
      ],
      boxes: [
        { kind: 'key', title: 'Key facts', items: ['1 ghati = 24 min; 60 ghatis = 1 day', 'Time period depends on length, not on the mass of the bob', 'Speed = distance ÷ time; 1 m/s = 3.6 km/h'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Counting A to B as one oscillation: it is half of one', 'Thinking a heavier bob swings slower: the time period stays the same', 'Writing 5 sec, 20 mins or 2 hrs: write 5 s, 20 min, 2 h', 'Dividing km by s: change to matching units first', 'Averaging the speeds instead of total distance ÷ total time'] },
        { kind: 'trick', title: 'Quick tricks', items: ['Time 10 oscillations and divide by 10', 'm/s to km/h: × 3.6. km/h to m/s: ÷ 3.6', 'Equal gaps in a dot picture: uniform motion'] }
      ]
    },

    tips: {
      title: 'Measurement of Time and Motion',
      tagline: 'Count what repeats; divide distance by time.',
      about: { text: 'Every clock, old or new, counts something that <b>repeats steadily</b>: a moving shadow, a sinking bowl, a swinging pendulum, a vibrating crystal. The time for one oscillation of a pendulum is its <b>time period</b>; it depends on the length of the thread, not on the mass of the bob. Once we can measure time, we can measure <b>speed</b>: the distance covered in unit time.', fig: figPend() },
      example: { text: 'Swati cycles 3.6 km in 15 min. What is her speed in m/s and in km/h? Change to matching units: 3.6 km = 3600 m and 15 min = 15 × 60 = 900 s. Speed = 3600 ÷ 900 = 4 m/s. In km/h: 15 min is 0.25 h, so 3.6 ÷ 0.25 = 14.4 km/h. Check: 4 × 3.6 = 14.4. Both answers agree.', fig: figConvert() },
      remember: ['Time period = time for 10 oscillations ÷ 10', 'Longer thread, longer time period; mass does not matter', 'Speed = distance ÷ time, in m/s or km/h', 'Uniform motion: equal distances in equal times'],
      tips: [
        { icon: 'clock', col: 'navy', title: 'Time ten, divide by ten', how: 'One swing is too quick to time well. Time 10 full oscillations with a stopwatch and divide by 10. Your small timing error is shared out over ten swings.', fig: figOsc(),
          ex: ['10 oscillations in 18 s: time period 1.8 s', '20 oscillations in 30 s: 30 ÷ 20 = 1.5 s'] },
        { icon: 'search', col: 'or', title: 'Count oscillations correctly', how: 'One oscillation ends back where it started, moving the same way: O → A → O → B → O. Extreme to extreme is only half.', fig: figPend(),
          ex: ['Anita counted each extreme to extreme as one: 10 counts in 8 s', 'That is 5 oscillations, so time period = 8 ÷ 5 = 1.6 s'] },
        { icon: 'scale', col: 'ok', title: 'Length matters, mass does not', how: 'To change the time period, change the length of the thread. A heavier bob of the same length keeps the same time period.', fig: figLength(),
          ex: ['50 cm with 20 g and 50 cm with 60 g: same time period', '100 cm thread: longer time period than 50 cm'] },
        { icon: 'target', col: 'teal', title: 'The speed triangle', how: 'Put distance on top and speed × time below. Cover the one you want: what is left tells you to divide or multiply.', fig: figTri(),
          ex: ['Asha 100 m in 20 s = 5 m/s; Ravi 200 m in 50 s = 4 m/s: Asha is faster', 'Train at 60 km/h for 150 km: 150 ÷ 60 = 2.5 h = 2 h 30 min'] },
        { icon: 'swap', col: 'vio', title: 'Times 3.6', how: '1 m/s means 3600 m in an hour, which is 3.6 km. So multiply m/s by 3.6 to get km/h, and divide km/h by 3.6 to get m/s.', fig: figConvert(),
          ex: ['150 m in 10 s = 15 m/s = 15 × 3.6 = 54 km/h', 'Train 72 km/h = 20 m/s; horse 18 m/s: the train is faster'] },
        { icon: 'ruler', col: 'amber', title: 'Match the units first', how: 'Before you divide, make the units match: metres with seconds, or kilometres with hours. Change minutes to seconds (× 60) or to hours (÷ 60).', fig: figUnits(),
          ex: ['600 m in 5 min: 5 min = 300 s, speed = 600 ÷ 300 = 2 m/s', 'Cyclist at 5 m/s for 2 min: 5 × 120 = 600 m'] },
        { icon: 'sigma', col: 'navy', title: 'Average speed: totals only', how: 'Add up all the distance and all the time, then divide. Do not take the average of the speeds.', fig: figMeters(),
          ex: ['20 km in 30 min, then 70 km in 1 h', 'Total 90 km in 1.5 h: 90 ÷ 1.5 = 60 km/h (not the average of 40 and 70, which is 55)'] },
        { icon: 'graph', col: 'or', title: 'Read the dots', how: 'In a picture of positions at equal time gaps, equal spacing means uniform motion. Spacing that grows means speeding up; spacing that shrinks means slowing down.', fig: figDots(),
          ex: ['Gaps 4 m, 4 m, 4 m: uniform', 'Gaps 4 m, 3 m, 2 m, 1 m: slowing down, non-uniform'] }
      ],
      checklist: ['Can you explain how a Ghatika-yantra measured time and how many ghatis make a day?', 'Can you label a pendulum and say what one oscillation is?', 'Can you find a time period from the time for 10 oscillations?', 'Can you say what changes the time period and what does not?', 'Can you write s, min and h correctly?', 'Can you find speed, distance or time when the other two are given?', 'Can you change m/s into km/h and back?', 'Can you tell uniform from non-uniform motion from a table or a dot picture?'],
      motto: 'Count the swings, match the units, then divide.'
    }
  };
})();
