/* Physics Studio (Tamil Nadu State Board Class 12, +2 / HSE, members): shared page engine for templates/tnphysics12_chapter.html, adapted from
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
  var AR = ['Both A and R are true, and R is the correct explanation of A.', 'Both A and R are true, but R is not the correct explanation of A.',
    'A is true, but R is false.', 'A is false, but R is true.'];
  var TYPE = { MCQ: 'Part I · 1 mark', AR: 'Part I · 1 mark (assertion-reason)', SA2: 'Part II · 2 marks', SA3: 'Part III · 3 marks', SA5: 'Part IV · 5 marks' };
  function qkey(q) { return q.t === 'SA' ? 'SA' + (q.m || 2) : q.t; }
  function isRight(i) { var q = QZ[i], p = store.q[i]; return q.t === 'SA' ? p === 'y' : p === q.a; }
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return false; } })();
  var T = D.topics || [], LABS = D.labs || [], QZ = D.quiz || [], CARDS = D.cards || [];
  QZ.forEach(function (q) { if (q.t === 'AR') { q.q = 'Assertion (A): ' + q.as + '<br>Reason (R): ' + q.re; if (!q.o) q.o = AR; } });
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
  var FORM = '<span class="oc-chip vio">Formative only · not in the year-end paper</span>';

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
    $('#kpis').innerHTML = [[P ? P.total : 100, 'marks in the +2 Physics theory paper'], [T.length, 'topics'], [exCount(), 'worked examples'], [derCount(), 'derivations'], [LABS.length, 'practice labs'], [QZ.length, 'practice questions']]
      .map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this unit</h2><p class="oc-lead">' + D.lead + '</p>' +
      '<ol class="oc-steps">' + (D.path || []).map(function (p) { return '<li><b>' + p[0] + '.</b> ' + p[1] + '</li>'; }).join('') + '</ol>' +
      '<h3 class="oc-sub">Unit map</h3><div class="oc-chbar">' + T.map(function (t, i) { return '<button type="button" class="oc-chbtn" data-topic="' + t.id + '">' + t.icon + ' ' + (i + 1) + '. ' + esc(t.name) + '</button>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">Six things to know cold</h3><div class="oc-grid oc-g3">' + (D.cold || []).map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:18px">' + x[0] + '</div><p>' + x[1] + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">+2 board exam</span><h3 style="margin-top:8px">' + (ANA ? 'Unit ' + ANA.unit_n + ': ' + esc(ANA.unit_name) : 'Class 12 board exam') + '</h3><p>' +
      (ANA ? esc(ANA.how.summary) + ' The Exam weight tab shows the paper design, how this unit is asked, the 2027 exam date and the same topics in our other studios.' : 'See the Exam weight tab.') + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Practise</span><h3 style="margin-top:8px">' + QZ.length + ' board-style questions</h3><p>' + nMcq + ' one-mark questions like Part I, and ' + nSa + ' written questions like Parts II, III and IV (2, 3 and 5 marks), each with a model answer to check your answer against. Your score stays in this browser.</p><button type="button" class="oc-btn or" style="margin-top:10px" data-goto="quiz">🎯 Start practising</button></div></div>';
  }

  /* ------------------------------------------------------------------ topics */
  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0] || T[0], i = T.indexOf(t), lb = LABS.filter(function (l) { return l.id === t.lab; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, k) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === t.id) + '">' + x.icon + ' ' + (k + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (i + 1) + ' of ' + T.length + '</span> ' + (t.formative ? FORM : '') + '<h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2>' + (t.sec ? '<p class="oc-small" style="margin:2px 0 0">Textbook sections ' + esc(t.sec) + '</p>' : '') +
      '<div style="margin:6px 0 0;max-width:860px;color:var(--ink)">' + t.idea + '</div>' +
      (t.fig ? '<figure style="margin:14px 0 0;max-width:720px">' + t.fig + (t.cap ? '<figcaption class="oc-small" style="margin-top:6px">' + t.cap + '</figcaption>' : '') + '</figure>' : '') +
      (lb ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-openlab="' + lb.id + '">🧪 Open the lab: ' + esc(lb.title) + '</button>' : '') + '</div>' +
      (t.f && t.f.length ? '<h3 class="oc-sub">📋 Key facts, laws and formulas</h3>' + table(['Term, law or formula', 'What it means'], t.f) : '') +
      (t.der && t.der.length ? '<h3 class="oc-sub">📐 Derivation' + (t.der.length > 1 ? 's' : '') + ', step by step</h3>' + t.der.map(function (d, k) { return '<div class="oc-card" style="margin-top:10px"><span class="oc-chip or">Derivation ' + (k + 1) + '</span><h3 style="margin-top:8px">' + d.h + '</h3>' + (d.fig ? '<figure style="margin:10px 0 0;max-width:560px">' + d.fig + '</figure>' : '') + '<ol class="oc-steps" style="margin-top:10px">' + (d.steps || []).map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' + (d.res ? '<div class="oc-good" style="margin-top:8px">Result: ' + d.res + '</div>' : '') + '</div>'; }).join('') : '') +
      (t.ex && t.ex.length ? '<h3 class="oc-sub">✏️ Worked example' + (t.ex.length > 1 ? 's' : '') + '</h3>' + t.ex.map(function (e) { return '<div class="oc-card" style="margin-top:10px"><p style="margin:0;color:var(--ink)"><b>' + e[0] + '</b></p><div style="margin-top:8px">' + e[1] + '</div></div>'; }).join('') : '') +
      (t.rules && t.rules.length ? '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + r[0] + '</b><span class="exc">' + r[1] + '</span></li>'; }).join('') + '</ul>' : '') +
      (t.hooks && t.hooks.length ? '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + h[0] + '</b><span>' + h[1] + '</span></div>'; }).join('') + '</div>' : '') +
      (t.mist && t.mist.length ? '<h3 class="oc-sub">⚠️ Common mistakes</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + m + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="oc-card" style="margin-top:18px"><span class="oc-chip ok">' + '+2 board exam focus' + '</span><p style="margin-top:8px;color:var(--ink)">' + (t.board || '') + '</p><div>' + (t.ask || []).map(function (a) { return '<span class="oc-tag">' + a + '</span>'; }).join('') +
      '</div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (i > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i - 1].id + '">← Previous topic</button>' : '') + (i < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i + 1].id + '">Next topic →</button>' : '<button type="button" class="oc-btn ghost" data-goto="quiz">🎯 Practise the unit →</button>') + '</div>';
  }

  /* ------------------------------------------------------------------ equations and facts sheet */
  function renderSheet() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Facts and formula sheet</h2><p class="oc-lead">The formulas, laws, definitions, units and constants of this unit on one page. Print it or copy it into your notebook.</p>' +
      (D.sheet || []).map(function (s) { return '<h3 class="oc-sub">' + s.h + '</h3>' + table(s.head || null, s.rows) + (s.note ? '<p class="oc-small" style="margin-top:6px">' + s.note + '</p>' : ''); }).join('') +
      '<div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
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
    if (!t) return 'Give the answer to the decimal places shown in the working.';
    return 'Answers within ' + (+(t * 100).toFixed(1)) + '% are marked right, so rounding at the last step is fine.';
  }
  var KIND = {};

  KIND.sort = {
    html: function (l, S) {
      if (!S.items) S.items = shuffle(l.items.map(function (x, i) { return i; }));
      var right = 0, done = 0;
      S.items.forEach(function (k) { if (S.pick[k] != null) { done++; if (S.pick[k] === l.items[k][1]) right++; } });
      return '<p class="oc-small">For each item, pick the right group. You see the reason at once.</p><div class="oc-good" style="background:var(--navy3);border-color:var(--line);color:var(--navy)">' + right + ' right out of ' + done + ' tried · ' + l.items.length + ' items</div>' +
        '<div class="oc-grid oc-g2" style="margin-top:10px">' + S.items.map(function (k) {
          var it = l.items[k], p = S.pick[k], ok = p === it[1];
          return '<div class="oc-card"><p style="color:var(--ink);margin:0"><b>' + it[0] + '</b></p><div class="oc-ctl" style="margin:8px 0 0">' + l.cats.map(function (c, ci) {
            return '<button type="button" class="oc-pill' + (p === ci ? (ok ? ' ok' : ' or') : '') + '" data-act="sort:' + k + ':' + ci + '" aria-pressed="' + (p === ci) + '"' + (p != null ? ' disabled' : '') + '>' + c + '</button>'; }).join('') + '</div>' +
            (p != null ? '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '">' + (ok ? '✓ Right. ' : '✗ It is ' + esc(l.cats[it[1]]) + '. ') + it[2] + '</div>' : '') + '</div>';
        }).join('') + '</div><div class="oc-btns" style="margin-top:12px"><button type="button" class="oc-btn ghost" data-act="reset">↻ Shuffle and start again</button></div>';
    },
    act: function (l, S, a) { if (a === 'reset') { S.items = null; S.pick = {}; return; } var p = a.split(':'); if (p[0] === 'sort') S.pick[+p[1]] = +p[2]; }
  };

  KIND.calc = {
    q: function (l, S) { var g = l.gens[S.g] || l.gens[0]; if (!S.cur) S.cur = g.gen(rng(S.seed)); return S.cur; },
    html: function (l, S) {
      var q = KIND.calc.q(l, S), r = S.res;
      return (l.gens.length > 1 ? '<div class="oc-ctl"><label>Question type</label>' + l.gens.map(function (g, i) { return '<button type="button" class="oc-pill" data-act="gen:' + i + '" aria-pressed="' + (i === S.g) + '">' + g.name + '</button>'; }).join('') + '</div>' : '') +
        '<div class="oc-out"><div style="color:var(--ink)">' + q.q + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px"><input type="text" inputmode="decimal" data-calc="1" value="' + esc(S.ans) + '" aria-label="Your answer" style="padding:9px 12px;border:1.5px solid var(--line);border-radius:10px;font:600 15px JetBrains Mono,monospace;width:160px"> <b>' + (q.unit || '') + '</b>' +
        '<button type="button" class="oc-btn or" data-act="check">Check</button><button type="button" class="oc-btn ghost" data-act="show">Show the working</button><button type="button" class="oc-btn ghost" data-act="next">New question →</button></div>' +
        (r === 'ok' ? '<div class="oc-good">✓ Right: ' + showAns(q) + '.</div>' : r === 'no' ? '<div class="oc-alert">✗ Not yet. Check your signs and units, or open the working.</div>' : r === 'nan' ? '<div class="oc-alert">Type a number (decimals, fractions such as 3/4, and powers of ten such as 3.2e-5 or 3.2×10^-5 are fine).</div>' : '') +
        (S.show || r === 'ok' ? '<div class="oc-why" style="margin-top:10px">' + q.steps + '</div>' : '') + '</div>' +
        '<p class="oc-small" style="margin-top:8px">Numbers change every time you press New question. ' + tolText(q.tol == null ? 0.02 : q.tol) + '</p>';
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
      return '<p class="oc-small">Tap the steps in the right order. A wrong tap is shown and does not count.</p>' +
        '<ol class="oc-steps" style="margin-top:8px">' + S.done.map(function (k) { return '<li>' + l.items[k] + '</li>'; }).join('') + '</ol>' +
        (next < l.items.length ? '<div class="oc-grid oc-g2" style="margin-top:10px">' + S.items.filter(function (k) { return S.done.indexOf(k) < 0; }).map(function (k) { return '<button type="button" class="oc-card" data-act="ord:' + k + '" style="text-align:left;font-family:inherit;cursor:pointer' + (wrong === k ? ';border:2px solid var(--bad)' : '') + '">' + l.items[k] + '</button>'; }).join('') + '</div>' +
          (wrong != null ? '<div class="oc-alert">Not this one yet. Think about what has to happen just before it.</div>' : '') : '<div class="oc-good">✓ ' + (l.done || 'All in the right order.') + '</div>') +
        '<div class="oc-btns" style="margin-top:12px"><button type="button" class="oc-btn ghost" data-act="reset">↻ Start again</button></div>';
    },
    act: function (l, S, a) { if (a === 'reset') { S.items = null; S.done = []; S.wrong = null; return; } var k = +a.split(':')[1]; if (k === S.done.length) { S.done.push(k); S.wrong = null; } else S.wrong = k; }
  };

  /* optics bench: mirror formula 1/v + 1/u = 1/f (m = −v/u), lens formula 1/v − 1/u = 1/f (m = v/u), New Cartesian sign convention */
  var OPT = { cmirror: ['Concave mirror', 'mirror', -1], vmirror: ['Convex mirror', 'mirror', 1], vlens: ['Convex lens', 'lens', 1], clens: ['Concave lens', 'lens', -1] };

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
      var e = l.eqs[S.eq], n = e.s.length + e.p.length, co = S.co[S.eq] || [], inp = function (i) { return '<input type="text" inputmode="numeric" data-co="' + i + '" value="' + esc(co[i] || '') + '" aria-label="Coefficient" style="width:44px;padding:6px;border:1.5px solid var(--line);border-radius:8px;font:700 15px JetBrains Mono,monospace;text-align:center">'; };
      var lhs = e.s.map(function (sp, i) { return inp(i) + ' <b>' + sp[0] + '</b>'; }).join(' + '), rhs = e.p.map(function (sp, i) { return inp(e.s.length + i) + ' <b>' + sp[0] + '</b>'; }).join(' + ');
      var out = '';
      if (S.res) {
        var cs = co.slice(0, e.s.length), cp = co.slice(e.s.length), L = atoms(e.s, cs), R = atoms(e.p, cp), els = Object.keys(L).concat(Object.keys(R)).filter(function (x, i, a) { return a.indexOf(x) === i; });
        var ints = co.length === n && co.every(function (c) { return /^\d+$/.test(String(c)) && +c > 0; }), bal = ints && els.every(function (x) { return (L[x] || 0) === (R[x] || 0); });
        var g = ints ? co.reduce(function (a, c) { return gcd(a, +c); }, 0) : 1;
        out = table(['Element', 'Atoms on the left', 'Atoms on the right', ''], els.map(function (x) { return [x, String(L[x] || 0), String(R[x] || 0), (L[x] || 0) === (R[x] || 0) ? '✓' : '✗']; })) +
          (!ints ? '<div class="oc-alert">Every coefficient must be a whole number of 1 or more (write 1 where nothing would be written).</div>' : bal && g === 1 ? '<div class="oc-good">✓ Balanced, with the smallest whole numbers. ' + (e.note || '') + '</div>' : bal ? '<div class="oc-alert">Balanced, but every coefficient can be divided by ' + g + '. Use the smallest whole numbers.</div>' : '<div class="oc-alert">Not balanced yet: look at the rows marked ✗.</div>');
      }
      return '<div class="oc-ctl"><label>Equation ' + (S.eq + 1) + ' of ' + l.eqs.length + '</label>' + l.eqs.map(function (q, i) { return '<button type="button" class="oc-pill" data-act="eq:' + i + '" aria-pressed="' + (i === S.eq) + '">' + (i + 1) + '</button>'; }).join('') + '</div>' +
        '<div class="oc-out"><div style="font-size:17px;line-height:2.2;color:var(--ink)">' + lhs + ' <span style="color:var(--or);font-weight:700">→</span> ' + rhs + '</div>' +
        '<div class="oc-btns" style="margin-top:8px"><button type="button" class="oc-btn or" data-act="check">Check the atoms</button><button type="button" class="oc-btn ghost" data-act="answer">Show the answer</button></div>' + out + '</div>';
    },
    act: function (l, S, a) {
      if (a.indexOf('eq:') === 0) { S.eq = +a.slice(3); S.res = false; return; }
      if (a === 'check') { S.res = true; return; }
      if (a === 'answer') { S.co[S.eq] = l.eqs[S.eq].ans.map(String); S.res = true; }
    }
  };

  /* optics bench: mirror formula 1/v + 1/u = 1/f (m = −v/u), lens formula 1/v − 1/u = 1/f (m = v/u), New Cartesian sign convention */
  var OPT = { cmirror: ['Concave mirror', 'mirror', -1], vmirror: ['Convex mirror', 'mirror', 1], vlens: ['Convex lens', 'lens', 1], clens: ['Concave lens', 'lens', -1] };
  function optSolve(mode, ucm, fabs) {
    var o = OPT[mode], f = o[2] * fabs, u = -Math.abs(ucm), inv = o[1] === 'mirror' ? 1 / f - 1 / u : 1 / f + 1 / u;
    var v = Math.abs(inv) < 1e-9 ? Infinity : 1 / inv, m = !isFinite(v) ? Infinity : (o[1] === 'mirror' ? -v / u : v / u);
    var real = isFinite(v) && (o[1] === 'mirror' ? v < 0 : v > 0);
    return { f: f, u: u, v: v, m: m, real: real, kind: o[1] };
  }
  function optWhere(r, fabs) {
    var a = Math.abs(r.u), F = fabs, C = 2 * fabs, at = function (x, y) { return Math.abs(x - y) < 0.01; };
    if (r.kind === 'mirror' && r.f < 0) return at(a, F) ? 'at F' : a < F ? 'between P and F' : at(a, C) ? 'at C' : a < C ? 'between F and C' : 'beyond C';
    if (r.kind === 'lens' && r.f > 0) return at(a, F) ? 'at F₁' : a < F ? 'between F₁ and O' : at(a, C) ? 'at 2F₁' : a < C ? 'between F₁ and 2F₁' : 'beyond 2F₁';
    return 'in front of the ' + (r.kind === 'mirror' ? 'mirror' : 'lens');
  }
  KIND.optics = {
    html: function (l, S) {
      return '<div class="oc-ctl"><label>Choose</label>' + (l.modes || Object.keys(OPT)).map(function (m) { return '<button type="button" class="oc-pill" data-act="mode:' + m + '" aria-pressed="' + (S.mode === m) + '">' + OPT[m][0] + '</button>'; }).join('') + '</div>' +
        '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">Object distance |u| <input type="range" data-k="u" min="4" max="60" step="1" value="' + Math.abs(S.u) + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="u">' + Math.abs(S.u) + '</b> cm</label>' +
        '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">Focal length |f| <input type="range" data-k="f" min="5" max="25" step="1" value="' + S.f + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="f">' + S.f + '</b> cm</label>' +
        '<canvas id="optcv" style="width:100%;height:300px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas><div id="optout" class="oc-out"></div>' +
        '<p class="oc-small" style="margin-top:6px">New Cartesian sign convention: distances are measured from the pole (mirror) or optical centre (lens); along the incident light is positive, so the object distance u is always negative here. Solid lines are real rays; dashed lines are extensions that show where a virtual image appears to be.</p>';
    },
    update: function (l, S) {
      var c = $('#optcv'), out = $('#optout'); if (!c || !out) return;
      var r = optSolve(S.mode, S.u, S.f), m = r.m;
      if (!isFinite(r.v)) {
        out.innerHTML = '<div class="oc-eq">u = ' + num(r.u, 1) + ' cm, f = ' + num(r.f, 1) + ' cm</div><p style="margin-top:6px;color:var(--ink)">The object is at the focus. The rays come out parallel, so the image is at <b>infinity</b>: highly enlarged, real and inverted.</p>';
      } else {
        var size = Math.abs(Math.abs(m) - 1) < 0.005 ? 'same size' : Math.abs(m) > 1 ? 'magnified' : 'diminished';
        out.innerHTML = '<div class="oc-eq">' + (r.kind === 'mirror' ? '1/v + 1/u = 1/f' : '1/v − 1/u = 1/f') + ' &nbsp;·&nbsp; u = ' + num(r.u, 1) + ' cm, f = ' + num(r.f, 1) + ' cm → v = ' + num(r.v, 2) + ' cm, m = ' + num(m, 2) + (r.kind === 'lens' ? ' &nbsp;·&nbsp; P = 1/f(in m) = ' + num(100 / r.f, 2) + ' D' : '') + '</div>' +
          '<p style="margin-top:6px;color:var(--ink)">Object ' + optWhere(r, S.f) + '. Image: <b>' + (r.real ? 'real and inverted' : 'virtual and erect') + ', ' + size + '</b>, ' +
          (r.kind === 'mirror' ? (r.v < 0 ? 'in front of the mirror' : 'behind the mirror') : (r.v > 0 ? 'on the other side of the lens' : 'on the same side as the object')) + ', ' + num(Math.abs(r.v), 1) + ' cm from ' + (r.kind === 'mirror' ? 'P' : 'O') + '.</p>';
      }
      out.innerHTML += '<p class="oc-small">' + (r.kind === 'mirror' ? 'Green ray: parallel to the axis, reflects through F (or appears to come from F). Purple ray: aimed at the pole, reflects at an equal angle.' : 'Green ray: parallel to the axis, refracts through F₂ (or appears to come from F₁). Purple ray: through the optical centre, goes straight on.') + '</p>';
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
      var xo = X(r.u), top = y0 - ho; arrow(xo, y0, top, '#FF6B0A'); txt('object', xo, y0 + 30, '#FF6B0A');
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
      if (Math.abs(ho * m) < h) { arrow(xi, y0, yi, '#0E3A8A', r.real ? null : [6, 4]); txt(r.real ? 'real image' : 'virtual image', xi, y0 + 44, '#0E3A8A'); }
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
    if (!LABS.length) { $('#p-sims').innerHTML = '<p class="oc-lead">No labs for this unit yet.</p>'; return; }
    var cur = curLab();
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Practice labs</h2><p class="oc-lead">Work it out yourself: fresh numbers every time, graphs you can move, and sorting and ordering drills. Every lab checks your answer and shows the working.</p><div class="oc-grid oc-g3 oc-simgrid">' +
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
    $('#p-quiz').innerHTML = '<h2 class="oc-sec">Practice questions</h2><p class="oc-lead">' + QZ.length + ' questions in the style of the +2 Physics paper. For a multiple-choice question, pick an answer to see whether it is right and why. For a written question, write your full answer on paper first, then open the model answer and mark yourself honestly. Your score is kept in this browser only.</p>' +
      '<div class="oc-grid oc-g3"><div class="oc-card"><div class="oc-big">' + right + '/' + tried.length + '</div><p>right out of tried</p></div><div class="oc-card"><div class="oc-big">' + (QZ.length - tried.length) + '</div><p>not tried yet</p></div>' +
      '<div class="oc-card"><div class="oc-btns" style="margin:0"><button type="button" class="oc-btn ghost" data-q="wrong" aria-pressed="' + (state.qw === true) + '">' + (state.qw === true ? 'Show all questions' : 'Only the ones I missed') + '</button><button type="button" class="oc-btn ghost" data-q="clear">↻ Clear my answers</button></div></div></div>' +
      '<div class="oc-ctl" style="margin-top:12px"><label>Type</label><button type="button" class="oc-pill" data-qt="all" aria-pressed="' + (state.qt === 'all') + '">All</button>' + types.map(function (t) { return '<button type="button" class="oc-pill" data-qt="' + t + '" aria-pressed="' + (state.qt === t) + '">' + TYPE[t] + '</button>'; }).join('') + '</div>' +
      '<div class="oc-ctl"><label>Topic</label><button type="button" class="oc-pill" data-qf="all" aria-pressed="' + (state.qf === 'all') + '">All topics</button>' + tops.map(function (t) { return '<button type="button" class="oc-pill" data-qf="' + t.id + '" aria-pressed="' + (state.qf === t.id) + '">' + t.icon + ' ' + esc(t.name) + '</button>'; }).join('') + '</div>' +
      (list.length ? list.map(function (i) {
        var q = QZ[i], p = store.q[i], head = '<div class="oc-card" style="margin-top:12px"><span class="oc-chip">Q' + (i + 1) + ' · ' + TYPE[qkey(q)] + '</span>' + (q.topic ? ' <span class="oc-tag">' + esc(topicName(q.topic)) + '</span>' : '') +
          '<p style="margin-top:10px;color:var(--ink)"><b>' + q.q + '</b></p>';
        if (q.t === 'SA') {
          var seen = store.v[i] || p != null;
          return head + (seen ? '<div class="oc-out" style="margin-top:8px;color:var(--ink)"><b>Model answer.</b> ' + q.sol + '</div>' +
            (p == null ? '<div class="oc-btns" style="margin-top:10px"><span class="oc-small" style="align-self:center">Did your answer match, step by step?</span><button type="button" class="oc-btn ghost" data-sa="' + i + ':y">✓ I got it</button><button type="button" class="oc-btn ghost" data-sa="' + i + ':n">✗ Not yet</button></div>'
              : '<div class="' + (p === 'y' ? 'oc-good' : 'oc-alert') + '">' + (p === 'y' ? '✓ Marked as right.' : '✗ Marked to try again. Rework it without looking, then clear your answers to try once more.') + '</div>')
            : '<div class="oc-btns" style="margin-top:10px"><button type="button" class="oc-btn ghost" data-sa="' + i + ':v">Show the model answer</button></div>') + '</div>';
        }
        return head + '<div class="oc-list" style="margin-top:8px">' + q.o.map(function (x, k) {
            var mark = p == null ? '' : k === q.a ? 'border-color:#1a7f4b;background:var(--ok2)' : k === p ? 'border-color:var(--bad);background:var(--bad2)' : 'opacity:.75';
            return '<button type="button" class="oc-card" data-ans="' + i + ':' + k + '" style="text-align:left;font-family:inherit;padding:10px 12px;cursor:pointer;' + mark + '"' + (p != null ? ' disabled' : '') + '><b>' + '(' + 'abcd'[k] + ')</b> ' + x + '</button>';
          }).join('') + '</div>' +
          (p != null ? '<div class="' + (p === q.a ? 'oc-good' : 'oc-alert') + '">' + (p === q.a ? '✓ Right. ' : '✗ The answer is (' + 'abcd'[q.a] + '). ') + '<span style="font-weight:400;color:var(--ink)">' + q.why + '</span></div>' : '') + '</div>';
      }).join('') : '<p class="oc-lead" style="margin-top:12px">No questions match. ' + (state.qw === true ? 'You have nothing marked as missed here.' : '') + '</p>');
  }

  /* ------------------------------------------------------------------ exam weight */
  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, CH = L.chapters || {}, P = ANA.paper, H = ANA.how || {}, b = ANA.board || {}, X = L.match || [];
    $('#p-papers').innerHTML = '<h2 class="oc-sec">Exam weight: how this unit is asked</h2><p class="oc-lead">' + esc(P.intro) + '</p>' +
      '<div class="oc-grid oc-g3"><div class="oc-card"><span class="oc-chip ok">+2 Physics</span><div class="oc-big" style="margin-top:8px">' + P.total + ' marks</div><p>' + esc(P.time) + ', one written theory paper, plus ' + P.practical + ' marks for the practical exam and ' + P.internal + ' for internal assessment. ' + esc(P.pass_text) + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip or">This unit</span><div class="oc-big" style="margin-top:8px">Unit ' + ANA.unit_n + '</div><p>' + esc(ANA.unit_name) + ' (' + esc(ANA.volume) + ')</p></div>' +
      '<div class="oc-card"><span class="oc-chip">Most asked as</span><div class="oc-big" style="margin-top:8px;font-size:24px">' + esc(H.most) + '</div><p>' + esc(H.most_why) + '</p></div></div>' +
      '<h3 class="oc-sub">The paper, part by part</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Part</th><th>Questions</th><th>What you answer</th><th>Marks each</th><th>Marks</th></tr>' + P.parts.map(function (r) {
        return '<tr><td><b style="color:var(--navy)">Part ' + r.part + '</b></td><td>' + esc(r.q) + '</td><td>' + esc(r.attempt) + '</td><td>' + r.each + '</td><td><b>' + r.marks + '</b></td></tr>'; }).join('') + '</table></div>' +
      '<div class="oc-bars val" style="margin-top:12px">' + P.parts.map(function (r) { return '<div class="oc-bar"><span>Part ' + r.part + ': ' + esc(r.kind) + '</span><div class="tr"><i class="fl' + (r.part === 'IV' ? ' or' : '') + '" style="width:' + Math.round(r.marks / P.total * 100) + '%"></i></div><b>' + r.marks + ' marks</b></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">How Unit ' + ANA.unit_n + ' turns up in the paper</h3><div class="oc-grid oc-g2">' + (H.parts || []).map(function (x) { return '<div class="oc-card"><span class="oc-chip">' + esc(x[0]) + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      (H.part4 ? '<div class="oc-note"><b>Part IV (5 marks):</b> ' + esc(H.part4) + '</div>' : '') +
      '<div class="oc-note"><b>No unit marks:</b> ' + esc(P.no_weight) + '</div>' +
      '<h3 class="oc-sub">All ' + ANA.units.length + ' units</h3><div class="oc-grid oc-g3">' + ANA.units.map(function (u) { var me = u.n === ANA.unit_n, url = CH[u.id]; return (url && !me ? '<a class="oc-card oc-tool" href="' + url + '">' : '<div class="oc-card"' + (me ? ' style="border:2px solid var(--or)"' : '') + '>') + '<h3>Unit ' + u.n + ': ' + esc(u.title) + '</h3><p>' + esc(u.group || '') + (me ? ' You are here.' : url ? ' Open →' : ' Coming soon.') + '</p>' + (url && !me ? '</a>' : '</div>'); }).join('') + '</div>' +
      (X.length ? '<h3 class="oc-sub">The same physics in our other studios</h3><p class="oc-lead">' + esc(ANA.match_note) + '</p><div class="oc-grid oc-g2">' + X.map(function (m) {
        return '<div class="oc-card"><span class="oc-chip vio">Physics Studio (Class 12) · Ch ' + m.n + '</span><h3 style="margin-top:8px">' + esc(m.title) + '</h3><p>' + esc(m.why) + '</p><div class="oc-btns" style="margin-top:8px"><a class="oc-btn ghost" href="' + m.url + '">Open the chapter →</a>' + (m.jee ? '<a class="oc-btn ghost" href="' + m.jee.url + '">📝 ' + m.jee.count + ' past JEE Main questions</a>' : '') + '</div></div>'; }).join('') + '</div>' : '') +
      (ANA.syllabus ? '<h3 class="oc-sub">Syllabus for ' + esc(ANA.session) + '</h3><div class="oc-card"><p style="color:var(--ink)">' + esc(ANA.syllabus.text) + '</p><p class="oc-small" style="margin-top:6px">Source: ' + esc(ANA.syllabus.source) + '</p></div>' : '') +
      (b.text ? '<h3 class="oc-sub">The 2027 +2 exam</h3><div class="oc-card"><p style="color:var(--ink)">' + esc(b.text) + '</p>' + (b.source ? '<p class="oc-small" style="margin-top:6px">Source: ' + esc(b.source) + '</p>' : '') + '</div>' : '') +
      '<h3 class="oc-sub">Keep going</h3><div class="oc-grid oc-g2">' +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico or">🧲</span><h3>Physics Studio (TN Class 12)</h3><p>All 11 units, each with topics, diagrams, derivations, worked numericals, practice labs, board-style questions and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.next ? '<a class="oc-card oc-tool" href="' + L.next.url + '"><span class="oc-ico">➡️</span><h3>' + esc(L.next.title) + '</h3><p>' + esc(L.next.why) + '</p><span class="oc-go">Open →</span></a>' : '') + '</div>';
  }
  function renderCards() {
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + CARDS.length + ' cards. Say the answer, then tap to flip.</p><div class="oc-grid oc-g3">' + CARDS.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(D.name || 'TN Class 12 Physics') + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + x[0] + '</b></div><div class="oc-face back"><small>Answer</small><span>' + x[1] + '</span></div></div></div>'; }).join('') + '</div>';
  }
  function renderExam() {
    var E = D.exam || {};
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">' + (E.intro || '') + '</p><h3 class="oc-sub">How to score in this unit</h3><ol class="oc-steps">' + (E.steps || []).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Presentation</span><ul class="oc-list" style="margin-top:10px">' + (E.present || []).map(function (t) { return '<li>✅ ' + t + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Common traps</span><ul class="oc-list" style="margin-top:10px">' + (E.traps || []).map(function (t) { return '<li>⚠️ ' + t + '</li>'; }).join('') + '</ul></div></div>' +
      (E.plan && E.plan.length ? '<h3 class="oc-sub">A one-week plan for this unit</h3><div class="oc-grid oc-g2">' + E.plan.map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + w[1] + '</p></div>'; }).join('') + '</div>' : '');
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
