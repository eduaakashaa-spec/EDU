/* Science Studio Class 7, Chapter 11: Light: Shadows and Reflections. Data for science7_core.js. */
(function () {
  var NAVY = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RED = '#C23A3A', SKY = '#5AA9E6', YEL = '#F7C948', GREY = '#8a93a6';
  var FF = ' font-family="Plus Jakarta Sans, Arial, sans-serif"';
  function r1(n) { return Math.round(n * 10) / 10; }
  function sv(w, h, lab, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + lab + '"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, size, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + size + '" fill="' + (o.c || NAVY) + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.b ? ' font-weight="700"' : '') + FF + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, extra) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + c + '" stroke-width="' + (w || 2) + '"' + (extra || '') + '/>'; }
  function mk(id, c) { return '<defs><marker id="' + id + '" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0L10,5L0,10z" fill="' + c + '"/></marker></defs>'; }
  function arr(x1, y1, x2, y2, c, id, w, extra) { return ln(x1, y1, x2, y2, c, w, ' marker-end="url(#' + id + ')"' + (extra || '')); }
  function ray(x1, y1, x2, y2, c, id, w) { var mx = (x1 + x2) / 2, my = (y1 + y2) / 2; return arr(x1, y1, mx, my, c, id, w) + ln(mx, my, x2, y2, c, w); }
  function rc(x, y, w, h, fill, extra) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function ci(x, y, r, fill, extra) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function torch(x, y, rot) { return '<g transform="translate(' + r1(x) + ',' + r1(y) + ') rotate(' + (rot || 0) + ')"><rect x="-44" y="-7" width="30" height="14" rx="3" fill="' + NAVY + '"/><path d="M-14,-7L0,-12L0,12L-14,7z" fill="' + SKY + '" stroke="' + NAVY + '" stroke-width="1.5"/></g>'; }
  function sun(x, y, r) { var s = '', i, a; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += ln(x + (r + 4) * Math.cos(a), y + (r + 4) * Math.sin(a), x + (r + 13) * Math.cos(a), y + (r + 13) * Math.sin(a), OR, 3, ' stroke-linecap="round"'); } return s + ci(x, y, r, YEL, ' stroke="' + OR + '" stroke-width="2"'); }
  function moon(x, y, r) { return ci(x, y, r, '#c9ced9', ' stroke="' + GREY + '" stroke-width="2"') + ci(x - r * 0.3, y - r * 0.25, r * 0.2, '#aab1c0') + ci(x + r * 0.35, y + r * 0.2, r * 0.15, '#aab1c0') + ci(x - r * 0.1, y + r * 0.45, r * 0.12, '#aab1c0'); }
  function star(x, y, R) { var p = [], i, a, rr; for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; rr = i % 2 ? R * 0.42 : R; p.push(r1(x + rr * Math.cos(a)) + ',' + r1(y + rr * Math.sin(a))); } return '<polygon points="' + p.join(' ') + '" fill="' + YEL + '" stroke="' + OR + '" stroke-width="2"/>'; }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = sv(360, 260, 'The Sun is luminous. The Moon is non-luminous and only reflects sunlight to the Earth.', '#f4f7ff',
    mk('c11t1-a', OR) + tx(180, 24, 'Who makes its own light?', 14, { a: 'middle', b: 1 }) +
    sun(60, 85, 24) + tx(60, 140, 'Sun: luminous', 12, { a: 'middle' }) +
    moon(295, 88, 20) + tx(295, 56, 'Moon: non-luminous', 12, { a: 'middle' }) +
    ci(200, 205, 24, SKY, ' stroke="' + NAVY + '" stroke-width="2"') + '<path d="M186,196q8,-10 16,-2q6,8 -4,14q-10,2 -12,-12z M206,212q8,-4 10,4q-4,8 -10,-4z" fill="' + GR + '"/>' + tx(200, 248, 'Earth', 12, { a: 'middle' }) +
    arr(98, 84, 270, 87, OR, 'c11t1-a', 2.5) + tx(182, 76, 'sunlight', 12, { a: 'middle', c: OR }) +
    arr(84, 107, 178, 190, OR, 'c11t1-a', 2.5) +
    arr(284, 108, 220, 186, OR, 'c11t1-a', 2.5, ' stroke-dasharray="7 4"') + tx(262, 152, 'reflected', 12, { c: OR }) + tx(262, 167, 'sunlight', 12, { c: OR }) +
    ci(64, 204, 13, YEL, ' opacity="0.6"') + '<ellipse cx="50" cy="200" rx="15" ry="7" fill="#4a3b2a"/>' + ci(33, 200, 5, '#4a3b2a') + tx(62, 234, 'firefly: luminous', 12, { a: 'middle' }));

  function card(x, cy) { return rc(x, cy - 32, 10, 29, '#e9c58f', ' stroke="' + NAVY + '" stroke-width="1.5"') + rc(x, cy + 3, 10, 29, '#e9c58f', ' stroke="' + NAVY + '" stroke-width="1.5"'); }
  var T2 = sv(360, 260, 'Light from a torch passes through three holes in a line and makes a spot on the screen. When one box is moved the light is blocked.', '#fff8ef',
    tx(170, 24, 'Light travels in a straight line', 14, { a: 'middle', b: 1 }) +
    torch(64, 80) + ln(64, 80, 318, 80, OR, 3) + card(120, 80) + card(180, 80) + card(240, 80) +
    rc(318, 44, 8, 72, '#fff', ' stroke="' + NAVY + '" stroke-width="1.5"') + ci(319, 80, 7, YEL, ' stroke="' + OR + '" stroke-width="2"') +
    tx(170, 134, 'Holes in one line: bright spot', 12, { a: 'middle', c: GR, b: 1 }) + tx(326, 134, 'screen', 12, { a: 'middle' }) +
    torch(64, 190) + ln(64, 190, 180, 190, OR, 3) + card(120, 190) + card(180, 176) + card(240, 190) +
    rc(318, 154, 8, 72, '#fff', ' stroke="' + NAVY + '" stroke-width="1.5"') +
    tx(170, 246, 'One box moved: light is stopped', 12, { a: 'middle', c: RED, b: 1 }));

  function matRow(y, slab, after, spot) { return torch(60, y) + ln(60, y, 170, y, OR, 5) + after + rc(170, y - 22, 14, 44, slab[0], ' stroke="' + slab[1] + '" stroke-width="1.5"') + rc(300, y - 24, 8, 48, '#fff', ' stroke="' + NAVY + '" stroke-width="1.5"') + spot; }
  var T3 = sv(360, 260, 'Torch light passes almost fully through clear glass, partly through tracing paper and not at all through cardboard.', '#f4f7ff',
    tx(180, 22, 'What happens when light meets a material?', 14, { a: 'middle', b: 1 }) +
    tx(20, 48, 'Transparent (clear glass): almost all light passes', 12) +
    matRow(80, ['#cfe6fa', SKY], ln(184, 80, 300, 80, OR, 5), ci(301, 80, 9, YEL, ' stroke="' + OR + '" stroke-width="2"')) +
    tx(20, 116, 'Translucent (tracing paper): some light passes', 12) +
    matRow(148, ['#eceef3', GREY], ln(184, 148, 300, 148, OR, 5, ' opacity="0.35"'), ci(301, 148, 9, YEL, ' opacity="0.5"')) +
    tx(20, 184, 'Opaque (cardboard): no light passes, dark shadow', 12) +
    matRow(216, ['#b07a3c', '#7a5226'], '', ci(301, 216, 9, '#33415c')));

  var T4 = sv(360, 260, 'A torch, an opaque ball and a screen. Straight rays pass the edges of the ball and leave a dark shadow on the screen.', '#fff8ef',
    tx(180, 20, 'Shadow: where light cannot reach', 14, { a: 'middle', b: 1 }) +
    '<polygon points="155.6,108.4 320,74.9 320,185.1 155.6,151.6" fill="' + NAVY + '" opacity="0.14"/>' +
    ln(50, 130, 320, 28, OR, 2) + ln(50, 130, 320, 232, OR, 2) + ln(50, 130, 320, 74.9, OR, 2) + ln(50, 130, 320, 185.1, OR, 2) +
    torch(50, 130) + ci(160, 130, 22, RED, ' stroke="' + NAVY + '" stroke-width="2"') +
    rc(320, 22, 8, 216, '#fff', ' stroke="' + NAVY + '" stroke-width="1.5"') + rc(320, 75, 8, 110, '#33415c') +
    tx(30, 162, 'torch', 12, { a: 'middle' }) + ln(160, 154, 160, 196, NAVY, 1) + tx(160, 210, 'opaque ball', 12, { a: 'middle' }) +
    tx(255, 134, 'shadow', 13, { a: 'middle', b: 1 }) + tx(346, 254, 'screen (a wall)', 12, { a: 'end' }));

  var T5 = sv(360, 260, 'A beam from a torch falls on a plane mirror and is sent off in a new direction to make a bright spot on a wall.', '#f4f7ff',
    mk('c11t5-a', OR) + torch(70, 60, 51.8) + ray(70, 60, 180, 200, OR, 'c11t5-a', 3) + ray(180, 200, 300, 47.3, OR, 'c11t5-a', 3) +
    rc(80, 200, 200, 7, '#cfe6fa', ' stroke="' + NAVY + '" stroke-width="1.5"') +
    '<path d="M90,207l-7,8M115,207l-7,8M140,207l-7,8M165,207l-7,8M190,207l-7,8M215,207l-7,8M240,207l-7,8M265,207l-7,8" stroke="' + NAVY + '" stroke-width="1.5"/>' +
    rc(300, 22, 8, 84, '#f3d9b8', ' stroke="' + NAVY + '" stroke-width="1.5"') + ci(300, 47, 7, YEL, ' stroke="' + OR + '" stroke-width="2"') +
    tx(104, 128, 'incoming light', 12, { a: 'end' }) + tx(230, 160, 'reflected light', 12) + tx(322, 122, 'wall', 12, { a: 'middle' }) + tx(288, 34, 'bright spot', 12, { a: 'end' }) +
    tx(180, 232, 'plane mirror', 12, { a: 'middle' }) + tx(180, 252, 'A mirror changes the direction of light', 13, { a: 'middle', b: 1 }));

  function pen(x, clipDx, op) { return '<g opacity="' + op + '">' + rc(x - 4, 110, 8, 60, OR, ' stroke="' + NAVY + '" stroke-width="1.5"') + '<polygon points="' + (x - 4) + ',110 ' + (x + 4) + ',110 ' + x + ',97" fill="' + NAVY + '"/>' + rc(x + clipDx, 120, 4, 30, NAVY) + '</g>'; }
  var T6 = sv(360, 260, 'A pen 20 cm in front of a plane mirror and its image 20 cm behind the mirror, same size and upright.', '#fff8ef',
    tx(180, 24, 'Image in a plane mirror', 14, { a: 'middle', b: 1 }) + tx(180, 50, 'mirror', 12, { a: 'middle' }) +
    ln(180, 58, 180, 186, NAVY, 4) + '<path d="M182,70l8,-8M182,95l8,-8M182,120l8,-8M182,145l8,-8M182,170l8,-8" stroke="' + NAVY + '" stroke-width="1.5"/>' +
    pen(100, -8, 1) + pen(260, 4, 0.45) + tx(100, 88, 'object', 12, { a: 'middle' }) + tx(262, 88, 'image', 12, { a: 'middle' }) +
    ln(100, 200, 177, 200, GR, 2) + ln(100, 195, 100, 205, GR, 2) + ln(177, 195, 177, 205, GR, 2) + ln(183, 200, 260, 200, GR, 2) + ln(183, 195, 183, 205, GR, 2) + ln(260, 195, 260, 205, GR, 2) +
    tx(139, 193, '20 cm', 12, { a: 'middle', c: GR, b: 1 }) + tx(222, 193, '20 cm', 12, { a: 'middle', c: GR, b: 1 }) +
    tx(180, 226, 'Same size, erect, as far behind as in front.', 12, { a: 'middle' }) + tx(180, 245, 'Left and right swap. Not caught on a screen.', 12, { a: 'middle' }));

  var T7 = sv(360, 260, 'Light from the top and bottom of a tree crosses at the pinhole of a box and makes an upside-down image on the screen.', '#f4f7ff',
    tx(180, 22, 'Pinhole camera: image is upside down', 14, { a: 'middle', b: 1 }) +
    rc(190, 70, 120, 120, '#fff8ef', ' stroke="' + NAVY + '" stroke-width="2"') + rc(188, 127, 4, 6, '#f4f7ff') + ln(310, 70, 310, 190, SKY, 4) +
    ln(50, 180, 50, 120, '#8a5a2b', 5) + '<polygon points="30,125 70,125 50,80" fill="' + GR + '"/>' +
    ln(310, 87.1, 310, 138, '#8a5a2b', 4) + '<polygon points="293,134 327,134 310,172.9" fill="' + GR + '"/>' +
    ln(50, 80, 310, 172.9, OR, 2) + ln(50, 180, 310, 87.1, RED, 2) +
    tx(50, 200, 'object', 12, { a: 'middle' }) + ln(174, 212, 189, 136, NAVY, 1) + tx(170, 226, 'pinhole', 12, { a: 'middle' }) +
    tx(352, 226, 'screen (tracing paper)', 12, { a: 'end' }) + tx(345, 58, 'upside-down image', 12, { a: 'end' }));

  var T8 = sv(360, 260, 'A periscope: light from an object behind a wall reflects from mirror 1 down to mirror 2 and then into the eye. A kaleidoscope has three mirrors in a triangle.', '#fff8ef',
    mk('c11t8-a', OR) + tx(180, 26, 'Periscope: two mirrors, a Z-shaped path', 14, { a: 'middle', b: 1 }) +
    '<path d="M150,50H260V100H210V210H100V160H150z" fill="#fff"/><path d="M260,50H150V160H100M100,210H210V100H260" fill="none" stroke="' + NAVY + '" stroke-width="2.5"/>' +
    rc(225, 100, 20, 136, '#d98b5f', ' stroke="#8a4b2b" stroke-width="1.5"') +
    ln(160, 95, 200, 55, SKY, 5) + ln(160, 205, 200, 165, SKY, 5) +
    ci(326, 75, 10, GR) + arr(314, 75, 240, 75, OR, 'c11t8-a', 2.5) + ln(240, 75, 180, 75, OR, 2.5) + ray(180, 75, 180, 185, OR, 'c11t8-a', 2.5) + arr(180, 185, 78, 185, OR, 'c11t8-a', 2.5) +
    '<ellipse cx="60" cy="185" rx="15" ry="9" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + ci(64, 185, 4.5, NAVY) +
    tx(145, 72, 'Mirror 1', 12, { a: 'end' }) + tx(170, 228, 'Mirror 2', 12, { a: 'middle' }) + tx(58, 212, 'eye', 12, { a: 'middle' }) + tx(326, 102, 'object', 12, { a: 'middle' }) + tx(250, 150, 'wall', 12) +
    '<polygon points="285,235 325,235 305,200" fill="#cfe6fa" stroke="' + NAVY + '" stroke-width="2.5"/>' + ci(302, 224, 3, RED) + ci(309, 227, 3, GR) + ci(305, 217, 3, OR) + tx(305, 252, 'kaleidoscope', 12, { a: 'middle' }));

  /* ---------- infographics (800 x 520) ---------- */
  function lab15(x, y, s) { return tx(x, y, s, 15, { a: 'middle' }); }
  var P1 = sv(800, 520, 'Two panels. Luminous: Sun, stars, lightning, flame of a diya, firefly, glowing LED bulb. Non-luminous: Moon, Venus, Mars, mirror, steel plate, cricket ball.', '#f4f7ff',
    tx(400, 42, 'Luminous or non-luminous?', 22, { a: 'middle', b: 1 }) +
    rc(20, 62, 370, 370, '#fff8e1', ' rx="14" stroke="' + YEL + '" stroke-width="2"') + tx(205, 94, 'LUMINOUS: makes its own light', 17, { a: 'middle', b: 1, c: OR }) +
    rc(410, 62, 370, 370, '#eef1f7', ' rx="14" stroke="' + GREY + '" stroke-width="2"') + tx(595, 94, 'NON-LUMINOUS: no light of its own', 17, { a: 'middle', b: 1 }) +
    sun(85, 168, 24) + lab15(85, 230, 'Sun') + star(205, 168, 30) + lab15(205, 230, 'Stars') +
    '<polygon points="330,134 307,172 323,172 317,202 343,162 327,162" fill="' + YEL + '" stroke="' + OR + '" stroke-width="2"/>' + lab15(325, 230, 'Lightning') +
    '<path d="M55,318Q85,350 115,318z" fill="#b5651d"/><path d="M85,318Q71,298 85,274Q99,298 85,318z" fill="' + OR + '"/><path d="M85,316Q79,304 85,292Q91,304 85,316z" fill="' + YEL + '"/>' + lab15(85, 372, 'Flame of a diya') +
    ci(222, 314, 17, YEL, ' opacity="0.65"') + '<ellipse cx="205" cy="310" rx="18" ry="8" fill="#4a3b2a"/><ellipse cx="203" cy="301" rx="13" ry="5" fill="' + SKY + '" opacity="0.7"/>' + ci(185, 310, 6, '#4a3b2a') + lab15(205, 372, 'Firefly') +
    ci(325, 300, 22, '#fff3a6', ' stroke="' + OR + '" stroke-width="2"') + rc(315, 321, 20, 16, GREY) + ln(291, 280, 283, 272, OR, 3) + ln(359, 280, 367, 272, OR, 3) + ln(325, 270, 325, 260, OR, 3) + lab15(325, 372, 'LED bulb (on)') +
    moon(475, 168, 28) + lab15(475, 230, 'Moon') + ci(595, 168, 24, '#ead9a0', ' stroke="#b99b4a" stroke-width="2"') + lab15(595, 230, 'Venus') + ci(715, 168, 22, '#c1653a', ' stroke="#8a4526" stroke-width="2"') + lab15(715, 230, 'Mars') +
    rc(453, 278, 44, 60, '#cfe6fa', ' rx="4" stroke="' + NAVY + '" stroke-width="4"') + ln(462, 300, 474, 288, '#fff', 3) + ln(466, 312, 486, 292, '#fff', 3) + lab15(475, 372, 'Mirror') +
    '<ellipse cx="595" cy="310" rx="36" ry="13" fill="#d5dae3" stroke="' + GREY + '" stroke-width="2"/><ellipse cx="595" cy="310" rx="24" ry="8" fill="#e8ebf1" stroke="' + GREY + '" stroke-width="1.5"/>' + lab15(595, 372, 'Steel plate') +
    ci(715, 308, 22, RED) + '<path d="M700,292Q715,308 700,324M730,292Q715,308 730,324" fill="none" stroke="#fff" stroke-width="2"/>' + lab15(715, 372, 'Cricket ball') +
    tx(205, 412, 'We see them by the light they give out.', 15, { a: 'middle' }) + tx(595, 412, 'We see them when light falls on them.', 15, { a: 'middle' }) +
    rc(20, 446, 760, 56, NAVY, ' rx="12"') + tx(400, 480, 'Moonlight is sunlight that the Moon reflects towards the Earth.', 17, { a: 'middle', c: '#fff', b: 1 }));

  function shPanel(x0, head, d, res, resC, labels) {
    var sx = x0 + 18, scr = x0 + 204, ox = sx + d, s = 16 * 186 / d;
    return rc(x0, 60, 220, 330, '#fff', ' rx="12" stroke="#d9def0" stroke-width="2"') + tx(x0 + 110, 88, head, 15, { a: 'middle', b: 1 }) +
      '<polygon points="' + ox + ',209 ' + scr + ',' + r1(225 - s) + ' ' + scr + ',' + r1(225 + s) + ' ' + ox + ',241" fill="' + NAVY + '" opacity="0.14"/>' +
      ln(sx, 225, scr, 225 - s, OR, 2) + ln(sx, 225, scr, 225 + s, OR, 2) +
      ci(sx, 225, 7, YEL, ' stroke="' + OR + '" stroke-width="2"') + rc(ox - 3, 209, 6, 32, NAVY) +
      rc(scr, 150, 7, 150, '#fff', ' stroke="' + NAVY + '" stroke-width="1.5"') + rc(scr, 225 - s, 7, 2 * s, '#33415c') +
      (labels ? tx(sx + 6, 262, 'torch', 15, { a: 'middle' }) + tx(ox, 198, 'card', 15, { a: 'middle' }) + tx(scr + 7, 142, 'screen', 15, { a: 'end' }) : '') +
      tx(x0 + 110, 340, res, 16, { a: 'middle', b: 1, c: resC }) + tx(x0 + 110, 366, 'shadow ' + r1(2 * s / 32) + ' × the card', 15, { a: 'middle' });
  }
  function chip(x, y, w, s) { return rc(x, y, w, 40, '#fff', ' rx="20" stroke="' + OR + '" stroke-width="2"') + tx(x + w / 2, y + 26, s, 15, { a: 'middle', b: 1 }); }
  var P2 = sv(800, 520, 'Three drawings with the torch and screen fixed. Card in the middle: medium shadow. Card nearer the torch: bigger shadow. Card nearer the screen: smaller shadow.', '#fff8ef',
    tx(400, 40, 'What changes the size of a shadow?', 22, { a: 'middle', b: 1 }) +
    shPanel(30, '1. Card in the middle', 93, 'Medium shadow', NAVY, 1) + shPanel(290, '2. Card nearer the torch', 46.5, 'BIGGER shadow', OR) + shPanel(550, '3. Card nearer the screen', 150, 'Smaller shadow', GR) +
    tx(400, 426, 'To see a shadow you need three things', 17, { a: 'middle', b: 1 }) +
    chip(60, 444, 200, 'a source of light') + tx(278, 471, '+', 22, { a: 'middle', b: 1, c: OR }) + chip(296, 444, 208, 'an opaque object') + tx(522, 471, '+', 22, { a: 'middle', b: 1, c: OR }) + chip(540, 444, 220, 'a screen (wall, ground)'));

  function prop(x, a, b) { return rc(x, 422, 180, 76, '#fff', ' rx="12" stroke="' + NAVY + '" stroke-width="2"') + tx(x + 90, 453, a, 16, { a: 'middle', b: 1, c: OR }) + tx(x + 90, 478, b, 15, { a: 'middle' }); }
  var P3 = sv(800, 520, 'Left: a ray from a ball reflects from a plane mirror into an eye; the image appears 12 cm behind the mirror, as far as the ball is in front. Right: the word AMBULANCE painted reversed reads correctly in a mirror.', '#f4f7ff',
    mk('c11p3-a', OR) + tx(400, 40, 'The image in a plane mirror', 22, { a: 'middle', b: 1 }) +
    rc(20, 58, 450, 350, '#fff', ' rx="14" stroke="#d9def0" stroke-width="2"') + rc(490, 58, 290, 350, '#fff', ' rx="14" stroke="#d9def0" stroke-width="2"') +
    rc(250, 84, 7, 288, '#cfe6fa', ' stroke="' + NAVY + '" stroke-width="2"') + tx(253, 76, 'mirror', 15, { a: 'middle' }) +
    ln(250, 221.5, 170, 221.5, NAVY, 1.5, ' stroke-dasharray="5 4"') +
    '<path d="M214,221.5A36,36 0 0 0 219.9,241.2" fill="none" stroke="' + GR + '" stroke-width="3"/><path d="M214,221.5A36,36 0 0 1 219.9,201.8" fill="none" stroke="' + GR + '" stroke-width="3"/>' +
    ray(130, 300, 250, 221.5, OR, 'c11p3-a', 3) + ray(250, 221.5, 118, 135.2, OR, 'c11p3-a', 3) + ln(257, 226, 370, 300, GREY, 2.5, ' stroke-dasharray="7 5"') +
    ci(130, 300, 12, RED) + ci(370, 300, 12, RED, ' opacity="0.4" stroke="' + RED + '" stroke-dasharray="4 3"') +
    '<ellipse cx="102" cy="124" rx="17" ry="10" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + ci(107, 125, 5, NAVY) +
    tx(102, 104, 'eye', 15, { a: 'middle' }) + tx(112, 305, 'object', 15, { a: 'end' }) + tx(388, 305, 'image', 15) + tx(266, 206, 'equal angles', 15, { c: GR, b: 1 }) +
    ln(130, 336, 248, 336, GR, 2) + ln(130, 330, 130, 342, GR, 2) + ln(248, 330, 248, 342, GR, 2) + ln(259, 336, 370, 336, GR, 2) + ln(259, 330, 259, 342, GR, 2) + ln(370, 330, 370, 342, GR, 2) +
    tx(189, 358, '12 cm', 15, { a: 'middle', c: GR, b: 1 }) + tx(315, 358, '12 cm', 15, { a: 'middle', c: GR, b: 1 }) +
    tx(245, 394, 'The image seems to sit behind the mirror.', 15, { a: 'middle' }) +
    tx(635, 92, 'Left and right swap', 18, { a: 'middle', b: 1 }) + tx(635, 126, 'Painted on the ambulance:', 15, { a: 'middle' }) +
    '<text transform="translate(635,168) scale(-1,1)" text-anchor="middle" font-size="30" font-weight="700" fill="' + RED + '" font-family="Arial, sans-serif">AMBULANCE</text>' +
    arr(635, 182, 635, 212, OR, 'c11p3-a', 3) + tx(635, 240, 'Seen in a rear-view mirror:', 15, { a: 'middle' }) +
    '<text x="635" y="282" text-anchor="middle" font-size="30" font-weight="700" fill="' + GR + '" font-family="Arial, sans-serif">AMBULANCE</text>' +
    tx(635, 326, 'Look the same: A H M O T', 15, { a: 'middle' }) + tx(635, 352, 'Look reversed: B F J P R', 15, { a: 'middle' }) + tx(635, 386, 'This is lateral inversion.', 15, { a: 'middle', b: 1, c: OR }) +
    prop(20, 'Same size', 'as the object') + prop(210, 'Erect', 'upright') + prop(400, 'As far behind', 'as object is in front') + prop(590, 'Not on a screen', 'cannot be caught'));

  function num(x, y, n) { return ci(x, y, 13, NAVY) + tx(x, y + 5, n, 15, { a: 'middle', c: '#fff', b: 1 }); }
  var P4 = sv(800, 520, 'Light from the top of a tree passes straight through the pinhole to the bottom of the screen, and light from the foot of the tree reaches the top, so the image is upside down.', '#fff8ef',
    tx(400, 40, 'Pinhole camera: why the image is upside down', 22, { a: 'middle', b: 1 }) +
    rc(400, 110, 220, 220, '#fff', ' stroke="' + NAVY + '" stroke-width="3"') + rc(397, 215, 6, 10, '#fff8ef') + ln(620, 110, 620, 330, SKY, 6) +
    ln(110, 330, 110, 200, '#8a5a2b', 9) + '<polygon points="78,205 142,205 110,110" fill="' + GR + '"/>' +
    ln(620, 136.6, 620, 222, '#8a5a2b', 7) + '<polygon points="596,217 644,217 620,303.4" fill="' + GR + '"/>' +
    ln(110, 110, 620, 303.4, OR, 3) + ln(110, 330, 620, 136.6, RED, 3) + ci(400, 220, 8, 'none', ' stroke="' + NAVY + '" stroke-width="2"') +
    num(250, 138, '1') + num(250, 304, '2') + num(690, 180, '3') +
    tx(110, 358, 'object (a tree)', 15, { a: 'middle' }) + tx(384, 150, 'pinhole', 15, { a: 'end' }) + ln(378, 156, 396, 212, NAVY, 1.5) +
    tx(630, 96, 'screen (tracing paper)', 15, { a: 'middle' }) + tx(660, 232, 'upside-down', 15) + tx(660, 252, 'image', 15) +
    tx(40, 404, '1  Light from the top of the tree goes straight through the hole to the bottom of the screen.', 15, {}) +
    tx(40, 432, '2  Light from the foot of the tree goes straight through the hole to the top of the screen.', 15, {}) +
    tx(40, 460, '3  The two paths cross at the hole, so the picture is upside down, in its real colours.', 15, {}) +
    tx(40, 496, 'Longer box → bigger image.   Tree farther away → smaller image.', 16, { b: 1, c: OR }));

  function matCol(x0, head, sub, slab, rayOp, sh, shName, ex) {
    return rc(x0, 62, 240, 420, '#fff', ' rx="14" stroke="#d9def0" stroke-width="2"') + tx(x0 + 120, 96, head, 18, { a: 'middle', b: 1 }) + tx(x0 + 120, 120, sub, 15, { a: 'middle' }) +
      torch(x0 + 66, 190) + ln(x0 + 66, 190, x0 + 112, 190, OR, 6) + (rayOp ? ln(x0 + 128, 190, x0 + 200, 190, OR, 6, ' opacity="' + rayOp + '"') : '') +
      rc(x0 + 112, 150, 16, 80, slab[0], ' stroke="' + slab[1] + '" stroke-width="2"') + rc(x0 + 200, 146, 8, 88, '#fff', ' stroke="' + NAVY + '" stroke-width="1.5"') +
      tx(x0 + 120, 274, 'On the wall you see:', 15, { a: 'middle' }) + rc(x0 + 60, 286, 120, 84, '#fff6cf', ' rx="6" stroke="' + YEL + '" stroke-width="2"') + rc(x0 + 98, 300, 44, 56, '#33415c', ' opacity="' + sh + '"') +
      tx(x0 + 120, 400, shName, 16, { a: 'middle', b: 1, c: OR }) + tx(x0 + 120, 432, ex[0], 15, { a: 'middle' }) + tx(x0 + 120, 456, ex[1], 15, { a: 'middle' });
  }
  var P5 = sv(800, 520, 'Three columns: transparent materials let almost all light pass and give a faint shadow; translucent materials let some light pass and give a lighter shadow; opaque materials let no light pass and give a dark shadow.', '#f4f7ff',
    tx(400, 40, 'Three kinds of materials, three kinds of shadow', 22, { a: 'middle', b: 1 }) +
    matCol(20, 'TRANSPARENT', 'light passes almost fully', ['#cfe6fa', SKY], '1', '0.1', 'faint shadow, or none', ['clear glass, clean water,', 'air']) +
    matCol(280, 'TRANSLUCENT', 'light passes partly', ['#eceef3', GREY], '0.35', '0.4', 'lighter shadow', ['tracing paper, butter paper,', 'frosted glass']) +
    matCol(540, 'OPAQUE', 'light does not pass', ['#b07a3c', '#7a5226'], '', '0.92', 'dark shadow', ['cardboard, wood, steel,', 'your own body']) +
    tx(400, 506, 'Same torch, same wall. Only the material in between changes.', 15, { a: 'middle' }));

  /* ---------- labs ---------- */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function setOn(root, sel, attr, val) { [].slice.call(root.querySelectorAll(sel)).forEach(function (b) { b.classList.toggle(b.classList.contains('s7-chipx') ? 'sel' : 'on', b.getAttribute(attr) === String(val)); }); }
  var STG = 'style="width:100%;max-width:560px;display:block;margin:10px auto;border-radius:12px"';

  var labShadow = {
    id: 'shadow', icon: '🔦', title: 'Shadow maker', desc: 'A model with a tiny torch bulb. Move the torch and the object, change the material, and watch the straight rays redraw the shadow.',
    html: function () {
      return '<p class="oc-note"><b>Predict first:</b> if the object moves towards the torch, will the shadow on the screen grow or shrink? Then slide and check.</p>' +
        '<div class="oc-ctl"><label>Torch position</label><input type="range" data-k="t" min="30" max="180" value="60" aria-label="Torch position"><label>Object position</label><input type="range" data-k="o" min="230" max="500" value="360" aria-label="Object position"></div>' +
        '<div class="oc-ctl"><label>Object made of</label><button type="button" class="s7-btn on" data-m="0">Cardboard</button><button type="button" class="s7-btn" data-m="1">Tracing paper</button><button type="button" class="s7-btn" data-m="2">Clear glass</button></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-act="torch">Torch is ON (tap to switch off)</button><button type="button" class="s7-btn" data-act="reset">↺ Reset</button></div>' +
        '<div data-stage></div><div class="oc-note" data-read></div><div data-miss></div>';
    },
    init: function (root) {
      var S, done;
      var MISS = ['Make the shadow twice as tall as the object (about 20 cm).', 'Make the shadow nearly the same size as the object (under 11 cm).', 'Make a lighter shadow without moving anything.', 'Make the shadow vanish while the object stays in place.'];
      function reset() { S = { t: 60, o: 360, m: 0, on: true }; done = [0, 0, 0, 0]; root.querySelector('[data-k="t"]').value = 60; root.querySelector('[data-k="o"]').value = 360; draw(); }
      function draw() {
        var k = (520 - S.t) / (S.o - S.t), sh = 25 * k, y1 = Math.max(10, 150 - sh), y2 = Math.min(290, 150 + sh), b = '';
        if (S.on) {
          b += '<polygon points="' + S.t + ',150 520,10 520,290" fill="' + YEL + '" opacity="0.22"/>';
          b += '<polygon points="' + S.o + ',125 520,' + r1(150 - sh) + ' 520,' + r1(150 + sh) + ' ' + S.o + ',175" fill="' + NAVY + '" opacity="' + [0.3, 0.14, 0.05][S.m] + '"/>';
          b += ln(S.t, 150, 520, 150 - sh, OR, 2) + ln(S.t, 150, 520, 150 + sh, OR, 2);
        }
        b += rc(520, 10, 9, 280, S.on ? '#fffbe6' : '#c9cedb', ' stroke="' + NAVY + '" stroke-width="1.5"');
        if (S.on) b += rc(520, y1, 9, y2 - y1, '#1c2742', ' opacity="' + [0.92, 0.45, 0.14][S.m] + '"');
        b += torch(S.t, 150) + rc(S.o - 3, 125, 6, 50, [NAVY, '#d7dae2', '#bfe0fb'][S.m], ' stroke="' + [NAVY, GREY, SKY][S.m] + '" stroke-width="1.5"');
        b += tx(Math.max(22, S.t - 22), 182, 'torch', 13, { a: 'middle' }) + tx(S.o, 114, 'object', 13, { a: 'middle' }) + tx(512, 26, 'screen', 13, { a: 'end' });
        root.querySelector('[data-stage]').innerHTML = '<svg viewBox="0 0 560 300" ' + STG + ' role="img" aria-label="Torch, object and screen with the shadow drawn by straight rays"><rect width="560" height="300" rx="14" fill="' + (S.on ? '#f4f7ff' : '#aab1c4') + '"/>' + b + '</svg>';
        var cm = r1(10 * k), txt;
        if (!S.on) txt = 'The torch is off. No light reaches the screen, so there is no shadow to see.';
        else {
          txt = 'Object: 10 cm tall. Shadow: <b>' + cm + ' cm</b> tall (' + r1(k) + ' times the object).' + (sh > 140 ? ' The shadow is now taller than the screen.' : '');
          txt += S.m === 1 ? ' Tracing paper is translucent: some light gets through, so the shadow is lighter.' : S.m === 2 ? ' Clear glass is transparent: almost all light gets through, so the shadow is very faint.' : ' Cardboard is opaque: it blocks the light, so the shadow is dark.';
        }
        root.querySelector('[data-read]').innerHTML = txt;
        if (S.on && k >= 1.9 && k <= 2.1) done[0] = 1;
        if (S.on && k <= 1.1) done[1] = 1;
        if (S.on && S.m === 1) done[2] = 1;
        if (!S.on) done[3] = 1;
        var all = done[0] && done[1] && done[2] && done[3];
        root.querySelector('[data-miss]').innerHTML = '<p class="oc-small" style="margin:8px 0 4px"><b>Missions</b></p>' + MISS.map(function (m, i) { return '<div>' + (done[i] ? '✅ ' : '⬜ ') + m + '</div>'; }).join('') +
          (all ? '<div class="oc-good" role="status"><b>All four missions done.</b> Object nearer the torch → bigger shadow. Object nearer the screen → smaller shadow. No light → no shadow.</div>' : '');
        root.querySelector('[data-act="torch"]').textContent = S.on ? 'Torch is ON (tap to switch off)' : 'Torch is OFF (tap to switch on)';
        setOn(root, '[data-m]', 'data-m', S.m);
      }
      root.addEventListener('input', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (!k) return; S[k] = +e.target.value; draw(); });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.hasAttribute('data-m')) { S.m = +b.getAttribute('data-m'); draw(); }
        else if (b.getAttribute('data-act') === 'torch') { S.on = !S.on; draw(); }
        else if (b.getAttribute('data-act') === 'reset') reset();
      });
      reset();
    }
  };

  var SETS = {
    lum: { name: '💡 Own light or not?', how: 'Tap an item, then tap the box where it belongs. Ask yourself: does it give out its own light?', think: 'Think again: does it make its own light, or do we see it only when light falls on it?', bins: ['Luminous', 'Non-luminous'],
      items: [['Sun', 0, 'The Sun gives out its own light.'], ['Moon', 1, 'The Moon only reflects the light of the Sun.'], ['Firefly', 0, 'A firefly makes its own light to communicate.'], ['Flame of a diya', 0, 'A flame gives out its own light.'], ['Mirror', 1, 'A mirror only reflects light that falls on it.'], ['Pole Star', 0, 'It is a star, and stars give out their own light.'], ['Venus', 1, 'Venus is a planet. It shines by reflecting sunlight.'], ['Glowing LED bulb', 0, 'A switched-on LED gives out its own light.'], ['Lightning', 0, 'A lightning flash gives out its own light.'], ['Mars', 1, 'Mars is a planet. It reflects the light of the Sun.'], ['Steel plate', 1, 'A steel plate is shiny because it reflects light.'], ['Torch (switched on)', 0, 'The lit bulb of a torch gives out light.']] },
    mat: { name: '🪟 Does light pass?', how: 'Tap an item, then tap its box. Ask yourself: how much torch light would get through it?', think: 'Think again: would a torch spot behind it be bright, dim or missing?', bins: ['Transparent', 'Translucent', 'Opaque'],
      items: [['Clear glass window', 0, 'Light passes almost completely through clear glass.'], ['Tracing paper', 1, 'Only part of the light gets through tracing paper.'], ['Cardboard', 2, 'Cardboard blocks the light.'], ['Clean water in a glass', 0, 'Clean water lets almost all light through.'], ['Frosted glass', 1, 'Frosted glass lets some light in, but you cannot see clearly through it.'], ['Wooden door', 2, 'Wood does not let light pass.'], ['Butter paper', 1, 'Butter paper lets light pass partly.'], ['Steel plate', 2, 'Steel blocks light, and its shiny surface reflects it.'], ['Clear plastic wrap', 0, 'You can see clearly through it, so it is transparent.'], ['Brick wall', 2, 'No light passes through a brick wall.'], ['Air', 0, 'Light passes through clean air almost completely.'], ['Oiled paper', 1, 'A patch of oil on paper lets some light through.']] }
  };
  var labSort = {
    id: 'sort', icon: '🗂️', title: 'Sorting games', desc: 'Two games: sort things by whether they make their own light, then by how much light passes through them.',
    html: function () { return '<div data-box></div>'; },
    init: function (root) {
      var S;
      function start(mode) { var n = SETS[mode].items.length, o = []; for (var i = 0; i < n; i++) o.push(i); S = { mode: mode, order: shuffle(o), placed: {}, sel: null, ok: 0, miss: 0, msg: '' }; render(); }
      function render() {
        var set = SETS[S.mode], n = set.items.length, h = '<div class="oc-ctl"><label>Choose a game</label>';
        ['lum', 'mat'].forEach(function (m) { h += '<button type="button" class="s7-btn' + (m === S.mode ? ' on' : '') + '" data-mode="' + m + '">' + SETS[m].name + '</button>'; });
        h += '</div><p class="oc-small">' + set.how + '</p><div class="s7-drop" style="margin-bottom:10px">';
        var left = S.order.filter(function (i) { return S.placed[i] === undefined; });
        h += left.length ? left.map(function (i) { return '<button type="button" class="s7-chipx' + (S.sel === i ? ' sel' : '') + '" data-item="' + i + '">' + set.items[i][0] + '</button>'; }).join('') : '<span class="oc-small">Everything is sorted.</span>';
        h += '</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px">';
        set.bins.forEach(function (b, bi) {
          h += '<div data-bin="' + bi + '" style="cursor:pointer"><b style="color:' + NAVY + '">' + b + '</b><div class="s7-drop" style="margin-top:4px">' + S.order.filter(function (i) { return S.placed[i] === bi; }).map(function (i) { return '<span class="s7-chipx ok">' + set.items[i][0] + '</span>'; }).join('') + '</div></div>';
        });
        h += '</div>' + S.msg + '<div class="oc-ctl" style="margin-top:10px"><span class="oc-small">Sorted: ' + S.ok + ' of ' + n + ' · wrong taps: ' + S.miss + '</span><button type="button" class="s7-btn" data-again="1">↺ Play again</button></div>';
        root.querySelector('[data-box]').innerHTML = h;
      }
      root.addEventListener('click', function (e) {
        var t = e.target.closest('[data-mode],[data-item],[data-bin],[data-again]'); if (!t) return;
        var set = SETS[S.mode];
        if (t.hasAttribute('data-mode')) return start(t.getAttribute('data-mode'));
        if (t.hasAttribute('data-again')) return start(S.mode);
        if (t.hasAttribute('data-item')) { S.sel = +t.getAttribute('data-item'); S.msg = ''; return render(); }
        if (S.sel === null) { S.msg = '<div class="oc-note" role="status">Tap an item first, then tap a box.</div>'; return render(); }
        var it = set.items[S.sel], bin = +t.getAttribute('data-bin');
        if (bin === it[1]) {
          S.placed[S.sel] = bin; S.ok++; S.sel = null;
          S.msg = '<div class="oc-good" role="status"><b>✅ ' + it[0] + ': ' + set.bins[bin].toLowerCase() + '.</b> ' + it[2] + (S.ok === set.items.length ? '<br><b>All ' + S.ok + ' sorted' + (S.miss ? ' with ' + S.miss + ' wrong tap' + (S.miss > 1 ? 's' : '') + '. Play again to beat that.' : ' with no wrong taps. Excellent.') + '</b>' : '') + '</div>';
        } else { S.miss++; S.msg = '<div class="oc-alert" role="status"><b>❌ Not ' + set.bins[bin].toLowerCase() + '.</b> ' + set.think + '</div>'; }
        render();
      });
      start('lum');
    }
  };

  var SYM = 'AHMOTUVWXY';
  var labMirror = {
    id: 'mirror', icon: '🪞', title: 'Plane mirror', desc: 'A model of a flat mirror. Change the angle of the incoming ray and the distance of the object, then predict how a letter looks in the mirror.',
    html: function () {
      return '<div class="oc-ctl"><label>Angle of the incoming ray</label><input type="range" data-k="a" min="10" max="70" value="30" aria-label="Angle of the incoming ray"><label>Object distance from mirror</label><input type="range" data-k="d" min="40" max="200" value="120" aria-label="Object distance"></div>' +
        '<div class="oc-ctl"><label>Pick a letter</label>' + 'RFATPJOBML'.split('').map(function (c) { return '<button type="button" class="s7-chipx" data-l="' + c + '"><b>' + c + '</b></button>'; }).join('') + '</div>' +
        '<div class="oc-ctl"><label>Predict: in the mirror, will this letter look…</label><button type="button" class="s7-btn" data-p="1">the same</button><button type="button" class="s7-btn" data-p="0">turned around</button><button type="button" class="s7-btn" data-act="reset">↺ Reset</button></div>' +
        '<div data-stage></div><div class="oc-note" data-read></div><div data-msg></div>';
    },
    init: function (root) {
      var S;
      function reset() { S = { a: 30, d: 120, L: 'R', shown: false, right: 0, tried: 0, msg: '' }; root.querySelector('[data-k="a"]').value = 30; root.querySelector('[data-k="d"]').value = 120; draw(); }
      function draw() {
        var a = S.a * Math.PI / 180, ox = 280 - S.d, ix = 280 + S.d, oy = 230, My = oy - S.d * Math.tan(a), hit = My >= 18, b = mk('c11l3-a', OR), ca = Math.cos(a), sa = Math.sin(a);
        b += rc(280, 15, 7, 290, '#cfe6fa', ' stroke="' + NAVY + '" stroke-width="1.5"') + tx(283, 11, 'plane mirror', 12, { a: 'middle' });
        if (hit) {
          var lx = S.a < 25 ? 210 : 280 - 64 * Math.cos(a / 2), off = S.a < 25 ? 70 * Math.tan(a) + 13 : 62 * Math.sin(a / 2);
          b += ln(180, My, 280, My, NAVY, 1.5, ' stroke-dasharray="5 4"');
          b += '<path d="M240,' + r1(My) + 'A40,40 0 0 0 ' + r1(280 - 40 * ca) + ',' + r1(My + 40 * sa) + '" fill="none" stroke="' + GR + '" stroke-width="2.5"/><path d="M240,' + r1(My) + 'A40,40 0 0 1 ' + r1(280 - 40 * ca) + ',' + r1(My - 40 * sa) + '" fill="none" stroke="' + GR + '" stroke-width="2.5"/>';
          b += tx(lx, My + off + 4, S.a + '°', 12, { a: 'middle', c: GR, b: 1 }) + tx(lx, My - off + 4, S.a + '°', 12, { a: 'middle', c: GR, b: 1 });
          b += ray(ox, oy, 280, My, OR, 'c11l3-a', 3) + arr(280, My, 280 - 110 * ca, My - 110 * sa, OR, 'c11l3-a', 3) + ln(280 - 110 * ca, My - 110 * sa, 280 - 420 * ca, My - 420 * sa, OR, 3);
          b += ln(287, My + 7 * Math.tan(a), ix, oy, GREY, 2, ' stroke-dasharray="6 5"');
        } else b += ln(ox, oy, ox + 600 * ca, oy - 600 * sa, OR, 3);
        b += ln(ox + 9, 246, 277, 246, GR, 1.5) + ln(290, 246, ix - 9, 246, GR, 1.5) + tx((ox + 280) / 2, 242, r1(S.d / 10) + ' cm', 12, { a: 'middle', c: GR, b: 1 }) + tx((ix + 288) / 2, 242, r1(S.d / 10) + ' cm', 12, { a: 'middle', c: GR, b: 1 });
        b += ci(ox, oy, 6, YEL, ' stroke="' + OR + '" stroke-width="2"') + ci(ix, oy, 6, YEL, ' opacity="0.5" stroke="' + OR + '" stroke-width="2" stroke-dasharray="3 2"');
        b += '<text x="' + ox + '" y="298" text-anchor="middle" font-size="54" font-weight="700" fill="' + NAVY + '" font-family="Arial, sans-serif">' + S.L + '</text>';
        b += S.shown ? '<text transform="translate(' + ix + ',298) scale(-1,1)" text-anchor="middle" font-size="54" font-weight="700" fill="' + NAVY + '" opacity="0.55" font-family="Arial, sans-serif">' + S.L + '</text>' : '<text x="' + ix + '" y="298" text-anchor="middle" font-size="54" font-weight="700" fill="' + GREY + '" font-family="Arial, sans-serif">?</text>';
        b += tx(ox, 316, 'object', 12, { a: 'middle' }) + tx(ix, 316, 'image', 12, { a: 'middle' });
        root.querySelector('[data-stage]').innerHTML = '<svg viewBox="0 0 560 320" ' + STG + ' role="img" aria-label="A ray of light reflecting from a plane mirror, with the object in front and its image behind"><rect width="560" height="320" rx="14" fill="#f4f7ff"/>' + b + '</svg>';
        root.querySelector('[data-read]').innerHTML = (hit ? 'Incoming ray: <b>' + S.a + '°</b> from the dashed line. Reflected ray: <b>' + S.a + '°</b> on the other side. Follow the grey dashes: the reflected ray seems to come from the image. ' : '<b>This ray passes above the mirror, so it is not reflected.</b> Make the angle smaller or bring the object closer. ') +
          'Object: <b>' + r1(S.d / 10) + ' cm</b> in front. Image: <b>' + r1(S.d / 10) + ' cm</b> behind the mirror.<br><span class="oc-small">Going further (Class 8): the dashed line is called the normal, and the two angles are always equal.</span>';
        root.querySelector('[data-msg]').innerHTML = S.msg + (S.tried ? '<p class="oc-small">Predictions right: ' + S.right + ' of ' + S.tried + '. Pick another letter.</p>' : '');
        setOn(root, '[data-l]', 'data-l', S.L);
      }
      root.addEventListener('input', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (!k) return; S[k] = +e.target.value; draw(); });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.hasAttribute('data-l')) { S.L = b.getAttribute('data-l'); S.shown = false; S.msg = ''; draw(); }
        else if (b.getAttribute('data-act') === 'reset') reset();
        else if (b.hasAttribute('data-p')) {
          if (S.shown) { S.msg = '<div class="oc-note" role="status">You have already tested ' + S.L + '. Pick another letter and predict again.</div>'; return draw(); }
          var same = SYM.indexOf(S.L) >= 0, good = (b.getAttribute('data-p') === '1') === same;
          S.shown = true; S.tried++; if (good) S.right++;
          S.msg = '<div class="' + (good ? 'oc-good' : 'oc-alert') + '" role="status"><b>' + (good ? '✅ Good prediction. ' : '❌ Look at the image. ') + '</b>' + (same ? 'Left and right swap, but the left half of ' + S.L + ' matches its right half, so it looks unchanged.' : 'Left and right swap, so ' + S.L + ' appears turned around. This is lateral inversion. It is still upright.') + '</div>';
          draw();
        }
      });
      reset();
    }
  };

  var PLANT = '<polygon points="-14,60 14,60 10,36 -10,36" fill="#b5651d"/><line x1="0" y1="36" x2="0" y2="-18" stroke="' + GR + '" stroke-width="5"/><ellipse cx="0" cy="-22" rx="24" ry="20" fill="' + GR + '"/><circle cx="0" cy="-50" r="10" fill="' + RED + '"/>';
  var PQ = [['You slide the screen back, so the box gets longer. The image becomes…', 0, 'A longer box gives the crossing rays more room to spread, so the image is bigger.'], ['You carry the camera farther from the plant. The image becomes…', 1, 'From farther away the rays from top and bottom enter at a smaller slant, so the image is smaller.']];
  var labPin = {
    id: 'pinhole', icon: '📷', title: 'Pinhole camera', desc: 'A model of the sliding-box pinhole camera. Predict first, then change the object distance and the box length and watch the upside-down image.',
    html: function () {
      return PQ.map(function (q, i) { return '<div class="oc-ctl"><label>Predict ' + (i + 1) + ': ' + q[0] + '</label>' + ['bigger', 'smaller', 'the same size'].map(function (o, j) { return '<button type="button" class="s7-chipx" data-q="' + i + '" data-v="' + j + '">' + o + '</button>'; }).join('') + '</div>'; }).join('') +
        '<div data-pmsg></div><div class="oc-ctl"><label>Plant distance from pinhole</label><input type="range" data-k="u" min="100" max="300" value="200" aria-label="Object distance"><label>Box length (pinhole to screen)</label><input type="range" data-k="v" min="40" max="180" value="80" aria-label="Box length"><button type="button" class="s7-btn" data-act="reset">↺ Reset</button></div>' +
        '<div data-stage></div><div class="oc-note" data-read></div><div data-msg></div>';
    },
    init: function (root) {
      var S;
      function reset() {
        S = { u: 200, v: 80, half: false }; root.querySelector('[data-k="u"]').value = 200; root.querySelector('[data-k="v"]').value = 80;
        [].slice.call(root.querySelectorAll('[data-q]')).forEach(function (b) { b.classList.remove('ok', 'no'); b.disabled = false; });
        root.querySelector('[data-pmsg]').innerHTML = ''; draw();
      }
      function draw() {
        var ox = 330 - S.u, sx = 330 + S.v, s = S.v / S.u, b = '';
        b += rc(330, 40, S.v, 220, '#e6ebf8', ' stroke="' + NAVY + '" stroke-width="1.5"') + ln(330, 40, 330, 146, NAVY, 4) + ln(330, 154, 330, 260, NAVY, 4) + rc(sx - 3, 40, 6, 220, '#fff', ' stroke="' + SKY + '" stroke-width="2"');
        b += '<g transform="translate(' + ox + ',150)">' + PLANT + '</g><g transform="translate(' + sx + ',150) scale(' + r1(s * 100) / 100 + ',' + (-r1(s * 100) / 100) + ')">' + PLANT + '</g>';
        b += ln(ox, 90, sx, 150 + 60 * s, OR, 2) + ln(ox, 210, sx, 150 - 60 * s, SKY, 2);
        b += tx(Math.max(26, ox), 232, 'plant', 13, { a: 'middle' }) + tx(330, 30, 'pinhole', 13, { a: 'middle' }) + tx(sx, 280, 'screen', 13, { a: 'middle' });
        root.querySelector('[data-stage]').innerHTML = '<svg viewBox="0 0 560 300" ' + STG + ' role="img" aria-label="A plant, a box with a pinhole and the upside-down image on the screen"><rect width="560" height="300" rx="14" fill="#fff8ef"/>' + b + '</svg>';
        var im = r1(30 * s);
        root.querySelector('[data-read]').innerHTML = 'Plant: 30 cm tall, <b>' + r1(S.u / 4) + ' cm</b> from the pinhole. Box: <b>' + r1(S.v / 4) + ' cm</b> long. Image: <b>' + im + ' cm</b> tall, upside down, ' + (S.v === S.u ? 'the same size as' : S.v < S.u ? 'smaller than' : 'bigger than') + ' the plant. The red flower is at the bottom of the image.';
        if (Math.abs(30 * s - 15) < 0.4) S.half = true;
        root.querySelector('[data-msg]').innerHTML = S.half ? '<div class="oc-good" role="status"><b>✅ Challenge done.</b> The image is half as tall as the plant when the box is half as long as the distance to the plant.</div>' : '<p class="oc-small"><b>Challenge:</b> make the image exactly half as tall as the plant (15 cm).</p>';
      }
      root.addEventListener('input', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (!k) return; S[k] = +e.target.value; draw(); });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.getAttribute('data-act') === 'reset') return reset();
        if (!b.hasAttribute('data-q')) return;
        var qi = +b.getAttribute('data-q'), good = +b.getAttribute('data-v') === PQ[qi][1];
        [].slice.call(root.querySelectorAll('[data-q="' + qi + '"]')).forEach(function (x) { x.classList.remove('ok', 'no'); if (+x.getAttribute('data-v') === PQ[qi][1]) x.classList.add('ok'); x.disabled = true; });
        if (!good) b.classList.add('no');
        root.querySelector('[data-pmsg]').innerHTML = '<div class="' + (good ? 'oc-good' : 'oc-alert') + '" role="status"><b>' + (good ? '✅ Right. ' : '❌ Not quite. ') + '</b>' + PQ[qi][2] + ' Now test it with the sliders.</div>';
      });
      reset();
    }
  };

  /* ---------- chapter data ---------- */
  window.SCI7 = {
    id: 'ch11',
    big: 'Light travels in <b>straight lines</b>. That one idea explains why opaque things cast <b>shadows</b>, how a mirror <b>reflects</b> light to form an image, and why a pinhole camera shows the world upside down.',
    learn: [
      'Tell luminous objects from non-luminous objects.',
      'Show with simple tests that light travels in a straight line.',
      'Sort materials as transparent, translucent or opaque by how much light passes.',
      'Explain how a shadow forms and what changes its size.',
      'Describe how a mirror reflects light and what the image in a plane mirror is like.',
      'Explain how a pinhole camera makes an upside-down image.',
      'Describe how a periscope and a kaleidoscope use mirrors.'
    ],
    facts: [
      ['☀️', '8 min 20 s', 'time sunlight takes to reach the Earth'],
      ['🌙', 'No light of its own', 'the Moon only reflects sunlight'],
      ['🚑', 'Mirror writing', 'AMBULANCE is painted reversed so drivers ahead can read it in their mirrors'],
      ['🔺', '3 mirrors', 'inside a kaleidoscope make its endless patterns']
    ],
    topics: [
      { id: 'sources', icon: '☀️', name: 'Sources of light', idea: 'Some objects give out their own light. They are called <b>luminous</b>. Objects that do not give out their own light are <b>non-luminous</b>. We see them only when light from somewhere else falls on them.',
        points: ['The Sun is our main natural source of light. Stars, lightning, fire and fireflies also give out light.', 'People first made light with fire, then with oil, wax and gas lamps. Today most lighting is electric.', 'The Moon is non-luminous. Moonlight is sunlight reflected by the Moon.', 'LED lamps use much less electricity and last longer than older lamps. Old LED lamps should be recycled, not thrown in the dustbin.'],
        svg: T1, tryit: 'At dusk, walk through your home and list five things that give out their own light and five things you can see only because light falls on them.',
        ask: ['The planet Venus shines brightly in the evening sky. Is it luminous?', 'No. Venus is a planet and does not make light. It shines because it reflects the light of the Sun, just as the Moon does.'] },
      { id: 'straight', icon: '📏', name: 'Light travels in a straight line', idea: 'Light from a torch reaches a screen through three holes only when all the holes are in one line. You can see a flame through a straight pipe but not through a bent one. Both tests show that light travels in a straight line.',
        points: ['Three matchbox trays with holes at the same height: a bright spot appears on the screen.', 'Move one box a little and the spot vanishes, because the light is stopped.', 'A beam of light in slightly milky water is seen as a straight path.', 'We draw light as straight lines with arrows. These lines are called rays.'],
        svg: T2, tryit: 'Look at a switched-on torch or a lit lamp across the room through a straight drinking straw. Now bend the straw and look again. Can you still see the light?',
        ask: ['You are hiding behind a pillar. Why can your friend not see you?', 'Light from you travels in straight lines and the pillar blocks it. The light cannot bend around the pillar to reach your friend, so you stay hidden.'] },
      { id: 'materials', icon: '🪟', name: 'Transparent, translucent, opaque', idea: 'Put different things in front of a torch and watch the spot on the wall. How much light passes tells you the kind of material.',
        points: ['<b>Transparent</b>: light passes almost completely. Clear glass, clean water, air.', '<b>Translucent</b>: light passes partly. Tracing paper, butter paper, frosted glass.', '<b>Opaque</b>: light does not pass. Cardboard, wood, metal, a thick book.', 'Scientists predict first and then test. Write your guess before you hold each object in the light.'],
        svg: T3, tryit: 'In a dim room, shine a torch on a wall. Hold a clear plastic cover, a sheet of butter paper and a notebook in the beam, one by one. Predict first, then note how bright the spot stays.',
        ask: ['Why are bathroom windows often made of frosted glass and not clear glass?', 'Frosted glass is translucent. It lets daylight in, but things cannot be seen clearly through it, so it gives light and privacy together.'] },
      { id: 'shadow', icon: '👤', name: 'How shadows form', idea: 'When an opaque object stands in the path of light, the light is blocked. The dark patch on the screen where the light does not reach is the <b>shadow</b>.',
        points: ['You need three things: a source of light, an opaque object and a screen. A wall, the floor or the ground can be the screen.', 'Object nearer the light → bigger shadow. Object nearer the screen → smaller shadow. Tilting the object changes the shape.', 'The colour of an opaque object does not change the colour of its shadow.', 'Opaque objects make dark shadows, translucent objects make lighter ones, and some transparent objects make faint shadows.', 'Your shadow in sunlight is long in the morning and evening and shortest around noon, when the Sun is highest.'],
        svg: T4, tryit: 'Make hand shadows of a bird or a deer on a wall with a torch. Move your hands towards the torch and then towards the wall. What happens to the size of the shadow?',
        ask: ['A bird flying very high makes no shadow on the ground, but a bird swooping low does. Why?', 'The Sun is a large source of light. When the bird is far above the ground, light from different parts of the Sun reaches the ground behind it, so the shadow becomes too faint and blurred to see. Near the ground the shadow is small, dark and sharp.'] },
      { id: 'reflect', icon: '✨', name: 'Reflection of light', idea: 'A shiny steel plate or a mirror can send sunlight onto a wall that is in the shade. The mirror changes the direction of the light that falls on it. This is called <b>reflection of light</b>.',
        points: ['A <b>plane mirror</b> is a flat mirror, not a curved one.', 'Tilt the mirror and the bright spot on the wall moves.', 'A thin beam made with a comb slit and a torch shows the path: straight to the mirror, then straight away in a new direction.', 'Light still travels in straight lines before and after it is reflected.'],
        svg: T5, tryit: 'In a dim room, shine a torch on a small mirror or a steel plate lying on a table and find the bright spot on the wall or ceiling. Tilt the mirror to move the spot. Never send the light into anyone’s eyes.',
        ask: ['A polished steel plate held in torch light gives a shadow on one wall and a bright patch on the opposite wall. Why both?', 'The plate is opaque, so it blocks light and makes a shadow behind it. Its shiny surface also reflects the light that falls on it, which makes the bright patch on the other side.'] },
      { id: 'image', icon: '🪞', name: 'Images in a plane mirror', idea: 'Put a pen in front of a mirror. A similar pen seems to stand behind the mirror. The real pen is the <b>object</b>, and what you see in the mirror is its <b>image</b>.',
        points: ['The image is the <b>same size</b> as the object.', 'The image is <b>erect</b>, which means upright.', 'The image <b>cannot be obtained on a screen</b>, whether the screen is in front of or behind the mirror.', 'Move closer and your image comes closer. It is as far behind the mirror as you are in front.', 'Left appears right and right appears left. This is <b>lateral inversion</b>.'],
        svg: T6, tryit: 'Write your name in capital letters on paper and hold it facing a mirror. Which letters look the same and which look turned around? Then raise your left hand and watch your image.',
        ask: ['Why is the word AMBULANCE painted in reversed letters on the front of the van?', 'A driver ahead sees the ambulance in a rear-view mirror. The mirror swaps left and right, so the reversed letters read correctly as AMBULANCE and the driver can quickly give way.'] },
      { id: 'pinhole', icon: '📷', name: 'Pinhole camera', idea: 'In a pinhole camera, light from an object passes through a tiny hole and forms an image on a screen. The image is <b>inverted</b>, which means upside down.',
        points: ['Light from the top of the object travels straight through the hole to the bottom of the screen. Light from the bottom reaches the top.', 'The image shows the real colours of the scene.', 'A sliding camera uses two boxes: a pinhole on the big box and a tracing paper screen on the small box.', 'Unlike a mirror image, a pinhole image <b>can</b> be seen on a screen.'],
        svg: T7, tryit: 'Ask an adult to prick one tiny hole in the bottom of a paper cup. Cover the open end with tracing paper held by a rubber band. From inside a dim room, point the hole at a bright window and look at the tracing paper. Never point it at the Sun.',
        ask: ['How is a pinhole image different from the image in a plane mirror?', 'A pinhole image is upside down and forms on a screen. A plane mirror image is upright, shows left and right swapped, and cannot be caught on a screen.'] },
      { id: 'useful', icon: '🔭', name: 'Periscope and kaleidoscope', idea: 'Straight-line travel and reflection together help us build useful things. A <b>periscope</b> lets you see over or around something. A <b>kaleidoscope</b> makes beautiful patterns.',
        points: ['A periscope has two plane mirrors in a Z-shaped box. Light reflects from the first mirror to the second and then into your eye.', 'Periscopes are used in submarines and tanks, and by soldiers to look out of bunkers.', 'A kaleidoscope has three mirror strips joined as a triangle inside a tube, with pieces of coloured bangles or beads at one end.', 'The mirrors make reflections of reflections, so you get many images. Turn the tube and the pattern changes every time.'],
        svg: T8, tryit: 'Stand two small mirrors or two shiny steel plates upright at an angle, like an open book, and place a small toy between them. Count the images. Make the angle smaller and count again.',
        ask: ['Would a periscope work if its two mirrors were replaced by two pieces of cardboard?', 'No. Cardboard does not reflect light in one clear direction the way a mirror does, so the light from the object would not be sent down the tube and into your eye.'] }
    ],
    pics: [
      { title: 'Luminous or non-luminous?', svg: P1, cap: 'Luminous objects give out their own light. Non-luminous objects are seen by the light they reflect.' },
      { title: 'What changes the size of a shadow?', svg: P2, cap: 'Torch and screen stay fixed. Only the card moves, and the straight rays do the rest.' },
      { title: 'The image in a plane mirror', svg: P3, cap: 'Same size, upright, as far behind as the object is in front, left and right swapped. Going further: the two marked angles are always equal.' },
      { title: 'Pinhole camera: why the image is upside down', svg: P4, cap: 'Straight paths of light cross at the tiny hole, so top and bottom change places.' },
      { title: 'Three kinds of materials, three kinds of shadow', svg: P5, cap: 'How much light passes decides how dark the shadow is.' }
    ],
    labs: [labShadow, labMirror, labPin, labSort],
    quiz: [
      { q: 'Which of these is a luminous object?', o: ['The Moon', 'The Pole Star', 'Venus', 'A mirror'], a: 1, why: 'The Pole Star is a star and gives out its own light. The Moon, Venus and a mirror only reflect light that falls on them.', l: 1 },
      { q: 'Moonlight is really…', o: ['sunlight reflected by the Moon', 'light made by rocks on the Moon', 'light from Earth’s cities bouncing back', 'starlight collected by the Moon'], a: 0, why: 'The Moon is non-luminous. It shines only because it reflects the light of the Sun towards us.', l: 1 },
      { q: 'In the matchbox activity, the bright spot on the screen disappears when one box is moved a little. What does this show?', o: ['The torch becomes weaker', 'Matchboxes soak up light', 'Light travels in a straight line', 'Light needs three holes to shine'], a: 2, why: 'Light can reach the screen only when all three holes lie on one straight line. Move one hole off the line and the light is blocked.', l: 1 },
      { q: 'Meena can see a lamp through a straight pipe but not when the pipe is bent. The best reason is that…', o: ['a bent pipe is darker inside', 'the lamp gives less light', 'her eye cannot focus on a bend', 'light does not bend to follow the pipe'], a: 3, why: 'Light keeps going straight. It hits the wall of the bent pipe and does not turn the corner to reach her eye.', l: 2 },
      { q: 'Tracing paper lets only part of the light pass through. It is…', o: ['transparent', 'translucent', 'opaque', 'luminous'], a: 1, why: 'Materials that let light pass partly are translucent. Things seen through them look dim or unclear.', l: 1 },
      { q: 'Through which of these does light pass almost completely?', o: ['A clear glass pane', 'Frosted glass', 'Cardboard', 'A steel plate'], a: 0, why: 'Clear glass is transparent. Frosted glass is translucent, and cardboard and steel are opaque.', l: 1 },
      { q: 'Which three things are needed to see a shadow?', o: ['A mirror, a torch and a wall', 'A light source, a transparent object and a mirror', 'A light source, an opaque object and a screen', 'Two torches and a dark room'], a: 2, why: 'The opaque object blocks the light, and the screen (a wall or the ground) is where the dark patch shows up.', l: 1 },
      { q: 'A red ball and a green ball of the same size are held in turn in front of the same torch. Their shadows on the wall are…', o: ['red and green', 'both dark, with no difference in colour', 'green and red (swapped)', 'both white'], a: 1, why: 'A shadow is a place where light does not reach. The colour of an opaque object does not change the colour of its shadow.', l: 2 },
      { q: 'The torch and the wall stay fixed. You move the ball closer to the torch. The shadow on the wall…', o: ['becomes bigger', 'becomes smaller', 'stays the same size', 'turns upside down'], a: 0, why: 'Close to the torch the ball blocks a wider part of the spreading light, so the dark patch on the wall is larger.', l: 1 },
      { q: 'In a dark room you switch off the torch that was making a shadow. What happens to the shadow?', o: ['It becomes darker', 'It becomes bigger', 'It moves to the other wall', 'It can no longer be seen, because there is no light to block'], a: 3, why: 'A shadow needs a source of light. With no light there is no lit screen and no dark patch to tell apart.', l: 2 },
      { q: 'Your shadow on the playground is shortest around noon because…', o: ['the ground is hottest then', 'you stand straighter at noon', 'the Sun is highest in the sky then', 'the Sun is closest to the Earth then'], a: 2, why: 'When the Sun is high, its light comes down steeply and your body blocks only a short patch of ground. Low morning and evening Sun gives long shadows.', l: 1 },
      { q: 'Compared with the shadow of a cardboard sheet, the shadow of a butter paper sheet is…', o: ['darker', 'lighter', 'exactly the same', 'coloured'], a: 1, why: 'Butter paper is translucent. Some light passes through it and falls on the shadow region, making it lighter.', l: 2 },
      { q: 'What is reflection of light?', o: ['The change in direction of light by a mirror or shiny surface', 'The blocking of light by an opaque object', 'The passing of light through glass', 'The making of light by a flame'], a: 0, why: 'A mirror sends the light that falls on it off in a new direction. That change of direction is reflection.', l: 1 },
      { q: 'Ravi uses a steel plate to throw a spot of sunlight on a shaded wall. When he tilts the plate, the spot…', o: ['disappears for ever', 'changes colour', 'becomes a shadow', 'moves to a new place on the wall'], a: 3, why: 'Tilting the plate changes the direction in which the light is reflected, so the spot shifts.', l: 1 },
      { q: 'Spot the WRONG statement about the image in a plane mirror.', o: ['It is the same size as the object', 'It is erect', 'It can be caught on a screen kept behind the mirror', 'Its left and right are swapped'], a: 2, why: 'The image of a plane mirror cannot be obtained on a screen, in front or behind. The other three statements are true.', l: 2 },
      { q: 'You stand 2 m in front of a plane mirror. Your image appears to be…', o: ['on the surface of the mirror', '2 m behind the mirror', '4 m behind the mirror', '1 m behind the mirror'], a: 1, why: 'The image is as far behind the mirror as the object is in front. Step closer and the image comes closer too.', l: 2 },
      { q: 'You raise your left hand in front of a plane mirror. Your image seems to raise…', o: ['its right hand', 'its left hand', 'both hands', 'no hand'], a: 0, why: 'A plane mirror shows left as right and right as left. This is lateral inversion.', l: 1 },
      { q: 'Which pair of capital letters looks exactly the same in a plane mirror?', o: ['R and P', 'F and J', 'B and L', 'T and O'], a: 3, why: 'T and O have matching left and right halves, so swapping left and right changes nothing. The other letters look turned around.', l: 2 },
      { q: 'A pinhole camera is pointed at a tree in bright sunlight. The image on the tracing paper is…', o: ['upright and black and white', 'upright and in colour', 'upside down and in colour', 'upside down and only a dark shadow'], a: 2, why: 'Light from the top of the tree goes straight through the hole to the bottom of the screen, so the picture is inverted. It keeps the colours of the scene.', l: 2 },
      { q: 'A simple periscope lets you look over a wall because it has…', o: ['two plane mirrors that reflect light along a Z-shaped path', 'one very large lens', 'a pinhole and a screen', 'three mirrors joined in a triangle'], a: 0, why: 'Light from the object reflects from the top mirror down the tube to the bottom mirror, which reflects it into your eye.', l: 1 },
      { q: 'The changing patterns in a kaleidoscope are made by…', o: ['a tiny bulb inside the tube', 'coloured light from a pinhole', 'shadows of the bangle pieces', 'three mirrors making reflections of reflections'], a: 3, why: 'The three mirror strips reflect the bangle pieces again and again, giving many images. Turning the tube moves the pieces and changes the pattern.', l: 1 },
      { q: 'A shiny steel plate is held in the beam of a torch. What will you find?', o: ['Only a shadow behind it', 'A shadow behind it and a bright patch on the side the light is reflected to', 'Only a bright patch in front of it', 'Neither a shadow nor a bright patch'], a: 1, why: 'The plate is opaque, so it casts a shadow. Its polished surface also reflects the light, which makes a bright patch elsewhere.', l: 3 },
      { q: 'A book lying on your table gives out no light of its own. How are you able to see it?', o: ['Your eyes send out light to it', 'Light from a lamp or the Sun falls on it and then reaches your eyes', 'The book becomes luminous in the daytime', 'Dark objects always glow faintly'], a: 1, why: 'A book is non-luminous. We see it only when light from some source falls on it and is reflected to our eyes.', l: 2 },
      { q: 'Soldiers in a bunker want to watch the ground outside without raising their heads above it. Which device should they use?', o: ['A kaleidoscope', 'A pinhole camera', 'A periscope', 'A sheet of frosted glass'], a: 2, why: 'A periscope has two plane mirrors in a Z-shaped box. It lets you see over or around something that blocks your direct view.', l: 2 },
      { q: 'In a pinhole camera, why does light from the top of a tree land at the bottom of the screen?', o: ['The tiny hole bends the light downwards', 'The screen is fitted upside down', 'A mirror inside the box flips the picture', 'Light travels in straight lines, so the paths from the top and the bottom cross at the hole'], a: 3, why: 'Light from the top goes straight through the hole and carries on down to the bottom of the screen. Light from the bottom goes up, so the image is inverted.', l: 2 },
      { q: 'You walk towards a plane mirror and stop 1 m in front of it. How far is your image from YOU?', o: ['1 m', '2 m', '3 m', '0.5 m'], a: 1, why: 'The image is 1 m behind the mirror and you are 1 m in front. So the distance between you and your image is 1 m + 1 m = 2 m.', l: 3 },
      { q: 'A wall clock with no numbers faces a plane mirror. In the mirror its hands seem to show 3 o’clock. What is the real time?', o: ['3 o’clock', '6 o’clock', '9 o’clock', '12 o’clock'], a: 2, why: 'A plane mirror swaps left and right. The hour hand that seems to point right (at 3) really points left (at 9), while the minute hand at the top stays at the top.', l: 3 },
      { q: 'On the playground, Sunita’s shadow is very long and points towards the west. About what time of day is it?', o: ['Early morning', 'Around noon', 'Late evening', 'Midnight'], a: 0, why: 'A shadow falls on the side away from the Sun, so the Sun is in the east. A low Sun in the east means early morning, when shadows are long.', l: 3 },
      { q: 'Which of these is true of the image in a plane mirror but NOT of a shadow?', o: ['It needs a source of light', 'It shows the colours and details of the object', 'It becomes bigger when the object moves nearer the light', 'It is a dark patch on a screen'], a: 1, why: 'A mirror image shows colours and details. A shadow is only a dark patch where light does not reach, and both of them need light.', l: 3 },
      { q: 'A student writes: (1) The image in a plane mirror is upright. (2) The image in a pinhole camera is upside down. (3) Both images can be caught on a screen. Which statements are correct?', o: ['Only 1 and 2', 'Only 2 and 3', 'Only 1 and 3', '1, 2 and 3'], a: 0, why: 'Statements 1 and 2 are true. Statement 3 is wrong: a pinhole image forms on a screen, but a plane mirror image cannot be obtained on a screen.', l: 3 },
      { q: 'The top mirror of a periscope falls out. You look into the bottom opening as before. What will you find?', o: ['The object beyond the wall, but upside down', 'The object beyond the wall, but smaller', 'The same view as before', 'You can no longer see the object beyond the wall'], a: 3, why: 'Light travels in straight lines. Without the top mirror nothing reflects the light from the object down the tube, so it never reaches the bottom mirror or your eye.', l: 3 },
      { q: 'Three sheets are held in turn in a torch beam. P gives a dark shadow. With Q the wall stays almost as bright as before. R gives a lighter, grey shadow. Which is correct?', o: ['P opaque, Q translucent, R transparent', 'P opaque, Q transparent, R translucent', 'P translucent, Q opaque, R transparent', 'P transparent, Q translucent, R opaque'], a: 1, why: 'Opaque sheets block light and give dark shadows. Transparent sheets let almost all light pass. Translucent sheets let part of it pass, so the shadow is lighter.', l: 3 },
      { q: 'On a full Moon night, Arun stands in an open field and sees his own shadow on the ground. Which explanation is correct?', o: ['The Moon makes its own light at night, and his body blocks it', 'The shadow is made by light coming from his own body', 'His body blocks sunlight that the Moon has reflected towards the Earth', 'The shadow is an image formed by the ground'], a: 2, why: 'The Moon is non-luminous, but it reflects sunlight to the Earth. Arun is opaque and blocks this light, so a shadow forms.', l: 3 },
      { q: 'You stand in front of a plane mirror and then walk backwards, away from it. What happens to your image?', o: ['It gets smaller and moves farther away', 'It stays the same size and stays where it was', 'It gets bigger and comes closer', 'It stays the same size and moves farther behind the mirror'], a: 3, why: 'The image is always the same size as the object and as far behind the mirror as the object is in front. Move away and it moves away too.', l: 3 }
    ],
    cards: [
      ['Luminous object', 'An object that gives out its own light, such as the Sun, a star, a flame or a firefly.'],
      ['Is the Moon luminous?', 'No. It only reflects the light of the Sun.'],
      ['How does light travel?', 'In a straight line.'],
      ['Transparent, translucent, opaque', 'Light passes almost fully, partly, or not at all.'],
      ['What is a shadow?', 'The dark patch where light does not reach because an object blocks it.'],
      ['Three things needed for a shadow', 'A source of light, an opaque object and a screen.'],
      ['Object moves nearer the light', 'Its shadow becomes bigger.'],
      ['Reflection of light', 'The change in direction of light by a mirror or shiny surface.'],
      ['Image in a plane mirror', 'Same size, erect, laterally inverted, as far behind as the object is in front, and not obtained on a screen.'],
      ['Lateral inversion', 'Left appears right and right appears left in a mirror image.'],
      ['Image in a pinhole camera', 'Inverted (upside down), in colour, formed on a screen.'],
      ['Periscope and kaleidoscope', 'Periscope: 2 mirrors, to see over or around things. Kaleidoscope: 3 mirrors, for patterns.']
    ],
    words: [
      ['Erect', 'Upright, the same way up as the object.'],
      ['Image', 'The picture of an object that we see in a mirror or on the screen of a pinhole camera.'],
      ['Inverted', 'Upside down.'],
      ['Kaleidoscope', 'A tube with three mirror strips that makes changing patterns from small coloured pieces.'],
      ['Lateral inversion', 'The left-right swap seen in the image of a plane mirror.'],
      ['Light source', 'Anything that gives out light, such as the Sun, a flame or a lit bulb.'],
      ['Luminous object', 'An object that gives out its own light.'],
      ['Non-luminous object', 'An object that does not give out its own light. We see it by the light it reflects.'],
      ['Opaque', 'A material that does not let light pass through.'],
      ['Periscope', 'A Z-shaped box with two plane mirrors, used to see things that cannot be seen directly.'],
      ['Pinhole camera', 'A box in which light enters through a tiny hole and forms an upside-down image on a screen.'],
      ['Plane mirror', 'A flat mirror, not a curved one.'],
      ['Reflection of light', 'The change in direction of light when it falls on a mirror or shiny surface.'],
      ['Screen', 'A surface on which a shadow or an image is seen, such as a wall, the ground or tracing paper.'],
      ['Shadow', 'The dark region formed where an object blocks light.'],
      ['Translucent', 'A material that lets light pass partly.'],
      ['Transparent', 'A material that lets light pass almost completely.']
    ],
    mistakes: [
      'The Moon and the planets make their own light → they are non-luminous and only reflect the light of the Sun.',
      'A red object makes a red shadow → a shadow is a place with less light, so an opaque object of any colour makes the same dark shadow.',
      'A shadow and a mirror image are the same thing → a shadow is a dark patch with no details, while an image shows the colours and details of the object.',
      'The image in a plane mirror is upside down → it is upright; only left and right appear swapped. It is the pinhole camera that gives an upside-down image.',
      'Only opaque objects make shadows → translucent objects make lighter shadows and some transparent objects make faint ones.',
      'The mirror image is on the surface of the mirror → it appears as far behind the mirror as the object is in front.'
    ]
  };
})();
