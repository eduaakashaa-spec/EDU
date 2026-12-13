/* Science Studio (TN Class 10), Unit 23 Visual Communication: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 23 (the computer unit): files and folders, making a folder, visual communication
   devices, and Scratch: the stage, the sprite, the script editor (script area, block menu, block palette) and the costume editor,
   with the textbook's three programs (movement, adding sound, saying Hello). The window is drawn as the textbook shows it (stage top
   left, sprite list bottom left). Stage coordinates (480 by 360, centre 0, 0) are not in the textbook and are marked (enrichment).
   Every figure is a function, so each place that shows it gets a fresh copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink, b: 0 }, o || {})); }
  var EV = ['#fff1d6', C.amber], MO = ['#dde7fb', C.blue], LO = ['#e7dcf8', C.vio], SO = ['#f6d2d2', C.bad], GREY = '#e2e6ee';
  // a Scratch-style block: hat blocks have a rounded top; others a notch
  function blk(x, y, w, t, k, hat) {
    var h = 18, s;
    if (hat) s = F.path('M' + x + ' ' + (y + h) + ' L' + x + ' ' + (y + 4) + ' Q' + (x + 22) + ' ' + (y - 8) + ' ' + (x + 44) + ' ' + (y + 4) + ' L' + (x + w) + ' ' + (y + 4) + ' L' + (x + w) + ' ' + (y + h) + ' Z', { fill: k[0], c: k[1], w: 1.3 });
    else s = F.path('M' + x + ' ' + y + ' L' + (x + 8) + ' ' + y + ' l3 3 l8 0 l3 -3 L' + (x + w) + ' ' + y + ' L' + (x + w) + ' ' + (y + h) + ' L' + x + ' ' + (y + h) + ' Z', { fill: k[0], c: k[1], w: 1.3 });
    return s + S(x + 6, y + (hat ? 12 : 9), t, { a: 'start', s: 9.5, b: 1, c: k[1] });
  }
  function cat(x, y, r) {
    var s = F.poly([[x - r * 0.8, y - r * 0.5], [x - r * 0.6, y - r * 1.25], [x - r * 0.2, y - r * 0.8]], { fill: '#ffd27a', c: C.amber, w: 1.1 }) + F.poly([[x + r * 0.8, y - r * 0.5], [x + r * 0.6, y - r * 1.25], [x + r * 0.2, y - r * 0.8]], { fill: '#ffd27a', c: C.amber, w: 1.1 });
    s += F.circ(x, y, r, { fill: '#ffd27a', c: C.amber, w: 1.3 }) + F.dot(x - r * 0.35, y - r * 0.15, C.ink, r * 0.12) + F.dot(x + r * 0.35, y - r * 0.15, C.ink, r * 0.12);
    return s + F.path('M' + (x - r * 0.25) + ' ' + (y + r * 0.3) + ' q' + (r * 0.25) + ' ' + (r * 0.25) + ' ' + (r * 0.5) + ' 0', { c: C.ink, w: 1 });
  }
  function flag(x, y) { return F.line(x, y, x, y + 12, { c: C.ok, w: 1.4 }) + F.poly([[x, y], [x + 9, y + 3], [x, y + 6]], { fill: C.ok, c: C.ok, w: 1 }) + F.poly([[x + 16, y + 2], [x + 22, y + 2], [x + 25, y + 5], [x + 25, y + 9], [x + 22, y + 12], [x + 16, y + 12], [x + 13, y + 9], [x + 13, y + 5]], { fill: C.bad, c: C.bad, w: 1 }); }
  function fileIcon(x, y, t, col) { return F.path('M' + x + ' ' + y + ' L' + (x + 18) + ' ' + y + ' L' + (x + 26) + ' ' + (y + 8) + ' L' + (x + 26) + ' ' + (y + 32) + ' L' + x + ' ' + (y + 32) + ' Z', { fill: '#fff', c: col, w: 1.3 }) + S(x + 13, y + 44, t, { s: 9 }); }

  // ---- figures
  function figFolder() {
    var s = F.path('M14 30 L54 30 L62 40 L180 40 L180 120 L14 120 Z', { fill: '#ffe9d6', c: C.amber, w: 1.5 });
    s += fileIcon(30, 56, 'notes', C.navy) + fileIcon(84, 56, 'picture', C.vio) + fileIcon(138, 56, 'animation', C.or);
    s += S(97, 16, 'a folder holds many files', { s: 9.5, b: 1, c: C.navy });
    var k; for (k = 0; k < 5; k++) s += F.rect(206 + k * 12, 70, 10, 30, { r: 1, fill: k % 2 ? '#dde7fb' : '#ffe2cc', c: C.navy, w: 1 });
    s += F.line(200, 101, 272, 101, { c: C.ink, w: 2.4 }) + S(236, 56, 'book = file', { s: 9.5 }) + S(236, 116, 'shelf = folder', { s: 9.5 });
    return F.svg(280, 128, s, 'a folder is a storage space that holds many files, such as notes, pictures and animations; a book is like a file and a shelf of books is like a folder');
  }
  function figNewFolder() {
    var s = F.rect(10, 10, 110, 92, { r: 3, fill: '#fff', c: C.mut, w: 1.2 }), M = ['View', 'Sort by', 'Refresh', 'NEW'];
    M.forEach(function (m, i) { var y = 16 + i * 20; if (i === 3) s += F.rect(12, y - 2, 106, 18, { fill: '#dde7fb', c: 'none' }); s += S(22, y + 7, m, { a: 'start', s: 9.5, b: i === 3 ? 1 : 0, c: i === 3 ? C.navy : C.ink }); });
    s += S(110, 83, '>', { s: 9.5, c: C.navy, b: 1 });
    s += F.rect(124, 72, 92, 52, { r: 3, fill: '#fff', c: C.mut, w: 1.2 }) + F.rect(126, 76, 88, 18, { fill: '#dde7fb', c: 'none' });
    s += S(134, 85, 'Folder', { a: 'start', s: 9.5, b: 1, c: C.navy }) + S(134, 108, 'other items', { a: 'start', s: 9.5, c: C.mut });
    s += F.circ(232, 30, 9, { fill: '#fff', c: C.navy, w: 1.3 }) + S(232, 52, 'right-click', { s: 9, b: 1, c: C.navy });
    return F.svg(262, 132, s, 'making a folder: right-click to open the popup menu, choose NEW, then choose Folder in the second menu');
  }
  function figWindow() {
    var s = F.rect(4, 4, 282, 170, { r: 6, fill: '#f4f6fa', c: C.navy, w: 1.3 });
    s += F.rect(12, 28, 120, 86, { r: 3, fill: '#fff', c: C.navy, w: 1.2 }) + cat(72, 76, 14) + flag(98, 12) + S(46, 18, 'stage', { s: 9.5, b: 1, c: C.navy });
    s += F.rect(12, 122, 120, 44, { r: 3, fill: '#fff', c: C.navy, w: 1.2 }) + S(72, 132, 'sprite list', { s: 9.5, b: 1, c: C.navy }) + cat(36, 152, 7);
    var tabs = ['Scripts', 'Costumes', 'Sounds']; tabs.forEach(function (t, i) { s += F.rect(140 + i * 48, 12, 46, 16, { r: 3, fill: i === 0 ? '#fff' : GREY, c: C.navy, w: 1 }) + S(163 + i * 48, 20, t, { s: 8.5, b: i === 0 ? 1 : 0, c: C.navy }); });
    s += F.rect(140, 28, 140, 138, { r: 3, fill: '#fff', c: C.navy, w: 1.2 }) + F.line(184, 28, 184, 166, { c: C.f3, w: 1 }) + F.line(140, 70, 184, 70, { c: C.f3, w: 1 });
    s += S(162, 40, 'block', { s: 8.5, b: 1, c: C.vio }) + S(162, 52, 'menu', { s: 8.5, b: 1, c: C.vio }) + S(162, 108, 'block', { s: 8.5, b: 1, c: C.blue }) + S(162, 120, 'palette', { s: 8.5, b: 1, c: C.blue });
    s += S(232, 40, 'script area', { s: 9, b: 1, c: C.or }) + blk(192, 56, 82, 'when clicked', EV, 1) + blk(192, 74, 82, 'move 10', MO);
    return F.svg(290, 178, s, 'the Scratch window as the textbook shows it: the stage at the top left with the green flag and stop sign above it, the sprite list at the bottom left, and on the right the Scripts, Costumes and Sounds tabs with the block menu, block palette and script area');
  }
  function figEditor() {
    var s = F.rect(6, 8, 268, 104, { r: 4, fill: '#fff', c: C.navy, w: 1.2 }) + F.line(70, 8, 70, 112, { c: C.f3, w: 1 }) + F.line(140, 8, 140, 112, { c: C.f3, w: 1 });
    ['Motion', 'Looks', 'Sound', 'Events'].forEach(function (m, i) { s += F.rect(12, 16 + i * 16, 52, 13, { r: 6, fill: [MO, LO, SO, EV][i][0], c: [MO, LO, SO, EV][i][1], w: 1 }) + S(38, 23 + i * 16, m, { s: 8.5, c: [MO, LO, SO, EV][i][1], b: 1 }); });
    s += blk(76, 18, 60, 'move 10', MO) + blk(76, 42, 60, 'turn 15', MO) + blk(76, 66, 60, 'go to', MO);
    s += blk(150, 24, 110, 'when clicked', EV, 1) + blk(150, 42, 110, 'move 10 steps', MO);
    s += S(38, 100, '1. block menu', { s: 9, b: 1, c: C.vio }) + S(105, 100, '2. palette', { s: 9, b: 1, c: C.blue }) + S(205, 100, '3. script area', { s: 9, b: 1, c: C.or });
    return F.svg(280, 118, s, 'the three parts of the script editor: the block menu chooses the category, the block palette shows its blocks, and the script area is where scripts are built');
  }
  function figMove() {
    var s = blk(8, 22, 120, 'when flag clicked', EV, 1) + blk(8, 40, 120, 'go to x: 0 y: 0', MO) + blk(8, 58, 120, 'move 100 steps', MO);
    // stage 480 by 360 drawn at 0.25: 120 by 90, centre (210, 60)
    var cx = 210, cy = 60, k = 0.25;
    s += F.rect(cx - 240 * k, cy - 180 * k, 480 * k, 360 * k, { fill: '#fff', c: C.navy, w: 1.2 }) + F.line(cx - 60, cy, cx + 60, cy, { c: C.f2, w: 0.8, dash: 1 }) + F.line(cx, cy - 45, cx, cy + 45, { c: C.f2, w: 0.8, dash: 1 });
    s += cat(cx, cy, 6) + cat(cx + 100 * k, cy, 6) + F.arrow(cx + 8, cy + 12, cx + 100 * k - 2, cy + 12, { c: C.or, w: 1.4, h: 4 });
    s += S(274, 116, 'from (0, 0), 100 steps right', { s: 9, a: 'end' }) + S(68, 96, 'run: click the green flag', { s: 9, c: C.ok, b: 1 });
    return F.svg(280, 124, s, 'the movement program: when the green flag is clicked the cat goes to x 0, y 0, the centre of the stage, and then moves 100 steps; drawn to scale on a 480 by 360 stage');
  }
  function figSound() {
    var s = blk(8, 26, 140, 'when space key pressed', EV, 1) + blk(8, 44, 140, 'play sound meow', SO);
    s += cat(196, 52, 16) + F.path('M220 40 q8 12 0 24 M228 34 q12 18 0 36', { c: C.bad, w: 1.6 });
    s += S(196, 92, 'Sounds tab: pick a sound', { s: 9 }) + S(78, 82, 'press space to hear it', { s: 9, b: 1, c: C.bad });
    return F.svg(270, 100, s, 'adding sound: the script when space key pressed, play sound meow; the sound can be changed from the sound library in the Sounds tab');
  }
  function figHello() {
    var s = blk(8, 24, 120, 'when flag clicked', EV, 1) + blk(8, 42, 120, 'say Hello', LO) + blk(8, 60, 120, 'play sound hello', SO);
    s += cat(206, 70, 16) + F.path('M180 14 L250 14 Q258 14 258 22 L258 38 Q258 46 250 46 L214 46 L204 56 L206 46 L188 46 Q180 46 180 38 L180 22 Q180 14 188 14 Z', { fill: '#fff', c: C.vio, w: 1.3 }) + T(219, 30, 'Hello', { c: C.vio });
    s += S(8, 100, 'File, Save, then green flag', { s: 9, b: 1, c: C.ok, a: 'start' });
    return F.svg(270, 108, s, 'the Hello program: when the green flag is clicked the cat says Hello in a speech bubble and plays the hello sound');
  }
  function figStage() {
    var k = 0.4, cx = 140, cy = 90, s = F.rect(cx - 240 * k, cy - 180 * k, 480 * k, 360 * k, { fill: '#fff', c: C.navy, w: 1.3 });
    s += F.arrow(cx - 96, cy, cx + 100, cy, { c: C.mut, w: 1, h: 4 }) + F.arrow(cx, cy + 72, cx, cy - 76, { c: C.mut, w: 1, h: 4 }) + F.dot(cx, cy, C.or, 3);
    s += S(cx + 22, cy + 10, '(0, 0)', { s: 9, b: 1, c: C.or }) + S(cx + 106, cy, 'x', { s: 9.5, b: 1, a: 'start' }) + S(cx + 8, cy - 70, 'y', { s: 9.5, b: 1 });
    s += S(cx - 96, cy - 80, '(−240, 180)', { s: 9 }) + S(cx + 96, cy - 80, '(240, 180)', { s: 9 }) + S(cx - 96, cy + 82, '(−240, −180)', { s: 9 }) + S(cx + 96, cy + 82, '(240, −180)', { s: 9 });
    return F.svg(280, 182, s, 'the Scratch stage drawn to scale, 480 units wide and 360 high: x runs from minus 240 to 240 and y from minus 180 to 180, with 0, 0 at the centre (enrichment)');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u23',

    tips: {
      title: 'Visual Communication',
      tagline: 'Learn the names of the parts: almost every question asks what a part is or does.',
      about: { text: 'This is the short computer unit. It starts with <b>files and folders</b>: the output of any application is a file, and a folder stores many files. Then it uses <b>Scratch</b>, software for making animations, cartoons and games, to tell a story with moving pictures.', fig: figFolder() },
      example: { text: 'The Scratch editor has three main parts. The <b>stage</b> is the background, usually white. The <b>sprite</b> is a character on the stage; the cat is the default sprite. The <b>script editor</b> is where programs are edited, and the <b>costume editor</b> is where the sprite’s pictures are edited.', fig: figWindow() },
      remember: ['File: the output of an application. Folder: storage for many files', 'Scratch: a visual programming language from the MIT Media Lab', 'Script editor: script area, block menu, block palette', 'The green flag at the top right of the stage runs the program'],
      tips: [
        { icon: 'book', col: 'navy', title: 'File and folder: think book and shelf', how: 'A file is what an application makes, so its nature depends on that application. A folder holds many files, just as a shelf holds many books.', fig: figFolder(),
          ex: ['Notepad makes notes; Paint makes drawings and pictures', 'Click START at the left corner to see the list of programs'] },
        { icon: 'plus', col: 'or', title: 'Make a folder in three clicks', how: 'Right-click to open the popup menu, choose NEW, then choose Folder in the second menu. Save your files inside it.', fig: figNewFolder(),
          ex: ['Operating systems named in the book: Windows and LINUX', 'Book answer: all files are stored in a folder'] },
        { icon: 'eye', col: 'vio', title: 'Visual communication: ideas through pictures', how: 'A visual communication device explains a concept with pictures: photos, audio-visuals, drawings and animations. Cinema is one example.', fig: figHello(),
          ex: ['Scratch makes animations, cartoons and games', 'Book answer: Scratch, not Paint, PDF or MS Word, is used to make animation'] },
        { icon: 'layers', col: 'teal', title: 'Three main parts of the editor', how: 'Stage, sprite and script editor (with the costume editor). In the textbook window the stage is at the top left and the sprite list at the bottom left.', fig: figWindow(),
          ex: ['Stage: the background, usually white, which can be changed', 'Sprite: a character on the stage; the cat is the default'] },
        { icon: 'split', col: 'navy', title: 'Script editor: menu, palette, area', how: 'The block menu chooses the category of blocks, the block palette chooses the block, and the script area is where the blocks are joined into scripts.', fig: figEditor(),
          ex: ['Match: script area, build scripts; costume editor, edit sprite pictures', 'Book answer: the script editor is used to edit programs'] },
        { icon: 'compass', col: 'ok', title: 'Movement: event first, then motion', how: 'Every script starts with an Events block. Put "go to x: 0 y: 0" under "when green flag clicked", add "move 10 steps", change 10 to 100 and click the green flag.', fig: figMove(),
          ex: ['Step 1: File, New, and give the project a name', 'Step 2: Script, Event; step 3: Script, Motion'] },
        { icon: 'wave', col: 'or', title: 'Adding sound: the Sounds tab', how: 'Click Sprite1, open the Sounds tab and try the meow sound, or pick another from the sound library. Then add "play sound" to a "when space key pressed" script.', fig: figSound(),
          ex: ['Choose the sound from the drop-down list on the block', 'Run the program and press the space key'] },
        { icon: 'star', col: 'amber', title: 'The Hello program in seven steps', how: 'Events block, then Looks: say, type Hello, then Sound: play sound, choose hello. Save from the File menu and click the green flag.', fig: figHello(),
          ex: ['Say comes from Looks; play sound from Sound; the start block from Events', 'Save before you run so the work is not lost'] },
        { icon: 'target', col: 'teal', title: 'Where is (0, 0)? (enrichment)', how: 'The Scratch stage is 480 units wide and 360 high. Its centre is (0, 0), so "go to x: 0 y: 0" puts the sprite in the middle.', fig: figStage(),
          ex: ['x runs from $-240$ to $240$; y from $-180$ to $180$', 'From the centre, "move 100 steps" facing right gives $x = 0 + 100 = 100$'] }
      ],
      types: { title: 'How the unit is asked', items: [
        { name: '1 mark (Part I)', note: 'Software to make animation, where files are stored, which part builds scripts or edits programs' },
        { name: '2 marks (Part II)', note: 'What is Scratch? What is a stage? What is a sprite? The editor and its main parts', fig: figWindow() },
        { name: 'Book exercise: match', note: 'Script area, folder, Scratch, costume editor, Notepad with their uses', fig: figEditor() }
      ] },
      checklist: ['Can you tell a file from a folder?', 'Can you give the steps to make a folder?', 'Can you say what Scratch is and who developed it?', 'Can you name the three main parts of the editor and of the script editor?', 'Can you list the steps of the movement, sound and Hello programs?'],
      motto: 'Stage, sprite, script.'
    },

    map: {
      title: 'Visual Communication',
      theme: 'Tell a story with moving pictures',
      big: 'Every application saves its output as a file, and folders keep files in order. Scratch, a visual programming language from the MIT Media Lab, makes animations: sprites act on a stage, following scripts built from blocks in the script editor.',
      hub: { name: 'Scratch editor', fig: figWindow(), f: ['Stage: the background', 'Sprite: a character; the cat by default', 'Script editor: build and edit programs'] },
      nodes: [
        { name: 'File', fig: figFolder(), key: 'Output of an application', note: 'Notepad for notes, Paint for pictures.' },
        { name: 'Folder', fig: figNewFolder(), key: 'Stores many files', note: 'Right-click, NEW, Folder.' },
        { name: 'Visual communication device', key: 'Explains ideas through pictures', note: 'Photos, drawings, animations, cinema.' },
        { name: 'Stage', fig: figStage(), key: 'The background, usually white', note: 'The green flag runs the program.' },
        { name: 'Sprite', key: 'A character on the stage', note: 'The cat is the default sprite.' },
        { name: 'Script editor', fig: figEditor(), key: 'Script area, block menu, block palette', note: 'Where programs are built and edited.' },
        { name: 'Costume editor', key: 'Edits the sprite’s pictures', note: 'Opens with the Costumes tab.' },
        { name: 'Programs in the book', fig: figMove(), key: 'Movement, sound, saying Hello', note: 'Start each with an Events block.' }
      ],
      links: [[0, 1, 'files are stored in a'], [7, 2, 'these animations are one kind of'], [4, 3, 'acts on the'], [5, 4, 'scripts tell the'], [6, 4, 'changes the look of the'], [7, 0, 'a project is saved as a']],
      flow: { title: 'Making an animation in Scratch', steps: ['File, New: name the project', 'Drag an Events block to the script area', 'Add Motion, Looks or Sound blocks below it', 'Click the green flag to run', 'Save from the File menu'] },
      numbers: [['3', 'main parts of the Scratch editor'], ['3', 'parts of the script editor'], ['100', 'steps moved in the book’s example'], ['7', 'steps of the Hello program'], ['480 by 360', 'stage size in units (enrichment)']],
      connect: { before: ['Standard VI: the parts of a computer'], after: ['Higher classes: programming and computer science'] }
    }
  };
})();
