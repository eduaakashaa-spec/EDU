/* TAMIL VERSION of tnphysics12_core.js, for ?lang=ta: the same engine with every reader-visible string in Tamil, made with
   tools/tnphysics12/l10n.js (extract, translate, inject) plus a few hand edits (word order of joined text, Tamil plurals, aria labels).
   Loaded by templates/tnphysics12_chapter_ta.html after static/js/tnphysics12_<id>_ta.js. Code values (tab names, question types, 'mirror'
   and 'lens', data attributes) are unchanged. When the English engine changes, make this file again the same way.
   Below is the English file's own description.
   Physics Studio (Tamil Nadu State Board Class 12, +2 / HSE, members): shared page engine for templates/tnphysics12_chapter.html, adapted from
   tnscience10_core.js (the TN Class 10 Science studio). One page per unit of the Tamil Nadu Class 12 Physics textbook (Samacheer Kalvi,
   Volumes 1 and 2): Units 1 to 11. Each unit file, static/js/tnphysics12_<id>.js (u1 to u11), sets window.TP12 before this script runs
   (both scripts are deferred, data first). Exam data comes from the server in <script id="oc-ana"> (app/data/tnphysics12_weights.py).
   Nothing is stored on the server; quiz progress is kept in this browser only (localStorage).
   Formulas are typed as TeX between dollar signs, with the backslash doubled inside a JS string: '$\\frac{1}{4\\pi\\varepsilon_0}$'.
   The engine turns each $...$ into typeset maths (KaTeX, through oc_scripts.js). Inside $...$ write \\lt and \\gt for < and >, never HTML
   tags or Unicode superscripts and subscripts. Money is written with ₹, so a $ sign always starts or ends maths.
   Shape of window.TP12:
   { id: 'u1', name: 'Class 12 Physics (TN)', lead: 'html: what the unit is about and how to study it',
     path: [['step title', 'what to do'], ...],                       study plan on the Start tab
     cold: [['result', 'what it says'], ...],                          six things to know cold
     topics: [{ id, icon, name, sec: 'textbook sections, e.g. 1.4 and 1.5', idea: 'html', fig: '<svg ...>' (optional labelled diagram), cap: 'caption',
                f: [['term, law or formula', 'meaning']], der: [{ h: 'what is derived', fig: '<svg>' (optional), steps: ['html step', ...], res: 'the result' }]
                (optional: derivations written the way the board marks them), ex: [['question', 'worked answer html']],
                rules: [['thumb rule', 'the exception or catch']], hooks: [['memory hook', 'what it means']], mist: ['mistake'],
                board: 'how the +2 paper asks it', ask: ['1 mark', '2 marks', ...], lab: 'lab id' (optional) }],
     sheet: [{ h: 'heading', rows: [['left', 'right']], head: ['col 1', 'col 2'] (optional), note: 'optional' }],   formula sheet
     labs: [{ id, icon, title, desc, type: 'sort' | 'calc' | 'order' | 'optics' | 'custom', ... }]
       sort:    cats: ['A', 'B'], items: [['item', cat index, 'why']]
       calc:    gens: [{ name, gen: function (R) { return { q: 'html', ans: number, unit: 'µC', tol: 0.02 (relative, default 0.02), dp: 2, show: 'optional text for the answer', steps: 'html' }; } }]
                R has int(a, b), pick(array), real(a, b, decimals). Answers such as 3.2e-5 or 3.2×10^-5 are read.
       order:   items: ['first', 'second', ...] (correct order), done: 'message when complete'
       optics:  modes: ['cmirror', 'vmirror', 'vlens', 'clens'] (concave mirror, convex mirror, convex lens, concave lens)
       custom:  html: function (S) { return 'html'; }, update: function (S, api) {}, act: function (name, S) {}
                api has $, $$, num and plot(canvas element or id, { x: [min, max], y: [min, max], fns: [{ f, col }], pts: [{ x, y, col, label }],
                segs: [{ x1, y1, x2, y2, col, dash }], polys: [{ pts: [[x, y], ...], fill }] }); inputs with data-k="name" set S.name
     quiz: [{ t: 'MCQ', q: 'question', o: ['a', 'b', 'c', 'd'], a: 0..3, why: 'explanation', topic: 'topic id' }
            or { t: 'AR', as: 'assertion', re: 'reason', a: 0..3, why, topic } (the four standard assertion-reason options)
            or { t: 'SA', m: 2 | 3 | 5, q: 'a written question in the Part II (2 marks), Part III (3 marks) or Part IV (5 marks) style',
                 sol: 'html: the model answer, point by point', topic }],
     cards: [['front', 'back']],
     exam: { intro, steps: [], present: [], traps: [], plan: [['when', 'what']] } } */
