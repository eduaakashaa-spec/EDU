/* Science Studio (CBSE Class 10), Chapter 12 Magnetic Effects of Electric Current: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Science Class 10 (rationalised): the electric motor, electromagnetic induction and the electric generator were removed
   from the book, so they are left out here. Every field and force direction below was worked out from B along I x r and F along I x B:
   a current out of the page (dot) has an anticlockwise field; a solenoid whose front strands carry current downwards has its N pole on the right;
   a current to the right in a field into the page is pushed upwards. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function W(x1, y1, x2, y2, c) { return F.line(x1, y1, x2, y2, { c: c || C.ink, w: 1.6 }); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // an arrowhead at (x, y) pointing along angle a (radians, screen coordinates)
  function head(x, y, a, c, h) {
    h = h || 6;
    return '<path d="M' + r1(x + h * 0.6 * Math.cos(a)) + ' ' + r1(y + h * 0.6 * Math.sin(a)) + ' L' + r1(x - h * 0.4 * Math.cos(a) - 3.4 * Math.sin(a)) + ' ' + r1(y - h * 0.4 * Math.sin(a) + 3.4 * Math.cos(a)) +
      ' L' + r1(x - h * 0.4 * Math.cos(a) + 3.4 * Math.sin(a)) + ' ' + r1(y - h * 0.4 * Math.sin(a) - 3.4 * Math.cos(a)) + ' Z" fill="' + c + '"/>';
  }
  function dotSym(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="#ffffff" stroke="' + C.or + '" stroke-width="1.6"/>' + F.dot(x, y, C.or, 2); }
  function crossSym(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="#ffffff" stroke="' + C.or + '" stroke-width="1.6"/>' + F.line(x - 3.4, y - 3.4, x + 3.4, y + 3.4, { c: C.or, w: 1.6 }) + F.line(x - 3.4, y + 3.4, x + 3.4, y - 3.4, { c: C.or, w: 1.6 }); }
  // a field circle of radius r round (x, y); ccw true for anticlockwise as seen on the page
  function ring(x, y, r, ccw) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + C.blue + '" stroke-width="1.3"/>';
    // at the top of the circle an anticlockwise field points left; at the bottom it points right
    return s + head(x, y - r, ccw ? Math.PI : 0, C.blue, 6) + head(x, y + r, ccw ? 0 : Math.PI, C.blue, 6);
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figBarField() {
    var s = '', k;
    for (k = 1; k <= 3; k++) {
      var t = 56 - 20 * k, b = 64 + 20 * k;
      s += '<path d="M64 56 C' + (64 - 18 * k) + ' ' + t + ' ' + (136 + 18 * k) + ' ' + t + ' 136 56" fill="none" stroke="' + C.blue + '" stroke-width="1.3"/>' + head(100, 56 - 15 * k, 0, C.blue);
      s += '<path d="M64 64 C' + (64 - 18 * k) + ' ' + b + ' ' + (136 + 18 * k) + ' ' + b + ' 136 64" fill="none" stroke="' + C.blue + '" stroke-width="1.3"/>' + head(100, 64 + 15 * k, 0, C.blue);
    }
    s += F.line(8, 60, 64, 60, { c: C.blue, w: 1.3 }) + head(26, 60, Math.PI, C.blue) + F.line(136, 60, 192, 60, { c: C.blue, w: 1.3 }) + head(174, 60, Math.PI, C.blue);
    s += F.rect(64, 51, 36, 18, { fill: '#f6d0d0', c: C.bad, w: 1.4 }) + F.rect(100, 51, 36, 18, { fill: C.f1, c: C.navy, w: 1.4 });
    s += T(82, 60.5, 'N', { s: 11, c: C.bad }) + T(118, 60.5, 'S', { s: 11, c: C.navy });
    return F.svg(200, 120, s, 'field lines of a bar magnet: outside they go from the N pole to the S pole; they are closed curves that never cross');
  }
  function figWire(into) {
    var s = '', cx = 100, cy = 56;
    [12, 26, 44].forEach(function (r) { s += ring(cx, cy, r, !into); });
    s += (into ? crossSym(cx, cy) : dotSym(cx, cy));
    s += T(cx, 112, into ? 'current into page: clockwise' : 'current out of page: anticlockwise', { s: 9, c: C.navy });
    return F.svg(200, 118, s, into ? 'field of a straight wire carrying current into the page: concentric circles, clockwise' : 'field of a straight wire carrying current out of the page: concentric circles, anticlockwise; they get farther apart as the field weakens');
  }
  // a vertical wire with current up; seen slightly from above, the field circles are ellipses:
  // at the front (lower edge of each ellipse) the field points right, at the back it points left (anticlockwise seen from above)
  function figThumb() {
    var s = '', x = 100;
    [40, 76].forEach(function (y) {
      s += '<path d="M' + (x - 42) + ' ' + y + ' A42 11 0 0 1 ' + (x + 42) + ' ' + y + '" fill="none" stroke="' + C.blue + '" stroke-width="1.3"/>' + head(x - 14, y - 10.4, Math.PI, C.blue);
    });
    s += F.line(x, 104, x, 12, { c: C.or, w: 2.6 }) + head(x, 12, -Math.PI / 2, C.or, 9) + T(x + 9, 20, 'I', { s: 11, c: C.or, it: 1, a: 'start' });
    [40, 76].forEach(function (y) {
      s += '<path d="M' + (x - 42) + ' ' + y + ' A42 11 0 0 0 ' + (x + 42) + ' ' + y + '" fill="none" stroke="' + C.blue + '" stroke-width="1.6"/>' + head(x + 16, y + 10.3, 0, C.blue);
    });
    s += T(x + 48, 46, 'B', { s: 11, c: C.blue, it: 1, a: 'start' }) + T(100, 116, 'thumb along I, fingers curl along B', { s: 9, c: C.navy });
    return F.svg(200, 122, s, 'right-hand thumb rule: a vertical wire carries current upwards; the field circles round it anticlockwise when seen from above');
  }
  // a circular loop seen edge-on: current comes out of the page at the top and goes into the page at the bottom
  function figLoop() {
    var s = '<ellipse cx="100" cy="60" rx="9" ry="30" fill="none" stroke="' + C.mut + '" stroke-width="1.2" stroke-dasharray="4 3"/>';
    s += ring(100, 30, 10, true) + ring(100, 30, 20, true) + ring(100, 90, 10, false) + ring(100, 90, 20, false);
    s += F.line(14, 60, 186, 60, { c: C.blue, w: 1.6 }) + head(150, 60, 0, C.blue) + head(50, 60, 0, C.blue);
    s += dotSym(100, 30) + crossSym(100, 90) + T(4, 60 - 9, 'nearly straight', { s: 9, c: C.blue, a: 'start' }) + T(4, 60 + 11, 'at the centre', { s: 9, c: C.blue, a: 'start' });
    return F.svg(200, 118, s, 'field of a circular loop seen edge-on: current out of the page at the top and into the page at the bottom; at the centre the field lines are nearly straight');
  }
  // a solenoid along x; solid strands are at the front and carry current downwards, so the N pole is on the right
  function figSolenoid(core) {
    var s = '', i, top = 36, bot = 80, x0 = 52, p = 13, n = 8;
    if (core) s += F.rect(40, 50, 124, 16, { fill: '#d7dbe3', c: C.mut, w: 1.2, r: 3 });
    for (i = 0; i < n; i++) {
      var a = x0 + i * p;
      if (i < n - 1) s += F.line(a + p / 2, bot, a + p, top, { c: C.amber, w: 1.2, dash: 1 });
    }
    if (!core) {
      [50, 58, 66].forEach(function (y) { s += F.line(42, y, 162, y, { c: C.blue, w: 1.3 }) + head(150, y, 0, C.blue, 5); });
      s += '<path d="M162 48 C200 42 190 6 102 6 C14 6 4 42 42 48" fill="none" stroke="' + C.blue + '" stroke-width="1.3"/>' + head(102, 6, Math.PI, C.blue);
      s += '<path d="M162 68 C200 74 190 110 102 110 C14 110 4 74 42 68" fill="none" stroke="' + C.blue + '" stroke-width="1.3"/>' + head(102, 110, Math.PI, C.blue);
    }
    for (i = 0; i < n; i++) {
      var b = x0 + i * p;
      s += F.line(b, top, b + p / 2, bot, { c: C.amber, w: 2 });
      if (i === 1 || i === n - 2) s += head(b + p / 4, (top + bot) / 2, Math.atan2(bot - top, p / 2), C.or, 6);
    }
    s += F.line(x0, top, x0, 22, { c: C.amber, w: 2 }) + head(x0, 28, Math.PI / 2, C.or, 6) + F.line(x0 + (n - 1) * p + p / 2, bot, x0 + (n - 1) * p + p / 2, 94, { c: C.amber, w: 2 });
    s += T(core ? 26 : 28, 59, 'S', { s: 12, c: C.navy }) + T(core ? 176 : 172, 59, 'N', { s: 12, c: C.bad });
    if (core) s += T(100, 106, 'soft iron core: an electromagnet', { s: 9.5, c: C.navy });
    return F.svg(200, core ? 114 : 118, s, core ? 'an electromagnet: a soft iron core inside a current-carrying solenoid; S pole on the left and N pole on the right' : 'field of a solenoid: uniform and parallel inside, from S to N; outside it is like a bar magnet, from N round to S');
  }
  // a rod carrying current to the right in a field into the page: the force is upwards
  function figFleming() {
    var s = '', x, y;
    for (y = 18; y <= 102; y += 21) for (x = 18; x <= 186; x += 24) {
      if (Math.abs(y - 62) < 22 || (Math.abs(x - 100) < 16 && y < 60)) continue;
      s += F.line(x - 3.5, y - 3.5, x + 3.5, y + 3.5, { c: C.mut, w: 1.2 }) + F.line(x - 3.5, y + 3.5, x + 3.5, y - 3.5, { c: C.mut, w: 1.2 });
    }
    s += F.rect(24, 57, 152, 7, { fill: '#f6d9b4', c: C.amber, w: 1.4, r: 3 }) + F.arrow(36, 72, 84, 72, { c: C.or, w: 2, h: 6 }) + T(60, 82, 'I', { s: 11, c: C.or, it: 1 });
    s += F.arrow(100, 54, 100, 16, { c: C.bad, w: 2.4, h: 7 }) + T(110, 22, 'F', { s: 12, c: C.bad, it: 1, a: 'start' });
    s += T(100, 114, 'field B into the page (×)', { s: 9.5, c: C.navy });
    return F.svg(200, 120, s, 'force on a current-carrying rod: the field is into the page and the current flows to the right, so the force is upwards');
  }
  // Fleming's left-hand rule as three perpendicular arrows: field to the right, current towards you, force up (F along I x B)
  function figTriad() {
    var ox = 84, oy = 70, s = '';
    s += F.arrow(ox, oy, 160, oy, { c: C.blue, w: 2.4, h: 7 }) + F.arrow(ox, oy, ox, 14, { c: C.bad, w: 2.4, h: 7 }) + F.arrow(ox, oy, 46, 100, { c: C.or, w: 2.4, h: 7 });
    s += F.rect(ox, oy - 10, 10, 10, { c: C.mut, w: 1 }) + T(ox + 8, 16, 'thumb: force F', { s: 9.5, c: C.bad, a: 'start' });
    s += T(194, oy - 12, 'first finger: field B', { s: 9.5, c: C.blue, a: 'end' }) + T(54, 108, 'second finger: current I', { s: 9.5, c: C.or, a: 'start' });
    return F.svg(200, 116, s, 'Fleming\'s left-hand rule: first finger along the field, second finger along the current, thumb gives the force; all three at right angles');
  }
  function figDomestic() {
    var s = '', Ly = 22, Ny = 36, Ey = 50;
    s += T(48, Ly, 'live', { s: 9, c: C.bad, a: 'end' }) + T(48, Ny, 'neutral', { s: 9, c: C.ink, a: 'end' }) + T(48, Ey, 'earth', { s: 9, c: C.ok, a: 'end' });
    s += W(52, Ly, 62, Ly, C.bad) + F.rect(62, Ly - 4, 16, 8, { fill: '#ffffff', c: C.bad, w: 1.4, r: 2 }) + W(78, Ly, 194, Ly, C.bad) + T(70, Ly - 11, 'fuse', { s: 8.5, c: C.bad });
    s += W(52, Ny, 194, Ny, C.ink) + W(52, Ey, 194, Ey, C.ok);
    function sw(x) { return F.dot(x, 60, C.ink, 2) + F.dot(x, 72, C.ink, 2) + F.line(x, 72, x + 6, 61, { c: C.ink, w: 1.6 }); }
    // bulb
    s += W(100, Ly, 100, 60, C.bad) + sw(100) + W(100, 72, 100, 82) + '<circle cx="100" cy="90" r="8" fill="#fff6d6" stroke="' + C.ink + '" stroke-width="1.6"/>' + F.line(94.3, 84.3, 105.7, 95.7, { c: C.ink, w: 1.2 }) + F.line(94.3, 95.7, 105.7, 84.3, { c: C.ink, w: 1.2 });
    s += W(100, 98, 100, 104) + W(100, 104, 118, 104) + W(118, 104, 118, Ny) + F.dot(100, Ly, C.bad, 2.6) + F.dot(118, Ny, C.ink, 2.6) + T(80, 90, 'bulb', { s: 8.5, b: 0, c: C.ink, a: 'end' });
    // heater with its metal body earthed
    s += W(152, Ly, 152, 60, C.bad) + sw(152) + W(152, 72, 152, 82) + F.rect(146, 82, 32, 16, { fill: '#e2e6ee', c: C.ink, w: 1.4, r: 2 }) + T(162, 90.5, 'heater', { s: 7.5, b: 0, c: C.ink });
    s += W(172, 98, 172, 104) + W(172, 104, 188, 104) + W(188, 104, 188, Ny) + W(170, Ey, 170, 82, C.ok) + F.dot(152, Ly, C.bad, 2.6) + F.dot(188, Ny, C.ink, 2.6) + F.dot(170, Ey, C.ok, 2.6);
    s += T(100, 118, 'in parallel; fuse, switches on live', { s: 8.5, c: C.navy });
    return F.svg(200, 124, s, 'a domestic circuit: live (red), neutral (black) and earth (green) wires; the fuse and each switch are on the live wire; the appliances are in parallel and the metal heater is earthed');
  }
  function figEarth() {
    var s = F.rect(44, 14, 96, 46, { fill: '#e2e6ee', c: C.ink, w: 1.6, r: 4 }) + T(92, 31, 'metal body', { s: 10, c: C.ink }) + T(92, 45, 'of an iron', { s: 9, b: 0, c: C.ink });
    s += W(130, 60, 130, 94, C.ok) + F.ground(110, 152, 94) + T(136, 76, 'earth wire', { s: 9.5, c: C.ok, a: 'start' });
    s += F.arrow(118, 64, 118, 88, { c: C.or, w: 1.6, h: 5 }) + T(112, 76, 'leak', { s: 9, c: C.or, a: 'end' });
    s += T(100, 112, 'a leak goes to earth, not through you', { s: 9, c: C.navy });
    return F.svg(200, 118, s, 'earthing: the metal body of an appliance is joined to the earth wire, so any leakage current goes to earth and the user does not get a shock');
  }
  function figShort() {
    var s = W(8, 30, 42, 30, C.bad) + W(66, 30, 192, 30, C.bad) + W(8, 74, 192, 74, C.ink) + T(8, 20, 'live', { s: 9, c: C.bad, a: 'start' }) + T(8, 86, 'neutral', { s: 9, c: C.ink, a: 'start' });
    s += F.rect(42, 25, 24, 10, { fill: '#ffffff', c: C.bad, w: 1.4, r: 2 }) + W(42, 30, 50, 33, C.bad) + W(58, 27, 66, 30, C.bad) + T(54, 46, 'fuse melts', { s: 9, c: C.bad });
    s += '<path d="M140 30 L132 44 L146 50 L136 62 L148 66 L140 74" fill="none" stroke="' + C.or + '" stroke-width="2"/>' + T(152, 52, 'wires', { s: 9, c: C.or, a: 'start' }) + T(152, 63, 'touch', { s: 9, c: C.or, a: 'start' });
    s += T(100, 104, 'huge current: the fuse melts', { s: 9, c: C.navy });
    return F.svg(200, 112, s, 'a short circuit: the live and neutral wires touch, the current becomes very large and the fuse melts to break the circuit');
  }

  window.SX = {
    studio: 'science10', id: 'ch12',

    sheet: {
      title: 'Magnetic Effects of Electric Current',
      sub: 'Field lines, the field of a straight wire, a loop and a solenoid, the force on a current in a field, and domestic circuits, on one page.',
      parts: [
        { name: 'Magnetic field of a current', panels: [
          { name: 'Magnetic field and field lines', fig: figBarField(),
            pts: ['A compass needle sets along the field; its north end points along the field', 'Outside a magnet lines go N to S; inside, S to N: closed curves', 'Lines never cross: the field cannot point two ways at one point', 'Lines close together: stronger field'] },
          { name: 'Field of a straight wire', fig: figWire(),
            pts: ['Oersted (1820): a current deflects a compass needle', 'Concentric circles round the wire', 'Stronger with more current; weaker farther from the wire', 'Reverse the current and the field reverses'] },
          { name: 'Right-hand thumb rule', fig: figThumb(),
            pts: ['Hold the wire in the right hand with the thumb along the current', 'The curled fingers give the direction of the field lines'] },
          { name: 'Circular loop', fig: figLoop(),
            pts: ['Every part of the loop makes the field in the same sense inside it', 'At the centre the lines are nearly straight', 'A coil of $n$ turns gives $n$ times the field of one turn', 'Field grows with the current'] },
          { name: 'Solenoid', fig: figSolenoid(),
            pts: ['A long coil of many turns: its field is like a bar magnet\'s', 'Inside: uniform, parallel straight lines', 'One end acts as N, the other as S'] },
          { name: 'Electromagnet', fig: figSolenoid(1),
            pts: ['Soft iron core in a current-carrying solenoid', 'Soft iron loses its magnetism when the current stops', 'Stronger with more current or more turns', 'Used in cranes and electric bells'] }
        ] },
        { name: 'Force and home circuits', panels: [
          { name: 'Force on a current in a field', fig: figFleming(),
            pts: ['A current-carrying conductor in a magnetic field feels a force', 'Reverse the current or the field: the force reverses', 'Largest when the current is at right angles to the field; zero when parallel (enrichment)', 'Used in electric motors and loudspeakers'] },
          { name: 'Fleming\'s left-hand rule', fig: figTriad(),
            pts: ['Thumb, first and second fingers at right angles', 'First finger: field; second finger: current; thumb: force (motion)', 'For a moving electron, take the current opposite to its motion'] },
          { name: 'Domestic electric circuits', fig: figDomestic(),
            pts: ['Live (red), neutral (black), earth (green); $220$ V between live and neutral', '$15$ A circuit for geysers and coolers; $5$ A circuit for bulbs and fans', 'Appliances in parallel, each with its own switch on the live wire'] },
          { name: 'Earthing', fig: figEarth(),
            pts: ['Earth wire joins a metal body to a metal plate deep in the ground', 'Any leakage current goes to earth', 'Keeps the body at earth potential, so the user gets no severe shock'] },
          { name: 'Overloading and short circuit', fig: figShort(),
            pts: ['Short circuit: live and neutral touch, the current becomes very large', 'Overloading: too many appliances on one socket, or a rise in supply voltage', 'A fuse in series on the live wire melts and protects the circuit'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Dot (out of page): field anticlockwise; cross (into page): clockwise', 'Left hand for force: First finger Field, seCond finger Current, thuMb Motion', 'Solenoid end with anticlockwise current, seen from that end: N pole (memory aid)'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Using the right hand for the force on a conductor: it is Fleming\'s left-hand rule', 'Drawing field lines that cross, or open-ended lines from a magnet', 'Forgetting that an electron\'s current is opposite to its motion', 'Putting the fuse or switch on the neutral wire'] },
        { kind: 'key', title: 'Numbers to know', items: ['Supply: $220$ V between live and neutral', 'Power circuit $15$ A; lighting circuit $5$ A', 'Wire colours: live red, neutral black, earth green'] }
      ]
    },

    tips: {
      title: 'Magnetic Effects of Electric Current',
      tagline: 'Right hand for the field of a current, left hand for the force on it.',
      about: { text: 'A current makes a <b>magnetic field</b>: circles round a straight wire, nearly straight lines at the centre of a loop, and a bar-magnet field for a <b>solenoid</b>. A current in a magnetic field feels a <b>force</b>, given by <b>Fleming\'s left-hand rule</b>. At home, <b>live, neutral and earth</b> wires, a <b>fuse</b> and earthing keep circuits safe.', fig: figBarField() },
      example: { text: 'A horizontal power line carries current from east to west. Point the right thumb west: the fingers curl so that the field is towards the <b>south</b> just below the line and towards the <b>north</b> just above it.', fig: figThumb() },
      remember: ['Field lines: N to S outside, S to N inside; never cross', 'Right-hand thumb rule gives the field of a current', 'Fleming\'s left-hand rule gives the force on a current'],
      tips: [
        { icon: 'compass', col: 'navy', title: 'Grip the wire', how: 'Point the right thumb along the current. The fingers curl the way the field lines go round the wire.', fig: figThumb(),
          ex: ['Current up a vertical wire: field anticlockwise seen from above', 'Current east to west: field south below the line, north above it'] },
        { icon: 'target', col: 'or', title: 'Dots and crosses', how: 'A dot is the tip of an arrow coming out of the page; a cross is its tail going in. Dot: anticlockwise field. Cross: clockwise.', fig: figWire(1),
          ex: ['Current into the page: clockwise circles', 'Loop with a dot at the top and a cross at the bottom: field at the centre points right'] },
        { icon: 'magnet', col: 'ok', title: 'A solenoid is a bar magnet', how: 'Inside, the lines run straight from S to N; outside they loop back from N to S. To find N, look at an end: if the current goes anticlockwise there, that end is N.', fig: figSolenoid(),
          ex: ['Reverse the current: the poles swap', 'Add a soft iron core: an electromagnet'] },
        { icon: 'loop', col: 'vio', title: 'Rules of field lines', how: 'Lines are closed curves, leave N and enter S outside, never cross, and crowd together where the field is strong.', fig: figBarField(),
          ex: ['Crossing lines would make a compass point two ways at once', 'Near the poles the lines are closest: the field is strongest'] },
        { icon: 'bolt', col: 'teal', title: 'Left hand for force', how: 'Stretch the thumb, first finger and second finger at right angles: First finger Field, seCond finger Current, thuMb Motion.', fig: figTriad(),
          ex: ['Field into the page, current to the right: force upwards', 'Alpha particle going west is pushed north: the field is upwards'] },
        { icon: 'atom', col: 'amber', title: 'Electrons go backwards', how: 'An electron is negative, so its current is opposite to the way it moves. Use that current in Fleming\'s rule.', fig: figFleming(),
          ex: ['Electron moving right, field into the page: current to the left, force downwards', 'A charge at rest in a field feels no force'] },
        { icon: 'bulb', col: 'navy', title: 'Check the current rating', how: 'Find the current from $I = \\dfrac{P}{V}$ and compare it with the circuit or fuse rating.', fig: figDomestic(),
          ex: ['$2$ kW oven on $220$ V: $I = \\dfrac{2000}{220} \\approx 9.1$ A', 'More than $5$ A: on a $5$ A circuit the fuse melts (overloading); use the $15$ A circuit'] },
        { icon: 'check', col: 'or', title: 'Red, black, green', how: 'Live is red, neutral is black, earth is green. The fuse and switches always go on the live wire, so that switching off cuts the appliance from the supply.', fig: figEarth(),
          ex: ['Earth wire on metal bodies: irons, toasters, fridges', 'Short circuit: live and neutral touch; the fuse melts'] }
      ],
      types: { title: 'Common board questions', items: [
        { name: 'Draw field lines', note: 'Bar magnet, straight wire, loop or solenoid with arrows', fig: figSolenoid() },
        { name: 'Direction question', note: 'Thumb rule or Fleming\'s rule, often with an electron or alpha particle', fig: figTriad() },
        { name: 'Domestic circuit', note: 'Colours, parallel wiring, fuse, earthing, overloading', fig: figDomestic() }
      ] },
      checklist: ['Can you list the properties of field lines and draw them for a bar magnet?', 'Can you use the right-hand thumb rule for a wire, a loop and a solenoid?', 'Can you state Fleming\'s left-hand rule and apply it to an electron or an alpha particle?', 'Can you explain how a solenoid with a soft iron core becomes an electromagnet?', 'Can you explain earthing, a fuse, overloading and short-circuiting?'],
      motto: 'Right hand for the field, left hand for the force.'
    },

    map: {
      title: 'Magnetic Effects of Electric Current',
      theme: 'Currents make fields; fields push currents',
      big: 'Every current is surrounded by a magnetic field whose shape depends on the shape of the wire: circles for a straight wire, nearly straight lines inside a loop, a bar-magnet field for a solenoid. Put a current in a field and it feels a force. At home the same currents are kept safe by fuses, earthing and parallel wiring.',
      hub: { name: 'Current and magnetic field', fig: figSolenoid(), f: ['Field: right-hand thumb rule', 'Force: Fleming\'s left-hand rule', 'Home: live, neutral, earth'] },
      nodes: [
        { name: 'Field lines', fig: figBarField(), key: 'N to S outside', note: 'Closed curves that never cross.' },
        { name: 'Straight wire', fig: figWire(), key: 'concentric circles', note: 'Oersted: a current deflects a compass.' },
        { name: 'Thumb rule', fig: figThumb(), key: 'right hand', note: 'Thumb along current, fingers along field.' },
        { name: 'Circular loop', fig: figLoop(), key: 'straight at centre', note: 'More turns, stronger field.' },
        { name: 'Electromagnet', fig: figSolenoid(1), key: 'soft iron core', note: 'Magnet only while the current flows.' },
        { name: 'Force on a conductor', fig: figFleming(), key: 'largest at right angles', note: 'Reverses with current or field.' },
        { name: 'Left-hand rule', fig: figTriad(), key: 'field, current, thumb', note: 'Gives the direction of the force.' },
        { name: 'Domestic circuits', fig: figDomestic(), key: '$220$ V, $15$ A and $5$ A', note: 'Parallel wiring, fuse, earthing.' }
      ],
      links: [[1, 2, 'direction by'], [1, 3, 'bent into'], [3, 4, 'many turns and a core make'], [5, 6, 'direction by'], [0, 5, 'a field pushes a current:'], [4, 7, 'safety devices in']],
      flow: { title: 'How to answer a direction question', steps: ['Decide: field of a current, or force on a current?', 'Field: right-hand thumb rule; force: Fleming\'s left-hand rule', 'For an electron, reverse its motion to get the current', 'Draw the three directions at right angles', 'Read off the answer and give the rule\'s name'] },
      numbers: [['$220$ V', 'between live and neutral'], ['$15$ A', 'circuit for geysers and coolers'], ['$5$ A', 'circuit for bulbs and fans'], ['$1820$', 'Oersted links electricity and magnetism']],
      connect: { before: ['Class 6 and 7: magnets and their poles', 'Chapter 11: electric current'], after: ['Class 12: moving charges and magnetism, electromagnetic induction and alternating current'] }
    }
  };
})();
