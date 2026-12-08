/* Science Studio Class 7, Chapter 8: Measurement of Time and Motion. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef';
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { s = String(s).replace(/ {2,}/g, function (m) { return m.replace(/ /g, String.fromCharCode(160)); }); return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ci(x, y, r, f, s) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || NV) + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9, p = function (n) { return Math.round(n * 10) / 10; };
    return ln(x1, y1, x2, y2, c || OR, w || 2.5) + '<polygon points="' + p(x2) + ',' + p(y2) + ' ' + p(x2 - h * Math.cos(a - 0.45)) + ',' + p(y2 - h * Math.sin(a - 0.45)) + ' ' + p(x2 - h * Math.cos(a + 0.45)) + ',' + p(y2 - h * Math.sin(a + 0.45)) + '" fill="' + (c || OR) + '"/>';
  }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = S(360, 260, 'Four old timekeepers: sundial, water clock, hourglass and candle clock', BG2,
    tx(180, 26, 'Four old timekeepers', 15, NV, 'middle', 1) +
    ci(140, 52, 9, YL, OR) + '<ellipse cx="95" cy="105" rx="52" ry="14" fill="#fff" stroke="' + NV + '" stroke-width="2"/>' +
    '<polygon points="95,105 95,62 122,105" fill="' + SK + '" stroke="' + NV + '" stroke-width="2"/>' + ln(95, 105, 58, 100, '#555', 4) +
    tx(95, 138, 'Sundial: shadow moves', 12, NV, 'middle') +
    rc(240, 52, 50, 60, '#fff', NV, 4) + rc(242, 78, 46, 32, SK, '', 2) + ln(240, 66, 250, 66) + ln(240, 80, 250, 80) + ln(240, 94, 250, 94) +
    '<path d="M265 114 q-4 7 0 9 q4 -2 0 -9z" fill="' + SK + '"/>' + tx(265, 138, 'Water clock: water flows', 12, NV, 'middle') +
    '<polygon points="72,160 118,160 95,190" fill="#fff" stroke="' + NV + '" stroke-width="2"/><polygon points="95,190 72,220 118,220" fill="#fff" stroke="' + NV + '" stroke-width="2"/>' +
    '<polygon points="82,172 108,172 95,189" fill="' + YL + '"/><polygon points="80,219 110,219 95,206" fill="' + YL + '"/>' + ln(95, 190, 95, 206, YL, 2) +
    tx(95, 244, 'Hourglass: sand falls', 12, NV, 'middle') +
    rc(256, 172, 18, 50, '#fff', NV, 3) + ln(256, 184, 266, 184) + ln(256, 196, 266, 196) + ln(256, 208, 266, 208) + ln(265, 172, 265, 166, '#333', 2) +
    '<path d="M265 152 q7 9 0 15 q-7 -6 0 -15z" fill="' + OR + '"/>' + tx(265, 244, 'Candle clock: candle burns', 12, NV, 'middle'));

  var T2 = S(360, 260, 'Ghatika-yantra: a bowl with a fine hole floats on water, fills slowly and sinks in 24 minutes', BG,
    tx(180, 26, 'Ghatika-yantra (sinking bowl clock)', 15, NV, 'middle', 1) +
    tx(130, 66, 'sinks slowly', 12, OR, 'middle', 1) + ar(130, 72, 130, 100) +
    rc(52, 130, 156, 70, '#cfe6fa', '', 0) + '<path d="M50 110 V200 H210 V110" fill="none" stroke="' + NV + '" stroke-width="3"/>' +
    '<path d="M92 126 A38 30 0 0 0 168 126 Z" fill="#c98a3c" stroke="' + NV + '" stroke-width="2"/>' + ci(130, 153, 2.5, '#fff') +
    ln(160, 136, 222, 136, NV, 1.2) + tx(226, 132, 'Bowl with', 12) + tx(226, 147, 'a fine hole', 12) +
    ln(196, 185, 222, 185, NV, 1.2) + tx(226, 189, 'Water', 12) +
    tx(180, 224, 'Fills and sinks in 24 min = 1 ghati', 12.5, NV, 'middle', 1) + tx(180, 244, '60 ghatis = 1 day (24 h)', 12.5, GR, 'middle', 1));

  var T3 = S(360, 260, 'A simple pendulum showing rigid support, thread, bob, mean position O and extreme positions A and B', BG,
    tx(180, 22, 'A simple pendulum', 15, NV, 'middle', 1) +
    rc(120, 34, 120, 10, NV, '', 2) + tx(248, 43, 'rigid support', 12) +
    '<path d="M116.6 180 A150 150 0 0 0 243.4 180" fill="none" stroke="' + OR + '" stroke-width="1.5" stroke-dasharray="4 4"/>' +
    ln(180, 44, 116.6, 180, SK, 1.5, '5 4') + ln(180, 44, 243.4, 180, SK, 1.5, '5 4') + ci(116.6, 180, 10, '#b9d6f2', SK) + ci(243.4, 180, 10, '#b9d6f2', SK) +
    ln(180, 44, 180, 194, NV, 2) + ci(180, 194, 10, OR, NV) +
    ln(104, 96, 178, 96, NV, 1.2) + tx(100, 100, 'thread', 12, NV, 'end') +
    ln(189, 199, 214, 214, NV, 1.2) + tx(217, 222, 'bob', 12) +
    tx(98, 176, 'B', 13, NV, 'end', 1) + tx(262, 176, 'A', 13, NV, 'start', 1) + tx(180, 222, 'O', 13, NV, 'middle', 1) +
    tx(70, 207, 'extreme position', 12, NV, 'middle') + tx(290, 207, 'extreme position', 12, NV, 'middle') + tx(180, 242, 'mean position', 12, NV, 'middle'));

  var T4 = S(360, 260, 'Time period changes with the length of the pendulum but not with the mass of the bob', BG2,
    tx(180, 24, 'What changes the time period?', 15, NV, 'middle', 1) +
    rc(14, 36, 162, 212, '#fff', '#dfe6f5') + rc(184, 36, 162, 212, '#fff', '#dfe6f5') +
    tx(95, 56, 'Change the length', 12, NV, 'middle', 1) + rc(40, 66, 110, 5, NV, '', 2) +
    ln(65, 71, 65, 128) + ci(65, 128, 8, OR, NV) + ln(125, 71, 125, 188) + ci(125, 188, 8, OR, NV) +
    tx(65, 152, 'short:', 12, NV, 'middle') + tx(65, 167, 'faster', 12, GR, 'middle', 1) +
    tx(125, 214, 'long:', 12, NV, 'middle') + tx(125, 229, 'slower', 12, RD, 'middle', 1) +
    tx(265, 56, 'Change the mass', 12, NV, 'middle', 1) + rc(210, 66, 110, 5, NV, '', 2) +
    ln(235, 71, 235, 166) + ci(235, 168, 6, OR, NV) + ln(295, 71, 295, 160) + ci(295, 168, 13, OR, NV) +
    tx(235, 202, 'light', 12, NV, 'middle') + tx(295, 202, 'heavy', 12, NV, 'middle') + tx(265, 229, 'same time period', 12, GR, 'middle', 1));

  var T5 = S(360, 260, 'Units of time: 60 seconds make a minute, 60 minutes make an hour, and how to write the symbols', BG,
    tx(180, 26, 'Units of time', 15, NV, 'middle', 1) +
    rc(20, 50, 76, 50, '#fff', NV) + rc(142, 50, 76, 50, '#fff', NV) + rc(264, 50, 76, 50, '#fff', NV) +
    tx(58, 72, '1 s', 14, OR, 'middle', 1) + tx(58, 90, 'second', 12, NV, 'middle') +
    tx(180, 72, '1 min', 14, OR, 'middle', 1) + tx(180, 90, '= 60 s', 12, NV, 'middle') +
    tx(302, 72, '1 h', 14, OR, 'middle', 1) + tx(302, 90, '= 60 min', 12, NV, 'middle') +
    tx(119, 68, '× 60', 12, NV, 'middle', 1) + ar(101, 80, 138, 80, OR, 2) + tx(241, 68, '× 60', 12, NV, 'middle', 1) + ar(223, 80, 260, 80, OR, 2) +
    tx(20, 128, 'Write it right', 13, NV, 'start', 1) +
    tx(20, 150, '✔  5 s      20 min      2 h', 13, GR, 'start', 1) + tx(20, 172, '✘  5 sec    20 mins    2 hrs    5s', 13, RD, 'start', 1) +
    tx(20, 202, 'Tiny times', 13, NV, 'start', 1) + tx(20, 222, '1 millisecond = 1/1000 of a second', 12) + tx(20, 242, '1 microsecond = 1/1 000 000 of a second', 12));

  var T6 = S(360, 260, 'Two runners on a straight track: in the same time the one who covers more distance is faster', BG2,
    tx(180, 26, 'Who is faster?', 15, NV, 'middle', 1) +
    rc(20, 44, 320, 100, '#f3c9a5', NV, 8) + ln(20, 94, 340, 94, '#fff', 2, '8 6') + ln(40, 44, 40, 144, '#fff', 3) + ln(320, 44, 320, 144, '#fff', 3) +
    ar(44, 69, 236, 69, NV, 2) + ci(250, 69, 10, OR, NV) + tx(266, 73, 'Asha', 12, NV, 'start', 1) +
    ar(44, 119, 166, 119, NV, 2) + ci(180, 119, 10, SK, NV) + tx(196, 123, 'Ravi', 12, NV, 'start', 1) +
    tx(40, 162, 'Start', 12, NV, 'middle') + tx(340, 162, 'Finish (100 m)', 12, NV, 'end') +
    tx(180, 186, 'Same time, more distance = faster', 12.5, GR, 'middle', 1) +
    rc(40, 200, 280, 48, '#fff', OR) + tx(180, 221, 'Speed = distance ÷ time', 14, NV, 'middle', 1) + tx(180, 239, 'units: m/s or km/h', 12, NV, 'middle'));

  var T7 = S(360, 260, 'Three forms of the speed formula, with a speedometer and an odometer', BG,
    tx(180, 24, 'Speed, distance and time', 15, NV, 'middle', 1) +
    rc(14, 40, 190, 40, '#fff', OR) + tx(109, 65, 'Speed = Distance ÷ Time', 12, NV, 'middle', 1) +
    rc(14, 90, 190, 40, '#fff', GR) + tx(109, 115, 'Distance = Speed × Time', 12, NV, 'middle', 1) +
    rc(14, 140, 190, 40, '#fff', SK) + tx(109, 165, 'Time = Distance ÷ Speed', 12, NV, 'middle', 1) +
    tx(280, 50, 'Speedometer: speed', 12, NV, 'middle') +
    '<path d="M224 124 A56 56 0 0 1 336 124 Z" fill="#fff" stroke="' + NV + '" stroke-width="2.5"/>' +
    tx(232, 120, '0', 12) + tx(280, 86, '60', 12, NV, 'middle') + tx(329, 120, '120', 12, NV, 'end') +
    ln(280, 122, 306, 96, OR, 3) + ci(280, 122, 4, NV) + tx(280, 142, 'km/h', 12, NV, 'middle', 1) +
    rc(238, 154, 84, 24, '#222', '', 4) + tx(280, 171, '45 280 km', 12, '#fff', 'middle', 1) + tx(280, 196, 'Odometer: distance', 12, NV, 'middle') +
    rc(14, 216, 332, 32, '#fff', '#dfe6f5') + tx(180, 237, 'Average speed = total distance ÷ total time', 12, NV, 'middle', 1));

  var T8 = (function () {
    var b = tx(180, 24, 'Uniform or non-uniform?', 15, NV, 'middle', 1) + tx(20, 52, 'Uniform: equal gaps in equal times', 12, GR, 'start', 1) + ln(20, 74, 340, 74, '#9aa7c7', 2), i, x;
    for (i = 0; i < 7; i++) b += ci(30 + 50 * i, 74, 5, GR);
    b += tx(20, 108, 'Non-uniform: unequal gaps in equal times', 12, RD, 'start', 1) + ln(20, 130, 340, 130, '#9aa7c7', 2);
    x = [30, 50, 85, 135, 200, 280, 330]; for (i = 0; i < 7; i++) b += ci(x[i], 130, 5, RD);
    b += tx(180, 166, 'A train between two stations', 12, NV, 'middle', 1) + ln(30, 202, 110, 202, RD, 4) + ln(110, 202, 250, 202, GR, 4) + ln(250, 202, 330, 202, RD, 4);
    x = [[30, 'A'], [110, 'B'], [250, 'C'], [330, 'D']]; for (i = 0; i < 4; i++) b += ln(x[i][0], 195, x[i][0], 209, NV, 2) + tx(x[i][0], 190, x[i][1], 12, NV, 'middle', 1);
    b += tx(70, 226, 'speeds up', 12, NV, 'middle') + tx(180, 226, 'constant speed', 12, NV, 'middle') + tx(290, 226, 'slows down', 12, NV, 'middle') +
      tx(70, 244, 'non-uniform', 12, RD, 'middle', 1) + tx(180, 244, 'uniform', 12, GR, 'middle', 1) + tx(290, 244, 'non-uniform', 12, RD, 'middle', 1);
    return S(360, 260, 'Dots at equal time gaps: equal spacing means uniform motion, unequal spacing means non-uniform motion; a train speeds up, moves steadily, then slows down', BG, b);
  })();

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = (function () {
    var N = [
      ['Sundial', ['shadow of the Sun', 'ancient times'], SK],
      ['Water clock', ['water flows or a bowl sinks', 'Ghatika-yantra in India'], GR],
      ['Mechanical clocks', ['weights, gears, springs', 'from the 14th century'], YL],
      ['Pendulum clock', ['Huygens, 1656', 'error: about 10 s a day'], OR],
      ['Quartz clock', ['a crystal vibrates fast', 'wall clocks, watches'], SK],
      ['Atomic clock', ['atoms vibrate', 'loses only 1 s in', 'millions of years'], GR]
    ];
    var IC = [
      '<polygon points="-14,12 -14,-14 12,12" fill="#fff" stroke="' + NV + '" stroke-width="2"/>' + ln(-14, 12, 18, 12, NV, 3),
      '<path d="M0 -16 q-13 18 0 28 q13 -10 0 -28z" fill="' + SK + '" stroke="' + NV + '" stroke-width="2"/>',
      '<circle r="13" fill="#fff" stroke="' + NV + '" stroke-width="6" stroke-dasharray="5 5"/><circle r="4" fill="' + NV + '"/>',
      ln(0, -16, 9, 10, NV, 2) + ci(9, 12, 6, OR, NV) + ln(-10, -16, 10, -16, NV, 3),
      '<polygon points="0,-17 11,-5 0,17 -11,-5" fill="#fff" stroke="' + NV + '" stroke-width="2"/>' + ln(-11, -5, 11, -5, NV, 1.5),
      '<ellipse rx="17" ry="7" fill="none" stroke="' + NV + '" stroke-width="2"/><ellipse rx="17" ry="7" fill="none" stroke="' + NV + '" stroke-width="2" transform="rotate(60)"/><ellipse rx="17" ry="7" fill="none" stroke="' + NV + '" stroke-width="2" transform="rotate(120)"/><circle r="4" fill="' + OR + '"/>'
    ];
    var b = tx(400, 46, 'Keeping time through the ages', 24, NV, 'middle', 1) + ar(50, 250, 762, 250, NV, 4), i, x, up, j;
    for (i = 0; i < 6; i++) {
      x = 120 + 112 * i; up = i % 2 === 0;
      b += ln(x, up ? 205 : 250, x, up ? 250 : 288, N[i][2], 3) + ci(x, 250, 15, N[i][2], NV) + tx(x, 255.5, i + 1, 16, NV, 'middle', 1) +
        ci(x, up ? 100 : 430, 30, '#fff', N[i][2]) + '<g transform="translate(' + x + ',' + (up ? 100 : 430) + ')">' + IC[i] + '</g>' +
        tx(x, up ? 152 : 310, N[i][0], 17, NV, 'middle', 1);
      for (j = 0; j < N[i][1].length; j++) b += tx(x, (up ? 174 : 332) + 20 * j, N[i][1][j], 15, '#33415f', 'middle');
    }
    b += rc(110, 474, 580, 36, '#fff', OR, 18) + tx(400, 498, 'Every clock counts something that repeats steadily.', 16, NV, 'middle', 1);
    return S(800, 520, 'Timeline of timekeeping: sundial, water clock, mechanical clocks, pendulum clock of 1656, quartz clock and atomic clock', BG2, b);
  })();

  var P2 = S(800, 520, 'One oscillation of a pendulum from O to A to O to B to O, and how to find the time period by timing ten oscillations', BG,
    tx(400, 46, 'One oscillation and the time period', 24, NV, 'middle', 1) +
    rc(20, 70, 440, 432, '#fff', '#dfe6f5', 14) + rc(480, 70, 300, 432, '#fff', '#dfe6f5', 14) +
    rc(160, 98, 160, 12, NV, '', 3) + tx(330, 109, 'rigid support', 15) +
    '<path d="M146.4 341.8 A250 250 0 0 0 333.6 341.8" fill="none" stroke="' + OR + '" stroke-width="2" stroke-dasharray="6 5"/>' +
    ln(240, 110, 146.4, 341.8, SK, 2, '7 5') + ln(240, 110, 333.6, 341.8, SK, 2, '7 5') + ci(146.4, 341.8, 16, '#b9d6f2', SK) + ci(333.6, 341.8, 16, '#b9d6f2', SK) +
    ln(240, 110, 240, 360, NV, 3) + ci(240, 360, 16, OR, NV) +
    ln(243, 195, 290, 195, NV, 1.5) + tx(294, 200, 'thread', 15) + ln(254, 368, 292, 388, NV, 1.5) + tx(296, 396, 'bob', 15) +
    tx(122, 348, 'B', 18, NV, 'end', 1) + tx(358, 348, 'A', 18, NV, 'start', 1) + tx(240, 400, 'O', 18, NV, 'middle', 1) +
    tx(90, 380, 'extreme', 15, NV, 'middle') + tx(396, 380, 'extreme', 15, NV, 'middle') + tx(190, 400, 'mean', 15, NV, 'end') +
    tx(240, 446, 'O → A → O → B → O = 1 oscillation', 17, OR, 'middle', 1) + tx(240, 474, 'A → B → A is also 1 oscillation', 15, NV, 'middle') +
    tx(630, 106, 'Find the time period', 18, NV, 'middle', 1) +
    tx(498, 142, '1  Let the bob swing gently.', 15) + tx(498, 170, '2  Time 10 oscillations.', 15) + tx(498, 198, '3  Divide that time by 10.', 15) +
    rc(496, 216, 268, 72, BG2, OR) + tx(630, 244, '10 oscillations take 20 s', 15, NV, 'middle') + tx(630, 272, 'Time period = 20 ÷ 10 = 2 s', 16, OR, 'middle', 1) +
    tx(630, 326, 'Longer thread', 17, GR, 'middle', 1) + tx(630, 348, 'longer time period', 15, NV, 'middle') +
    tx(630, 390, 'Heavier bob', 17, RD, 'middle', 1) + tx(630, 412, 'same time period', 15, NV, 'middle') +
    tx(630, 462, '(a 100 cm pendulum: about 2 s)', 15, '#33415f', 'middle'));

  var P3 = (function () {
    var b = tx(400, 46, 'Speed: distance covered in unit time', 24, NV, 'middle', 1) +
      rc(20, 70, 370, 200, '#fff', '#dfe6f5', 14) + tx(205, 108, 'Speed = total distance ÷ total time', 17, OR, 'middle', 1) +
      tx(205, 142, 'Distance = speed × time', 16, NV, 'middle') + tx(205, 170, 'Time = distance ÷ speed', 16, NV, 'middle') +
      ln(50, 188, 360, 188, '#dfe6f5', 2) + tx(205, 216, 'SI unit: metre/second (m/s)', 16, GR, 'middle', 1) + tx(205, 244, 'also: kilometre/hour (km/h)', 16, GR, 'middle', 1) +
      rc(410, 70, 370, 200, '#fff', '#dfe6f5', 14) + tx(595, 104, 'Worked example', 17, NV, 'middle', 1) +
      tx(595, 134, 'Swati cycles 3.6 km in 15 min.', 15, NV, 'middle') + tx(595, 162, '3.6 km = 3600 m', 15, NV, 'middle') + tx(595, 186, '15 min = 900 s', 15, NV, 'middle') +
      tx(595, 214, 'Speed = 3600 m ÷ 900 s', 15, NV, 'middle') + tx(595, 248, '= 4 m/s', 20, OR, 'middle', 1) +
      rc(20, 290, 760, 212, '#fff', '#dfe6f5', 14) + tx(400, 324, 'The same speed in m/s and in km/h', 18, NV, 'middle', 1), i,
      c = ['5 m/s = 18 km/h', '10 m/s = 36 km/h', '20 m/s = 72 km/h', '25 m/s = 90 km/h'];
    for (i = 0; i < 4; i++) b += rc(35 + 185 * i, 344, 170, 46, BG, i % 2 ? SK : OR, 23) + tx(120 + 185 * i, 373, c[i], 16, NV, 'middle', 1);
    b += tx(215, 428, '1 km/h = 1000 m ÷ 3600 s', 16, NV, 'middle') + ar(372, 422, 428, 422) + tx(590, 428, 'so 1 m/s = 3.6 km/h', 16, GR, 'middle', 1) +
      tx(400, 474, 'A horse at 18 m/s (about 65 km/h) is slower than a train at 72 km/h.', 15, '#33415f', 'middle');
    return S(800, 520, 'Speed formula in three forms, units m/s and km/h, a worked example giving 4 m/s, and conversions between m/s and km/h', BG2, b);
  })();

  var P4 = (function () {
    var X = [0, 20, 40, 60, 80, 100, 120], Y = [0, 20, 35, 50, 75, 95, 120], i, x;
    var b = tx(400, 46, 'Two trains, 10:00 AM to 11:00 AM', 24, NV, 'middle', 1) +
      tx(40, 104, 'Train X', 18, GR, 'start', 1) + tx(130, 104, 'equal distances every 10 min → uniform motion', 16, NV) + ln(100, 150, 700, 150, '#9aa7c7', 4) +
      tx(40, 254, 'Train Y', 18, RD, 'start', 1) + tx(130, 254, 'unequal distances every 10 min → non-uniform motion', 16, NV) + ln(100, 300, 700, 300, '#9aa7c7', 4) +
      tx(726, 183, 'km', 15) + tx(726, 333, 'km', 15);
    for (i = 0; i < 7; i++) {
      x = 100 + 5 * X[i]; b += ci(x, 150, 9, GR, NV) + tx(x, 183, X[i], 15, NV, 'middle');
      if (i) b += tx(x - 50, 134, '20 km', 15, GR, 'middle', 1);
      x = 100 + 5 * Y[i]; b += ci(x, 300, 9, RD, NV) + tx(x, 333, Y[i], 15, NV, 'middle');
      if (i) b += tx(100 + 2.5 * (Y[i] + Y[i - 1]), 284, (Y[i] - Y[i - 1]) + ' km', 15, RD, 'middle', 1);
    }
    b += rc(30, 372, 740, 130, '#fff', '#dfe6f5', 14) + tx(400, 406, 'Each dot shows where the train is after another 10 minutes.', 16, NV, 'middle') +
      tx(400, 438, 'Both trains cover 120 km in 1 h: average speed 120 km/h for both.', 16, NV, 'middle', 1) +
      tx(400, 472, 'Only Train X keeps the same speed all the way.', 16, OR, 'middle', 1);
    return S(800, 520, 'Positions of Train X and Train Y every ten minutes: Train X covers 20 km each time, Train Y covers 20, 15, 15, 25, 20 and 25 km', BG, b);
  })();

  var P5 = (function () {
    var R = [
      ['hour (h)', '1 h = 60 min', 'a train journey between cities', SK],
      ['minute (min)', '1 min = 60 s', 'a short walk to the corner shop', GR],
      ['second (s)', 'the SI unit of time', 'one tick of a wall clock', OR],
      ['millisecond', '1/1000 of a second', 'photo finish in a race, ECG', YL],
      ['microsecond', '1/1 000 000 of a second', 'signals inside phones, computers', RD]
    ], i, y, b = tx(400, 46, 'From hours to microseconds', 24, NV, 'middle', 1);
    for (i = 0; i < 5; i++) {
      y = 76 + 66 * i;
      b += rc(20, y, 760, 56, '#fff', '#dfe6f5', 12) + rc(20, y, 12, 56, R[i][3], '', 4) + tx(48, y + 35, R[i][0], 18, NV, 'start', 1) + tx(220, y + 35, R[i][1], 16, NV) + tx(470, y + 35, R[i][2], 15, '#33415f');
    }
    b += rc(20, 414, 760, 90, BG, OR, 14) + tx(44, 446, 'Write units correctly: small letters, no “s” for plural, a space after the number', 15, NV, 'start', 1) +
      tx(44, 482, '✔  10 s     15 min     2 h', 17, GR, 'start', 1) + tx(400, 482, '✘  10 sec     15 mins     2 hrs     10s', 17, RD, 'start', 1);
    return S(800, 520, 'Units of time from hour to microsecond with everyday examples, and the correct way to write unit symbols', BG2, b);
  })();

  /* ---------- labs ---------- */
  var LAB_PEND = {
    id: 'pendulum', icon: '🧵', title: 'Pendulum lab',
    desc: 'A model pendulum. Change the thread length and the bob mass, time 10 oscillations, and find what really changes the time period.',
    html: function () {
      return '<div class="oc-ctl"><label>Thread length: <b data-o="len">100</b> cm</label><input type="range" min="20" max="200" step="10" value="100" data-i="len" aria-label="Thread length in cm" style="flex:1;min-width:160px"></div>' +
        '<div class="oc-ctl"><label>Bob mass</label><button type="button" class="s7-btn" data-m="50">50 g</button><button type="button" class="s7-btn on" data-m="100">100 g</button><button type="button" class="s7-btn" data-m="200">200 g</button><button type="button" class="s7-btn" data-m="400">400 g</button></div>' +
        '<div class="oc-ctl" data-predrow style="display:none"><label>Predict: compared with your last run, 10 oscillations will take</label><button type="button" class="s7-chipx" data-p="more">more time</button><button type="button" class="s7-chipx" data-p="same">the same time</button><button type="button" class="s7-chipx" data-p="less">less time</button></div>' +
        '<svg viewBox="0 0 360 290" style="width:100%;max-width:560px;display:block;margin:8px auto;background:#f4f7ff;border-radius:14px" role="img" aria-label="Swinging pendulum">' +
        '<rect x="110" y="14" width="140" height="10" rx="3" fill="#0E3A8A"/><line x1="180" y1="24" x2="180" y2="284" stroke="#c9d3ea" stroke-width="1.5" stroke-dasharray="4 5"/>' +
        '<line data-thread x1="180" y1="24" x2="180" y2="129" stroke="#0E3A8A" stroke-width="2.5"/><circle data-bob cx="180" cy="129" r="13" fill="#FF6B0A" stroke="#0E3A8A" stroke-width="2"/>' +
        '<text x="14" y="34" font-size="13" fill="#0E3A8A" font-weight="700">Stopwatch</text><text data-sw x="14" y="58" font-size="22" fill="#FF6B0A" font-weight="700">0.0 s</text>' +
        '<text x="346" y="34" font-size="13" fill="#0E3A8A" font-weight="700" text-anchor="end">Oscillations</text><text data-cnt x="346" y="58" font-size="22" fill="#1F8B5C" font-weight="700" text-anchor="end">0 / 10</text></svg>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn on" data-b="go">▶ Release the bob</button><button type="button" class="s7-btn" data-b="clear">Clear my table</button></div>' +
        '<div class="oc-note" data-msg role="status">Set a length and a mass, then release the bob. The stopwatch stops by itself after 10 oscillations.</div>' +
        '<div data-tab></div><p class="oc-small">In this model the bob is pulled only a little to one side, as in the textbook activity.</p>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, L = 100, M = 100, running = false, runs = [], pred = null, A = 0.26;
      var thread = q('[data-thread]'), bob = q('[data-bob]'), sw = q('[data-sw]'), cnt = q('[data-cnt]'), msg = q('[data-msg]'), tab = q('[data-tab]'), slider = q('[data-i="len"]'), predrow = q('[data-predrow]');
      function draw(th) {
        var len = 30 + L * 1.05, x = 180 + len * Math.sin(th), y = 24 + len * Math.cos(th);
        thread.setAttribute('x2', x.toFixed(1)); thread.setAttribute('y2', y.toFixed(1));
        bob.setAttribute('cx', x.toFixed(1)); bob.setAttribute('cy', y.toFixed(1)); bob.setAttribute('r', (7 + Math.sqrt(M) * 0.6).toFixed(1));
      }
      function setPred(p) { pred = p; [].forEach.call(root.querySelectorAll('[data-p]'), function (b) { b.className = 's7-chipx' + (b.getAttribute('data-p') === p ? ' sel' : ''); }); }
      function table() {
        if (!runs.length) { tab.innerHTML = ''; predrow.style.display = 'none'; return; }
        predrow.style.display = '';
        tab.innerHTML = '<table style="width:100%;max-width:560px;border-collapse:collapse;margin-top:10px;font-size:14px"><tr style="background:#eef2fb"><th style="padding:6px;text-align:left">Run</th><th>Length</th><th>Mass</th><th>10 oscillations</th><th>Time period</th></tr>' +
          runs.map(function (r, i) { return '<tr style="border-top:1px solid #dfe6f5;text-align:center"><td style="padding:6px;text-align:left">' + (i + 1) + '</td><td>' + r.L + ' cm</td><td>' + r.M + ' g</td><td>' + r.t.toFixed(1) + ' s</td><td><b>' + (r.t / 10).toFixed(2) + ' s</b></td></tr>'; }).join('') + '</table>';
      }
      function finish(t10) {
        running = false; slider.disabled = false;
        var prev = runs[runs.length - 1], r = { L: L, M: M, t: Math.round(t10 * 10) / 10 }, h = 'Time for 10 oscillations: <b>' + r.t.toFixed(1) + ' s</b>. Time period = ' + r.t.toFixed(1) + ' ÷ 10 = <b>' + (r.t / 10).toFixed(2) + ' s</b>. ', ok = true;
        if (prev) {
          var act = r.t > prev.t ? 'more' : r.t < prev.t ? 'less' : 'same';
          if (prev.L === L && prev.M !== M) h += 'You changed only the mass, and the time period did not change. ';
          else if (prev.L !== L) h += 'The thread is now ' + (L > prev.L ? 'longer, so each oscillation takes more time. ' : 'shorter, so each oscillation takes less time. ');
          else h += 'Nothing was changed, so the time period is the same as before. ';
          if (pred) { ok = pred === act; h += ok ? 'Your prediction was right.' : 'Your prediction did not match. Look at the table and try another change.'; }
          else h += 'Next time, tap a prediction before you release the bob.';
        } else h += 'Now change <b>only the mass</b> or <b>only the length</b>, predict, and run again.';
        runs.push(r); if (runs.length > 8) runs.shift();
        msg.className = ok ? 'oc-good' : 'oc-alert'; msg.innerHTML = h; setPred(null); table();
      }
      function go() {
        if (running) return;
        running = true; slider.disabled = true; msg.className = 'oc-note'; msg.innerHTML = 'Counting oscillations. One oscillation is one full to-and-fro swing.';
        var T = 2 * Math.PI * Math.sqrt(L / 100 / 9.8), t0 = Date.now();
        (function step() {
          if (!document.body.contains(root)) return;
          var t = (Date.now() - t0) / 1000, n = Math.floor(t / T);
          if (n >= 10) { draw(A); sw.textContent = (10 * T).toFixed(1) + ' s'; cnt.textContent = '10 / 10'; return finish(10 * T); }
          draw(A * Math.cos(2 * Math.PI * t / T)); sw.textContent = t.toFixed(1) + ' s'; cnt.textContent = n + ' / 10';
          requestAnimationFrame(step);
        })();
      }
      root.addEventListener('input', function (e) {
        if (e.target !== slider || running) return;
        L = +slider.value; q('[data-o="len"]').textContent = L; draw(A);
      });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-m],[data-p],[data-b]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-p')) return setPred(b.getAttribute('data-p'));
        if (running) return;
        if (b.hasAttribute('data-m')) { M = +b.getAttribute('data-m'); [].forEach.call(root.querySelectorAll('[data-m]'), function (x) { x.className = 's7-btn' + (x === b ? ' on' : ''); }); return draw(A); }
        if (b.getAttribute('data-b') === 'go') return go();
        runs = []; setPred(null); table(); sw.textContent = '0.0 s'; cnt.textContent = '0 / 10'; msg.className = 'oc-note'; msg.innerHTML = 'Table cleared. Set a length and a mass, then release the bob.';
      });
      draw(A);
    }
  };

  var LAB_RACE = {
    id: 'race', icon: '🏁', title: 'Speed race',
    desc: 'Set a distance and a time for each rider, predict who is faster, then run the race. Speeds appear in m/s and km/h.',
    html: function () {
      function row(n, col, k, d, t) {
        return '<div class="oc-ctl"><label><span style="color:' + col + '">●</span> ' + n + ': <b data-o="d' + k + '">' + d + '</b> m in <b data-o="t' + k + '">' + t + '</b> s</label>' +
          '<input type="range" min="50" max="500" step="10" value="' + d + '" data-i="d' + k + '" aria-label="' + n + ' distance in metres" style="flex:1;min-width:120px">' +
          '<input type="range" min="10" max="100" step="5" value="' + t + '" data-i="t' + k + '" aria-label="' + n + ' time in seconds" style="flex:1;min-width:120px"></div>';
      }
      return row('Asha', '#FF6B0A', 'a', 200, 40) + row('Ravi', '#5AA9E6', 'b', 300, 75) +
        '<p class="oc-small">For each rider: first slider = distance, second slider = time taken.</p>' +
        '<div class="oc-ctl"><label>Predict: who is faster?</label><button type="button" class="s7-chipx" data-p="A">Asha</button><button type="button" class="s7-chipx" data-p="B">Ravi</button><button type="button" class="s7-chipx" data-p="S">Same speed</button></div>' +
        '<svg viewBox="0 0 560 130" style="width:100%;max-width:560px;display:block;margin:8px auto;background:#f3c9a5;border-radius:14px" role="img" aria-label="Race track">' +
        '<line x1="0" y1="65" x2="560" y2="65" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/><line x1="40" y1="0" x2="40" y2="130" stroke="#fff" stroke-width="3"/>' +
        '<text x="46" y="16" font-size="12" fill="#0E3A8A" font-weight="700">Start</text><text x="554" y="16" font-size="12" fill="#0E3A8A" text-anchor="end">both ride for the same time</text>' +
        '<circle data-ra cx="40" cy="38" r="12" fill="#FF6B0A" stroke="#0E3A8A" stroke-width="2"/><circle data-rb cx="40" cy="96" r="12" fill="#5AA9E6" stroke="#0E3A8A" stroke-width="2"/></svg>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn on" data-b="go">🏁 Run the race</button><button type="button" class="s7-btn" data-b="rnd">🎲 New numbers</button></div>' +
        '<div class="oc-note" data-res role="status">Do the division in your head or notebook: speed = distance ÷ time. Then predict and run.</div><div data-conv></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, K = ['da', 'ta', 'db', 'tb'], pred = null, racing = false, done = false;
      var ra = q('[data-ra]'), rb = q('[data-rb]'), res = q('[data-res]'), conv = q('[data-conv]');
      function v(k) { return +q('[data-i="' + k + '"]').value; }
      function r2(x) { return Math.round(x * 100) / 100; }
      function fm(x) { var r = r2(x); return (Math.abs(r - x) > 1e-9 ? 'about ' : '') + r; }
      function place(a, b) { ra.setAttribute('cx', (40 + a).toFixed(1)); rb.setAttribute('cx', (40 + b).toFixed(1)); }
      function setPred(p) { pred = p; [].forEach.call(root.querySelectorAll('[data-p]'), function (b) { b.className = 's7-chipx' + (b.getAttribute('data-p') === p ? ' sel' : ''); }); }
      function fresh() {
        K.forEach(function (k) { q('[data-o="' + k + '"]').textContent = v(k); });
        place(0, 0); done = false; conv.innerHTML = ''; res.className = 'oc-note'; res.innerHTML = 'Work out each speed (distance ÷ time), predict who is faster, then run the race.';
      }
      function lock(on) { K.forEach(function (k) { q('[data-i="' + k + '"]').disabled = on; }); }
      function show() {
        var va = v('da') / v('ta'), vb = v('db') / v('tb'), win = Math.abs(va - vb) < 1e-9 ? 'S' : va > vb ? 'A' : 'B', ok = pred === win, cv = win === 'B' ? vb : va, nm = win === 'B' ? 'Ravi' : 'Asha';
        res.className = ok ? 'oc-good' : 'oc-alert';
        res.innerHTML = '<b>' + (ok ? '✅ Good prediction. ' : '❌ Not this time. ') + '</b>' + (win === 'S' ? 'Both have the same speed.' : nm + ' is faster: more distance in each second.') +
          '<br>Asha: ' + v('da') + ' m ÷ ' + v('ta') + ' s = <b>' + fm(va) + ' m/s</b> = ' + fm(va * 3.6) + ' km/h' +
          '<br>Ravi: ' + v('db') + ' m ÷ ' + v('tb') + ' s = <b>' + fm(vb) + ' m/s</b> = ' + fm(vb * 3.6) + ' km/h';
        var o = shuf([[r2(cv * 3.6), 1], [r2(cv / 3.6), 0], [r2(cv * 60), 0]]);
        conv.innerHTML = '<div class="oc-ctl"><label>Unit challenge: ' + nm + ' moves at ' + r2(cv) + ' m/s. How many km/h is that?</label>' + o.map(function (x) { return '<button type="button" class="s7-chipx" data-c="' + x[1] + '">' + x[0] + ' km/h</button>'; }).join('') + '</div><div data-cm></div>';
        done = true;
      }
      function go() {
        if (racing) return;
        if (!pred) { res.className = 'oc-alert'; res.innerHTML = 'Predict first: tap the rider you think is faster.'; return; }
        var va = v('da') / v('ta'), vb = v('db') / v('tb'), mx = Math.max(va, vb), t0 = Date.now();
        racing = true; lock(true); conv.innerHTML = '';
        (function step() {
          if (!document.body.contains(root)) return;
          var f = Math.min(1, (Date.now() - t0) / 3000); place(490 * f * va / mx, 490 * f * vb / mx);
          if (f < 1) return requestAnimationFrame(step);
          racing = false; lock(false); show();
        })();
      }
      root.addEventListener('input', function (e) { if (e.target.hasAttribute && e.target.hasAttribute('data-i') && !racing) { setPred(null); fresh(); } });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-p],[data-b],[data-c]'); if (!b || !root.contains(b) || racing) return;
        if (b.hasAttribute('data-p')) { if (done) fresh(); return setPred(b.getAttribute('data-p')); }
        if (b.hasAttribute('data-c')) {
          var m = q('[data-cm]'), ok = b.getAttribute('data-c') === '1';
          [].forEach.call(conv.querySelectorAll('[data-c]'), function (x) { x.className = 's7-chipx' + (x.getAttribute('data-c') === '1' ? ' ok' : x === b ? ' no' : ''); x.disabled = true; });
          m.className = ok ? 'oc-good' : 'oc-alert';
          m.innerHTML = (ok ? '✅ Right. ' : '❌ Not quite. ') + '1 m/s means 3600 m in one hour, which is 3.6 km. So multiply m/s by 3.6 to get km/h.';
          return;
        }
        if (b.getAttribute('data-b') === 'go') return go();
        q('[data-i="da"]').value = 10 * (5 + Math.floor(Math.random() * 46)); q('[data-i="db"]').value = 10 * (5 + Math.floor(Math.random() * 46));
        q('[data-i="ta"]').value = 5 * (2 + Math.floor(Math.random() * 19)); q('[data-i="tb"]').value = 5 * (2 + Math.floor(Math.random() * 19));
        setPred(null); fresh();
      });
      fresh();
    }
  };

  var LAB_DOTS = {
    id: 'dots', icon: '🚗', title: 'Uniform or not?',
    desc: 'A model car drops one dot every second. Watch the gaps between the dots and decide: uniform or non-uniform motion?',
    html: function () {
      return '<p class="oc-small" data-stat>Car 1 of 6 · Score 0</p>' +
        '<svg viewBox="0 0 560 130" style="width:100%;max-width:560px;display:block;margin:8px auto;background:#f4f7ff;border-radius:14px" role="img" aria-label="A car on a straight road leaving dots">' +
        '<line x1="20" y1="96" x2="540" y2="96" stroke="#9aa7c7" stroke-width="3"/><g data-dots></g><g data-lab></g>' +
        '<g data-car transform="translate(40,0)"><rect x="-10" y="50" width="24" height="14" rx="4" fill="#5AA9E6" stroke="#0E3A8A" stroke-width="2"/><rect x="-24" y="62" width="48" height="16" rx="5" fill="#0E3A8A"/><circle cx="-13" cy="80" r="6" fill="#333"/><circle cx="13" cy="80" r="6" fill="#333"/></g>' +
        '<text x="280" y="22" font-size="12" fill="#0E3A8A" text-anchor="middle">one dot every second, straight road</text></svg>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-ans="u">Uniform motion</button><button type="button" class="s7-btn" data-ans="n">Non-uniform motion</button><button type="button" class="s7-btn on" data-next style="display:none">Next car →</button></div>' +
        '<div class="oc-note" data-msg role="status"></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); };
      var U = [[50, 50, 50, 50, 50, 50], [65, 65, 65, 65, 65, 65], [75, 75, 75, 75, 75, 75], [40, 40, 40, 40, 40, 40]];
      var N = [[20, 35, 50, 65, 80, 95], [95, 80, 65, 50, 35, 20], [60, 30, 75, 45, 90, 40], [55, 55, 75, 55, 55, 75], [70, 70, 70, 50, 30, 20]];
      var car = q('[data-car]'), dots = q('[data-dots]'), lab = q('[data-lab]'), msg = q('[data-msg]'), stat = q('[data-stat]'), next = q('[data-next]');
      var list, i, score, runId = 0, ready, answered, xs;
      function dot(x) { return '<circle cx="' + x + '" cy="96" r="6" fill="#FF6B0A" stroke="#0E3A8A" stroke-width="1.5"/>'; }
      function status() { stat.textContent = 'Car ' + (i + 1) + ' of ' + list.length + ' · Score ' + score; }
      function round() {
        var id = ++runId, g = list[i].g, k, t0 = Date.now();
        xs = [40]; for (k = 0; k < g.length; k++) xs.push(xs[k] + g[k]);
        ready = false; answered = false; lab.innerHTML = ''; dots.innerHTML = dot(40); next.style.display = 'none'; status();
        msg.className = 'oc-note'; msg.innerHTML = 'Watch the car. Are the gaps between the dots equal?';
        (function step() {
          if (id !== runId || !document.body.contains(root)) return;
          var t = (Date.now() - t0) / 600, n = Math.floor(t), h = '';
          if (n >= g.length) { n = g.length; t = n; }
          for (k = 0; k <= n; k++) h += dot(xs[k]);
          dots.innerHTML = h; car.setAttribute('transform', 'translate(' + (n >= g.length ? xs[n] : xs[n] + (t - n) * g[n]).toFixed(1) + ',0)');
          if (n >= g.length) { ready = true; msg.innerHTML = 'The car has stopped dropping dots. Choose your answer.'; return; }
          requestAnimationFrame(step);
        })();
      }
      function newGame() {
        var u = shuf(U).slice(0, 3).map(function (g) { return { g: g, u: true }; }), n = shuf(N).slice(0, 3).map(function (g) { return { g: g, u: false }; });
        list = shuf(u.concat(n)); i = 0; score = 0; round();
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ans],[data-next]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-next')) { if (i >= list.length - 1) return newGame(); i++; return round(); }
        if (answered) return;
        if (!ready) { msg.innerHTML = 'Wait for the car to finish, then answer.'; return; }
        answered = true;
        var it = list[i], ok = (b.getAttribute('data-ans') === 'u') === it.u, h = '', k, last = i >= list.length - 1;
        if (ok) score++;
        for (k = 0; k < it.g.length; k++) h += '<text x="' + (xs[k] + it.g[k] / 2) + '" y="118" font-size="12" fill="#0E3A8A" text-anchor="middle" font-weight="700">' + (it.g[k] / 5) + '</text>';
        lab.innerHTML = h; status();
        msg.className = ok ? 'oc-good' : 'oc-alert';
        msg.innerHTML = '<b>' + (ok ? '✅ Correct. ' : '❌ Not quite. ') + '</b>Distances covered each second (in metres): ' + it.g.map(function (x) { return x / 5; }).join(', ') + '. ' +
          (it.u ? 'Equal distances in equal times, so this is <b>uniform</b> linear motion at ' + (it.g[0] / 5) + ' m/s.' : 'The distances are not all equal, so the speed keeps changing: <b>non-uniform</b> linear motion.') +
          (last ? '<br><b>Final score: ' + score + ' / ' + list.length + '.</b> ' + (score === list.length ? 'Sharp eyes.' : 'Play again to beat it.') : '');
        next.textContent = last ? '🔁 Play again' : 'Next car →'; next.style.display = '';
      });
      newGame();
    }
  };

  var LAB_LINE = {
    id: 'timeline', icon: '⏳', title: 'Clock timeline',
    desc: 'Put six timekeeping devices in order, from the oldest to the newest. Tap a card to place it; tap it again to take it back.',
    html: function () {
      return '<div class="oc-ctl"><label>Devices (tap in order, oldest first)</label></div><div class="s7-drop" data-pool></div>' +
        '<div class="oc-ctl" style="margin-top:10px"><label>Your timeline: oldest → newest</label></div><div class="s7-drop" data-line></div>' +
        '<div class="oc-ctl" style="margin-top:10px"><button type="button" class="s7-btn on" data-b="check">Check my order</button><button type="button" class="s7-btn" data-b="reset">🔁 Shuffle and restart</button></div>' +
        '<div class="oc-note" data-msg role="status">Clue: older clocks used shadows and water. Newer ones use faster and faster vibrations.</div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); };
      var IT = [['☀️ Sundial: reads the Sun’s shadow', 'ancient times'], ['🥣 Ghatika-yantra: sinking bowl', 'first mentioned by Aryabhata, about 1500 years ago'], ['⚙️ Clocks run by weights and gears', 'from the 14th century'],
        ['🕰️ Huygens’ pendulum clock', '1656'], ['💎 Quartz clock: vibrating crystal', '20th century'], ['⚛️ Atomic clock: vibrating atoms', 'later in the 20th century; the most precise']];
      var pool, line, marks, pl = q('[data-pool]'), li = q('[data-line]'), msg = q('[data-msg]');
      function chip(k, where, n) { return '<button type="button" class="s7-chipx' + (marks ? (marks[n] ? ' ok' : ' no') : '') + '" data-k="' + k + '" data-w="' + where + '">' + (where === 'l' ? '<b>' + (n + 1) + '.</b> ' : '') + IT[k][0] + '</button>'; }
      function render() {
        pl.innerHTML = pool.map(function (k) { return chip(k, 'p'); }).join('') || '<span class="oc-small">All placed. Now check your order.</span>';
        li.innerHTML = line.map(function (k, n) { return chip(k, 'l', n); }).join('') || '<span class="oc-small">Tap a device above to place it here.</span>';
      }
      function reset() { pool = shuf([0, 1, 2, 3, 4, 5]); line = []; marks = null; msg.className = 'oc-note'; msg.innerHTML = 'Clue: older clocks used shadows and water. Newer ones use faster and faster vibrations.'; render(); }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-k],[data-b]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-k')) {
          var k = +b.getAttribute('data-k'); marks = null;
          if (b.getAttribute('data-w') === 'p') { pool.splice(pool.indexOf(k), 1); line.push(k); } else { line.splice(line.indexOf(k), 1); pool.push(k); }
          return render();
        }
        if (b.getAttribute('data-b') === 'reset') return reset();
        if (pool.length) { msg.className = 'oc-alert'; msg.innerHTML = 'Place all six devices first.'; return; }
        var n = 0; marks = line.map(function (k, j) { if (k === j) n++; return k === j; }); render();
        if (n === 6) { msg.className = 'oc-good'; msg.innerHTML = '<b>✅ Perfect timeline.</b><br>' + IT.map(function (x, j) { return (j + 1) + '. ' + x[0] + ' (' + x[1] + ')'; }).join('<br>'); }
        else { msg.className = 'oc-alert'; msg.innerHTML = '<b>' + n + ' of 6 in the right place.</b> Tap a red card to take it back, place it again, and check once more.'; }
      });
      reset();
    }
  };

  window.SCI7 = {
    id: 'ch8',
    big: 'Every clock, old or new, counts something that <b>repeats steadily</b>. Once we can measure time, we can measure <b>speed</b>: how much distance is covered in each unit of time.',
    learn: [
      'How people told the time before clocks: sundials, water clocks, hourglasses and candle clocks.',
      'What a simple pendulum is, and what one oscillation and the time period mean.',
      'Why the time period depends on the length of the pendulum and not on the mass of the bob.',
      'The SI unit of time, and the right way to write s, min and h.',
      'How to calculate speed, distance and time, in m/s and in km/h.',
      'How to tell uniform linear motion from non-uniform linear motion.'
    ],
    facts: [
      ['🏛️', '27 m', 'height of the Samrat Yantra sundial at Jantar Mantar, Jaipur'],
      ['🥣', '24 min', 'time for a Ghatika-yantra bowl to fill and sink (1 ghati)'],
      ['🕰️', '1656', 'the year Christiaan Huygens invented the pendulum clock'],
      ['⚛️', '1 s', 'is all that an atomic clock loses in millions of years']
    ],
    topics: [
      { id: 'old-clocks', icon: '☀️', name: 'Time before clocks',
        idea: 'Long ago, people noticed that some events in nature repeat: the Sun rises and sets, the Moon changes its shape, the seasons return. They used these cycles to make calendars. To know the time within a day, they invented simple devices.',
        points: ['<b>Sundial:</b> the shadow of an object moves as the Sun moves across the sky.', '<b>Water clock:</b> water flows out of (or into) a marked vessel at a steady rate.', '<b>Hourglass:</b> sand flows from one bulb to the other.', '<b>Candle clock:</b> a candle with marks burns down slowly.'],
        svg: T1,
        tryit: 'Stand a filled water bottle on a sheet of paper in a sunny spot. Every hour, mark the tip of its shadow with a pencil and write the time. Never look at the Sun itself. Next day your paper works like a sundial.',
        ask: ['Why can a sundial not be used at night or on a very cloudy monsoon day?', 'A sundial needs a clear shadow made by sunlight. With no Sun, or with thick clouds, there is no sharp shadow to read. Water clocks and hourglasses work at any time.'] },
      { id: 'india-time', icon: '🥣', name: 'Timekeeping in ancient India',
        idea: 'In ancient India, time was measured with shadows and with water clocks. The best known was the <b>Ghatika-yantra</b>: a bowl with a fine hole, floated on water. It slowly filled and sank, and each sinking was announced with drums, conch shells or a gong.',
        points: ['The bowl took <b>24 minutes</b> to sink. This time was called one <b>ghati</b> (ghatika).', 'A day of 24 hours had <b>60 ghatis</b>.', 'Water clocks where water flows out lose accuracy: as the level drops, the flow becomes slower.', 'The <b>Samrat Yantra</b> in Jaipur is the world’s largest stone sundial. It can show time intervals as short as 2 seconds.'],
        svg: T2,
        ask: ['A Ghatika-yantra bowl sinks 5 times. How much time has passed?', '5 × 24 minutes = 120 minutes, which is 2 hours.'] },
      { id: 'pendulum', icon: '🧵', name: 'The simple pendulum',
        idea: 'A <b>simple pendulum</b> is a small metal ball, called the <b>bob</b>, hung from a rigid support by a long thread. Pull the bob a little to one side and let go: it swings to and fro. This is <b>oscillatory motion</b>, and it is <b>periodic</b> because it repeats after a fixed time.',
        points: ['At rest, the bob is at its <b>mean position</b> (O).', 'The farthest points on each side are the <b>extreme positions</b> (A and B).', '<b>One oscillation:</b> O → A → O → B → O. Going A → B → A is also one oscillation.', 'The time for one oscillation is the <b>time period</b>.'],
        svg: T3,
        tryit: 'Tie an eraser or a key to about 1 metre of thread and hang it from a door handle or a table edge. Pull it slightly to one side and release it without pushing. Count the swings aloud.',
        ask: ['The bob goes from A to B. Has it completed one oscillation?', 'No. That is only half an oscillation. It must come back to A (A → B → A) to complete one.'] },
      { id: 'period', icon: '⏱️', name: 'Measuring the time period',
        idea: 'One swing is too quick to time well. So we time <b>10 oscillations</b> and divide by 10. Galileo studied pendulums using his pulse as a clock. He found that a pendulum of a given length takes the same time for every oscillation.',
        points: ['Time period = time for 10 oscillations ÷ 10.', 'A <b>longer</b> pendulum has a <b>longer</b> time period.', 'Changing the <b>mass</b> of the bob does <b>not</b> change the time period.', 'At one place, all pendulums of the same length have the same time period. That is why a pendulum can run a clock.', 'Christiaan Huygens used this idea to build the first pendulum clock in 1656.'],
        svg: T4,
        tryit: 'Use your thread-and-eraser pendulum. Time 10 oscillations with a phone stopwatch. Then make the thread half as long and time 10 oscillations again. Which is quicker?',
        ask: ['On a playground swing, a small child and a big child sit on swings of the same length. Whose swing takes longer for one oscillation?', 'Both take almost the same time. A swing is like a pendulum: its time period depends on its length, not on the mass.'] },
      { id: 'units', icon: '⌚', name: 'The second and modern clocks',
        idea: 'The <b>SI unit of time is the second</b> (symbol <b>s</b>). Bigger units are the minute (min) and the hour (h). Modern clocks still count something that repeats, but it is very fast: the vibrations of a quartz crystal, or of certain atoms in an atomic clock.',
        points: ['60 s = 1 min, and 60 min = 1 h.', 'Write symbols in small letters, in the singular, with a space after the number: <b>5 s</b>, <b>20 min</b>, <b>2 h</b>.', 'Writing “sec” or “hrs” is incorrect.', 'Sports timers measure up to one-thousandth of a second (a millisecond). Phones and computers work in microseconds.', 'Huygens’ early pendulum clocks could gain or lose about 10 s a day. An atomic clock loses only 1 s in millions of years.'],
        svg: T5,
        ask: ['A wall clock has a hand that jumps once every second. What is the smallest time interval it can measure?', 'One second. It cannot show anything shorter, such as half a second.'] },
      { id: 'speed', icon: '🏃', name: 'Slow or fast: speed',
        idea: 'In a race, the runner who is ahead at any moment has covered more distance in the same time, so that runner is faster. The distance an object covers in a <b>unit time</b> (one second, one minute or one hour) is its <b>speed</b>.',
        points: ['<b>Speed = total distance covered ÷ total time taken.</b>', 'The SI unit of speed is <b>metre per second (m/s)</b>.', 'For long journeys we often use <b>kilometre per hour (km/h)</b>.', 'Example: 3.6 km in 15 min = 3600 m in 900 s = 4 m/s.'],
        svg: T6,
        tryit: 'Measure 20 big steps along a corridor or veranda with a measuring tape. Ask someone to time your normal walk over that distance. Divide the distance in metres by the time in seconds to get your walking speed.',
        ask: ['Asha runs 100 m in 20 s. Ravi runs 200 m in 50 s. Who is faster?', 'Asha: 100 ÷ 20 = 5 m/s. Ravi: 200 ÷ 50 = 4 m/s. Asha is faster, even though Ravi ran farther.'] },
      { id: 'sdt', icon: '🧮', name: 'Speed, distance and time',
        idea: 'The speed formula can be turned around. If you know any two of speed, distance and time, you can find the third. A vehicle rarely keeps one speed for the whole trip, so what we calculate is really the <b>average speed</b>.',
        points: ['Distance = speed × time. A bus at 50 km/h for 2 h covers 100 km.', 'Time = distance ÷ speed. A train at 90 km/h takes 4 h to cover 360 km.', 'Use matching units: km with h, or m with s.', 'A <b>speedometer</b> shows the speed of a vehicle in km/h. An <b>odometer</b> shows the distance it has travelled in km.'],
        svg: T7,
        ask: ['A car covers 60 km in the first hour, 70 km in the second and 50 km in the third. What is its average speed?', 'Total distance = 180 km, total time = 3 h. Average speed = 180 ÷ 3 = 60 km/h.'] },
      { id: 'uniform', icon: '🚆', name: 'Uniform and non-uniform motion',
        idea: 'Motion along a straight line is <b>linear motion</b>. If the speed stays constant, it is <b>uniform linear motion</b>. If the speed keeps changing, it is <b>non-uniform linear motion</b>.',
        points: ['Uniform: <b>equal distances in equal intervals of time</b>.', 'Non-uniform: unequal distances in equal intervals of time.', 'A train speeds up after leaving a station (non-uniform), may run steadily for a while (uniform), then slows down to stop (non-uniform).', 'Truly uniform motion is rare in daily life. That is why we use average speed.'],
        svg: T8,
        ask: ['A car on an empty straight highway keeps its speedometer at 60 km/h. A car in city traffic keeps stopping and starting. Which motion is uniform?', 'The highway car: its speed stays constant on a straight road. The city car’s speed keeps changing, so its motion is non-uniform.'] }
    ],
    pics: [
      { title: 'Keeping time through the ages', svg: P1, cap: 'From shadows and dripping water to vibrating crystals and atoms.' },
      { title: 'One oscillation and the time period', svg: P2, cap: 'Follow the bob, then time 10 oscillations and divide by 10.' },
      { title: 'Speed in one picture', svg: P3, cap: 'The formula, its units, a worked example and m/s to km/h.' },
      { title: 'Train X and Train Y', svg: P4, cap: 'Same average speed, but only one train is in uniform motion.' },
      { title: 'From hours to microseconds', svg: P5, cap: 'Units of time, where we meet them, and how to write them.' }
    ],
    labs: [LAB_PEND, LAB_RACE, LAB_DOTS, LAB_LINE],
    quiz: [
      { q: 'Which natural cycle did early people use to define a day?', o: ['The rising and setting of the Sun', 'The phases of the Moon', 'The changing of the seasons', 'The monsoon rains'], a: 0, why: 'One cycle of sunrise and sunset gave the day. Moon phases and seasons are longer cycles used for months and years.', l: 1 },
      { q: 'In a sundial, the time is read from', o: ['the level of water in a vessel', 'the position of a shadow', 'the amount of sand that has fallen', 'the height of a burning candle'], a: 1, why: 'As the Sun moves across the sky, the shadow of the sundial’s upright part moves over a marked scale.', l: 1 },
      { q: 'The bowl of a Ghatika-yantra was made to fill and sink in', o: ['24 seconds', '12 minutes', '24 minutes', '60 minutes'], a: 2, why: 'The hole was sized so that the bowl sank in 24 minutes. This unit of time was called a ghati.', l: 1 },
      { q: 'How many ghatis made one full day of 24 hours?', o: ['12', '24', '30', '60'], a: 3, why: '24 hours = 1440 minutes, and 1440 ÷ 24 = 60 ghatis.', l: 1 },
      { q: 'The small metal ball of a simple pendulum is called the', o: ['bob', 'pivot', 'weight scale', 'gong'], a: 0, why: 'The bob hangs from a rigid support by a long thread.', l: 1 },
      { q: 'A pendulum starts from its mean position O. Which path is exactly one oscillation?', o: ['O → A', 'O → A → O', 'O → A → O → B → O', 'O → A → O → B'], a: 2, why: 'The bob must visit both extreme positions and return to where it started, moving the same way as at the start.', l: 1 },
      { q: 'A pendulum takes 18 s to complete 10 oscillations. Its time period is', o: ['180 s', '1.8 s', '18 s', '0.18 s'], a: 1, why: 'Time period = time for 10 oscillations ÷ 10 = 18 ÷ 10 = 1.8 s.', l: 1 },
      { q: 'Meera swaps the bob of her pendulum for a heavier one. The thread length stays the same. The time period', o: ['becomes longer', 'becomes shorter', 'becomes zero', 'stays the same'], a: 3, why: 'The time period of a simple pendulum depends on its length, not on the mass of the bob.', l: 2 },
      { q: 'Which change will make a pendulum take more time for each oscillation?', o: ['Using a longer thread', 'Using a lighter bob', 'Using a heavier bob', 'Painting the bob'], a: 0, why: 'A longer pendulum has a longer time period. Mass and colour make no difference.', l: 2 },
      { q: 'Who invented the pendulum clock in 1656?', o: ['Galileo Galilei', 'Aryabhata', 'Christiaan Huygens', 'Varahamihira'], a: 2, why: 'Huygens built the clock. He was inspired by Galileo’s earlier studies of pendulums.', l: 1 },
      { q: 'What did Galileo use to time the swinging lamp in the church?', o: ['A sundial', 'His pulse', 'A stopwatch', 'A water clock'], a: 1, why: 'He counted his pulse beats and found that every swing took the same time.', l: 1 },
      { q: 'The SI unit of time is the', o: ['minute', 'hour', 'day', 'second'], a: 3, why: 'The second (s) is the SI unit. Minutes and hours are larger units built from it.', l: 1 },
      { q: 'Which of these is written correctly?', o: ['25 sec', '25 s', '25 S', '25 secs'], a: 1, why: 'The symbol is a small letter s, in the singular, with a space after the number.', l: 1 },
      { q: 'Spot the mistake: “The bus took 2 hrs to reach Madurai.” The correct form is', o: ['2 h', '2 Hr', '2 hs', '2hrs.'], a: 0, why: 'The symbol for hour is h. It takes no “s” for plural and no full stop.', l: 2 },
      { q: 'A boy walks 600 m in 5 min. His speed is', o: ['120 m/s', '3 m/s', '2 m/s', '0.5 m/s'], a: 2, why: '5 min = 300 s. Speed = 600 m ÷ 300 s = 2 m/s.', l: 2 },
      { q: 'A car travels 150 m in 10 s. Its speed in km/h is', o: ['15 km/h', '150 km/h', '5.4 km/h', '54 km/h'], a: 3, why: 'Speed = 150 ÷ 10 = 15 m/s. In one hour (3600 s) it would cover 54 000 m = 54 km.', l: 2 },
      { q: 'A bus moves at 40 km/h for 3 h. How far does it go?', o: ['120 km', '43 km', '13 km', '80 km'], a: 0, why: 'Distance = speed × time = 40 km/h × 3 h = 120 km.', l: 1 },
      { q: 'A train runs at 60 km/h. How long does it take to cover 150 km?', o: ['3 h', '2 h 30 min', '2 h 50 min', '90 min'], a: 1, why: 'Time = distance ÷ speed = 150 ÷ 60 = 2.5 h, which is 2 h 30 min.', l: 2 },
      { q: 'A train moves at 72 km/h. A horse gallops at 18 m/s. Which is faster?', o: ['The horse, because 18 m/s is about 180 km/h', 'Both have exactly the same speed', 'The train, because 72 km/h = 20 m/s', 'It cannot be compared'], a: 2, why: '72 km/h = 72 000 m ÷ 3600 s = 20 m/s, which is more than 18 m/s.', l: 3 },
      { q: 'Which instrument in a car shows the distance it has travelled?', o: ['Speedometer', 'Stopwatch', 'Hourglass', 'Odometer'], a: 3, why: 'The odometer counts kilometres travelled. The speedometer shows the speed in km/h.', l: 1 },
      { q: 'A car drops one dot on a straight road every second. The gaps between dots keep getting bigger. The car is', o: ['speeding up: non-uniform motion', 'slowing down: non-uniform motion', 'moving at constant speed: uniform motion', 'at rest'], a: 0, why: 'Bigger gaps in the same time mean more distance each second, so the speed is increasing.', l: 2 },
      { q: 'A car covers 60 km, 70 km and 50 km in three successive hours. Which statement is right?', o: ['Motion is uniform; average speed is 60 km/h', 'Motion is non-uniform; average speed is 60 km/h', 'Motion is non-uniform; average speed is 70 km/h', 'Motion is uniform; average speed is 180 km/h'], a: 1, why: 'Unequal distances in equal times mean non-uniform motion. Average speed = 180 km ÷ 3 h = 60 km/h.', l: 3 },
      { q: 'A drum is beaten each time the bowl of a Ghatika-yantra sinks. How many times is it beaten in 2 hours?', o: ['2', '5', '12', '48'], a: 1, why: '2 hours = 120 minutes. One sinking takes 24 minutes, and 120 ÷ 24 = 5.', l: 2 },
      { q: 'A pendulum completes 20 oscillations in 30 s. Its time period is', o: ['600 s', '0.67 s', '1.5 s', '15 s'], a: 2, why: 'Time period = total time ÷ number of oscillations = 30 ÷ 20 = 1.5 s.', l: 2 },
      { q: 'Which of these could tell you the time on a cloudy night?', o: ['A sundial', 'The Samrat Yantra', 'A shadow stick in the ground', 'An hourglass'], a: 3, why: 'An hourglass needs only falling sand. The other three need a clear shadow made by sunlight.', l: 2 },
      { q: 'A cyclist rides at 5 m/s for 2 min. How far does she go?', o: ['600 m', '10 m', '300 m', '2.5 m'], a: 0, why: '2 min = 120 s. Distance = speed × time = 5 m/s × 120 s = 600 m.', l: 2 },
      { q: 'A pendulum takes 16 s for 10 oscillations. How long will it take for 25 oscillations?', o: ['400 s', '41 s', '40 s', '64 s'], a: 2, why: 'Time period = 16 ÷ 10 = 1.6 s. For 25 oscillations: 25 × 1.6 = 40 s.', l: 3 },
      { q: 'Pendulum P has a 50 cm thread and a 20 g bob. Q has a 100 cm thread and a 20 g bob. R has a 50 cm thread and a 60 g bob. Which statement about their time periods is correct?', o: ['P and Q are equal; R is longer', 'P and R are equal; Q is longer', 'R is the longest because it is the heaviest', 'All three are equal'], a: 1, why: 'The time period depends on length, not on mass. P and R have the same length, and Q is longer, so Q has the longer time period.', l: 3 },
      { q: 'Anita releases the bob at one extreme and counts “one oscillation” each time it reaches the opposite extreme. She counts 10 in 8 s and says the time period is 0.8 s. What is the real time period?', o: ['0.4 s', '0.8 s', '8 s', '1.6 s'], a: 3, why: 'Extreme to extreme is only half an oscillation, so she timed 5 oscillations. Time period = 8 ÷ 5 = 1.6 s.', l: 3 },
      { q: 'A car covers 20 km in the first 30 min and 70 km in the next 1 h. What is its average speed for the whole trip?', o: ['60 km/h', '55 km/h', '90 km/h', '45 km/h'], a: 0, why: 'Total distance = 90 km, total time = 1.5 h. Average speed = 90 ÷ 1.5 = 60 km/h. It is not the average of 40 km/h and 70 km/h.', l: 3 },
      { q: 'Ravi’s school is 4 km away. He cycles at 12 km/h and must arrive by 8:00 am. What is the latest time he can start?', o: ['7:20 am', '7:40 am', '7:48 am', '7:30 am'], a: 1, why: 'Time = distance ÷ speed = 4 ÷ 12 h = 1/3 h = 20 min. Twenty minutes before 8:00 am is 7:40 am.', l: 3 },
      { q: 'Train X covers 80 km in each of three hours. Train Y covers 60 km, 100 km and 80 km in three successive hours. Which statement is correct?', o: ['X has the higher average speed', 'Y has the higher average speed, because it once covered 100 km in an hour', 'Both have the same average speed, but only X is in uniform motion', 'Both are in uniform motion with the same average speed'], a: 2, why: 'Both cover 240 km in 3 h, so each averages 80 km/h. Only X covers equal distances in equal times.', l: 3 },
      { q: 'A bus and a car start together from the same place along the same straight road. The bus runs at 40 km/h and the car at 60 km/h. How far apart are they after 1 h 30 min?', o: ['20 km', '150 km', '90 km', '30 km'], a: 3, why: 'In 1.5 h the bus covers 40 × 1.5 = 60 km and the car 60 × 1.5 = 90 km. The gap is 90 − 60 = 30 km.', l: 3 },
      { q: 'A car leaves one dot on a straight road every second. The gaps between dots are 4 m, 4 m, 4 m, then 3 m, 2 m, 1 m. Which description fits?', o: ['Uniform motion all the time', 'Uniform motion at 4 m/s, then slowing down', 'Speeding up, then uniform motion', 'Slowing down, then uniform motion at 4 m/s'], a: 1, why: 'Equal 4 m gaps each second mean a constant 4 m/s. Shrinking gaps mean less distance each second, so the car is slowing down.', l: 3 },
      { q: 'Neha writes: “Speed = 3.6 km ÷ 15 min = 0.24 m/s.” What is her mistake?', o: ['She did not change km to m and min to s; the speed is 4 m/s', 'She should have multiplied; the speed is 54 m/s', 'There is no mistake', 'She should have divided the time by the distance; the speed is about 4.2 m/s'], a: 0, why: 'For m/s, use metres and seconds: 3.6 km = 3600 m and 15 min = 900 s, so speed = 3600 ÷ 900 = 4 m/s.', l: 3 }
    ],
    cards: [
      ['SI unit of time', 'The second. Symbol: s'],
      ['Time period', 'The time a pendulum takes to complete one oscillation'],
      ['One oscillation', 'O → A → O → B → O (or A → B → A)'],
      ['What decides a pendulum’s time period?', 'Its length. Not the mass of the bob.'],
      ['How do we measure the time period?', 'Time 10 oscillations and divide by 10'],
      ['Speed =', 'Total distance covered ÷ total time taken'],
      ['SI unit of speed', 'metre per second (m/s)'],
      ['Distance =', 'Speed × time'],
      ['Time =', 'Distance ÷ speed'],
      ['Uniform linear motion', 'Straight-line motion at constant speed: equal distances in equal times'],
      ['Ghatika-yantra', 'Sinking-bowl water clock of ancient India; one sinking = 24 min = 1 ghati'],
      ['Speedometer and odometer', 'Speedometer shows speed (km/h); odometer shows distance travelled (km)']
    ],
    words: [
      ['Atomic clock', 'A very precise clock that counts the rapid vibrations of certain atoms.'],
      ['Average speed', 'Total distance covered divided by the total time taken.'],
      ['Bob', 'The small metal ball that hangs at the end of a pendulum’s thread.'],
      ['Ghatika-yantra', 'An ancient Indian water clock: a bowl with a fine hole that fills and sinks in 24 minutes.'],
      ['Linear motion', 'Motion along a straight line.'],
      ['Mean position', 'The place where the pendulum bob stays when it is at rest.'],
      ['Non-uniform linear motion', 'Straight-line motion in which the speed keeps changing.'],
      ['Odometer', 'An instrument in a vehicle that shows the distance travelled in kilometres.'],
      ['Oscillation', 'One complete to-and-fro movement of a pendulum.'],
      ['Periodic motion', 'Motion that repeats itself after a fixed interval of time.'],
      ['Second', 'The SI unit of time. Its symbol is s.'],
      ['Simple pendulum', 'A small bob hung from a rigid support by a long thread.'],
      ['Speed', 'The distance covered by an object in a unit time.'],
      ['Speedometer', 'An instrument in a vehicle that shows its speed in km/h.'],
      ['Sundial', 'A device that shows the time by the position of a shadow made by sunlight.'],
      ['Time period', 'The time taken by a pendulum to complete one oscillation.'],
      ['Uniform linear motion', 'Straight-line motion at a constant speed.'],
      ['Water clock', 'A device that measures time by the steady flow of water out of or into a vessel.']
    ],
    mistakes: [
      'A heavier bob swings slower → the time period depends on the length of the pendulum, not on the mass of the bob.',
      'Going from one extreme to the other is one oscillation → that is only half; the bob must come back to where it started.',
      'Whoever covers more distance is faster → compare distance covered in the <b>same time</b>, that is, the speed.',
      'Writing 10 sec, 2 hrs or 5 mins → the correct symbols are 10 s, 2 h and 5 min.',
      'Dividing kilometres by seconds without thinking → first make the units match: km with h, or m with s.',
      'If the average speed is 60 km/h, the car moved at 60 km/h all the time → it may have gone faster and slower; average speed only uses total distance and total time.'
    ]
  };
})();