(function () {
  'use strict';
  var D = window.TP12; if (!D) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var AR = ['A, R இரண்டும் சரி; R என்பது A-க்குச் சரியான விளக்கம்.', 'A, R இரண்டும் சரி; ஆனால் R என்பது A-க்குச் சரியான விளக்கம் அல்ல.',
    'A சரி, ஆனால் R தவறு.', 'A தவறு, ஆனால் R சரி.'];
  var TYPE = { MCQ: 'பகுதி I · 1 மதிப்பெண்', AR: 'பகுதி I · 1 மதிப்பெண் (கூற்று-காரணம்)', SA2: 'பகுதி II · 2 மதிப்பெண்கள்', SA3: 'பகுதி III · 3 மதிப்பெண்கள்', SA5: 'பகுதி IV · 5 மதிப்பெண்கள்' };
  function qkey(q) { return q.t === 'SA' ? 'SA' + (q.m || 2) : q.t; }
  function isRight(i) { var q = QZ[i], p = store.q[i]; return q.t === 'SA' ? p === 'y' : p === q.a; }
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return false; } })();
  var T = D.topics || [], LABS = D.labs || [], QZ = D.quiz || [], CARDS = D.cards || [];
  QZ.forEach(function (q) { if (q.t === 'AR') { q.q = 'கூற்று (A): ' + q.as + '<br>காரணம் (R): ' + q.re; if (!q.o) q.o = AR; } });
  var state = { tab: 'start', topic: (T[0] || {}).id, lab: (LABS[0] || {}).id, qf: 'all', qt: 'all' };
  var KEY = 'tp12-' + (D.id || location.pathname), store = {};
  try { store = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { store = {}; }
  if (!store.q) store.q = {};
  if (!store.v) store.v = {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function table(head, rows) {
    return '<div class="oc-scroll"><table class="oc-tbl">' + (head ? '<tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' : '') +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td>' + (i === 0 ? '<b style="color:var(--navy)">' + c + '</b>' : c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  function shuffle(a, rnd) { a = a.slice(); rnd = rnd || Math.random; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function derCount() { return T.reduce(function (a, t) { return a + (t.der || []).length; }, 0); }
  function exCount() { return T.reduce(function (a, t) { return a + (t.ex || []).length; }, 0); }
  function topicName(id) { var t = T.filter(function (x) { return x.id === id; })[0]; return t ? t.name : ''; }
  var FORM = '<span class="oc-chip vio">வளரறி மதிப்பீட்டுக்கு மட்டும் · ஆண்டு இறுதித் தேர்வில் இல்லை</span>';

  /* ------------------------------------------------------------------ maths: $...$ in any drawn text becomes a KaTeX span */
  var TEXRE = /\$([^$]+)\$/g, TSKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, OPTION: 1, SELECT: 1 };
  function texNode(n) {
    var t = n.nodeValue; TEXRE.lastIndex = 0; if (t.indexOf('$') < 0 || !TEXRE.test(t)) return; TEXRE.lastIndex = 0;
    var frag = document.createDocumentFragment(), last = 0, m;
    while ((m = TEXRE.exec(t))) {
      if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
      var sp = document.createElement('span'); sp.className = 'oc-tex'; sp.setAttribute('data-tex', m[1]); sp.textContent = m[1];
      frag.appendChild(sp); last = TEXRE.lastIndex;
    }
    if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
    n.parentNode.replaceChild(frag, n);
  }
  function texify(n) {
    if (!n) return;
    if (n.nodeType === 3) { if (n.parentNode && !TSKIP[n.parentNode.nodeName] && !(n.parentNode.closest && n.parentNode.closest('.oc-tex'))) texNode(n); return; }
    if (n.nodeType !== 1 || TSKIP[n.nodeName] || (n.classList && n.classList.contains('oc-tex'))) return;
    [].slice.call(n.childNodes).forEach(texify);
  }
  (function () {
    var root = document.getElementById('oc'); if (!root || !window.MutationObserver) return;
    new MutationObserver(function (list) { list.forEach(function (m) { [].slice.call(m.addedNodes).forEach(texify); }); }).observe(root, { childList: true, subtree: true });
  })();

  /* ------------------------------------------------------------------ start */
  function renderStart() {
    var nMcq = QZ.filter(function (q) { return q.t !== 'SA'; }).length, nSa = QZ.length - nMcq, P = ANA && ANA.paper;
    $('#kpis').innerHTML = [[P ? P.total : 100, '+2 இயற்பியல் கருத்தியல் தேர்வின் மதிப்பெண்கள்'], [T.length, 'தலைப்புகள்'], [exCount(), 'தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்'], [derCount(), 'வருவித்தல்கள்'], [LABS.length, 'பயிற்சி ஆய்வகங்கள்'], [QZ.length, 'பயிற்சி வினாக்கள்']]
      .map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">இந்த அலகை எப்படிப் படிப்பது</h2><p class="oc-lead">' + D.lead + '</p>' +
      '<ol class="oc-steps">' + (D.path || []).map(function (p) { return '<li><b>' + p[0] + '.</b> ' + p[1] + '</li>'; }).join('') + '</ol>' +
      '<h3 class="oc-sub">அலகின் வரைபடம்</h3><div class="oc-chbar">' + T.map(function (t, i) { return '<button type="button" class="oc-chbtn" data-topic="' + t.id + '">' + t.icon + ' ' + (i + 1) + '. ' + esc(t.name) + '</button>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">மனப்பாடமாகத் தெரிய வேண்டிய ஆறு</h3><div class="oc-grid oc-g3">' + (D.cold || []).map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:18px">' + x[0] + '</div><p>' + x[1] + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">+2 பொதுத்தேர்வு</span><h3 style="margin-top:8px">' + (ANA ? 'அலகு ' + ANA.unit_n + ': ' + esc(ANA.unit_name) : '12ஆம் வகுப்பு பொதுத்தேர்வு') + '</h3><p>' +
      (ANA ? esc(ANA.how.summary) + ' வினாத்தாள் அமைப்பு, இந்த அலகு எப்படிக் கேட்கப்படுகிறது, 2027 தேர்வுத் தேதி, எங்கள் மற்ற ஸ்டுடியோக்களில் உள்ள அதே தலைப்புகள் ஆகியவற்றைத் "தேர்வில் முக்கியத்துவம்" பக்கம் காட்டுகிறது.' : '"தேர்வில் முக்கியத்துவம்" பக்கத்தைப் பாருங்கள்.') + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">பயிற்சி</span><h3 style="margin-top:8px">' + QZ.length + ' பொதுத்தேர்வு பாணி வினாக்கள்</h3><p>' + nMcq + ' ஒரு மதிப்பெண் வினாக்கள் (பகுதி I போல), ' + nSa + ' எழுத்து வினாக்கள் (பகுதிகள் II, III, IV போல; 2, 3, 5 மதிப்பெண்கள்); ஒவ்வொன்றுக்கும் உங்கள் விடையை ஒப்பிட்டுப் பார்க்க மாதிரி விடை உண்டு. உங்கள் மதிப்பெண் இந்த உலாவியில் மட்டுமே சேமிக்கப்படும்.</p><button type="button" class="oc-btn or" style="margin-top:10px" data-goto="quiz">🎯 பயிற்சியைத் தொடங்குக</button></div></div>';
  }

  /* ------------------------------------------------------------------ topics */
  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0] || T[0], i = T.indexOf(t), lb = LABS.filter(function (l) { return l.id === t.lab; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, k) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === t.id) + '">' + x.icon + ' ' + (k + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">தலைப்பு ' + (i + 1) + ' / ' + T.length + '</span> ' + (t.formative ? FORM : '') + '<h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2>' + (t.sec ? '<p class="oc-small" style="margin:2px 0 0">பாடநூல் பிரிவுகள் ' + esc(t.sec) + '</p>' : '') +
      '<div style="margin:6px 0 0;max-width:860px;color:var(--ink)">' + t.idea + '</div>' +
      (t.fig ? '<figure style="margin:14px 0 0;max-width:720px">' + t.fig + (t.cap ? '<figcaption class="oc-small" style="margin-top:6px">' + t.cap + '</figcaption>' : '') + '</figure>' : '') +
      (lb ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-openlab="' + lb.id + '">🧪 ஆய்வகத்தைத் திற: ' + esc(lb.title) + '</button>' : '') + '</div>' +
      (t.f && t.f.length ? '<h3 class="oc-sub">📋 முக்கிய உண்மைகள், விதிகள், சூத்திரங்கள்</h3>' + table(['கலைச்சொல், விதி அல்லது சூத்திரம்', 'அதன் பொருள்'], t.f) : '') +
      (t.der && t.der.length ? '<h3 class="oc-sub">📐 வருவித்தல்' + (t.der.length > 1 ? 'கள்' : '') + ', படிப்படியாக</h3>' + t.der.map(function (d, k) { return '<div class="oc-card" style="margin-top:10px"><span class="oc-chip or">வருவித்தல் ' + (k + 1) + '</span><h3 style="margin-top:8px">' + d.h + '</h3>' + (d.fig ? '<figure style="margin:10px 0 0;max-width:560px">' + d.fig + '</figure>' : '') + '<ol class="oc-steps" style="margin-top:10px">' + (d.steps || []).map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' + (d.res ? '<div class="oc-good" style="margin-top:8px">முடிவு: ' + d.res + '</div>' : '') + '</div>'; }).join('') : '') +
      (t.ex && t.ex.length ? '<h3 class="oc-sub">✏️ தீர்க்கப்பட்ட எடுத்துக்காட்டு' + (t.ex.length > 1 ? 'கள்' : '') + '</h3>' + t.ex.map(function (e) { return '<div class="oc-card" style="margin-top:10px"><p style="margin:0;color:var(--ink)"><b>' + e[0] + '</b></p><div style="margin-top:8px">' + e[1] + '</div></div>'; }).join('') : '') +
      (t.rules && t.rules.length ? '<h3 class="oc-sub">📏 எளிய விதிகளும் அவற்றின் விதிவிலக்கும்</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + r[0] + '</b><span class="exc">' + r[1] + '</span></li>'; }).join('') + '</ul>' : '') +
      (t.hooks && t.hooks.length ? '<h3 class="oc-sub">🧠 எப்படி நினைவில் வைப்பது</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + h[0] + '</b><span>' + h[1] + '</span></div>'; }).join('') + '</div>' : '') +
      (t.mist && t.mist.length ? '<h3 class="oc-sub">⚠️ பொதுவான தவறுகள்</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>தவிர்க்க:</b> ' + m + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="oc-card" style="margin-top:18px"><span class="oc-chip ok">' + '+2 பொதுத்தேர்வில் கவனிக்க' + '</span><p style="margin-top:8px;color:var(--ink)">' + (t.board || '') + '</p><div>' + (t.ask || []).map(function (a) { return '<span class="oc-tag">' + a + '</span>'; }).join('') +
      '</div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (i > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i - 1].id + '">← முந்தைய தலைப்பு</button>' : '') + (i < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i + 1].id + '">அடுத்த தலைப்பு →</button>' : '<button type="button" class="oc-btn ghost" data-goto="quiz">🎯 அலகு முழுவதும் பயிற்சி →</button>') + '</div>';
  }

  /* ------------------------------------------------------------------ equations and facts sheet */
  function renderSheet() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">உண்மைகள் மற்றும் சூத்திரத் தாள்</h2><p class="oc-lead">இந்த அலகின் சூத்திரங்கள், விதிகள், வரையறைகள், அலகுகள், மாறிலிகள் அனைத்தும் ஒரே பக்கத்தில். அச்சிட்டுக் கொள்ளுங்கள் அல்லது உங்கள் குறிப்பேட்டில் எழுதிக் கொள்ளுங்கள்.</p>' +
      (D.sheet || []).map(function (s) { return '<h3 class="oc-sub">' + s.h + '</h3>' + table(s.head || null, s.rows) + (s.note ? '<p class="oc-small" style="margin-top:6px">' + s.note + '</p>' : ''); }).join('') +
      '<div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ இந்தத் தாளை அச்சிடு</button></div>';
  }

  /* ------------------------------------------------------------------ labs */
  var LS = {};                    // per-lab state
  function seeded(seed) { var s = seed >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function rng(seed) {
    var r = seeded(seed);
    return { rnd: r, int: function (a, b) { return a + Math.floor(r() * (b - a + 1)); }, pick: function (a) { return a[Math.floor(r() * a.length)]; },
      real: function (a, b, d) { var p = Math.pow(10, d || 1); return Math.round((a + r() * (b - a)) * p) / p; } };
  }
  function num(x, d) { if (!isFinite(x)) return '∞'; var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; return String(v).replace('-', '−'); }
  function parseNum(s) { s = String(s || '').trim().replace(/−/g, '-').replace(/,/g, '').replace(/\s+/g, '').replace(/[×x*]10\^?\(?(-?\d+)\)?$/i, 'e$1'); if (!s) return NaN; var m = s.match(/^(-?\d*\.?\d+)\s*\/\s*(-?\d*\.?\d+)$/); return m ? +m[1] / +m[2] : +s; }
  function showAns(q) { return q.show || num(q.ans, q.dp == null ? 2 : q.dp) + ' ' + (q.unit || ''); }
  function st(l) { if (!LS[l.id]) LS[l.id] = { seed: Math.floor(Math.random() * 1e9), g: 0, pick: {}, ans: '', res: null, eq: 0, co: {}, done: [], u: -30, f: 15, mode: (l.modes || ['cmirror'])[0], items: null }; return LS[l.id]; }
  function tolText(t) {
    if (!t) return 'செய்முறையில் காட்டியுள்ள தசம இடங்கள் வரை விடை தருக.';
    return 'சரியான மதிப்பிலிருந்து ' + (+(t * 100).toFixed(1)) + '% வரை வேறுபடும் விடைகளும் சரி எனக் குறிக்கப்படும்; எனவே கடைசிப் படியில் முழுமையாக்குவது (rounding) பரவாயில்லை.';
  }
  var KIND = {};

  KIND.sort = {
    html: function (l, S) {
      if (!S.items) S.items = shuffle(l.items.map(function (x, i) { return i; }));
      var right = 0, done = 0;
      S.items.forEach(function (k) { if (S.pick[k] != null) { done++; if (S.pick[k] === l.items[k][1]) right++; } });
      return '<p class="oc-small">ஒவ்வொன்றுக்கும் சரியான குழுவைத் தேர்ந்தெடுங்கள். காரணம் உடனே தெரியும்.</p><div class="oc-good" style="background:var(--navy3);border-color:var(--line);color:var(--navy)">' + right + ' சரி; முயன்றவை ' + done + ' · மொத்தம் ' + l.items.length + ' உருப்படிகள்</div>' +
        '<div class="oc-grid oc-g2" style="margin-top:10px">' + S.items.map(function (k) {
          var it = l.items[k], p = S.pick[k], ok = p === it[1];
          return '<div class="oc-card"><p style="color:var(--ink);margin:0"><b>' + it[0] + '</b></p><div class="oc-ctl" style="margin:8px 0 0">' + l.cats.map(function (c, ci) {
            return '<button type="button" class="oc-pill' + (p === ci ? (ok ? ' ok' : ' or') : '') + '" data-act="sort:' + k + ':' + ci + '" aria-pressed="' + (p === ci) + '"' + (p != null ? ' disabled' : '') + '>' + c + '</button>'; }).join('') + '</div>' +
            (p != null ? '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '">' + (ok ? '✓ சரி. ' : '✗ சரியான குழு: ' + esc(l.cats[it[1]]) + '. ') + it[2] + '</div>' : '') + '</div>';
        }).join('') + '</div><div class="oc-btns" style="margin-top:12px"><button type="button" class="oc-btn ghost" data-act="reset">↻ கலைத்து மீண்டும் தொடங்கு</button></div>';
    },
    act: function (l, S, a) { if (a === 'reset') { S.items = null; S.pick = {}; return; } var p = a.split(':'); if (p[0] === 'sort') S.pick[+p[1]] = +p[2]; }
  };

  KIND.calc = {
    q: function (l, S) { var g = l.gens[S.g] || l.gens[0]; if (!S.cur) S.cur = g.gen(rng(S.seed)); return S.cur; },
    html: function (l, S) {
      var q = KIND.calc.q(l, S), r = S.res;
      return (l.gens.length > 1 ? '<div class="oc-ctl"><label>வினா வகை</label>' + l.gens.map(function (g, i) { return '<button type="button" class="oc-pill" data-act="gen:' + i + '" aria-pressed="' + (i === S.g) + '">' + g.name + '</button>'; }).join('') + '</div>' : '') +
        '<div class="oc-out"><div style="color:var(--ink)">' + q.q + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px"><input type="text" inputmode="decimal" data-calc="1" value="' + esc(S.ans) + '" aria-label="உங்கள் விடை" style="padding:9px 12px;border:1.5px solid var(--line);border-radius:10px;font:600 15px JetBrains Mono,monospace;width:160px"> <b>' + (q.unit || '') + '</b>' +
        '<button type="button" class="oc-btn or" data-act="check">சரிபார்</button><button type="button" class="oc-btn ghost" data-act="show">செய்முறையைக் காட்டு</button><button type="button" class="oc-btn ghost" data-act="next">புதிய வினா →</button></div>' +
        (r === 'ok' ? '<div class="oc-good">✓ சரி: ' + showAns(q) + '.</div>' : r === 'no' ? '<div class="oc-alert">✗ இன்னும் இல்லை. குறிகளையும் அலகுகளையும் சரிபாருங்கள், அல்லது செய்முறையைத் திறந்து பாருங்கள்.</div>' : r === 'nan' ? '<div class="oc-alert">ஓர் எண்ணைத் தட்டச்சு செய்யுங்கள் (தசம எண்கள், 3/4 போன்ற பின்னங்கள், 3.2e-5 அல்லது 3.2×10^-5 போன்ற பத்தின் அடுக்குகள் ஏற்கப்படும்).</div>' : '') +
        (S.show || r === 'ok' ? '<div class="oc-why" style="margin-top:10px">' + q.steps + '</div>' : '') + '</div>' +
        '<p class="oc-small" style="margin-top:8px">"புதிய வினா" அழுத்தும் ஒவ்வொரு முறையும் எண்கள் மாறும். ' + tolText(q.tol == null ? 0.02 : q.tol) + '</p>';
    },
    act: function (l, S, a) {
      if (a.indexOf('gen:') === 0) { S.g = +a.slice(4); S.cur = null; S.res = null; S.ans = ''; S.show = false; S.seed++; return; }
      if (a === 'next') { S.seed = Math.floor(Math.random() * 1e9); S.cur = null; S.res = null; S.ans = ''; S.show = false; return; }
      if (a === 'show') { S.show = true; return; }
      if (a === 'check') {
        var q = KIND.calc.q(l, S), v = parseNum(S.ans), tol = q.tol == null ? 0.02 : q.tol;
        if (isNaN(v)) { S.res = 'nan'; return; }
        S.res = Math.abs(v - q.ans) <= Math.max(Math.abs(q.ans) * tol, 1e-9) ? 'ok' : 'no';
      }
    }
  };

  KIND.order = {
    html: function (l, S) {
      if (!S.items) S.items = shuffle(l.items.map(function (x, i) { return i; }));
      var next = S.done.length, wrong = S.wrong;
      return '<p class="oc-small">படிகளைச் சரியான வரிசையில் தட்டுங்கள். தவறான தட்டல் காட்டப்படும்; அது கணக்கில் சேராது.</p>' +
        '<ol class="oc-steps" style="margin-top:8px">' + S.done.map(function (k) { return '<li>' + l.items[k] + '</li>'; }).join('') + '</ol>' +
        (next < l.items.length ? '<div class="oc-grid oc-g2" style="margin-top:10px">' + S.items.filter(function (k) { return S.done.indexOf(k) < 0; }).map(function (k) { return '<button type="button" class="oc-card" data-act="ord:' + k + '" style="text-align:left;font-family:inherit;cursor:pointer' + (wrong === k ? ';border:2px solid var(--bad)' : '') + '">' + l.items[k] + '</button>'; }).join('') + '</div>' +
          (wrong != null ? '<div class="oc-alert">இது இப்போது இல்லை. இதற்குச் சற்று முன் என்ன நடக்க வேண்டும் என்று சிந்தியுங்கள்.</div>' : '') : '<div class="oc-good">✓ ' + (l.done || 'அனைத்தும் சரியான வரிசையில் உள்ளன.') + '</div>') +
        '<div class="oc-btns" style="margin-top:12px"><button type="button" class="oc-btn ghost" data-act="reset">↻ மீண்டும் தொடங்கு</button></div>';
    },
    act: function (l, S, a) { if (a === 'reset') { S.items = null; S.done = []; S.wrong = null; return; } var k = +a.split(':')[1]; if (k === S.done.length) { S.done.push(k); S.wrong = null; } else S.wrong = k; }
  };

  /* optics bench: mirror formula 1/v + 1/u = 1/f (m = −v/u), lens formula 1/v − 1/u = 1/f (m = v/u), New Cartesian sign convention */
  var OPT = { cmirror: ['குழி ஆடி', 'mirror', -1], vmirror: ['குவி ஆடி', 'mirror', 1], vlens: ['குவி லென்ஸ்', 'lens', 1], clens: ['குழி லென்ஸ்', 'lens', -1] };

  /* ------------------------------------------------------------------ graph helper for custom labs */
  function plot(c, o) {
    if (typeof c === 'string') c = document.getElementById(c);
    if (!c || !c.getContext) return null;
    var dpr = window.devicePixelRatio || 1, w = c.clientWidth || 520, h = c.clientHeight || 320;
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    var g = c.getContext('2d'); if (!g) return null; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    var x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], pad = 24;
    var X = function (x) { return pad + (x - x0) / (x1 - x0) * (w - 2 * pad); }, Y = function (y) { return h - pad - (y - y0) / (y1 - y0) * (h - 2 * pad); };
    var line = function (a, b, cc, d, col, wd, dash) { g.beginPath(); g.strokeStyle = col; g.lineWidth = wd || 1; g.setLineDash(dash || []); g.moveTo(a, b); g.lineTo(cc, d); g.stroke(); g.setLineDash([]); };
    var step = function (span) { var s = Math.pow(10, Math.floor(Math.log10(span / 2))); return span / s > 20 ? s * 5 : span / s > 8 ? s * 2 : s; };
    var sx = step(x1 - x0), sy = step(y1 - y0), k;
    g.font = '11px sans-serif'; g.fillStyle = '#5b6785';
    for (k = Math.ceil(x0 / sx) * sx; k <= x1 + 1e-9; k += sx) { line(X(k), pad, X(k), h - pad, '#eef0f6'); if (Math.abs(k) > 1e-9) { g.textAlign = 'center'; g.fillText(+k.toFixed(6), X(k), Math.min(Math.max(Y(0) + 14, pad + 10), h - 6)); } }
    for (k = Math.ceil(y0 / sy) * sy; k <= y1 + 1e-9; k += sy) { line(pad, Y(k), w - pad, Y(k), '#eef0f6'); if (Math.abs(k) > 1e-9) { g.textAlign = 'right'; g.fillText(+k.toFixed(6), Math.min(Math.max(X(0) - 4, pad + 18), w - 4), Y(k) + 4); } }
    if (y0 <= 0 && y1 >= 0) line(pad, Y(0), w - pad, Y(0), '#0E3A8A', 1.4);
    if (x0 <= 0 && x1 >= 0) line(X(0), pad, X(0), h - pad, '#0E3A8A', 1.4);
    (o.polys || []).forEach(function (p) { g.beginPath(); p.pts.forEach(function (q, i) { (i ? g.lineTo : g.moveTo).call(g, X(q[0]), Y(q[1])); }); g.closePath(); g.fillStyle = p.fill || 'rgba(255,107,10,.18)'; g.fill(); if (p.stroke) { g.strokeStyle = p.stroke; g.lineWidth = 1.5; g.stroke(); } });
    (o.fns || []).forEach(function (fn) {
      g.beginPath(); g.strokeStyle = fn.col || '#FF6B0A'; g.lineWidth = fn.w || 2.2; var on = false;
      for (var i = 0; i <= 400; i++) { var x = x0 + (x1 - x0) * i / 400, y = fn.f(x); if (!isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0)) { on = false; continue; } if (on) g.lineTo(X(x), Y(y)); else { g.moveTo(X(x), Y(y)); on = true; } }
      g.stroke();
    });
    (o.segs || []).forEach(function (s) { line(X(s.x1), Y(s.y1), X(s.x2), Y(s.y2), s.col || '#0E3A8A', s.w || 1.6, s.dash); });
    (o.pts || []).forEach(function (p) { g.beginPath(); g.fillStyle = p.col || '#0E3A8A'; g.arc(X(p.x), Y(p.y), p.r || 4.5, 0, 2 * Math.PI); g.fill(); if (p.label) { g.font = '600 12px sans-serif'; g.textAlign = 'left'; g.fillText(p.label, X(p.x) + 7, Y(p.y) - 7); } });
    return { g: g, X: X, Y: Y, w: w, h: h };
  }
  function atoms(side, co) { var c = {}; side.forEach(function (sp, i) { var n = +co[i] || 0; Object.keys(sp[1]).forEach(function (el) { c[el] = (c[el] || 0) + n * sp[1][el]; }); }); return c; }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  KIND.balance = {
    html: function (l, S) {
      var e = l.eqs[S.eq], n = e.s.length + e.p.length, co = S.co[S.eq] || [], inp = function (i) { return '<input type="text" inputmode="numeric" data-co="' + i + '" value="' + esc(co[i] || '') + '" aria-label="குணகம்" style="width:44px;padding:6px;border:1.5px solid var(--line);border-radius:8px;font:700 15px JetBrains Mono,monospace;text-align:center">'; };
      var lhs = e.s.map(function (sp, i) { return inp(i) + ' <b>' + sp[0] + '</b>'; }).join(' + '), rhs = e.p.map(function (sp, i) { return inp(e.s.length + i) + ' <b>' + sp[0] + '</b>'; }).join(' + ');
      var out = '';
      if (S.res) {
        var cs = co.slice(0, e.s.length), cp = co.slice(e.s.length), L = atoms(e.s, cs), R = atoms(e.p, cp), els = Object.keys(L).concat(Object.keys(R)).filter(function (x, i, a) { return a.indexOf(x) === i; });
        var ints = co.length === n && co.every(function (c) { return /^\d+$/.test(String(c)) && +c > 0; }), bal = ints && els.every(function (x) { return (L[x] || 0) === (R[x] || 0); });
        var g = ints ? co.reduce(function (a, c) { return gcd(a, +c); }, 0) : 1;
        out = table(['தனிமம்', 'இடப்பக்க அணுக்கள்', 'வலப்பக்க அணுக்கள்', ''], els.map(function (x) { return [x, String(L[x] || 0), String(R[x] || 0), (L[x] || 0) === (R[x] || 0) ? '✓' : '✗']; })) +
          (!ints ? '<div class="oc-alert">ஒவ்வொரு குணகமும் 1 அல்லது அதற்கு மேற்பட்ட முழு எண்ணாக இருக்க வேண்டும் (எதுவும் எழுதாத இடத்தில் 1 என எழுதுக).</div>' : bal && g === 1 ? '<div class="oc-good">✓ மிகச் சிறிய முழு எண்களுடன் சமன் செய்யப்பட்டது. ' + (e.note || '') + '</div>' : bal ? '<div class="oc-alert">சமன் செய்யப்பட்டது, ஆனால் ஒவ்வொரு குணகத்தையும் வகுக்கக்கூடிய எண்: ' + g + '. மிகச் சிறிய முழு எண்களைப் பயன்படுத்துக.</div>' : '<div class="oc-alert">இன்னும் சமன் செய்யப்படவில்லை: ✗ குறியிட்ட வரிசைகளைப் பாருங்கள்.</div>');
      }
      return '<div class="oc-ctl"><label>சமன்பாடு ' + (S.eq + 1) + ' / ' + l.eqs.length + '</label>' + l.eqs.map(function (q, i) { return '<button type="button" class="oc-pill" data-act="eq:' + i + '" aria-pressed="' + (i === S.eq) + '">' + (i + 1) + '</button>'; }).join('') + '</div>' +
        '<div class="oc-out"><div style="font-size:17px;line-height:2.2;color:var(--ink)">' + lhs + ' <span style="color:var(--or);font-weight:700">→</span> ' + rhs + '</div>' +
        '<div class="oc-btns" style="margin-top:8px"><button type="button" class="oc-btn or" data-act="check">அணுக்களைச் சரிபார்</button><button type="button" class="oc-btn ghost" data-act="answer">விடையைக் காட்டு</button></div>' + out + '</div>';
    },
    act: function (l, S, a) {
      if (a.indexOf('eq:') === 0) { S.eq = +a.slice(3); S.res = false; return; }
      if (a === 'check') { S.res = true; return; }
      if (a === 'answer') { S.co[S.eq] = l.eqs[S.eq].ans.map(String); S.res = true; }
    }
  };

  /* optics bench: mirror formula 1/v + 1/u = 1/f (m = −v/u), lens formula 1/v − 1/u = 1/f (m = v/u), New Cartesian sign convention */
  var OPT = { cmirror: ['குழி ஆடி', 'mirror', -1], vmirror: ['குவி ஆடி', 'mirror', 1], vlens: ['குவி லென்ஸ்', 'lens', 1], clens: ['குழி லென்ஸ்', 'lens', -1] };
  function optSolve(mode, ucm, fabs) {
    var o = OPT[mode], f = o[2] * fabs, u = -Math.abs(ucm), inv = o[1] === 'mirror' ? 1 / f - 1 / u : 1 / f + 1 / u;
    var v = Math.abs(inv) < 1e-9 ? Infinity : 1 / inv, m = !isFinite(v) ? Infinity : (o[1] === 'mirror' ? -v / u : v / u);
    var real = isFinite(v) && (o[1] === 'mirror' ? v < 0 : v > 0);
    return { f: f, u: u, v: v, m: m, real: real, kind: o[1] };
  }
  function optWhere(r, fabs) {
    var a = Math.abs(r.u), F = fabs, C = 2 * fabs, at = function (x, y) { return Math.abs(x - y) < 0.01; };
    if (r.kind === 'mirror' && r.f < 0) return at(a, F) ? 'F-இல்' : a < F ? 'P-க்கும் F-க்கும் இடையே' : at(a, C) ? 'C-இல்' : a < C ? 'F-க்கும் C-க்கும் இடையே' : 'C-க்கு அப்பால்';
    if (r.kind === 'lens' && r.f > 0) return at(a, F) ? 'F₁-இல்' : a < F ? 'F₁-க்கும் O-க்கும் இடையே' : at(a, C) ? '2F₁-இல்' : a < C ? 'F₁-க்கும் 2F₁-க்கும் இடையே' : '2F₁-க்கு அப்பால்';
    return '' + (r.kind === 'mirror' ? 'ஆடியின் முன்' : 'லென்ஸின் முன்');
  }
  KIND.optics = {
    html: function (l, S) {
      return '<div class="oc-ctl"><label>தேர்ந்தெடு</label>' + (l.modes || Object.keys(OPT)).map(function (m) { return '<button type="button" class="oc-pill" data-act="mode:' + m + '" aria-pressed="' + (S.mode === m) + '">' + OPT[m][0] + '</button>'; }).join('') + '</div>' +
        '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">பொருள் தொலைவு |u| <input type="range" data-k="u" min="4" max="60" step="1" value="' + Math.abs(S.u) + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="u">' + Math.abs(S.u) + '</b> cm</label>' +
        '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">குவியத்தூரம் |f| <input type="range" data-k="f" min="5" max="25" step="1" value="' + S.f + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="f">' + S.f + '</b> cm</label>' +
        '<canvas id="optcv" style="width:100%;height:300px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas><div id="optout" class="oc-out"></div>' +
        '<p class="oc-small" style="margin-top:6px">புதிய கார்டீசியன் குறியீட்டு மரபு (New Cartesian sign convention): தொலைவுகள் ஆடிமுனையிலிருந்து (ஆடி) அல்லது ஒளியியல் மையத்திலிருந்து (லென்ஸ்) அளக்கப்படுகின்றன; படுகதிரின் திசை நேர்க்குறி, எனவே இங்கே பொருள் தொலைவு u எப்போதும் எதிர்க்குறி. தொடர் கோடுகள் உண்மையான கதிர்கள்; புள்ளிக் கோடுகள், மாயப் பிம்பம் தோன்றும் இடத்தைக் காட்டும் நீட்சிகள்.</p>';
    },
    update: function (l, S) {
      var c = $('#optcv'), out = $('#optout'); if (!c || !out) return;
      var r = optSolve(S.mode, S.u, S.f), m = r.m;
      if (!isFinite(r.v)) {
        out.innerHTML = '<div class="oc-eq">u = ' + num(r.u, 1) + ' cm, f = ' + num(r.f, 1) + ' cm</div><p style="margin-top:6px;color:var(--ink)">பொருள் குவியத்தில் உள்ளது. கதிர்கள் இணையாக வெளிவருகின்றன; எனவே பிம்பம் <b>ஈறிலாத் தொலைவில்</b>: மிகப் பெரிதாக்கப்பட்ட, மெய்யான, தலைகீழான பிம்பம்.</p>';
      } else {
        var size = Math.abs(Math.abs(m) - 1) < 0.005 ? 'அதே அளவு' : Math.abs(m) > 1 ? 'பெரிதாக்கப்பட்டது' : 'சிறிதாக்கப்பட்டது';
        out.innerHTML = '<div class="oc-eq">' + (r.kind === 'mirror' ? '1/v + 1/u = 1/f' : '1/v − 1/u = 1/f') + ' &nbsp;·&nbsp; u = ' + num(r.u, 1) + ' cm, f = ' + num(r.f, 1) + ' cm → v = ' + num(r.v, 2) + ' cm, m = ' + num(m, 2) + (r.kind === 'lens' ? ' &nbsp;·&nbsp; P = 1/f (f மீட்டரில்) = ' + num(100 / r.f, 2) + ' D' : '') + '</div>' +
          '<p style="margin-top:6px;color:var(--ink)">பொருள்: ' + optWhere(r, S.f) + '. பிம்பம்: <b>' + (r.real ? 'மெய்யானது, தலைகீழானது' : 'மாயமானது, நேரானது') + ', ' + size + '</b>, ' +
          (r.kind === 'mirror' ? (r.v < 0 ? 'ஆடியின் முன்' : 'ஆடியின் பின்') : (r.v > 0 ? 'லென்ஸின் மறுபக்கம்' : 'பொருள் உள்ள அதே பக்கம்')) + ', ' + (r.kind === 'mirror' ? 'P' : 'O') + '-இலிருந்து ' + num(Math.abs(r.v), 1) + ' cm தொலைவில்.</p>';
      }
      out.innerHTML += '<p class="oc-small">' + (r.kind === 'mirror' ? 'பச்சைக் கதிர்: முதன்மை அச்சுக்கு இணையாகச் சென்று F வழியே எதிரொளிக்கிறது (அல்லது F-இலிருந்து வருவது போல் தோன்றுகிறது). ஊதாக் கதிர்: ஆடிமுனையை நோக்கிச் சென்று சம கோணத்தில் எதிரொளிக்கிறது.' : 'பச்சைக் கதிர்: முதன்மை அச்சுக்கு இணையாகச் சென்று F₂ வழியே விலகுகிறது (அல்லது F₁-இலிருந்து வருவது போல் தோன்றுகிறது). ஊதாக் கதிர்: ஒளியியல் மையம் வழியே விலகாமல் நேராகச் செல்கிறது.') + '</p>';
      var g = c.getContext && c.getContext('2d'); if (!g) return;
      var d = window.devicePixelRatio || 1, w = c.clientWidth || 640, h = c.clientHeight || 300; c.width = Math.round(w * d); c.height = Math.round(h * d);
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
      var x0 = w * 0.55, y0 = h / 2, sc = Math.min((w * 0.5) / 62, 9), ho = 46, X = function (cm) { return x0 + cm * sc; };
      var line = function (x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1.5; g.setLineDash(dash || []); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]); };
      var arrow = function (x, y1, y2, col, dash) { line(x, y1, x, y2, col, 3, dash); var s = y2 < y1 ? 1 : -1; g.fillStyle = col; g.beginPath(); g.moveTo(x, y2); g.lineTo(x - 6, y2 + 9 * s); g.lineTo(x + 6, y2 + 9 * s); g.fill(); };
      var txt = function (s, x, y, col) { g.font = '11px sans-serif'; g.fillStyle = col || '#5b6785'; g.textAlign = 'center'; g.fillText(s, x, y); };
      var ray = function (px, py, dx, dy, col) { var L = Math.sqrt(dx * dx + dy * dy) || 1; line(px, py, px + dx / L * 4000, py + dy / L * 4000, col, 1.6); };
      line(0, y0, w, y0, '#c8cfdd', 1);
      g.strokeStyle = '#0E3A8A'; g.lineWidth = 3; g.beginPath();
      if (r.kind === 'mirror') {
        var bend = r.f < 0 ? 12 : -12; g.moveTo(x0, y0 - 90); g.quadraticCurveTo(x0 + bend, y0, x0, y0 + 90); g.stroke();
        txt('P', x0 + 10, y0 + 14); [[r.f, 'F'], [2 * r.f, 'C']].forEach(function (k) { txt(k[1], X(k[0]), y0 + 16); line(X(k[0]), y0 - 4, X(k[0]), y0 + 4, '#0E3A8A', 2); });
      } else {
        g.moveTo(x0, y0 - 90); g.lineTo(x0, y0 + 90); g.stroke();
        var tip = r.f > 0 ? 1 : -1; [[y0 - 90, 1], [y0 + 90, -1]].forEach(function (p) { g.beginPath(); g.moveTo(x0 - 7, p[0] + p[1] * 9 * tip); g.lineTo(x0, p[0]); g.lineTo(x0 + 7, p[0] + p[1] * 9 * tip); g.stroke(); });
        txt('O', x0 + 10, y0 + 14); [[-1, '₁'], [1, '₂']].forEach(function (k) { [[1, 'F'], [2, '2F']].forEach(function (q) { var xx = X(k[0] * q[0] * S.f); txt(q[1] + k[1], xx, y0 + 16); line(xx, y0 - 4, xx, y0 + 4, '#0E3A8A', 2); }); });
      }
      var xo = X(r.u), top = y0 - ho; arrow(xo, y0, top, '#FF6B0A'); txt('பொருள்', xo, y0 + 30, '#FF6B0A');
      var hits = [[x0, top], [x0, y0]], cols = ['#1a7f4b', '#7a3fc2'];
      hits.forEach(function (p, k) { line(xo, top, p[0], p[1], cols[k], 1.6); });
      if (!isFinite(r.v)) {   // object at F: both rays leave parallel to the ray through the pole or centre
        var dx = x0 - xo, dy = y0 - top; if (r.kind === 'mirror') dx = -dx;
        hits.forEach(function (p, k) { ray(p[0], p[1], dx, dy, cols[k]); });
        return;
      }
      var xi = X(r.v), yi = y0 - ho * m;
      hits.forEach(function (p, k) {
        if (r.real) ray(p[0], p[1], xi - p[0], yi - p[1], cols[k]);
        else { ray(p[0], p[1], p[0] - xi, p[1] - yi, cols[k]); line(p[0], p[1], xi, yi, cols[k], 1.2, [5, 4]); }
      });
      if (Math.abs(ho * m) < h) { arrow(xi, y0, yi, '#0E3A8A', r.real ? null : [6, 4]); txt(r.real ? 'மெய்ப் பிம்பம்' : 'மாயப் பிம்பம்', xi, y0 + 44, '#0E3A8A'); }
    },
    act: function (l, S, a) { if (a.indexOf('mode:') === 0) S.mode = a.slice(5); }
  };

  KIND.custom = {
    html: function (l, S) { return l.html(S); },
    update: function (l, S) { if (l.update) l.update(S, { $: $, $$: $$, num: num, plot: plot }); },
    act: function (l, S, a) { if (l.act) l.act(a, S); }
  };

  function curLab() { return LABS.filter(function (l) { return l.id === state.lab; })[0] || LABS[0]; }
  function labBody() { var l = curLab(), S = st(l); return KIND[l.type].html(l, S); }
  function labUpdate() { var l = curLab(); if (l && KIND[l.type].update) KIND[l.type].update(l, st(l)); }
  function rerender() { var b = $('#labbody'); if (b) { b.innerHTML = labBody(); labUpdate(); } }
  function renderLabs() {
    if (!LABS.length) { $('#p-sims').innerHTML = '<p class="oc-lead">இந்த அலகுக்கு இன்னும் ஆய்வகங்கள் இல்லை.</p>'; return; }
    var cur = curLab();
    $('#p-sims').innerHTML = '<h2 class="oc-sec">பயிற்சி ஆய்வகங்கள்</h2><p class="oc-lead">நீங்களே செய்து பாருங்கள்: ஒவ்வொரு முறையும் புதிய எண்கள், நகர்த்தக்கூடிய வரைபடங்கள், வகைப்படுத்தல் மற்றும் வரிசைப்படுத்தல் பயிற்சிகள். ஒவ்வோர் ஆய்வகமும் உங்கள் விடையைச் சரிபார்த்துச் செய்முறையைக் காட்டுகிறது.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      LABS.map(function (l) { return '<button type="button" class="oc-card" data-lab="' + l.id + '" style="text-align:left;font-family:inherit;' + (l.id === cur.id ? 'border:2px solid var(--or);' : '') + '"><h3>' + l.icon + ' ' + esc(l.title) + '</h3><p>' + l.desc + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="labbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + cur.desc + '</p></div></div><div id="labbody">' + labBody() + '</div></div>';
    requestAnimationFrame(labUpdate);
  }

  /* ------------------------------------------------------------------ practice questions */
  function renderQuiz() {
    var list = QZ.map(function (q, i) { return i; }).filter(function (i) { var q = QZ[i]; return (state.qt === 'all' || qkey(q) === state.qt) && (state.qf === 'all' || q.topic === state.qf) && (state.qw !== true || (store.q[i] != null && !isRight(i))); });
    var tried = Object.keys(store.q).filter(function (k) { return k < QZ.length; }), right = tried.filter(function (k) { return isRight(k); }).length;
    var types = ['MCQ', 'AR', 'SA2', 'SA3', 'SA5'].filter(function (t) { return QZ.some(function (q) { return qkey(q) === t; }); });
    var tops = T.filter(function (t) { return QZ.some(function (q) { return q.topic === t.id; }); });
    $('#p-quiz').innerHTML = '<h2 class="oc-sec">பயிற்சி வினாக்கள்</h2><p class="oc-lead">' + QZ.length + ' வினாக்கள், +2 இயற்பியல் வினாத்தாள் பாணியில். சரியான விடையைத் தேர்ந்தெடுக்கும் வினாவில், ஒரு விடையைத் தேர்ந்தெடுத்தால் அது சரியா, ஏன் என்பது தெரியும். எழுத்து வினாவுக்கு முதலில் முழு விடையையும் தாளில் எழுதுங்கள்; பிறகு மாதிரி விடையைத் திறந்து நேர்மையாக நீங்களே மதிப்பிடுங்கள். உங்கள் மதிப்பெண் இந்த உலாவியில் மட்டுமே சேமிக்கப்படும்.</p>' +
      '<div class="oc-grid oc-g3"><div class="oc-card"><div class="oc-big">' + right + '/' + tried.length + '</div><p>முயன்றவற்றில் சரியானவை</p></div><div class="oc-card"><div class="oc-big">' + (QZ.length - tried.length) + '</div><p>இன்னும் முயலாதவை</p></div>' +
      '<div class="oc-card"><div class="oc-btns" style="margin:0"><button type="button" class="oc-btn ghost" data-q="wrong" aria-pressed="' + (state.qw === true) + '">' + (state.qw === true ? 'எல்லா வினாக்களையும் காட்டு' : 'நான் தவறியவை மட்டும்') + '</button><button type="button" class="oc-btn ghost" data-q="clear">↻ என் விடைகளை அழி</button></div></div></div>' +
      '<div class="oc-ctl" style="margin-top:12px"><label>வகை</label><button type="button" class="oc-pill" data-qt="all" aria-pressed="' + (state.qt === 'all') + '">அனைத்தும்</button>' + types.map(function (t) { return '<button type="button" class="oc-pill" data-qt="' + t + '" aria-pressed="' + (state.qt === t) + '">' + TYPE[t] + '</button>'; }).join('') + '</div>' +
      '<div class="oc-ctl"><label>தலைப்பு</label><button type="button" class="oc-pill" data-qf="all" aria-pressed="' + (state.qf === 'all') + '">எல்லாத் தலைப்புகளும்</button>' + tops.map(function (t) { return '<button type="button" class="oc-pill" data-qf="' + t.id + '" aria-pressed="' + (state.qf === t.id) + '">' + t.icon + ' ' + esc(t.name) + '</button>'; }).join('') + '</div>' +
      (list.length ? list.map(function (i) {
        var q = QZ[i], p = store.q[i], head = '<div class="oc-card" style="margin-top:12px"><span class="oc-chip">வினா ' + (i + 1) + ' · ' + TYPE[qkey(q)] + '</span>' + (q.topic ? ' <span class="oc-tag">' + esc(topicName(q.topic)) + '</span>' : '') +
          '<p style="margin-top:10px;color:var(--ink)"><b>' + q.q + '</b></p>';
        if (q.t === 'SA') {
          var seen = store.v[i] || p != null;
          return head + (seen ? '<div class="oc-out" style="margin-top:8px;color:var(--ink)"><b>மாதிரி விடை.</b> ' + q.sol + '</div>' +
            (p == null ? '<div class="oc-btns" style="margin-top:10px"><span class="oc-small" style="align-self:center">உங்கள் விடை படிப்படியாகப் பொருந்தியதா?</span><button type="button" class="oc-btn ghost" data-sa="' + i + ':y">✓ சரியாக எழுதினேன்</button><button type="button" class="oc-btn ghost" data-sa="' + i + ':n">✗ இன்னும் இல்லை</button></div>'
              : '<div class="' + (p === 'y' ? 'oc-good' : 'oc-alert') + '">' + (p === 'y' ? '✓ சரி எனக் குறிக்கப்பட்டது.' : '✗ மீண்டும் முயல குறிக்கப்பட்டது. பார்க்காமல் மீண்டும் செய்து பாருங்கள்; பிறகு மறுபடி முயல உங்கள் விடைகளை அழியுங்கள்.') + '</div>')
            : '<div class="oc-btns" style="margin-top:10px"><button type="button" class="oc-btn ghost" data-sa="' + i + ':v">மாதிரி விடையைக் காட்டு</button></div>') + '</div>';
        }
        return head + '<div class="oc-list" style="margin-top:8px">' + q.o.map(function (x, k) {
            var mark = p == null ? '' : k === q.a ? 'border-color:#1a7f4b;background:var(--ok2)' : k === p ? 'border-color:var(--bad);background:var(--bad2)' : 'opacity:.75';
            return '<button type="button" class="oc-card" data-ans="' + i + ':' + k + '" style="text-align:left;font-family:inherit;padding:10px 12px;cursor:pointer;' + mark + '"' + (p != null ? ' disabled' : '') + '><b>' + '(' + 'abcd'[k] + ')</b> ' + x + '</button>';
          }).join('') + '</div>' +
          (p != null ? '<div class="' + (p === q.a ? 'oc-good' : 'oc-alert') + '">' + (p === q.a ? '✓ சரி. ' : '✗ சரியான விடை (' + 'abcd'[q.a] + '). ') + '<span style="font-weight:400;color:var(--ink)">' + q.why + '</span></div>' : '') + '</div>';
      }).join('') : '<p class="oc-lead" style="margin-top:12px">பொருந்தும் வினாக்கள் இல்லை. ' + (state.qw === true ? 'இங்கே தவறியதாகக் குறிக்கப்பட்ட வினா எதுவும் இல்லை.' : '') + '</p>');
  }

  /* ------------------------------------------------------------------ exam weight */
  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">தேர்வு முக்கியத்துவத் தரவு இப்போது கிடைக்கவில்லை.</p>'; return; }
    var L = ANA.links || {}, CH = L.chapters || {}, P = ANA.paper, H = ANA.how || {}, b = ANA.board || {}, X = L.match || [];
    $('#p-papers').innerHTML = '<h2 class="oc-sec">தேர்வில் முக்கியத்துவம்: இந்த அலகு எப்படிக் கேட்கப்படுகிறது</h2><p class="oc-lead">' + esc(P.intro) + '</p>' +
      '<div class="oc-grid oc-g3"><div class="oc-card"><span class="oc-chip ok">+2 இயற்பியல்</span><div class="oc-big" style="margin-top:8px">' + P.total + ' மதிப்பெண்கள்</div><p>' + esc(P.time) + ', ஒரே எழுத்துக் கருத்தியல் தேர்வு; அதனுடன் செய்முறைத் தேர்வுக்கு ' + P.practical + ' மதிப்பெண்களும் அக மதிப்பீட்டுக்கு ' + P.internal + ' மதிப்பெண்களும் உண்டு. ' + esc(P.pass_text) + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip or">இந்த அலகு</span><div class="oc-big" style="margin-top:8px">அலகு ' + ANA.unit_n + '</div><p>' + esc(ANA.unit_name) + ' (' + esc(ANA.volume) + ')</p></div>' +
      '<div class="oc-card"><span class="oc-chip">அதிகம் கேட்கப்படுவது</span><div class="oc-big" style="margin-top:8px;font-size:24px">' + esc(H.most) + '</div><p>' + esc(H.most_why) + '</p></div></div>' +
      '<h3 class="oc-sub">வினாத்தாள், பகுதி வாரியாக</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>பகுதி</th><th>வினாக்கள்</th><th>நீங்கள் விடை எழுதுவது</th><th>ஒவ்வொன்றுக்கும்</th><th>மதிப்பெண்கள்</th></tr>' + P.parts.map(function (r) {
        return '<tr><td><b style="color:var(--navy)">பகுதி ' + r.part + '</b></td><td>' + esc(r.q) + '</td><td>' + esc(r.attempt) + '</td><td>' + r.each + '</td><td><b>' + r.marks + '</b></td></tr>'; }).join('') + '</table></div>' +
      '<div class="oc-bars val" style="margin-top:12px">' + P.parts.map(function (r) { return '<div class="oc-bar"><span>பகுதி ' + r.part + ': ' + esc(r.kind) + '</span><div class="tr"><i class="fl' + (r.part === 'IV' ? ' or' : '') + '" style="width:' + Math.round(r.marks / P.total * 100) + '%"></i></div><b>' + r.marks + ' மதிப்பெண்கள்</b></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">அலகு ' + ANA.unit_n + ' தேர்வில் எப்படி வருகிறது</h3><div class="oc-grid oc-g2">' + (H.parts || []).map(function (x) { return '<div class="oc-card"><span class="oc-chip">' + esc(x[0]) + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      (H.part4 ? '<div class="oc-note"><b>பகுதி IV (5 மதிப்பெண்கள்):</b> ' + esc(H.part4) + '</div>' : '') +
      '<div class="oc-note"><b>அலகு வாரியான மதிப்பெண்கள் இல்லை:</b> ' + esc(P.no_weight) + '</div>' +
      '<h3 class="oc-sub">அனைத்து ' + ANA.units.length + ' அலகுகள்</h3><div class="oc-grid oc-g3">' + ANA.units.map(function (u) { var me = u.n === ANA.unit_n, url = CH[u.id]; return (url && !me ? '<a class="oc-card oc-tool" href="' + url + '">' : '<div class="oc-card"' + (me ? ' style="border:2px solid var(--or)"' : '') + '>') + '<h3>அலகு ' + u.n + ': ' + esc(u.title) + '</h3><p>' + esc(u.group || '') + (me ? ' நீங்கள் இங்கே இருக்கிறீர்கள்.' : url ? ' திற →' : ' விரைவில் தமிழில்.') + '</p>' + (url && !me ? '</a>' : '</div>'); }).join('') + '</div>' +
      (X.length ? '<h3 class="oc-sub">எங்கள் மற்ற ஸ்டுடியோக்களில் அதே இயற்பியல் (ஆங்கிலத்தில்)</h3><p class="oc-lead">' + esc(ANA.match_note) + '</p><div class="oc-grid oc-g2">' + X.map(function (m) {
        return '<div class="oc-card"><span class="oc-chip vio">இயற்பியல் ஸ்டுடியோ (12ஆம் வகுப்பு) · அத்தியாயம் ' + m.n + '</span><h3 style="margin-top:8px">' + esc(m.title) + '</h3><p>' + esc(m.why) + '</p><div class="oc-btns" style="margin-top:8px"><a class="oc-btn ghost" href="' + m.url + '">அத்தியாயத்தைத் திற (ஆங்கிலத்தில்) →</a>' + (m.jee ? '<a class="oc-btn ghost" href="' + m.jee.url + '">📝 ' + m.jee.count + ' முந்தைய JEE Main வினாக்கள் (ஆங்கிலத்தில்)</a>' : '') + '</div></div>'; }).join('') + '</div>' : '') +
      (ANA.syllabus ? '<h3 class="oc-sub">பாடத்திட்டம்: ' + esc(ANA.session) + '</h3><div class="oc-card"><p style="color:var(--ink)">' + esc(ANA.syllabus.text) + '</p><p class="oc-small" style="margin-top:6px">ஆதாரம்: ' + esc(ANA.syllabus.source) + '</p></div>' : '') +
      (b.text ? '<h3 class="oc-sub">2027 +2 தேர்வு</h3><div class="oc-card"><p style="color:var(--ink)">' + esc(b.text) + '</p>' + (b.source ? '<p class="oc-small" style="margin-top:6px">ஆதாரம்: ' + esc(b.source) + '</p>' : '') + '</div>' : '') +
      '<h3 class="oc-sub">தொடர்ந்து படியுங்கள்</h3><div class="oc-grid oc-g2">' +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico or">🧲</span><h3>இயற்பியல் ஸ்டுடியோ (TN 12ஆம் வகுப்பு)</h3><p>11 அலகுகளும்; ஒவ்வொன்றிலும் தலைப்புகள், படங்கள், வருவித்தல்கள், தீர்க்கப்பட்ட கணக்குகள், பயிற்சி ஆய்வகங்கள், பொதுத்தேர்வு பாணி வினாக்கள், தேர்வில் முக்கியத்துவம்.</p><span class="oc-go">திற →</span></a>' : '') +
      (L.next ? '<a class="oc-card oc-tool" href="' + L.next.url + '"><span class="oc-ico">➡️</span><h3>' + esc(L.next.title) + '</h3><p>' + esc(L.next.why) + '</p><span class="oc-go">திற →</span></a>' : '') + '</div>';
  }
  function renderCards() {
    $('#p-cards').innerHTML = '<h2 class="oc-sec">நினைவு அட்டைகள்</h2><p class="oc-lead">' + CARDS.length + ' அட்டைகள். விடையைச் சொல்லிவிட்டு, திருப்பத் தட்டுங்கள்.</p><div class="oc-grid oc-g3">' + CARDS.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="அட்டையைத் திருப்பு"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(D.name || 'TN 12ஆம் வகுப்பு இயற்பியல்') + '</small><b style="font-family:Fraunces,\'Noto Serif Tamil\',serif;font-size:17px;color:var(--navy)">' + x[0] + '</b></div><div class="oc-face back"><small>விடை</small><span>' + x[1] + '</span></div></div></div>'; }).join('') + '</div>';
  }
  function renderExam() {
    var E = D.exam || {};
    $('#p-exam').innerHTML = '<h2 class="oc-sec">தேர்வு உத்தி</h2><p class="oc-lead">' + (E.intro || '') + '</p><h3 class="oc-sub">இந்த அலகில் மதிப்பெண் பெறுவது எப்படி</h3><ol class="oc-steps">' + (E.steps || []).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">விடை வழங்கும் முறை</span><ul class="oc-list" style="margin-top:10px">' + (E.present || []).map(function (t) { return '<li>✅ ' + t + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">பொதுவான பொறிகள்</span><ul class="oc-list" style="margin-top:10px">' + (E.traps || []).map(function (t) { return '<li>⚠️ ' + t + '</li>'; }).join('') + '</ul></div></div>' +
      (E.plan && E.plan.length ? '<h3 class="oc-sub">இந்த அலகுக்கு ஒரு வாரத் திட்டம்</h3><div class="oc-grid oc-g2">' + E.plan.map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + w[1] + '</p></div>'; }).join('') + '</div>' : '');
  }

  /* ------------------------------------------------------------------ tabs and events */
  var RENDER = { topics: renderTopics, formulas: renderSheet, sims: renderLabs, quiz: renderQuiz, papers: renderPapers, cards: renderCards, exam: renderExam };
  function show(tab, push) {
    state.tab = tab;
    $$('#tabs .oc-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); });
    $$('.oc-panel').forEach(function (p) { p.hidden = p.dataset.panel !== tab; });
    (RENDER[tab] || function () {})();
    if (push !== false) { try { history.replaceState(null, '', '#' + tab + (tab === 'topics' ? '-' + state.topic : tab === 'sims' ? '-' + state.lab : '')); } catch (e) {} }
  }
  function toTabs() { var t = $('.oc-tabs'); if (t && t.scrollIntoView) t.scrollIntoView({ behavior: 'smooth' }); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-goto],[data-topic],[data-lab],[data-openlab],[data-act],[data-ans],[data-sa],[data-qt],[data-qf],[data-q],.oc-flip'); if (!t || !t.closest('#oc')) return; var d = t.dataset;
    if (d.tab) return show(d.tab);
    if (d.goto) { show(d.goto); return toTabs(); }
    if (d.topic) { state.topic = d.topic; show('topics'); return toTabs(); }
    if (d.openlab) { state.lab = d.openlab; show('sims'); return toTabs(); }
    if (d.lab) { state.lab = d.lab; show('sims'); var b = $('#labbox'); if (b && b.scrollIntoView) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.act) { var l = curLab(); KIND[l.type].act(l, st(l), d.act); return rerender(); }
    if (d.sa) { var a = d.sa.split(':'); if (a[1] === 'v') store.v[a[0]] = 1; else if (store.q[a[0]] == null) store.q[a[0]] = a[1]; save(); return renderQuiz(); }
    if (d.ans) { var p = d.ans.split(':'); if (store.q[p[0]] == null) { store.q[p[0]] = +p[1]; save(); } return renderQuiz(); }
    if (d.qt) { state.qt = d.qt; return renderQuiz(); }
    if (d.qf) { state.qf = d.qf; return renderQuiz(); }
    if (d.q === 'wrong') { state.qw = state.qw === true ? false : true; return renderQuiz(); }
    if (d.q === 'clear') { store.q = {}; store.v = {}; save(); state.qw = false; return renderQuiz(); }
  });
  document.addEventListener('input', function (e) {
    var d = e.target.dataset || {}, l = curLab(); if (!l || !e.target.closest('#oc')) return; var S = st(l);
    if (d.k) { S[d.k] = +e.target.value; var s = $('[data-show="' + d.k + '"]'); if (s) s.textContent = e.target.value; labUpdate(); return; }
    if (d.calc) { S.ans = e.target.value; return; }
    if (d.co != null) { if (!S.co[S.eq]) S.co[S.eq] = []; S.co[S.eq][+d.co] = e.target.value.trim(); return; }
    if (d.cin) { S[d.cin] = e.target.value; labUpdate(); }
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); }
    if (e.key === 'Enter' && e.target.dataset && e.target.dataset.calc) { var l = curLab(); KIND.calc.act(l, st(l), 'check'); rerender(); var i = $('[data-calc]'); if (i) i.focus(); }
  });
  window.addEventListener('resize', function () { if (state.tab === 'sims') labUpdate(); });

  window.TP12_ENGINE = { rng: rng, parseNum: parseNum, KIND: KIND, texify: texify, plot: plot };   // used by the repo's checks
  texify(document.getElementById('oc'));
  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && LABS.some(function (l) { return l.id === h[1]; })) state.lab = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'quiz', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
