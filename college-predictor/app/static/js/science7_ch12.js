/* Science Studio Class 7, Chapter 12: Earth, Moon, and the Sun. Data for science7_core.js. */
(function () {
  var NAVY = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SKY = '#5AA9E6', YL = '#F7C948', BLU = '#2a6fb0', MOON = '#9aa3b5', DRED = '#8a2b1f';
  function svg(w, h, label, body, bg) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + (bg || '#f4f7ff') + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (f || NAVY) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || NAVY) + '" stroke-width="' + (w || 1.5) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function hd(x, y, deg, c) { return '<path d="M-7 -5L7 0L-7 5Z" fill="' + (c || OR) + '" transform="translate(' + x + ' ' + y + ') rotate(' + deg + ')"/>'; }
  function ar(x1, y1, x2, y2, c, w) { var a = Math.round(Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI); return ln(x1, y1, x2, y2, c || OR, w || 2.5) + hd(x2, y2, a, c || OR); }
  function ci(x, y, r, f, s, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
  function rc(x, y, w, h, f, rx, s, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (rx ? ' rx="' + rx + '"' : '') + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>'; }
  function poly(p, f, o) { return '<polygon points="' + p + '" fill="' + f + '" opacity="' + o + '"/>'; }
  function sun(x, y, r) { return ci(x, y, r, YL, OR, 2); }
  function half(cx, cy, r, side, o) { return '<path d="M' + cx + ' ' + (cy - r) + 'A' + r + ' ' + r + ' 0 0 ' + (side === 'R' ? 1 : 0) + ' ' + cx + ' ' + (cy + r) + 'Z" fill="' + NAVY + '" opacity="' + (o || 0.6) + '"/>'; }
  function earth(cx, cy, r, tilt, night) {
    return ci(cx, cy, r, SKY, NAVY, 2) + (night ? half(cx, cy, r, night) : '') + '<g transform="rotate(' + tilt + ' ' + cx + ' ' + cy + ')"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + Math.round(r * 0.22) + '" fill="none" stroke="#fff" stroke-width="1.5"/>' + ln(cx, cy - r - 12, cx, cy + r + 12, RD, 2.5) + '</g>';
  }

  /* ---------- topic pictures (360 x 260) ---------- */
  var t1 = svg(360, 260, 'The Earth spinning on its tilted axis from West to East',
    tx(180, 26, 'The Earth spins on its axis', 15, NAVY, 'middle', 1) + earth(180, 138, 58, 23.5) +
    '<g transform="rotate(23.5 180 138)"><path d="M138 150Q180 170 222 150" fill="none" stroke="' + OR + '" stroke-width="3"/>' + hd(222, 150, -24) + '</g>' +
    tx(214, 70, 'North Pole', 12, NAVY, 'start', 1) + tx(144, 216, 'South Pole', 12, NAVY, 'end', 1) +
    tx(250, 104, 'Axis of rotation', 12, RD, 'start', 1) + ln(248, 100, 206, 80, RD, 1) +
    tx(98, 100, 'Equator', 12, NAVY, 'end') + ln(100, 102, 125, 114, NAVY, 1) +
    tx(252, 180, 'West → East', 12, OR, 'start', 1) + ln(250, 176, 222, 167, OR, 1) +
    tx(180, 246, 'One full turn takes about 24 hours', 12, NAVY, 'middle', 1));

  var t2 = svg(360, 260, 'Sunlight falls on half of the Earth: that half has day, the other half has night',
    tx(180, 26, 'Half of the Earth is always lit', 15, NAVY, 'middle', 1) + sun(14, 138, 44) + tx(8, 142, 'Sun', 12, NAVY, 'start', 1) +
    ar(66, 100, 160, 100) + ar(70, 138, 160, 138) + ar(66, 176, 160, 176) + tx(112, 92, 'sunrays', 12, OR, 'middle') +
    ci(232, 138, 60, SKY, NAVY, 2) + half(232, 138, 60, 'R', 0.85) +
    tx(203, 143, 'DAY', 13, NAVY, 'middle', 1) + tx(262, 143, 'NIGHT', 13, '#fff', 'middle', 1) +
    tx(232, 220, 'Earth spins West → East', 12, OR, 'middle', 1) +
    tx(180, 246, 'Into the light = sunrise · into the dark = sunset', 12, NAVY, 'middle'), '#fff8ef');

  function dip(a, col) {
    var p = [[70, 74], [62, 56], [66, 38], [74, 20], [92, 22], [90, 0], [70, 0]], s = '<g transform="translate(180 150) rotate(' + a + ') scale(.8)"><polyline points="70,74 62,56 66,38 74,20 92,22 90,0 70,0 74,20" fill="none" stroke="' + col + '" stroke-width="1.8"/>';
    for (var i = 0; i < p.length; i++) s += ci(p[i][0], p[i][1], 4, col);
    return s + '</g>';
  }
  var t3 = svg(360, 260, 'The Big Dipper drawn at 7 PM, 11 PM and 3 AM, turning anticlockwise around the Pole Star',
    tx(180, 26, 'Stars circle around the Pole Star', 15, NAVY, 'middle', 1) + rc(14, 38, 332, 210, '#10244f', 12) +
    dip(30, YL) + dip(-30, '#fff') + dip(-90, '#9fd0ff') + ci(180, 150, 5, '#fff') +
    tx(40, 146, 'Pole Star', 12, '#fff', 'start', 1) + tx(40, 162, '(Dhruva Tara)', 12, '#fff', 'start') + ln(124, 150, 172, 150, '#fff', 1) +
    '<path d="M150 60A95 95 0 0 0 92 115" fill="none" stroke="' + OR + '" stroke-width="2.5"/>' + hd(92, 115, 112) +
    tx(24, 62, 'Stars turn', 12, '#ffb27a', 'start', 1) + tx(24, 78, 'this way', 12, '#ffb27a', 'start', 1) +
    tx(236, 238, '7 PM', 12, YL, 'start', 1) + tx(284, 134, '11 PM', 12, '#fff', 'start', 1) + tx(222, 62, '3 AM', 12, '#9fd0ff', 'start', 1) +
    tx(30, 238, 'Looking North', 12, '#9fc3ff', 'start'));

  function se(x, y, d) { return ci(x, y, 10, SKY, NAVY, 1.5) + '<path d="' + d + '" fill="' + NAVY + '" opacity=".75"/>'; }
  var t4 = svg(360, 260, 'Top view of the Earth going around the Sun, shown in March, June, September and December',
    tx(180, 24, 'One revolution: about 365 days 6 hours', 14, NAVY, 'middle', 1) +
    '<circle cx="180" cy="138" r="78" fill="none" stroke="' + NAVY + '" stroke-width="1.5" stroke-dasharray="5 4"/>' + sun(180, 138, 20) + tx(180, 142, 'Sun', 12, NAVY, 'middle', 1) +
    se(180, 60, 'M170 60A10 10 0 0 1 190 60Z') + se(180, 216, 'M170 216A10 10 0 0 0 190 216Z') + se(102, 138, 'M102 128A10 10 0 0 0 102 148Z') + se(258, 138, 'M258 128A10 10 0 0 1 258 148Z') +
    hd(125, 83, 135) + hd(125, 193, 45) + hd(235, 193, -45) + hd(235, 83, -135) +
    tx(180, 44, 'March', 12, NAVY, 'middle', 1) + tx(180, 242, 'September', 12, NAVY, 'middle', 1) + tx(86, 142, 'June', 12, NAVY, 'end', 1) + tx(274, 142, 'December', 12, NAVY, 'start', 1) +
    tx(248, 76, 'orbit', 12, '#555', 'start') +
    tx(16, 236, 'Night side faces', 12, GR, 'start', 1) + tx(16, 250, 'different stars', 12, GR, 'start', 1) +
    tx(346, 236, 'Top view,', 12, '#555', 'end') + tx(346, 250, 'not to scale', 12, '#555', 'end'), '#fff8ef');

  var t5 = svg(360, 260, 'The tilted Earth in June and in December: the North leans to the Sun in June and away in December',
    tx(180, 24, 'The tilt makes the seasons', 15, NAVY, 'middle', 1) + sun(180, 100, 20) + tx(180, 104, 'Sun', 12, NAVY, 'middle', 1) +
    earth(78, 100, 32, 23.5, 'L') + earth(282, 100, 32, 23.5, 'R') + ci(88, 91, 3.5, RD, '#fff', 1) + ci(276, 84, 3.5, RD, '#fff', 1) +
    ar(156, 100, 120, 100) + ar(204, 100, 240, 100) + tx(180, 146, '● India', 12, RD, 'middle', 1) +
    tx(78, 166, 'June', 13, NAVY, 'middle', 1) + tx(78, 182, 'North leans to the Sun', 12, NAVY, 'middle') + tx(78, 198, 'Summer in India', 12, OR, 'middle', 1) +
    tx(282, 166, 'December', 13, NAVY, 'middle', 1) + tx(282, 182, 'North leans away', 12, NAVY, 'middle') + tx(282, 198, 'Winter in India', 12, BLU, 'middle', 1) +
    tx(180, 226, 'Axis tilt: 23.5°. It points the same way all year.', 12, NAVY, 'middle') + tx(180, 246, 'Distance from the Sun is NOT the reason.', 12, RD, 'middle', 1));

  function row(y, date, name, dw, l1, l2) {
    return tx(14, y, date, 12, NAVY, 'start', 1) + tx(14, y + 15, name, 12, '#444', 'start') + rc(140, y - 12, dw, 24, YL) + rc(140 + dw, y - 12, 200 - dw, 24, NAVY) +
      tx(140 + dw / 2, y + 4, l1, 12, NAVY, 'middle', 1) + tx(140 + dw + (200 - dw) / 2, y + 4, l2, 12, '#fff', 'middle');
  }
  var t6 = svg(360, 260, 'Bars comparing day and night length on the equinoxes and solstices in the Northern Hemisphere',
    tx(180, 26, 'Day length in the Northern Hemisphere', 14, NAVY, 'middle', 1) +
    row(62, '21 March', 'spring equinox', 100, '12 h day', '12 h night') + row(108, '21 June', 'summer solstice', 116, 'longest day', 'short night') +
    row(154, '23 September', 'autumn equinox', 100, '12 h day', '12 h night') + row(200, '22 December', 'winter solstice', 84, 'short day', 'longest night') +
    tx(180, 246, 'In the Southern Hemisphere it is the opposite', 12, GR, 'middle', 1), '#fff8ef');

  var t7 = svg(360, 260, 'Solar eclipse: the Moon between the Sun and the Earth casts a small shadow on the Earth',
    tx(180, 24, 'Solar eclipse: the Moon blocks the Sun', 14, NAVY, 'middle', 1) + sun(40, 130, 30) + tx(40, 134, 'Sun', 12, NAVY, 'middle', 1) +
    ln(40, 100, 225, 118, OR, 1, '4 3') + ln(40, 160, 225, 142, OR, 1, '4 3') + ci(322, 130, 40, SKY, NAVY, 2) +
    poly('225,118 291,104 291,156 225,142', '#555', 0.3) + poly('225,118 284,124 284,136 225,142', '#222', 0.75) + '<ellipse cx="285" cy="130" rx="3" ry="7" fill="#111"/>' +
    ci(225, 130, 12, MOON, NAVY, 1.5) + tx(225, 104, 'Moon', 12, NAVY, 'middle', 1) + tx(322, 188, 'Earth', 12, NAVY, 'middle', 1) +
    tx(262, 58, 'Total eclipse', 12, RD, 'middle', 1) + ln(266, 62, 284, 124, RD, 1) +
    tx(250, 216, 'Partial eclipse', 12, NAVY, 'middle', 1) + ln(262, 204, 289, 152, NAVY, 1) +
    tx(180, 246, 'Not to scale. Never look at the Sun directly.', 12, RD, 'middle', 1));

  var t8 = svg(360, 260, 'Lunar eclipse: the Earth between the Sun and the Moon, with the Moon inside the shadow of the Earth',
    tx(180, 24, 'Lunar eclipse: Earth&#39;s shadow on the Moon', 14, NAVY, 'middle', 1) + sun(40, 130, 30) + tx(40, 134, 'Sun', 12, NAVY, 'middle', 1) +
    ln(40, 100, 190, 106, OR, 1, '4 3') + ln(40, 160, 190, 154, OR, 1, '4 3') + poly('190,106 346,112 346,148 190,154', '#333', 0.45) +
    '<path d="M285 75A110 110 0 0 1 285 185" fill="none" stroke="#888" stroke-width="1.5" stroke-dasharray="4 4"/>' +
    ci(190, 130, 24, SKY, NAVY, 2) + ci(300, 130, 9, DRED, NAVY, 1) + tx(190, 98, 'Earth', 12, NAVY, 'middle', 1) +
    tx(296, 58, 'Moon (dark red)', 12, RD, 'middle', 1) + ln(300, 63, 300, 120, RD, 1) +
    tx(214, 216, 'Earth&#39;s shadow', 12, NAVY, 'middle', 1) + ln(225, 204, 240, 150, NAVY, 1) + tx(346, 206, 'Moon&#39;s orbit', 12, '#555', 'end') +
    tx(180, 246, 'Safe to watch with bare eyes on a full Moon night', 12, GR, 'middle', 1), '#fff8ef');

  /* ---------- infographics (800 x 520) ---------- */
  function num(x, y, n) { return ci(x, y, 15, OR, '#fff', 2) + tx(x, y + 6, n, 16, '#fff', 'middle', 1); }
  var p1 = svg(800, 520, 'Top view of the spinning Earth with the Sun on the left, showing sunrise, noon, sunset and midnight positions',
    tx(400, 42, 'Day and night on a spinning Earth', 22, NAVY, 'middle', 1) + sun(70, 285, 50) + tx(70, 291, 'Sun', 17, NAVY, 'middle', 1) +
    ar(135, 215, 250, 215, OR, 3) + ar(135, 262, 232, 262, OR, 3) + ar(135, 310, 232, 310, OR, 3) + ar(135, 355, 250, 355, OR, 3) +
    ci(380, 285, 120, SKY, NAVY, 3) + half(380, 285, 120, 'R', 0.85) +
    '<path d="M465 285A85 85 0 1 0 380 370" fill="none" stroke="' + OR + '" stroke-width="4"/>' + hd(380, 370, 0) +
    rc(303, 245, 154, 24, '#fff', 12) + tx(380, 262, 'spins West → East', 15, OR, 'middle', 1) +
    ci(380, 290, 5, '#fff') + tx(370, 312, 'North', 15, NAVY, 'end', 1) + tx(390, 312, 'Pole', 15, '#fff', 'start', 1) +
    num(380, 165, '1') + num(260, 285, '2') + num(380, 405, '3') + num(500, 285, '4') +
    tx(380, 136, 'Sunrise: your place turns into the light', 16, NAVY, 'middle', 1) + tx(238, 291, 'Noon', 16, NAVY, 'end', 1) +
    tx(380, 446, 'Sunset: your place turns into the dark', 16, NAVY, 'middle', 1) + tx(522, 291, 'Midnight', 16, NAVY, 'start', 1) +
    rc(624, 180, 162, 210, '#fff', 12, OR) + tx(636, 210, 'Why?', 17, OR, 'start', 1) + tx(636, 240, 'The Earth turns', 15) + tx(636, 262, 'West → East.', 15, NAVY, 'start', 1) +
    tx(636, 296, 'So the Sun seems', 15) + tx(636, 318, 'to move', 15) + tx(636, 340, 'East → West.', 15, NAVY, 'start', 1) + tx(636, 372, 'Stars and Moon too.', 15) +
    tx(400, 494, 'View from above the North Pole. One full turn takes about 24 hours.', 15, '#444', 'middle'));

  var p2 = svg(800, 520, 'The tilted Earth at four places in its orbit: June, September, December and March, with the seasons in India and Australia',
    tx(400, 42, 'Why we have seasons', 22, NAVY, 'middle', 1) +
    '<ellipse cx="400" cy="260" rx="250" ry="100" fill="none" stroke="' + NAVY + '" stroke-width="1.5" stroke-dasharray="7 5"/>' +
    hd(223, 331, 22) + hd(577, 331, -22) + hd(577, 189, -158) + hd(223, 189, 158) + sun(400, 260, 34) + tx(400, 266, 'Sun', 16, NAVY, 'middle', 1) +
    earth(150, 260, 30, 23.5, 'L') + earth(650, 260, 30, 23.5, 'R') + earth(400, 160, 30, 23.5) + earth(400, 360, 30, 23.5) +
    tx(400, 104, 'March: equal day and night', 15, NAVY, 'middle', 1) + tx(400, 424, 'September: equal day and night', 15, NAVY, 'middle', 1) +
    rc(20, 62, 232, 96, '#fff', 10, OR) + tx(32, 84, 'June', 16, OR, 'start', 1) + tx(32, 104, 'North leans to the Sun', 15) + tx(32, 124, 'Summer in India', 15, NAVY, 'start', 1) + tx(32, 144, 'Winter in Australia', 15) + ln(130, 158, 145, 214, OR, 1.5) +
    rc(548, 62, 232, 96, '#fff', 10, BLU) + tx(560, 84, 'December', 16, BLU, 'start', 1) + tx(560, 104, 'North leans away from Sun', 15) + tx(560, 124, 'Winter in India', 15, NAVY, 'start', 1) + tx(560, 144, 'Summer in Australia', 15) + ln(668, 158, 660, 214, BLU, 1.5) +
    tx(780, 424, 'Side view, not to scale', 15, '#555', 'end') +
    rc(40, 440, 720, 66, '#fff3e6', 12, OR) + tx(400, 466, 'Seasons come from the tilt of the axis (23.5°), not from distance.', 16, RD, 'middle', 1) +
    tx(400, 490, 'The Earth is closest to the Sun in January, when India has winter.', 15, NAVY, 'middle'), '#fff8ef');

  var p3 = svg(800, 520, 'Solar eclipse and lunar eclipse compared: positions of the Sun, Moon and Earth and the shadows',
    tx(400, 40, 'Two kinds of eclipse', 22, NAVY, 'middle', 1) +
    rc(14, 58, 772, 220, '#fff', 14, '#d5def5') + tx(30, 86, 'Solar eclipse', 18, OR, 'start', 1) + sun(80, 170, 45) + tx(80, 176, 'Sun', 16, NAVY, 'middle', 1) +
    ln(80, 125, 330, 156, OR, 1, '5 4') + ln(80, 215, 330, 184, OR, 1, '5 4') + ci(470, 170, 44, SKY, NAVY, 2) +
    poly('330,156 434,132 434,208 330,184', '#555', 0.3) + poly('330,156 428,168 428,172 330,184', '#222', 0.75) + '<ellipse cx="428" cy="170" rx="3" ry="5" fill="#111"/>' +
    ci(330, 170, 14, MOON, NAVY, 1.5) + tx(330, 144, 'Moon', 15, NAVY, 'middle', 1) + tx(480, 176, 'Earth', 15, '#fff', 'middle', 1) +
    tx(420, 112, 'Partial eclipse here', 15, NAVY, 'middle') + ln(425, 118, 432, 142, NAVY, 1.5) +
    tx(370, 254, 'Total eclipse: small dark spot', 15, RD, 'middle', 1) + ln(405, 240, 428, 173, RD, 1.5) +
    tx(545, 108, 'Moon is between', 15) + tx(545, 126, 'the Sun and the Earth.', 15) + tx(545, 152, 'Total part lasts', 15) + tx(545, 170, 'only a few minutes.', 15) + tx(545, 196, 'Seen from a small area.', 15) +
    tx(545, 228, 'NEVER look at the Sun.', 16, RD, 'start', 1) + tx(545, 250, 'Not even with sunglasses.', 15, RD) +
    rc(14, 288, 772, 220, '#fff', 14, '#d5def5') + tx(30, 316, 'Lunar eclipse', 18, DRED, 'start', 1) + sun(80, 400, 45) + tx(80, 406, 'Sun', 16, NAVY, 'middle', 1) +
    ln(80, 355, 300, 366, OR, 1, '5 4') + ln(80, 445, 300, 434, OR, 1, '5 4') + poly('300,366 520,377 520,423 300,434', '#333', 0.45) +
    ci(300, 400, 34, SKY, NAVY, 2) + tx(300, 406, 'Earth', 15, '#fff', 'middle', 1) + ci(440, 400, 12, DRED, NAVY, 1.5) +
    tx(425, 350, 'Moon in Earth&#39;s shadow', 15, RD, 'middle', 1) + ln(440, 356, 440, 386, RD, 1.5) + tx(410, 472, 'Earth&#39;s shadow', 15, NAVY, 'middle', 1) + ln(410, 458, 400, 428, NAVY, 1.5) +
    tx(545, 338, 'Earth is between', 15) + tx(545, 356, 'the Sun and the Moon.', 15) + tx(545, 382, 'Only on a full Moon night.', 15) + tx(545, 408, 'The Moon turns dark red.', 15) +
    tx(545, 434, 'Seen from the whole', 15) + tx(545, 452, 'night side of the Earth.', 15) + tx(545, 484, 'Safe for the eyes.', 16, GR, 'start', 1));

  var SKIN = '#f2c6a0';
  var p4 = svg(800, 520, 'A thumb held near the eye covers a far away head, just as the small near Moon covers the big far Sun',
    tx(400, 40, 'How can the small Moon hide the big Sun?', 22, NAVY, 'middle', 1) +
    tx(30, 82, 'Try it: cover a friend&#39;s head with your thumb', 17, OR, 'start', 1) +
    ln(64, 180, 640, 130, OR, 1.5, '6 4') + ln(64, 180, 640, 230, OR, 1.5, '6 4') +
    '<ellipse cx="60" cy="180" rx="18" ry="11" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + ci(64, 180, 6, NAVY) + tx(60, 215, 'Your eye', 15, NAVY, 'middle') +
    rc(184, 205, 32, 24, SKIN, 8, NAVY) + rc(192, 168, 16, 44, SKIN, 8, NAVY) + tx(200, 150, 'Thumb: small but near', 15, NAVY, 'middle', 1) +
    ci(640, 180, 50, SKIN, NAVY, 2) + ci(622, 170, 4, NAVY) + ci(658, 170, 4, NAVY) + '<path d="M620 196Q640 212 660 196" fill="none" stroke="' + NAVY + '" stroke-width="2.5"/>' +
    tx(640, 116, 'Head: big but far (5 m)', 15, NAVY, 'middle', 1) +
    tx(400, 262, 'Both look the same size from your eye. This is called apparent size.', 15, GR, 'middle', 1) + ln(30, 278, 770, 278, '#d5def5', 1.5) +
    tx(30, 306, 'In the sky: the Moon covers the Sun', 17, OR, 'start', 1) + tx(770, 306, 'Not to scale', 15, '#555', 'end') +
    ln(60, 400, 640, 350, OR, 1.5, '6 4') + ln(60, 400, 640, 450, OR, 1.5, '6 4') + ci(60, 400, 16, SKY, NAVY, 2) + tx(60, 440, 'You on Earth', 15, NAVY, 'middle') +
    ci(200, 400, 12, MOON, NAVY, 1.5) + tx(200, 372, 'Moon: small but near', 15, NAVY, 'middle', 1) + sun(640, 400, 50) + tx(640, 336, 'Sun: huge but very far', 15, NAVY, 'middle', 1) +
    tx(400, 482, 'Going further: the Sun is about 400 times wider than the Moon,', 15, NAVY, 'middle') +
    tx(400, 504, 'and about 400 times farther away. So they look almost the same size.', 15, NAVY, 'middle'), '#fff8ef');

  function PX(d) { return Math.round(90 + 660 * d / 365); }
  function PY(d) { return Math.round(260 - 85 * Math.sin(2 * Math.PI * (d - 80) / 365)); }
  var curve = '', months = '', d5, i5;
  for (d5 = 0; d5 <= 365; d5 += 5) curve += (d5 ? 'L' : 'M') + PX(d5) + ' ' + PY(d5);
  for (i5 = 0; i5 < 12; i5++) months += tx(Math.round(90 + 660 * (i5 + 0.5) / 12), 424, 'JFMAMJJASOND'.charAt(i5), 15, '#444', 'middle');
  var p5 = svg(800, 520, 'Graph of day length through the year in the Northern Hemisphere, longest on 21 June and shortest on 22 December',
    tx(400, 42, 'Day length through the year', 22, NAVY, 'middle', 1) + tx(400, 66, 'Northern Hemisphere (India is here)', 15, '#444', 'middle') +
    '<path d="' + curve + 'L750 260L90 260Z" fill="#fde9a8" opacity=".7"/>' + ln(90, 120, 90, 400, NAVY, 2) + ln(90, 260, 750, 260, NAVY, 1.5, '6 5') +
    '<path d="' + curve + '" fill="none" stroke="' + OR + '" stroke-width="4"/>' + months +
    tx(84, 265, '12 h', 15, NAVY, 'end', 1) + tx(84, 176, 'longer', 15, OR, 'end') + tx(84, 194, 'days', 15, OR, 'end') + tx(84, 330, 'shorter', 15, BLU, 'end') + tx(84, 348, 'days', 15, BLU, 'end') +
    ci(PX(80), PY(80), 7, GR, '#fff', 2) + ci(PX(172), PY(172), 7, OR, '#fff', 2) + ci(PX(266), PY(266), 7, GR, '#fff', 2) + ci(PX(356), PY(356), 7, BLU, '#fff', 2) +
    tx(401, 150, '21 June: longest day (summer solstice)', 16, OR, 'middle', 1) +
    tx(243, 288, '21 March', 16, GR, 'start', 1) + tx(243, 307, 'equal day and night', 15, GR, 'start') +
    tx(583, 222, '23 September', 16, GR, 'start', 1) + tx(583, 241, 'equal day and night', 15, GR, 'start') +
    tx(760, 382, '22 December: shortest day (winter solstice)', 16, BLU, 'end', 1) +
    rc(40, 440, 720, 68, '#fff', 12, '#d5def5') + tx(400, 466, 'On the Equator: about 12 hours of day and 12 hours of night all year.', 15, NAVY, 'middle') +
    tx(400, 490, 'At the North Pole: six months of daylight, then six months of darkness.', 15, NAVY, 'middle'));

  /* ---------- labs ---------- */
  function R(root, n) { return root.querySelector('[data-r="' + n + '"]'); }
  function each(root, sel, fn) { [].slice.call(root.querySelectorAll(sel)).forEach(fn); }
  var STAGE = '<div data-r="stage" style="width:100%;max-width:560px;margin:10px auto"></div>';

  var labSpin = {
    id: 'spin', icon: '🌍', title: 'Spin the Earth',
    desc: 'A model: turn the Earth and watch a city go through day and night. See where the Sun appears in its sky.',
    html: function () {
      return '<div class="oc-ctl"><label>Predict first</label><span>The Earth spins from West to East. Where will the Sun seem to rise?</span></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-chipx" data-p="east">In the East</button><button type="button" class="s7-chipx" data-p="west">In the West</button></div><div data-r="pmsg"></div>' +
        '<div class="oc-ctl"><label>Time in the city</label><input type="range" min="0" max="24" step="0.5" value="6" data-r="h" style="flex:1;min-width:160px" aria-label="Time in the city"><b data-r="clock"></b></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-r="play">▶ Spin the Earth</button><button type="button" class="s7-btn" data-r="reset">Reset</button></div>' + STAGE +
        '<div class="oc-note" data-r="msg" role="status"></div><p class="oc-small">Model: a city on the Equator on a day when day and night are equal, so sunrise is at 6 AM and sunset at 6 PM. Sizes and distances are not to scale.</p>';
    },
    init: function (root) {
      var h = 6, timer = null, slider = R(root, 'h'), play = R(root, 'play');
      function clock(v) { var H = Math.floor(v) % 24, m = (v % 1) ? '30' : '00'; return (H % 12 || 12) + ':' + m + (H < 12 ? ' AM' : ' PM'); }
      function draw() {
        var th = h * 15 * Math.PI / 180, px = Math.round(200 + 70 * Math.cos(th)), py = Math.round(125 - 70 * Math.sin(th)), day = h >= 6 && h <= 18;
        var tw = Math.abs(h - 6) <= 0.5 || Math.abs(h - 18) <= 0.5, f = (h - 6) / 12, sky = tw ? '#ffd9a8' : day ? '#cfe8fb' : '#10244f';
        var b = tx(200, 24, 'From above the North Pole', 13, NAVY, 'middle', 1) + sun(36, 125, 26) + tx(36, 129, 'Sun', 12, NAVY, 'middle', 1) +
          ar(70, 95, 118, 95) + ar(72, 125, 118, 125) + ar(70, 155, 118, 155) + ci(200, 125, 70, SKY, NAVY, 2) + half(200, 125, 70, 'R', 0.85) +
          '<path d="M240 125A40 40 0 1 0 200 165" fill="none" stroke="' + OR + '" stroke-width="3"/>' + hd(200, 165, 0) + ci(200, 125, 4, '#fff') +
          ci(px, py, 8, RD, '#fff', 2.5) + tx(200, 222, '● your city', 13, RD, 'middle', 1) + tx(200, 244, 'Earth spins West → East', 13, OR, 'middle', 1) +
          tx(422, 24, 'What you see in the sky', 13, NAVY, 'middle', 1) + rc(300, 36, 245, 140, sky);
        if (day) b += ci(Math.round(525 - f * 205), Math.round(176 - Math.sin(Math.PI * f) * 120), 13, YL, OR, 2);
        else b += ci(330, 70, 2, '#fff') + ci(372, 120, 2, '#fff') + ci(410, 60, 2.5, '#fff') + ci(455, 100, 2, '#fff') + ci(500, 64, 2, '#fff') + ci(520, 130, 2.5, '#fff') + tx(422, 150, 'Night: stars are out', 13, '#fff', 'middle');
        b += rc(300, 176, 245, 30, GR) + tx(308, 196, 'West', 13, '#fff', 'start', 1) + tx(537, 196, 'East', 13, '#fff', 'end', 1) + tx(422, 196, 'you face North', 12, '#fff', 'middle');
        R(root, 'stage').innerHTML = svg(560, 260, 'Model of the spinning Earth seen from above the North Pole, and the sky seen from the city', b);
        R(root, 'clock').textContent = clock(h);
        var m;
        if (h < 5.5 || h > 18.5) m = '<b>Night.</b> Your city faces away from the Sun. The Sun has not gone anywhere: the Earth has turned your city into its own shadow side.';
        else if (h <= 6.5) m = '<b>Sunrise.</b> Your city is just turning into the light, so the Sun appears low in the <b>East</b>.';
        else if (h < 11.5) m = '<b>Morning.</b> As the Earth keeps turning, the Sun seems to climb higher in the sky.';
        else if (h <= 12.5) m = '<b>Noon.</b> Your city now faces the Sun most directly. The Sun is high overhead and shadows are short.';
        else if (h < 17.5) m = '<b>Afternoon.</b> The Sun seems to slide down towards the West.';
        else m = '<b>Sunset.</b> Your city is turning out of the light, so the Sun disappears in the <b>West</b>.';
        R(root, 'msg').innerHTML = m;
      }
      function stop() { if (timer) { clearInterval(timer); timer = null; } play.textContent = '▶ Spin the Earth'; play.classList.remove('on'); }
      slider.addEventListener('input', function () { h = parseFloat(slider.value); draw(); });
      play.addEventListener('click', function () {
        if (timer) return stop();
        play.textContent = '⏸ Pause'; play.classList.add('on');
        timer = setInterval(function () {
          if (!document.body.contains(root)) { clearInterval(timer); timer = null; return; }
          h += 0.5; if (h > 24) h = 0.5; slider.value = h; draw();
        }, 160);
      });
      R(root, 'reset').addEventListener('click', function () { stop(); h = 6; slider.value = 6; draw(); });
      each(root, '[data-p]', function (b) {
        b.addEventListener('click', function () {
          each(root, '[data-p]', function (x) { x.classList.remove('ok'); x.classList.remove('no'); });
          var ok = b.getAttribute('data-p') === 'east'; b.classList.add(ok ? 'ok' : 'no');
          R(root, 'pmsg').innerHTML = ok ? '<div class="oc-good">Right. The Earth turns towards the East, so the East side of the sky is where the Sun first comes into view. Now spin the Earth and check.</div>' :
            '<div class="oc-alert">Not quite. Think of the merry-go-round: things seem to move opposite to the way you turn. Spin the Earth and watch where the Sun appears.</div>';
        });
      });
      draw();
    }
  };

  var MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var labSeason = {
    id: 'seasons', icon: '🧭', title: 'Tilt and seasons',
    desc: 'A model: pick a month, read the picture, and decide which half of the Earth leans towards the Sun.',
    html: function () {
      var s = '<div class="oc-ctl"><label>1. Pick a month</label></div><div class="oc-ctl">';
      for (var i = 0; i < 12; i++) s += '<button type="button" class="s7-chipx' + (i === 5 ? ' sel' : '') + '" data-m="' + i + '">' + MN[i].slice(0, 3) + '</button>';
      return s + '</div>' + STAGE + '<div class="oc-ctl"><label>2. Which hemisphere leans towards the Sun?</label></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-chipx" data-a="n">Northern (India)</button><button type="button" class="s7-chipx" data-a="s">Southern (Australia)</button><button type="button" class="s7-chipx" data-a="0">Neither</button></div>' +
        '<div data-r="info" class="oc-note" role="status"></div><p class="oc-small" data-r="score"></p>' +
        '<p class="oc-small">Model: the position is for about the 21st of each month. Daylight hours are worked out for Delhi and Sydney and are approximate. India&#39;s own weather, such as the monsoon, also depends on winds, mountains and the sea.</p>';
    },
    init: function (root) {
      var m = 5, done = false, asked = 0, right = 0;
      function dec(k) { return 23.44 * Math.sin(2 * Math.PI * (21 + 30.4 * k - 80) / 365); }
      function lean(k) { var v = dec(k); return v > 10 ? 'n' : v < -10 ? 's' : '0'; }
      function hours(lat, dc) { var x = -Math.tan(lat * Math.PI / 180) * Math.tan(dc * Math.PI / 180); return (2 * Math.acos(x) * 180 / Math.PI / 15).toFixed(1); }
      function lab(x, y, s) { return '<text x="' + x + '" y="' + y + '" font-size="12" font-weight="700" fill="#fff" stroke="' + NAVY + '" stroke-width="3" paint-order="stroke">' + s + '</text>'; }
      function draw() {
        var dc = dec(m), d = 21 + 30.4 * m, th = (d - 355) / 365 * 2 * Math.PI, ex = Math.round(110 + 68 * Math.cos(th)), ey = Math.round(150 - 68 * Math.sin(th));
        var a = -dc * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), L = lean(m);
        function rot(x, y) { return [Math.round(410 + x * ca - y * sa), Math.round(150 + x * sa + y * ca)]; }
        var N = rot(0, -110), S = rot(0, 110), I = rot(-30, -32), A = rot(-25, 36);
        var b = tx(110, 28, 'Top view of the orbit', 12, NAVY, 'middle', 1) + '<circle cx="110" cy="150" r="68" fill="none" stroke="' + NAVY + '" stroke-width="1.5" stroke-dasharray="5 4"/>' + sun(110, 150, 15) +
          tx(110, 106, 'Mar', 12, '#555', 'middle') + tx(110, 206, 'Sep', 12, '#555', 'middle') + tx(56, 154, 'Jun', 12, '#555', 'start') + tx(164, 154, 'Dec', 12, '#555', 'end') +
          ci(ex, ey, 8, SKY, NAVY, 2) + tx(110, 250, MN[m] + ': Earth is here', 12, NAVY, 'middle', 1) + tx(110, 284, 'Not to scale', 12, '#555', 'middle') + ln(215, 40, 215, 270, '#d5def5', 1) +
          tx(400, 24, 'Close-up, turned: sunlight from the left', 12, NAVY, 'middle', 1) + ar(232, 90, 300, 90) + ar(232, 130, 300, 130) + ar(232, 170, 300, 170) + ar(232, 210, 300, 210) +
          ci(410, 150, 85, SKY, NAVY, 2) + half(410, 150, 85, 'R') +
          '<g transform="rotate(' + (-dc).toFixed(1) + ' 410 150)"><ellipse cx="410" cy="150" rx="85" ry="19" fill="none" stroke="#fff" stroke-width="2"/>' + ln(410, 51, 410, 249, RD, 3) + '</g>' +
          tx(N[0], N[1] + 4, 'N', 13, RD, 'middle', 1) + tx(S[0], S[1] + 4, 'S', 13, RD, 'middle', 1) +
          ci(I[0], I[1], 5, RD, '#fff', 1.5) + lab(I[0] + 9, I[1] + 4, 'India') + ci(A[0], A[1], 5, OR, '#fff', 1.5) + lab(A[0] + 9, A[1] + 4, 'Australia');
        if (done) b += tx(400, 290, L === 'n' ? 'North Pole leans towards the Sun' : L === 's' ? 'North Pole leans away from the Sun' : 'Neither pole leans towards the Sun', 12, OR, 'middle', 1);
        R(root, 'stage').innerHTML = svg(560, 300, 'Model of the tilted Earth for ' + MN[m] + ': orbit position and close-up with sunlight from the left', b);
      }
      function info() {
        var el = R(root, 'info');
        if (!done) { el.className = 'oc-note'; el.innerHTML = 'Look at the red axis (N to S) in the close-up for <b>' + MN[m] + '</b>. Does the N end lean towards the sunlight, away from it, or neither? Tap your answer.'; return; }
        var dc = dec(m), L = lean(m), hd1 = hours(28.6, dc), hs = hours(-33.9, dc), dist = Math.round(149.6 - 2.5 * Math.cos(2 * Math.PI * (21 + 30.4 * m - 3) / 365));
        var s = '<b>' + MN[m] + '.</b> ';
        if (L === 'n') s += 'The Northern Hemisphere leans towards the Sun.<br><b>India:</b> summer half of the year. Sunlight falls more directly and the day is longer than the night (Delhi: about ' + hd1 + ' hours of daylight).<br><b>Australia:</b> winter half of the year. Sunlight is slanted and the day is shorter (Sydney: about ' + hs + ' hours).';
        else if (L === 's') s += 'The Southern Hemisphere leans towards the Sun.<br><b>India:</b> winter half of the year. Sunlight is slanted and the day is shorter than the night (Delhi: about ' + hd1 + ' hours of daylight).<br><b>Australia:</b> summer half of the year, with longer days (Sydney: about ' + hs + ' hours).';
        else s += 'Neither hemisphere leans towards the Sun. This is close to an equinox.<br>Day and night are nearly equal everywhere (Delhi: about ' + hd1 + ' hours of daylight, Sydney: about ' + hs + ' hours).';
        s += '<br><b>Earth to Sun distance:</b> about ' + dist + ' million km.';
        if (m === 0) s += ' This is the closest of the whole year, yet India has winter.';
        if (m === 6) s += ' This is the farthest of the whole year, yet India has summer.';
        el.innerHTML = s + '<br><b>Seasons are caused by the tilt of the axis, not by the distance from the Sun.</b>';
      }
      function score() { R(root, 'score').textContent = asked ? 'Right on the first tap: ' + right + ' of ' + asked + ' months tried.' : ''; }
      each(root, '[data-m]', function (b) {
        b.addEventListener('click', function () {
          m = +b.getAttribute('data-m'); done = false;
          each(root, '[data-m]', function (x) { x.classList.toggle('sel', x === b); });
          each(root, '[data-a]', function (x) { x.classList.remove('ok'); x.classList.remove('no'); });
          draw(); info();
        });
      });
      each(root, '[data-a]', function (b) {
        b.addEventListener('click', function () {
          if (done) return;
          var L = lean(m), ok = b.getAttribute('data-a') === L; done = true; asked++; if (ok) right++;
          each(root, '[data-a]', function (x) { if (x.getAttribute('data-a') === L) x.classList.add('ok'); });
          if (!ok) b.classList.add('no');
          R(root, 'info').className = ok ? 'oc-good' : 'oc-alert';
          draw(); info(); score();
        });
      });
      draw(); info(); score();
    }
  };

  var labEclipse = {
    id: 'eclipse', icon: '🌒', title: 'Eclipse builder',
    desc: 'A model: place the Moon, predict what will happen, then test to see the shadows.',
    html: function () {
      return '<div class="oc-ctl"><label>1. Place the Moon</label></div><div class="oc-ctl"><button type="button" class="s7-chipx" data-pos="between">Between the Sun and the Earth</button><button type="button" class="s7-chipx" data-pos="behind">Behind the Earth</button><button type="button" class="s7-chipx" data-pos="side">Above the line</button></div>' +
        '<div class="oc-ctl"><label>2. Predict</label></div><div class="oc-ctl"><button type="button" class="s7-chipx" data-pred="solar">Solar eclipse</button><button type="button" class="s7-chipx" data-pred="lunar">Lunar eclipse</button><button type="button" class="s7-chipx" data-pred="none">No eclipse</button></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-r="test">3. Test: show the shadows</button><button type="button" class="s7-btn" data-r="reset">Start again</button></div>' + STAGE +
        '<div data-r="msg" role="status"></div><p class="oc-small" data-r="score"></p>';
    },
    init: function (root) {
      var pos = null, pred = null, tested = false, tried = {}, right = 0;
      var P = { between: [250, 125], behind: [470, 125], side: [360, 48] }, T = { between: 'solar', behind: 'lunar', side: 'none' };
      function draw() {
        var b = sun(50, 125, 38) + tx(50, 130, 'Sun', 13, NAVY, 'middle', 1) + ln(50, 87, 360, 99, OR, 1, '4 3') + ln(50, 163, 360, 151, OR, 1, '4 3'), k, c;
        if (tested) b += poly('360,99 545,107 545,143 360,151', '#333', 0.35);
        b += ci(360, 125, 26, SKY, NAVY, 2) + half(360, 125, 26, 'R', 0.7) + tx(360, 172, 'Earth', 13, NAVY, 'middle', 1);
        for (k in P) if (k !== pos) b += '<circle cx="' + P[k][0] + '" cy="' + P[k][1] + '" r="9" fill="none" stroke="#999" stroke-width="1.5" stroke-dasharray="3 3"/>';
        if (tested && pos === 'between') b += poly('250,116 338,104 338,146 250,134', '#555', 0.3) + poly('250,116 336,123 336,127 250,134', '#222', 0.75) + '<ellipse cx="336" cy="125" rx="2.5" ry="4" fill="#111"/>' + tx(300, 196, 'Moon&#39;s shadow reaches the Earth', 12, RD, 'middle', 1);
        if (tested && pos === 'side') b += poly('360,39 545,43 545,53 360,57', '#333', 0.35) + tx(455, 30, 'Moon&#39;s shadow misses the Earth', 12, NAVY, 'middle', 1);
        if (tested && pos !== 'between') b += tx(455, 172, 'Earth&#39;s shadow', 12, NAVY, 'middle', 1);
        if (pos) {
          c = P[pos]; b += ci(c[0], c[1], 9, tested && pos === 'behind' ? DRED : MOON, NAVY, 1.5);
          b += pos === 'side' ? tx(c[0] - 14, c[1] + 4, 'Moon', 13, NAVY, 'end', 1) : tx(c[0], c[1] - 16, 'Moon', 13, NAVY, 'middle', 1);
        } else b += tx(200, 44, 'Tap a place for the Moon', 13, OR, 'middle', 1);
        b += tx(545, 228, 'Not to scale', 12, '#555', 'end');
        R(root, 'stage').innerHTML = svg(560, 240, 'Model of the Sun, the Earth and the Moon for building eclipses', b);
      }
      function sel(attr, v) { each(root, '[' + attr + ']', function (x) { x.classList.toggle('sel', x.getAttribute(attr) === v); }); }
      function score() { var n = 0, k; for (k in tried) n++; R(root, 'score').textContent = n ? 'Predicted correctly on the first try: ' + right + ' of ' + n + (n === 3 ? '. You have tested all three places.' : ' (try all 3 places).') : ''; }
      each(root, '[data-pos]', function (b) { b.addEventListener('click', function () { pos = b.getAttribute('data-pos'); pred = null; tested = false; sel('data-pos', pos); sel('data-pred', ''); R(root, 'msg').innerHTML = ''; draw(); }); });
      each(root, '[data-pred]', function (b) { b.addEventListener('click', function () { if (tested) return; pred = b.getAttribute('data-pred'); sel('data-pred', pred); }); });
      R(root, 'test').addEventListener('click', function () {
        var el = R(root, 'msg');
        if (!pos || !pred) { el.innerHTML = '<div class="oc-note">First place the Moon (step 1) and make a prediction (step 2).</div>'; return; }
        if (tested) return;
        tested = true;
        var ok = pred === T[pos], s;
        if (!tried[pos]) { tried[pos] = 1; if (ok) right++; }
        if (pos === 'between') s = "<b>Solar eclipse.</b> The Moon is between the Sun and the Earth, so its shadow falls on a small part of the Earth. People inside the small dark spot see a total solar eclipse. People in the lighter area around it see a partial solar eclipse.";
        else if (pos === 'behind') s = "<b>Lunar eclipse.</b> The Earth is between the Sun and the Moon, so the Earth blocks sunlight from reaching the Moon. The Moon turns dark red. Everyone on the night side of the Earth can see it, and it is safe to watch with your eyes.";
        else s = "<b>No eclipse.</b> The Moon's shadow misses the Earth, and the Earth's shadow misses the Moon. Going further: the Moon's path is slightly tilted, so in most months the three do not line up exactly. That is why eclipses happen only at certain times.";
        el.innerHTML = '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '">' + (ok ? '✅ Your prediction was right. ' : '❌ Your prediction was different. ') + s + '</div>' +
          (pos === 'between' ? '<div class="oc-alert"><b>Safety:</b> never look at the Sun, not even during an eclipse. Do not use sunglasses, binoculars or a telescope. The safe way is an eclipse viewing event at a planetarium or astronomy club, with special eclipse goggles.</div>' : '');
        draw(); score();
      });
      R(root, 'reset').addEventListener('click', function () { pos = null; pred = null; tested = false; tried = {}; right = 0; sel('data-pos', ''); sel('data-pred', ''); R(root, 'msg').innerHTML = ''; draw(); score(); });
      draw(); score();
    }
  };

  var TF = [
    ['A lunar eclipse happens when the Sun comes between the Earth and the Moon.', false, 'The Sun never comes between them. In a lunar eclipse the Earth is between the Sun and the Moon.'],
    ['Sunrise happens earlier in Gujarat than in Jharkhand.', false, 'The Earth turns from West to East, so places in the east meet the sunlight first. Jharkhand is east of Gujarat.'],
    ["The Earth's revolution around the Sun causes day and night.", false, 'Day and night come from rotation, the spin of the Earth on its axis. Revolution takes a year.'],
    ['It is safe to watch a solar eclipse through sunglasses.', false, 'Sunglasses do not protect the eyes from the Sun. Only special eclipse goggles or a projected image are safe.'],
    ['When it is winter in India in December, it is summer in Australia.', true, 'In December the Southern Hemisphere leans towards the Sun, so seasons there are the reverse of ours.'],
    ['The Earth is closest to the Sun in January.', true, 'Yes, and it is winter in India then. This shows that distance does not cause the seasons.'],
    ['The Pole Star seems to stay almost still while other stars circle around it.', true, "The Earth's axis points very close to the Pole Star, so it hardly seems to move."],
    ['The Moon can cover the Sun because the Moon is bigger than the Sun.', false, 'The Moon is much smaller, but it is much closer to us. So the two look almost the same size in the sky.'],
    ['On the Equator, day and night are each about 12 hours all through the year.', true, 'The tilt changes day length very little at the Equator, so seasons are less marked there.'],
    ['A total lunar eclipse can be watched safely with the naked eye.', true, 'The eclipsed Moon is dim. Unlike the Sun, it cannot harm the eyes.'],
    ['Stars rise in the West and set in the East.', false, 'Like the Sun and the Moon, stars appear to rise in the East and set in the West, because the Earth spins West to East.'],
    ['The longest day in Chennai comes around 21 June.', true, 'Chennai is in the Northern Hemisphere, where the longest day is the summer solstice, around 21 June.']
  ];
  var labTF = {
    id: 'truefalse', icon: '✅', title: 'True or false?',
    desc: 'Twelve statements about the Earth, the Moon and the Sun. Decide, then read why.',
    html: function () { return '<div data-r="box"></div>'; },
    init: function (root) {
      var box = R(root, 'box'), order, i, score, picked;
      function start() { order = TF.slice(); for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = order[k]; order[k] = order[j]; order[j] = t; } i = 0; score = 0; picked = null; show(); }
      function show() {
        if (i >= order.length) {
          box.innerHTML = '<div class="' + (score >= 9 ? 'oc-good' : 'oc-note') + '"><b>You got ' + score + ' of ' + order.length + '.</b> ' + (score >= 11 ? 'Excellent. You can tell the facts from the mix-ups.' : score >= 8 ? 'Good work. Read the explanations of the ones you missed once more.' : 'A fair start. Explore the ideas again and replay.') + '</div><div class="oc-ctl"><button type="button" class="s7-btn" data-v="again">🔁 Play again</button></div>';
          return;
        }
        var x = order[i], s = '<p class="oc-small">Statement ' + (i + 1) + ' of ' + order.length + ' · score ' + score + '</p><div class="oc-note" style="font-size:17px"><b>' + x[0] + '</b></div>' +
          '<div class="oc-ctl"><button type="button" class="s7-btn' + (picked === true ? ' on' : '') + '" data-v="t">True</button><button type="button" class="s7-btn' + (picked === false ? ' on' : '') + '" data-v="f">False</button></div>';
        if (picked !== null) s += '<div class="' + (picked === x[1] ? 'oc-good' : 'oc-alert') + '" role="status"><b>' + (picked === x[1] ? '✅ Correct. ' : '❌ Not quite. ') + 'It is ' + (x[1] ? 'true' : 'false') + '.</b> ' + x[2] + '</div><div class="oc-ctl"><button type="button" class="s7-btn on" data-v="next">' + (i + 1 < order.length ? 'Next →' : 'See my score →') + '</button></div>';
        box.innerHTML = s;
      }
      box.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('[data-v]') : null; if (!b) return;
        var v = b.getAttribute('data-v');
        if (v === 'again') return start();
        if (v === 'next') { i++; picked = null; return show(); }
        if (picked !== null) return;
        picked = v === 't'; if (picked === order[i][1]) score++; show();
      });
      start();
    }
  };

  window.SCI7 = {
    id: 'ch12',
    big: "The Sun does not really travel across our sky. The <b>Earth spins</b> on a tilted axis, which gives us day and night, and it <b>goes around the Sun</b>, which gives us the year. The <b>tilt</b> gives us seasons, and the <b>shadows</b> of the Moon and the Earth give us eclipses.",
    learn: [
      "Why the Sun, the Moon and the stars seem to rise in the East and set in the West",
      "How the rotation of the Earth causes day and night",
      "Why the Pole Star stays almost still while other stars circle around it",
      "What revolution is, and why we see different stars in different months",
      "How the tilt of the axis and the round shape of the Earth cause seasons (and why distance does not)",
      "What solstices and equinoxes are",
      "How solar and lunar eclipses happen, and how to stay safe during a solar eclipse"
    ],
    facts: [
      ['🌍', '24 hours', 'about the time for one rotation of the Earth'],
      ['☀️', '365 days 6 h', 'about the time for one revolution around the Sun'],
      ['📅', 'January', 'the month when the Earth is closest to the Sun, in our winter'],
      ['🕰️', '22 metres', 'length of the Foucault pendulum in the new Parliament building, New Delhi']
    ],
    topics: [
      { id: 'rotation', icon: '🌍', name: 'The Earth spins: rotation',
        idea: "On a merry-go-round turning one way, trees and buildings seem to move the other way. The Earth is like a giant merry-go-round. It spins, or rotates, on its axis, so the Sun only seems to move across the sky.",
        points: ["Rotation is the spinning of an object around an imaginary line through it, called the axis of rotation.", "The Earth's axis passes through the North Pole and the South Pole.", "Seen from above the North Pole, the Earth turns anticlockwise, that is, from West to East.", "One rotation takes about 24 hours."],
        svg: t1, tryit: "Stick a small sticker on a ball or globe to mark your town. Looking from above the top, turn it slowly anticlockwise and watch your sticker go round and come back.",
        ask: ["When you sit in a moving train, trees outside seem to rush backwards. How is this like the Sun moving in the sky?", "The trees are not moving, you are. In the same way the Sun stays in place while the Earth, with us on it, turns. The motion we see is only an apparent motion."] },
      { id: 'daynight', icon: '🌗', name: 'Day, night and sunrise in the East',
        idea: "Sunlight can fall on only half of the round Earth at a time. That half has day and the other half has night. As the Earth turns from West to East, your place moves into the light (sunrise) and later into the dark (sunset).",
        points: ["The side of the Earth facing the Sun has daytime. The other side has night.", "Because the Earth turns West to East, the Sun appears to rise in the East and set in the West.", "In India, sunrise comes first in the eastern states and later in the western states.", "When it is day in India it is night in the USA, on the other side of the Earth."],
        svg: t2, tryit: "In a dim room, shine a torch on a ball from about 1.5 metres away. See that only half the ball is lit. Turn the ball and watch a sticker move from light to dark.",
        ask: ["Who sees the Sun first in the morning: a child in Arunachal Pradesh or a child in Gujarat?", "The child in Arunachal Pradesh. The Earth turns from West to East, so eastern places turn into the sunlight first."] },
      { id: 'stars', icon: '✨', name: 'Stars that seem to turn',
        idea: "Stars also seem to move through the night because the Earth is spinning. In the northern sky they seem to circle around one star that hardly moves: the Pole Star, or Dhruva Tara.",
        points: ["The Earth's axis points very close to the Pole Star, so it looks nearly fixed.", "The Big Dipper (Saptarishi) seems to turn around the Pole Star during the night.", "The Moon and the stars also appear to rise in the East and set in the West.", "Aryabhata explained this around the fifth century CE: like a man in a moving boat who sees things on the bank going backwards.", "A Foucault pendulum, like the one in the new Parliament building, shows that the Earth rotates."],
        svg: t3, tryit: "On a clear early evening between March and May, find the Big Dipper. Sketch how it sits beside a fixed tree or building. Look again after two hours and sketch it once more.",
        ask: ["In a long exposure photo of the night sky, stars look like curved lines. Why?", "The camera stays open for a long time while the Earth keeps turning. Each star's apparent motion is recorded as an arc of a circle. These are called star trails."] },
      { id: 'revolution', icon: '🔄', name: 'Around the Sun: revolution',
        idea: "While it spins, the Earth also travels around the Sun. This motion of one object around another is called revolution, and the path is called an orbit. One trip around the Sun is one year.",
        points: ["The Earth's orbit is nearly circular when seen from the top.", "One revolution takes about 365 days and 6 hours.", "As the Earth moves along its orbit, its night side faces different directions in space.", "So the stars we see after sunset slowly change from month to month.", "The Bhil and Pawara communities of the Tapi Valley used certain star patterns as signs that the monsoon was coming."],
        svg: t4, tryit: "Look at the night sky at the same time, say 8 PM, on two nights a month apart. Note which bright star patterns have shifted or newly appeared.",
        ask: ["Nandhini saw a group of stars rising at midnight on 21 June. When will she see the same stars rising at midnight again?", "On about 21 June next year. After one full revolution the Earth is back at the same place in its orbit, so the same stars return to the same place at the same time."] },
      { id: 'seasons', icon: '🌦️', name: 'Why we have seasons',
        idea: "The Earth's axis is not upright. It is tilted, and it stays tilted the same way all year. So for part of the year the northern half leans towards the Sun, and for another part the southern half does. This tilt, together with the round shape of the Earth, gives us seasons.",
        points: ["In June the Northern Hemisphere leans towards the Sun. Sunrays are spread over a smaller area there, so they heat it more, and the day is longer than 12 hours: summer.", "In December the Northern Hemisphere leans away. Sunrays are spread over a larger area and the day is shorter: winter.", "Seasons are reversed in the Southern Hemisphere: summer in December and winter in June.", "<b>Distance is not the reason.</b> The Earth is actually closest to the Sun in January."],
        svg: t5, tryit: "In a dim room, shine a torch straight down on a sheet of paper and look at the bright patch. Now tilt the torch. The same light spreads over a bigger, dimmer patch, like slanting winter sunlight.",
        ask: ["The Indian cricket team often plays in Australia in December. Should the players pack summer or winter clothes?", "Summer clothes. In December the Southern Hemisphere leans towards the Sun, so it is summer in Australia while it is winter in India."] },
      { id: 'solstice', icon: '📅', name: 'Long days, short days',
        idea: "Because of the tilt, the length of the day changes through the year. Four dates mark the turning points: two solstices and two equinoxes.",
        points: ["Around 21 June: longest day in the Northern Hemisphere, the summer solstice.", "Around 22 December: shortest day and longest night, the winter solstice.", "Around 21 March and 23 September: day lasts 12 hours, the spring and autumn equinoxes.", "On the Equator there are always about 12 hours of day and 12 of night, so southern India feels the seasons less sharply.", "The poles get about six months of continuous sunshine followed by six months of darkness."],
        svg: t6, tryit: "For one week, note the sunrise and sunset times from a newspaper or calendar. Work out the length of each day. Is it growing or shrinking at this time of year?",
        ask: ["If the Earth's axis were not tilted at all, what would happen to the seasons?", "There would be no seasons as we know them. Every place would get about 12 hours of day and 12 of night all year, and the sunlight at each place would stay about equally strong."] },
      { id: 'solar', icon: '🌑', name: 'Solar eclipse',
        idea: "Sometimes the Moon comes exactly between the Sun and the Earth and blocks the sunlight from reaching us. This is a solar eclipse. The small Moon can hide the huge Sun because it is much closer to us.",
        points: ["How big something looks, its apparent size, depends on its real size and on its distance.", "The Moon and the Sun look almost the same size in our sky.", "Where the Moon's dark shadow falls, people see a total solar eclipse. Around it, people see a partial solar eclipse.", "The shadow moves across the Earth, so the total eclipse lasts only a few minutes at one place.", "<b>Never look at the Sun</b>, not even during an eclipse, and not through sunglasses, binoculars or a telescope. Join a planetarium or astronomy club viewing event."],
        svg: t7, tryit: "Ask a friend to stand about 5 metres away. Close one eye and hold up your thumb at arm's length. You can cover your friend's whole head with a small thumb.",
        ask: ["Venus is much bigger than the Moon. Why can it not block the Sun?", "Venus is very much farther from us than the Moon, so it looks tiny. When it passes in front of the Sun it is seen only as a small black dot. This rare event is called a transit of Venus."] },
      { id: 'lunar', icon: '🌕', name: 'Lunar eclipse',
        idea: "Sometimes the Earth comes between the Sun and the Moon and blocks sunlight from reaching the Moon. The Earth's shadow falls on the full Moon. This is a lunar eclipse.",
        points: ["When the whole Moon is inside the Earth's shadow, it is a total lunar eclipse. The Moon looks dark red.", "When only a part of the Moon is in the shadow, it is a partial lunar eclipse.", "A lunar eclipse can be watched safely with the naked eye.", "An eclipse is called grahan in many Indian languages. Old Indian texts such as the Surya Siddhanta gave ways to calculate eclipses.", "Eclipses are shadows, not something to fear. Scientists travel the world to study them."],
        svg: t8, tryit: "In a dim room, use a torch as the Sun, a big ball as the Earth and a small ball as the Moon. Move the small ball into the big ball's shadow to make a lunar eclipse. (Shine the torch only on the balls, never into anyone's eyes.)",
        ask: ["Why can a lunar eclipse be seen from a large part of the Earth, but a total solar eclipse only from a small area?", "In a lunar eclipse the Moon itself goes dark, so everyone on the night side of the Earth can see it. In a solar eclipse the Moon's shadow covers only a small patch of the Earth, and only people inside that patch see the Sun fully covered."] }
    ],
    pics: [
      { title: 'Day and night on a spinning Earth', svg: p1, cap: 'Follow one place around: sunrise, noon, sunset, midnight.' },
      { title: 'Why we have seasons', svg: p2, cap: 'The axis keeps the same tilt all year, so each hemisphere takes its turn leaning to the Sun.' },
      { title: 'Day length through the year', svg: p5, cap: 'Two solstices and two equinoxes mark the turning points of the year.' },
      { title: 'How can the small Moon hide the big Sun?', svg: p4, cap: 'Apparent size depends on real size and on distance.' },
      { title: 'Two kinds of eclipse', svg: p3, cap: 'Solar: the Moon is in the middle. Lunar: the Earth is in the middle.' }
    ],
    labs: [labSpin, labSeason, labEclipse, labTF],
    quiz: [
      { q: 'About how long does the Earth take to complete one rotation on its axis?', o: ['24 hours', '12 hours', '30 days', '365 days'], a: 0, why: 'One spin of the Earth takes about 24 hours. That is why one day and night together last 24 hours.', l: 1 },
      { q: 'Seen from above the North Pole, in which direction does the Earth rotate?', o: ['Clockwise, from East to West', 'Anticlockwise, from West to East', 'Clockwise, from West to East', 'It does not rotate; the Sun moves'], a: 1, why: 'The Earth turns anticlockwise when seen from above the North Pole. This is the same as turning from West to East.', l: 1 },
      { q: 'You sit on a merry-go-round that turns anticlockwise. How do the trees around you seem to move?', o: ['Anticlockwise, faster than you', 'They seem to stand still', 'Clockwise, opposite to you', 'Up and down'], a: 2, why: 'Things around a turning observer seem to move the opposite way. In the same way the Sun seems to move opposite to the turning of the Earth.', l: 2 },
      { q: 'Why does the Sun appear to rise in the East?', o: ['The Sun moves around the Earth from East to West', 'The Earth revolves around the Sun once a year', 'The Moon pulls the Sun up in the East', 'The Earth rotates from West to East'], a: 3, why: 'As the Earth turns towards the East, places on it come into the sunlight from that side, so the Sun first shows up in the eastern sky.', l: 1 },
      { q: 'In which of these states does the Sun rise first?', o: ['Gujarat', 'Arunachal Pradesh', 'Rajasthan', 'Maharashtra'], a: 1, why: 'Arunachal Pradesh is in the far east of India. Since the Earth turns from West to East, eastern places meet the sunlight first.', l: 2 },
      { q: 'Abhay calls his uncle in the USA at noon in India. His uncle is asleep. Why?', o: ['The USA is on the other side of the Earth, facing away from the Sun at that time', 'The USA is farther from the Sun than India', 'It is winter in the USA all year', 'The Sun shines on only one country at a time'], a: 0, why: 'Only the half of the Earth facing the Sun has day. When India faces the Sun, the USA is on the dark half and has night.', l: 2 },
      { q: 'Why does the Pole Star (Dhruva Tara) seem to stay nearly still all night?', o: ['It is the nearest star to the Earth', 'It moves along with the Earth around the Sun', "The Earth's axis of rotation points very close to it", 'It is too faint to be seen moving'], a: 2, why: 'A point in line with the axis of a spinning object does not seem to go round. All the other stars seem to circle around the Pole Star.', l: 1 },
      { q: 'Aryabhata compared the stars to things seen from a moving boat. What was he explaining?', o: ['Why stars twinkle', 'Why the Moon changes shape', 'Why seasons change', 'That stars seem to move west because the Earth itself is turning'], a: 3, why: 'A man in a boat moving forward sees fixed things on the bank going backwards. In the same way the fixed stars seem to move west as the Earth rotates.', l: 2 },
      { q: 'What is revolution?', o: ['The spinning of an object on its own axis', 'The motion of an object around another object', 'The tilting of an axis', 'The blocking of light by an object'], a: 1, why: 'Revolution is going around another object, as the Earth goes around the Sun. Spinning on its own axis is called rotation.', l: 1 },
      { q: 'About how long does the Earth take to go once around the Sun?', o: ['24 hours', '29 days', '365 days and 6 hours', '10 years'], a: 2, why: 'One revolution takes about 365 days and 6 hours. We call this one year.', l: 1 },
      { q: 'Why do we see different stars after sunset in different months?', o: ['As the Earth revolves, its night side faces different directions in space', 'Stars are born and die every month', 'The Earth rotates faster in some months', 'Clouds hide different stars in each season'], a: 0, why: 'At night we look out away from the Sun. As the Earth moves along its orbit, that direction slowly changes, so different stars come into view.', l: 1 },
      { q: 'What causes the seasons on the Earth?', o: ['The changing distance between the Earth and the Sun', 'The rotation of the Earth in 24 hours', 'The Moon coming between the Earth and the Sun', "The tilt of the Earth's axis and the round shape of the Earth"], a: 3, why: 'Because of the tilt, each hemisphere leans towards the Sun for part of the year and gets more direct sunlight for longer hours. Distance changes very little and is not the cause.', l: 1 },
      { q: 'A student says: "It is summer because the Earth is nearer to the Sun." Which fact shows this is wrong?', o: ['The Earth is closest to the Sun in January, when India has winter', 'The Sun is hottest in May', 'The Moon is nearer than the Sun', 'The Earth rotates once in 24 hours'], a: 0, why: 'If nearness caused summer, January would be the hottest month everywhere. It is winter in the Northern Hemisphere then, so the tilt must be the reason.', l: 3 },
      { q: 'In June, the Northern Hemisphere:', o: ['leans away from the Sun and has short days', 'has exactly 12 hours of day everywhere', 'leans towards the Sun and has days longer than 12 hours', 'is in darkness for six months'], a: 2, why: 'In June the northern half leans towards the Sun. Sunlight falls more directly and lasts longer, which makes it summer there.', l: 1 },
      { q: 'The Indian cricket team is going to Australia in December. What should the players pack?', o: ['Heavy winter clothes, because December is always cold', 'Summer clothes, because seasons are reversed in the Southern Hemisphere', 'Raincoats only, because it is the monsoon there', 'The same clothes as for Delhi in December'], a: 1, why: 'In December the Southern Hemisphere leans towards the Sun. So Australia has summer when India has winter.', l: 2 },
      { q: 'Around which date is the day longest in the Northern Hemisphere?', o: ['21 March', '23 September', '22 December', '21 June'], a: 3, why: 'Around 21 June the Northern Hemisphere leans most towards the Sun. This day is called the summer solstice.', l: 1 },
      { q: 'What is special about 21 March and 23 September?', o: ['The Sun does not rise on these days', 'Daytime lasts about 12 hours: these are the equinoxes', 'These are the hottest and coldest days', 'Eclipses always happen on these days'], a: 1, why: 'On the equinoxes neither hemisphere leans towards the Sun, so day and night are equal.', l: 1 },
      { q: 'During a solar eclipse, how are the three bodies arranged?', o: ['Sun, Earth, Moon: the Earth is in the middle', 'Earth, Sun, Moon: the Sun is in the middle', 'Sun, Moon, Earth: the Moon is in the middle', 'They form a triangle'], a: 2, why: 'In a solar eclipse the Moon comes between the Sun and the Earth and blocks the sunlight from reaching a part of the Earth.', l: 1 },
      { q: 'The Moon is much smaller than the Sun. How can it cover the whole Sun in a total solar eclipse?', o: ['The Moon is much closer to us, so both look about the same size', 'The Moon grows bigger during an eclipse', 'The Sun shrinks during an eclipse', 'The Moon is brighter than the Sun'], a: 0, why: 'Apparent size depends on real size and distance. A thumb held near your eye can cover a far away head in the same way.', l: 2 },
      { q: 'Four friends watched a solar eclipse. Who was safe?', o: ['Adithya, who looked straight at the Sun for a few seconds', 'Meena, who looked through dark sunglasses', 'Kabir, who used binoculars', 'Aruna, who went to a planetarium event and used the eclipse goggles given there'], a: 3, why: 'Even an eclipsed Sun can damage the eyes and cause blindness. Sunglasses and binoculars do not protect them. Special eclipse goggles at an organised event do.', l: 2 },
      { q: 'What does the Moon look like during a total lunar eclipse?', o: ['Bright white', 'Dark red', 'Bright blue', 'It vanishes completely for a week'], a: 1, why: "When the Moon is fully inside the Earth's shadow, its bright disc turns a dark red colour until it moves out of the shadow.", l: 1 },
      { q: 'Why is a total solar eclipse seen from only a small part of the Earth?', o: ['Most people are asleep at that time', 'The Sun is too small', "The Moon's dark shadow covers only a small area of the Earth", 'It happens only at the poles'], a: 2, why: "The Moon's shadow on the Earth is small and it keeps moving. Only people inside it see the Sun fully covered, and only for a few minutes.", l: 2 },
      { q: 'Riya sees the Big Dipper at 8 PM and again at 10 PM. It has turned a little around the Pole Star. Why?', o: ['The stars of the Big Dipper travel around the Pole Star', 'The Earth has rotated during those two hours', 'The Earth has moved to the other side of the Sun', 'The Moon has pulled the stars along'], a: 1, why: 'The stars only appear to move. The Earth keeps spinning on its axis, which points close to the Pole Star, so the other stars seem to circle around it.', l: 2 },
      { q: 'It is 21 June. Which of these is true for a town in Australia?', o: ['It has its longest day of the year', 'Day and night are exactly equal there', 'It has winter, with short days', 'It has six months of darkness'], a: 2, why: 'In June the Southern Hemisphere leans away from the Sun. Seasons are reversed there, so Australia has winter and short days.', l: 2 },
      { q: 'Suppose the Earth rotated from East to West instead. Where would the Sun appear to rise?', o: ['In the East, as it does now', 'In the West', 'In the North', 'It would not appear to rise at all'], a: 1, why: 'The Sun seems to move opposite to the turning of the Earth. If the Earth turned towards the West, places would meet the sunlight from the western side.', l: 3 },
      { q: 'Which statement must be true at the time of a total lunar eclipse?', o: ['The Moon is between the Sun and the Earth', 'Only people in one small patch of the Earth can see it', 'It can be watched only through eclipse goggles', 'It is a full Moon and the Earth is between the Sun and the Moon'], a: 3, why: "In a lunar eclipse the Earth's shadow falls on the full Moon, so the Earth must be in the middle. It is safe to watch and is seen from a large part of the Earth.", l: 3 },
      { q: 'In a town in the Northern Hemisphere, the Sun rises at 5:30 AM and sets at 7:00 PM. Which date is this most likely to be close to?', o: ['21 June', '22 December', '21 March', '23 September'], a: 0, why: 'From 5:30 AM to 7:00 PM is 13 hours 30 minutes, which is longer than 12 hours. Such long days come around the summer solstice, 21 June.', l: 3 },
      { q: 'About how many times does the Earth spin on its axis while it goes once around the Sun?', o: ['About 12 times', 'About 24 times', 'About 30 times', 'About 365 times'], a: 3, why: 'One revolution takes about 365 days, and the Earth spins once in each day of about 24 hours. So it spins about 365 times in a year.', l: 3 },
      { q: "If the Earth's axis were not tilted at all, which of these would be true?", o: ['There would be no day and night', 'The whole Earth would have summer all year', 'Every place would have about 12 hours of day all year, with no seasons as we know them', 'A year would become much shorter'], a: 2, why: 'Seasons and changing day length come from the tilt. Without it, day and night would be about equal everywhere all year. Rotation would still give day and night.', l: 3 },
      { q: 'Ravi writes: "We have day and night because the Earth goes around the Sun once a year." What is his mistake?', o: ['Day and night come from rotation, which takes about 24 hours, not from revolution', 'The Earth goes around the Sun in 24 hours', 'The Sun goes around the Earth once a day', 'Day and night come only from the tilt of the axis'], a: 0, why: 'The spin of the Earth on its axis turns each place into the sunlight and out of it every 24 hours. Revolution takes a whole year.', l: 3 },
      { q: 'Around 22 December, which of these places has the longest daytime?', o: ['A town in northern India', 'A town on the Equator', 'A town in southern Australia', 'A town in northern Europe'], a: 2, why: 'In December the Southern Hemisphere leans towards the Sun, so days there are longer than 12 hours. The Equator has about 12 hours and northern places have short days.', l: 3 },
      { q: 'It is noon in India and midnight at a place on the opposite side of the Earth. What will be true about 12 hours later?', o: ['It is day at both places', 'It is night at both places', 'It is day in India and night at the other place', 'It is night in India and day at the other place'], a: 3, why: 'In 12 hours the Earth makes half a rotation. India turns to the dark side and the other place turns to face the Sun.', l: 3 },
      { q: 'It is June. Which line correctly compares daytime on the Equator and at the North Pole?', o: ['Equator: about 12 hours. North Pole: sunshine all 24 hours', 'Equator: about 12 hours. North Pole: about 12 hours', 'Equator: 24 hours. North Pole: about 12 hours', 'Equator: about 12 hours. North Pole: darkness all 24 hours'], a: 0, why: 'The Equator always has about 12 hours of day. In June the Northern Hemisphere leans towards the Sun, so the North Pole is in its six months of continuous sunshine.', l: 3 }
    ],
    cards: [
      ['Rotation', 'The spinning of an object on its own axis. The Earth takes about 24 hours.'],
      ['Revolution', 'The motion of one object around another. The Earth takes about 365 days 6 hours to go around the Sun.'],
      ['Which way does the Earth rotate?', 'From West to East (anticlockwise when seen from above the North Pole).'],
      ['Why does the Sun rise in the East?', 'Because the Earth turns from West to East. The Sun only appears to move.'],
      ['Which star hardly seems to move?', "The Pole Star (Dhruva Tara). The Earth's axis points very close to it."],
      ['What causes seasons?', "The tilt of the Earth's axis and the round shape of the Earth. Not the distance from the Sun."],
      ['June in India, June in Australia', 'Summer in India (north leans to the Sun). Winter in Australia.'],
      ['Summer solstice', 'Around 21 June: the longest day in the Northern Hemisphere.'],
      ['Equinox', 'Around 21 March and 23 September: day and night are equal.'],
      ['Solar eclipse', 'The Moon comes between the Sun and the Earth and blocks the sunlight. Never look at the Sun.'],
      ['Lunar eclipse', "The Earth comes between the Sun and the Moon. Its shadow falls on the Moon, which turns dark red."],
      ['Apparent size', 'How big an object looks. It depends on its real size and on how far away it is.']
    ],
    words: [
      ['Apparent motion', 'A motion that we seem to see because we ourselves are moving, like the Sun crossing the sky.'],
      ['Apparent size', 'How big an object looks to the eye. It depends on its real size and its distance.'],
      ['Axis of rotation', 'The imaginary line around which a spinning object turns. For the Earth it joins the North and South Poles.'],
      ['Equator', 'The imaginary line around the middle of the Earth, halfway between the poles.'],
      ['Equinox', 'A day when day and night are equal, around 21 March and 23 September.'],
      ['Hemisphere', 'Half of the Earth. The Equator divides it into the Northern and Southern Hemispheres.'],
      ['Lunar eclipse', "When the Earth blocks sunlight from reaching the Moon and the Earth's shadow falls on the Moon."],
      ['Orbit', 'The path an object takes while going around another object.'],
      ['Partial eclipse', 'An eclipse in which only a part of the Sun or the Moon is covered.'],
      ['Pole Star (Dhruva Tara)', "A star almost in line with the Earth's axis, so it seems to stay still in the northern sky."],
      ['Revolution', 'The motion of an object around another object, such as the Earth around the Sun.'],
      ['Rotation', 'The spinning of an object around its own axis.'],
      ['Solar eclipse', 'When the Moon comes between the Sun and the Earth and blocks the sunlight from reaching us.'],
      ['Star trails', 'Curved lines made by stars in a long exposure photograph, caused by the rotation of the Earth.'],
      ['Summer solstice', 'The longest day of the year. In the Northern Hemisphere it is around 21 June.'],
      ['Tilt of the axis', "The lean of the Earth's axis compared with its orbit. It stays the same all year and causes the seasons."],
      ['Total solar eclipse', 'A solar eclipse in which the Moon covers the Sun completely for people inside its dark shadow.'],
      ['Winter solstice', 'The shortest day of the year. In the Northern Hemisphere it is around 22 December.']
    ],
    mistakes: [
      "The Sun travels across the sky from East to West → The Sun only appears to move. The Earth is turning from West to East.",
      "It is summer when the Earth is nearer to the Sun → Seasons come from the tilt of the axis. The Earth is closest to the Sun in January, during our winter.",
      "Revolution causes day and night → Rotation (the 24 hour spin) causes day and night. Revolution (the yearly trip around the Sun) together with the tilt gives the seasons.",
      "The whole world has summer at the same time → Seasons are opposite in the two hemispheres: summer in India means winter in Australia.",
      "In a lunar eclipse the Moon comes between the Sun and the Earth → That is a solar eclipse. In a lunar eclipse the Earth is in the middle and its shadow falls on the Moon.",
      "It is safe to look at the Sun during an eclipse, or through sunglasses → It is never safe. Only special eclipse goggles or a projected image are safe. A lunar eclipse, however, is safe to watch."
    ]
  };
})();
