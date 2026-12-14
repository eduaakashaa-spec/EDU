/* Science Studio (TN Class 10), Unit 5 Acoustics: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 5. The Quick sheet for this unit is its own page (tnscience10_sheet).
   The textbook writes frequency as n, so v = n lambda, and the Doppler formulas use n' for the apparent frequency.
   The longitudinal wave is drawn from x = u + 4 sin(2 pi u / 60), so compressions fall at u = 30, 90, 150 and lambda is 60 px.
   The Doppler figure is drawn to scale for a source moving at 0.4 times the speed of sound. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink, b: 0 }, o || {})); }

  // ---- figures (each a function: call it where it is shown)
  function figLong(big) {
    var s = '', u, x0 = 14;
    for (u = 0; u <= 170; u += 5) { var x = x0 + u + 4 * Math.sin(2 * Math.PI * u / 60); s += F.line(x, 30, x, 78, { c: C.navy, w: 1.3 }); }
    [30, 90, 150].forEach(function (u) { s += T(x0 + u, 20, 'C', { s: 10, c: C.bad }); });
    [60, 120].forEach(function (u) { s += T(x0 + u, 20, 'R', { s: 10, c: C.ok }); });
    s += F.line(44, 80, 44, 98, { c: C.mut, w: 1, dash: 1 }) + F.line(104, 80, 104, 98, { c: C.mut, w: 1, dash: 1 }) + F.arrow(44, 94, 104, 94, { c: C.or, w: 1.4, h: 5, both: 1 }) + T(74, 106, 'λ', { s: 12, c: C.or });
    s += F.arrow(126, 94, 180, 94, { c: C.navy, w: 1.6, h: 6 }) + S(153, 106, 'wave travels', { s: 9.5, c: C.navy });
    if (big) s += S(100, 120, 'C: compression   R: rarefaction', { s: 9.5, b: 1, c: C.ink });
    return F.svg(200, big ? 128 : 114, s, 'a longitudinal sound wave: layers of air crowd together at compressions C and spread out at rarefactions R; one wavelength lambda is the distance from one compression to the next');
  }
  // the two kinds side by side: transverse on the left, longitudinal on the right (the same C/R spacing as figLong, lambda 60 px)
  function figCompare() {
    var s = T(76, 9, 'transverse', { s: 10 }) + T(226, 9, 'longitudinal', { s: 10 }) + F.line(151, 6, 151, 108, { c: C.f2, w: 1, dash: 1 }), u;
    s += F.line(14, 46, 138, 46, { c: C.mut, w: 1, dash: 1 }) + F.wave(14, 46, 138, 16, { cycles: 2, c: C.or }) + S(30, 22, 'crest', { s: 9, c: C.navy }) + S(61, 72, 'trough', { s: 9, c: C.navy });
    s += F.arrow(18, 84, 62, 84, { c: C.navy, w: 1.4, h: 5 }) + S(40, 94, 'travel', { s: 9, c: C.navy }) + F.arrow(112, 72, 112, 94, { c: C.ok, w: 1.4, h: 4, both: 1 });
    s += S(76, 106, 'particles across travel', { s: 9.5, b: 1, c: C.ok });
    for (u = 0; u <= 120; u += 5) { var x = 166 + u + 4 * Math.sin(2 * Math.PI * u / 60); s += F.line(x, 30, x, 66, { c: C.navy, w: 1.2 }); }
    [30, 90].forEach(function (u) { s += T(166 + u, 22, 'C', { s: 9, c: C.bad }); });
    s += T(226, 22, 'R', { s: 9, c: C.ok });
    s += F.arrow(170, 84, 214, 84, { c: C.navy, w: 1.4, h: 5 }) + S(192, 94, 'travel', { s: 9, c: C.navy }) + F.arrow(248, 84, 280, 84, { c: C.ok, w: 1.4, h: 4, both: 1 });
    s += S(226, 106, 'particles along travel', { s: 9.5, b: 1, c: C.ok });
    return F.svg(300, 112, s, 'the two kinds of wave compared: in a transverse wave the particles move up and down, across the direction of travel, making crests and troughs; in a longitudinal wave such as sound the particles move to and fro along the direction of travel, making compressions C and rarefactions R');
  }
  // log scale of frequency: x = 10 + 30 log10(f)
  function figRanges() {
    var y = 50, a = 49, b = 139, s = '';
    s += F.rect(10, y - 10, a - 10, 20, { fill: '#fbe7cf', c: C.amber, w: 1.2 }) + F.rect(a, y - 10, b - a, 20, { fill: '#dff3e8', c: C.ok, w: 1.2 }) + F.rect(b, y - 10, 190 - b, 20, { fill: '#ece6fb', c: C.vio, w: 1.2 });
    s += T(29.5, 26, 'infra', { s: 10, c: C.amber }) + T(94, 26, 'audible', { s: 10, c: C.ok }) + T(164.5, 26, 'ultra', { s: 10, c: C.vio });
    s += S(a, y + 22, '20 Hz', { s: 9.5, b: 1, c: C.navy }) + S(b, y + 22, '20 kHz', { s: 9.5, b: 1, c: C.navy });
    s += S(30, y + 40, 'earthquakes', { s: 9 }) + S(94, y + 40, 'human ear', { s: 9 }) + S(165, y + 40, 'bats, dogs', { s: 9 }) + S(100, 106, 'frequency on a log scale', { s: 9, c: C.mut });
    return F.svg(200, 112, s, 'the frequency scale: infrasonic below 20 hertz, audible from 20 hertz to 20 kilohertz, ultrasonic above 20 kilohertz');
  }
  // bar length 120 px for 5960 m/s
  function figSpeed() {
    var s = '', k = 120 / 5960, x0 = 56;
    [['air', 331, 20, '#dde7fb', C.navy], ['water', 1500, 44, '#cfe6fa', C.blue], ['steel', 5960, 68, '#d9dee9', C.ink]].forEach(function (r) {
      s += S(50, r[2], r[0], { a: 'end', b: 1, c: C.navy }) + F.rect(x0, r[2] - 6, r[1] * k, 12, { fill: r[3], c: r[4], w: 1.2, r: 2 });
      if (r[1] < 2000) s += S(x0 + r[1] * k + 6, r[2], 'about ' + r[1] + ' m/s', { a: 'start', s: 9.5 });
    });
    s += S(116, 88, 'about 5960 m/s', { s: 9.5 }) + T(100, 106, 'solid > liquid > gas', { s: 10, c: C.or });
    return F.svg(200, 114, s, 'speed of sound: about 331 metres per second in air at 0 degrees Celsius, about 1500 in water and about 5960 in steel, bars drawn to scale');
  }
  function figReflect() {
    var s = F.rect(20, 92, 160, 10, { fill: '#d9dee9', c: C.ink, w: 1.2 }) + F.line(100, 92, 100, 22, { c: C.mut, w: 1, dash: 1 });
    s += F.arrow(40, 32, 98, 90, { c: C.or, w: 1.8, h: 6 }) + F.arrow(100, 92, 160, 32, { c: C.or, w: 1.8, h: 6 });
    s += F.angle(100, 92, 26, 90, 135, '') + F.angle(100, 92, 26, 45, 90, '') + T(90, 58, 'i', { s: 10.5 }) + T(110, 58, 'r', { s: 10.5 });
    s += S(36, 22, 'source', { b: 1, c: C.navy }) + S(164, 22, 'ear', { b: 1, c: C.navy }) + S(100, 14, 'normal', { s: 9.5, c: C.mut }) + S(100, 114, 'hard surface: ∠i = ∠r', { b: 1, c: C.ink });
    return F.svg(200, 120, s, 'reflection of sound: the angle of incidence i equals the angle of reflection r, both measured from the normal to a hard surface');
  }
  function figEcho() {
    var s = F.circ(22, 40, 6, { fill: '#ffffff', c: C.navy, w: 1.4 }) + F.line(22, 46, 22, 70, { c: C.navy, w: 1.6 }) + F.line(22, 70, 16, 86, { c: C.navy, w: 1.6 }) + F.line(22, 70, 28, 86, { c: C.navy, w: 1.6 }) + F.line(14, 54, 30, 54, { c: C.navy, w: 1.6 });
    s += F.path('M170 20 L184 20 L184 92 L162 92 L166 70 L160 52 L168 34 Z', { c: C.ink, w: 1.4, fill: '#d9cdb4' });
    s += F.arrow(38, 40, 156, 40, { c: C.or, w: 1.8, h: 6 }) + F.arrow(156, 60, 38, 60, { c: C.vio, w: 1.8, h: 6 }) + S(97, 30, 'sound goes', { s: 9.5, b: 1, c: C.or }) + S(97, 72, 'echo returns', { s: 9.5, b: 1, c: C.vio });
    s += F.arrow(22, 100, 162, 100, { c: C.mut, w: 1.2, h: 5, both: 1 }) + T(92, 112, 'd: 2d = vt', { s: 10.5, c: C.navy });
    return F.svg(200, 120, s, 'an echo: sound travels a distance d to a cliff and the same distance back, so 2d = v t');
  }
  function figSonar() {
    var s = '<rect x="6" y="34" width="188" height="66" fill="#e3effd" stroke="none"/>' + F.line(6, 34, 194, 34, { c: C.blue, w: 1.4 });
    s += F.path('M60 34 L70 44 L130 44 L140 34 Z', { c: C.navy, w: 1.4, fill: '#d9dee9' }) + F.rect(84, 22, 30, 12, { fill: '#ffffff', c: C.navy, w: 1.3, r: 2 });
    s += F.path('M6 100 Q30 94 56 100 Q84 106 110 100 Q140 94 166 100 Q182 104 194 100', { c: C.amber, w: 1.6 });
    s += F.arrow(80, 46, 96, 96, { c: C.or, w: 1.6, h: 5 }) + F.arrow(104, 96, 120, 46, { c: C.vio, w: 1.6, h: 5 }) + T(78, 54, 'T', { s: 10, a: 'end', c: C.or }) + T(122, 54, 'R', { s: 10, a: 'start', c: C.vio });
    s += F.line(146, 34, 146, 100, { c: C.mut, w: 1, dash: 1 }) + S(150, 66, 'depth d', { a: 'start', s: 9.5, b: 1, c: C.navy }) + S(30, 66, 'ultrasound', { s: 9.5, c: C.blue }) + T(100, 114, 'd = vt/2', { s: 10.5, c: C.or });
    return F.svg(200, 120, s, 'SONAR: a transmitter T on a ship sends ultrasound down to the sea bed; the receiver R picks up the echo after time t, and the depth d = v t / 2');
  }
  // source moving right at 0.4 v: the wave sent k units ago has radius 14k about the point 5.6k behind
  function figDoppler() {
    var s = '', k, cy = 60;
    for (k = 1; k <= 4; k++) s += F.circ(120 - 5.6 * k, cy, 14 * k, { c: C.blue, w: 1.2 });
    s += F.dot(120, cy, C.bad, 4) + F.arrow(124, cy, 142, cy, { c: C.bad, w: 1.8, h: 5 }) + S(126, cy - 8, 'v', { a: 'start', s: 9.5, b: 1, c: C.bad });
    s += S(168, 12, 'shorter λ', { s: 9.5, b: 1, c: C.blue }) + S(30, 12, 'longer λ', { s: 9.5, b: 1, c: C.blue });
    s += S(161, 112, 'higher pitch', { s: 9.5, b: 1, c: C.or }) + S(32, 112, 'lower pitch', { s: 9.5, b: 1, c: C.vio });
    s += F.dot(184, cy, C.or, 3.5) + S(184, cy - 12, 'L', { b: 1, c: C.or }) + F.dot(16, cy, C.vio, 3.5) + S(16, cy - 12, 'L', { b: 1, c: C.vio });
    return F.svg(200, 120, s, 'Doppler effect: a source moving to the right crowds its waves ahead, so a listener in front hears a higher pitch, and stretches them behind, so a listener behind hears a lower pitch');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u5',

    tips: {
      title: 'Acoustics',
      tagline: 'Sound is a pressure wave: v = nλ, there and back for echoes, closer means higher.',
      about: { text: '<b>Sound</b> is a <b>longitudinal wave</b>: the particles of the medium vibrate along the direction of travel, making compressions and rarefactions. It needs a medium and travels fastest in solids. We hear $20$ Hz to $20{,}000$ Hz. Sound <b>reflects</b> like light, which gives <b>echoes</b> and <b>SONAR</b>, and its pitch changes when the source or listener moves: the <b>Doppler effect</b>.', fig: figLong() },
      example: { text: 'A boy stands $170$ m from a cliff and claps; the speed of sound is $340$ m/s. The sound goes to the cliff and back, so $2d = vt$ gives $t = \\dfrac{2 \\times 170}{340} = 1$ s. This is more than $0.1$ s, so he hears a clear echo.', fig: figEcho() },
      remember: ['Frequency is set by the source: in a new medium only $v$ and $\\lambda$ change', 'Echo and SONAR: always divide the there-and-back distance by 2', 'In Doppler sums $v_S$ goes in the denominator and $v_L$ in the numerator'],
      tips: [
        { icon: 'wave', col: 'navy', title: 'v = nλ: very nice lambs', how: 'Know any two of speed, frequency and wavelength and you have the third. $\\lambda$ runs from one compression to the next, not to the next rarefaction. $T = \\dfrac{1}{n}$.', fig: figLong(),
          ex: ['$512$ Hz in air at $340$ m/s: $\\lambda = \\dfrac{340}{512} \\approx 0.664$ m', 'The same fork in water at $1500$ m/s: $\\lambda = \\dfrac{1500}{512} \\approx 2.93$ m, still $512$ Hz'] },
        { icon: 'ruler', col: 'ok', title: 'Infra is under, ultra is over', how: 'Below $20$ Hz is infrasonic, $20$ Hz to $20$ kHz is audible, above $20$ kHz is ultrasonic. Supersonic is a <b>speed</b> faster than sound, not a frequency.', fig: figRanges(),
          ex: ['At $340$ m/s, $20$ Hz has $\\lambda = 17$ m and $20$ kHz has $\\lambda = 0.017$ m $= 1.7$ cm', 'A $25$ kHz whistle is ultrasonic: dogs hear it, we do not'] },
        { icon: 'layers', col: 'teal', title: 'Solid beats liquid beats gas', how: 'Closely packed, strongly bound particles pass the vibration on fastest. No medium means no sound, so it cannot cross a vacuum.', fig: figSpeed(),
          ex: ['Over $1$ km: air $\\dfrac{1000}{331} \\approx 3.0$ s, steel $\\dfrac{1000}{5960} \\approx 0.17$ s', 'So an ear on the rail hears the train first'] },
        { icon: 'flame', col: 'or', title: 'Hot air hurries', how: 'In a gas, $v_T = v_0 + 0.61\\,T$ with $v_0 = 331$ m/s and $T$ in °C. For a ratio use kelvin: $\\dfrac{v_2}{v_1} = \\sqrt{\\dfrac{T_2}{T_1}}$. Pressure alone has no effect; humid air is less dense, so sound is faster.', fig: figSpeed(),
          ex: ['At $30$ °C: $331 + 0.61 \\times 30 = 349.3$ m/s', '$300$ m/s at $27$ °C: at $127$ °C, $300\\sqrt{\\dfrac{400}{300}} \\approx 346.4$ m/s'] },
        { icon: 'loop', col: 'vio', title: 'There and back, divide by two', how: 'An echo travels to the reflector and back: $2d = vt$. A sound lasts about $0.1$ s in the ear, so for a clear echo the reflector must be at least $\\dfrac{344 \\times 0.1}{2} = 17.2$ m away.', fig: figEcho(),
          ex: ['Echo after $2$ s at $340$ m/s: $d = \\dfrac{340 \\times 2}{2} = 340$ m', 'Minimum distance at $344$ m/s: $17.2$ m'] },
        { icon: 'search', col: 'navy', title: 'SONAR uses the speed in water', how: 'Ultrasound goes down, the echo comes up: depth $d = \\dfrac{vt}{2}$ with $v$ about $1500$ m/s in sea water, not the speed in air. The same idea finds submarines and shoals of fish.', fig: figSonar(),
          ex: ['Echo after $4$ s: $d = \\dfrac{1500 \\times 4}{2} = 3000$ m', 'Echo after $1$ s: $750$ m'] },
        { icon: 'target', col: 'amber', title: 'Doppler: closer means higher', how: 'Source towards a still listener: $n\' = \\dfrac{v}{v - v_S}\\,n$; away: $v + v_S$. Listener towards a still source: $n\' = \\dfrac{v + v_L}{v}\\,n$; away: $v - v_L$. Decide who moves first, then pick.', fig: figDoppler(),
          ex: ['$500$ Hz source at $30$ m/s towards you, $v = 330$: $n\' = \\dfrac{330}{300} \\times 500 = 550$ Hz; going away: $\\dfrac{330}{360} \\times 500 \\approx 458$ Hz', 'You run at $30$ m/s towards a still $500$ Hz source: $\\dfrac{360}{330} \\times 500 \\approx 545$ Hz'] },
        { icon: 'compass', col: 'ok', title: 'Reflection: angle i = angle r', how: 'Sound reflects from a large, hard surface with the angle of incidence equal to the angle of reflection. Multiple reflection works in the megaphone, stethoscope, curved concert hall ceilings and the whispering gallery of Gol Gumbaz.', fig: figReflect(),
          ex: ['Incident sound at $40°$ to the normal leaves at $40°$', 'At a wall a compression returns as a compression; at an open pipe end it returns as a rarefaction'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'Audible range, kind of wave sound is, where sound is fastest, minimum echo distance' },
        { name: '2 marks (Part II)', note: 'Define echo or the Doppler effect; why we see lightning first; two uses of ultrasound' },
        { name: '4 marks (Part III)', note: 'Longitudinal and transverse waves compared; factors that change the speed; echo and SONAR sums', fig: figCompare() },
        { name: '7 marks (Part IV)', note: 'Doppler cases with formulas and sums; reflection of sound and its uses', fig: figDoppler() }
      ] },
      checklist: ['Can you draw a longitudinal wave with C, R and $\\lambda$ marked?', 'Can you give the audible range and two uses of ultrasound?', 'Can you explain how temperature, density and humidity change the speed?', 'Can you solve echo and SONAR sums with $2d = vt$?', 'Can you choose and use the right Doppler formula?'],
      motto: 'Find who moves and which way, then the formula picks itself.'
    },

    map: {
      title: 'Acoustics',
      theme: 'Sound is a longitudinal pressure wave',
      big: 'A vibrating body pushes on the medium around it and sends out compressions and rarefactions: a longitudinal wave with $v = n\\lambda$. How fast it travels depends on the medium and its temperature. Sound reflects from hard surfaces, which gives echoes and SONAR, and its pitch rises or falls when the source and listener move closer or apart.',
      hub: { name: 'Compressions and rarefactions', fig: figLong(1), f: ['$v = n\\lambda$', '$2d = vt$', '$n\' = \\dfrac{v}{v - v_S}\\,n$'] },
      nodes: [
        { name: 'Wave terms', fig: figLong(), key: '$v = n\\lambda$', note: 'Amplitude sets loudness; frequency sets pitch.' },
        { name: 'Hearing ranges', fig: figRanges(), key: '$20$ Hz to $20{,}000$ Hz', note: 'Infrasonic below, ultrasonic above.' },
        { name: 'Speed in media', fig: figSpeed(), key: 'solid > liquid > gas', note: 'No sound in a vacuum.' },
        { name: 'Temperature and density', key: '$v_T = v_0 + 0.61\\,T$', note: '$v \\propto \\sqrt{T}$, $v \\propto \\dfrac{1}{\\sqrt{d}}$; pressure has no effect.' },
        { name: 'Reflection of sound', fig: figReflect(), key: '$\\angle i = \\angle r$', note: 'Megaphone, stethoscope, concert halls.' },
        { name: 'Echo', fig: figEcho(), key: '$2d = vt$', note: 'Reflector at least $17.2$ m away.' },
        { name: 'SONAR and ultrasound', fig: figSonar(), key: '$d = \\dfrac{vt}{2}$', note: 'Sea depth, scans of the body.' },
        { name: 'Doppler effect', fig: figDoppler(), key: 'closer: higher pitch', note: 'Siren, speed guns, RADAR, satellites.' }
      ],
      links: [[0, 1, 'frequency decides the'], [2, 0, 'the medium sets $v$ in'], [3, 2, 'fine tunes the'], [4, 5, 'from a distant reflector gives an'], [5, 6, 'with ultrasound in water becomes'], [1, 6, 'above $20$ kHz is used in'], [7, 0, 'moving source or listener changes the heard $n$ in']],
      flow: { title: 'How to solve a sound problem', steps: ['Write what is given with units', 'Pick the idea: $v = n\\lambda$, echo, temperature or Doppler', 'For echoes, use the there-and-back distance $2d$', 'For Doppler, decide who moves and whether closer or apart', 'Solve and give the unit: m, Hz or m/s'] },
      numbers: [['$331$ m/s', 'speed in air at $0$ °C'], ['$0.61$ m/s', 'rise in speed per °C'], ['$20$ Hz to $20$ kHz', 'audible range'], ['$0.1$ s', 'persistence of hearing'], ['$17.2$ m', 'minimum distance for an echo'], ['about $1500$ m/s', 'speed in sea water']],
      connect: { before: ['Class 9: sound, its production and propagation'], after: ['+1 Physics: waves, beats and the Doppler effect in more depth'] }
    }
  };
})();
