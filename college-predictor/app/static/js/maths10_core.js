/* Maths Studio (CBSE Class 10, members): shared page engine for templates/maths10_chapter.html, adapted from science10_core.js.
   Each chapter file, static/js/maths10_<id>.js, sets window.MA10 before this script runs (both scripts are deferred, data first).
   Exam-weight data comes from the server in <script id="oc-ana"> (app/data/maths10_weights.py and maths10_papers.py). Nothing is
   stored on the server; quiz progress is kept in this browser only (localStorage).
   Maths is typed as TeX between dollar signs in any text, with the backslash doubled inside a JS string: '$\\frac{p}{q}$', '$x^2 - 5x + 6 = 0$'.
   The engine turns each $...$ into typeset maths (KaTeX, through oc_scripts.js). Inside $...$ write \\lt and \\gt for < and >, never HTML
   tags or Unicode superscripts and subscripts. Money is written with ₹, so a $ sign always starts or ends maths.
   Shape of window.MA10:
   { id: 'ch1', name: 'Class 10 Maths', lead: 'html: what the chapter is about and how to study it',
     path: [['step title', 'what to do'], ...],                       study plan on the Start tab
     cold: [['result', 'what it says'], ...],                          six results to know cold
     topics: [{ id, icon, name, idea: 'html', fig: '<svg ...>' (optional diagram), cap: 'caption' (optional),
                f: [['formula or result', 'meaning']], ex: [['question', 'worked solution html']], rules: [['thumb rule', 'the exception or catch']],
                hooks: [['memory hook', 'what it means']], mist: ['mistake'], board: 'how the board asks it', ask: ['MCQ', ...],
                lab: 'lab id' (optional) }],
     sheet: [{ h: 'heading', rows: [['left', 'right']], head: ['col 1', 'col 2'] (optional), note: 'optional' }],   formula sheet
     labs: [{ id, icon, title, desc, type: 'sort' | 'calc' | 'order' | 'custom', ... }],
       sort:    cats: ['A', 'B'], items: [['item', cat index, 'why']]
       calc:    gens: [{ name, gen: function (R) { return { q: 'html', ans: number, unit: 'cm', tol: 0.01 (relative, default 0.01), dp: 2, steps: 'html' }; } }]
                R has int(a, b), pick(array), real(a, b, decimals)
       order:   items: ['first', 'second', ...] (correct order), done: 'message when complete'
       custom:  html: function (S) { return 'html'; }, update: function (S, api) {}, act: function (name, S) {}
                api has $, $$, num and plot(canvas element or id, { x: [min, max], y: [min, max], fns: [{ f, col }], pts: [{ x, y, col, label }],
                segs: [{ x1, y1, x2, y2, col, dash }], polys: [{ pts: [[x, y], ...], fill }] }); inputs with data-k="name" set S.name
     quiz: [{ t: 'MCQ' | 'AR' | 'CASE', q: 'question' (MCQ, CASE), as: 'assertion', re: 'reason' (AR), passage: 'html' (CASE, optional),
              o: ['a', 'b', 'c', 'd'] (AR uses the standard four options when o is left out), a: 0..3, why: 'explanation', topic: 'topic id',
              lv: 'S' (optional: a Standard-paper level question; the rest suit both papers) }],
     cards: [['front', 'back']],
     exam: { intro, steps: [], present: [], traps: [], plan: [['when', 'what']] } } */
(function () {
  'use strict';
  var D = window.MA10; if (!D) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var AR = ['Both A and R are true, and R is the correct explanation of A.', 'Both A and R are true, but R is not the correct explanation of A.',
    'A is true, but R is false.', 'A is false, but R is true.'];
  var TYPE = { MCQ: 'Multiple choice', AR: 'Assertion-reason', CASE: 'Case-based' };
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return false; } })();
  var T = D.topics || [], LABS = D.labs || [], QZ = D.quiz || [], CARDS = D.cards || [];
  var state = { tab: 'start', topic: (T[0] || {}).id, lab: (LABS[0] || {}).id, qf: 'all', qt: 'all', ql: 'all' };
  var KEY = 'ma10-' + (D.id || location.pathname), store = {};
  try { store = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { store = {}; }
  if (!store.q) store.q = {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function table(head, rows) {
    return '<div class="oc-scroll"><table class="oc-tbl">' + (head ? '<tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' : '') +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td>' + (i === 0 ? '<b style="color:var(--navy)">' + c + '</b>' : c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  function shuffle(a, rnd) { a = a.slice(); rnd = rnd || Math.random; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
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
    $('#kpis').innerHTML = [[ANA ? ANA.unit_marks : '-', 'marks for this unit (of ' + (ANA ? ANA.theory : 80) + ')'], [T.length, 'topics'], [exCount(), 'worked examples'], [LABS.length, 'practice labs'], [QZ.length, 'practice questions']]
      .map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    var form = T.filter(function (t) { return t.formative; });
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">' + D.lead + '</p>' +
      '<ol class="oc-steps">' + (D.path || []).map(function (p) { return '<li><b>' + p[0] + '.</b> ' + p[1] + '</li>'; }).join('') + '</ol>' +
      '<h3 class="oc-sub">Chapter map</h3><div class="oc-chbar">' + T.map(function (t, i) { return '<button type="button" class="oc-chbtn" data-topic="' + t.id + '">' + t.icon + ' ' + (i + 1) + '. ' + esc(t.name) + (t.formative ? ' (formative)' : '') + '</button>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">Six things to know cold</h3><div class="oc-grid oc-g3">' + (D.cold || []).map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:18px">' + x[0] + '</div><p>' + x[1] + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board exam</span><h3 style="margin-top:8px">' + (ANA ? esc(ANA.unit_name) + ': ' + ANA.unit_marks + ' of ' + ANA.theory + ' marks' : 'Class 10 board exam') + '</h3><p>' +
      (ANA ? 'This chapter shares ' + ANA.unit_marks + ' theory marks with ' + (ANA.unit_chapters.length - 1 === 0 ? 'no other chapter' : (ANA.unit_chapters.length - 1) + ' other chapter' + (ANA.unit_chapters.length > 2 ? 's' : '')) + ' of the same unit. The Exam weight tab shows the paper design, this chapter’s questions in CBSE sample papers and the 2027 board exam.' : 'See the Exam weight tab.') + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Practise</span><h3 style="margin-top:8px">' + QZ.length + ' board-style questions</h3><p>Multiple choice, assertion-reason and case-based questions, each with the working. Questions marked Standard level are pitched at the harder paper. Your score stays in this browser.</p><button type="button" class="oc-btn or" style="margin-top:10px" data-goto="quiz">🎯 Start practising</button></div></div>' +
      (form.length ? '<div class="oc-note"><b>CBSE 2026-27:</b> ' + form.map(function (t) { return esc(t.name); }).join(', ') + (form.length > 1 ? ' are' : ' is') + ' in the syllabus for formative assessment only (class work, portfolio and internal assessment). It is not asked in the year-end board paper. It is here because it helps the rest of the chapter make sense and it returns in Class 11.</div>' : '');
  }

  /* ------------------------------------------------------------------ topics */
  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0] || T[0], i = T.indexOf(t), lb = LABS.filter(function (l) { return l.id === t.lab; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, k) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === t.id) + '">' + x.icon + ' ' + (k + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (i + 1) + ' of ' + T.length + '</span> ' + (t.formative ? FORM : '') + '<h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2>' +
      '<div style="margin:6px 0 0;max-width:860px;color:var(--ink)">' + t.idea + '</div>' +
      (t.fig ? '<figure style="margin:14px 0 0;max-width:720px">' + t.fig + (t.cap ? '<figcaption class="oc-small" style="margin-top:6px">' + t.cap + '</figcaption>' : '') + '</figure>' : '') +
      (lb ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-openlab="' + lb.id + '">🧪 Open the lab: ' + esc(lb.title) + '</button>' : '') + '</div>' +
      (t.f && t.f.length ? '<h3 class="oc-sub">📋 Formulas and results</h3>' + table(['Formula or result', 'What it means'], t.f) : '') +
      (t.ex && t.ex.length ? '<h3 class="oc-sub">✏️ Worked example' + (t.ex.length > 1 ? 's' : '') + '</h3>' + t.ex.map(function (e) { return '<div class="oc-card" style="margin-top:10px"><p style="margin:0;color:var(--ink)"><b>' + e[0] + '</b></p><div style="margin-top:8px">' + e[1] + '</div></div>'; }).join('') : '') +
      (t.rules && t.rules.length ? '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + r[0] + '</b><span class="exc">' + r[1] + '</span></li>'; }).join('') + '</ul>' : '') +
      (t.hooks && t.hooks.length ? '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + h[0] + '</b><span>' + h[1] + '</span></div>'; }).join('') + '</div>' : '') +
      (t.mist && t.mist.length ? '<h3 class="oc-sub">⚠️ Common mistakes</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + m + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="oc-card" style="margin-top:18px"><span class="oc-chip ok">' + (t.formative ? 'Class work and portfolio' : 'Board exam focus') + '</span><p style="margin-top:8px;color:var(--ink)">' + (t.board || '') + '</p><div>' + (t.ask || []).map(function (a) { return '<span class="oc-tag">' + a + '</span>'; }).join('') +
      '</div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (i > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i - 1].id + '">← Previous topic</button>' : '') + (i < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i + 1].id + '">Next topic →</button>' : '<button type="button" class="oc-btn ghost" data-goto="quiz">🎯 Practise the chapter →</button>') + '</div>';
  }

  /* ------------------------------------------------------------------ equations and facts sheet */
  function renderSheet() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula and result in this chapter on one page. Print it or copy it into your notebook.</p>' +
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
  function parseNum(s) { s = String(s || '').trim().replace(/−/g, '-').replace(/,/g, ''); if (!s) return NaN; var m = s.match(/^(-?\d*\.?\d+)\s*\/\s*(-?\d*\.?\d+)$/); return m ? +m[1] / +m[2] : +s; }
  function st(l) { if (!LS[l.id]) LS[l.id] = { seed: Math.floor(Math.random() * 1e9), g: 0, pick: {}, ans: '', res: null, eq: 0, co: {}, done: [], u: -30, f: 15, items: null }; return LS[l.id]; }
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
        (r === 'ok' ? '<div class="oc-good">✓ Right: ' + num(q.ans, q.dp == null ? 2 : q.dp) + ' ' + (q.unit || '') + '.</div>' : r === 'no' ? '<div class="oc-alert">✗ Not yet. Check your signs and units, or open the working.</div>' : r === 'nan' ? '<div class="oc-alert">Type a number (decimals and fractions such as 3/4 are fine).</div>' : '') +
        (S.show || r === 'ok' ? '<div class="oc-why" style="margin-top:10px">' + q.steps + '</div>' : '') + '</div>' +
        '<p class="oc-small" style="margin-top:8px">Numbers change every time you press New question. Answers within ' + Math.round((q.tol == null ? 0.01 : q.tol) * 100) + '% are marked right, so rounding at the last step is fine.</p>';
    },
    act: function (l, S, a) {
      if (a.indexOf('gen:') === 0) { S.g = +a.slice(4); S.cur = null; S.res = null; S.ans = ''; S.show = false; S.seed++; return; }
      if (a === 'next') { S.seed = Math.floor(Math.random() * 1e9); S.cur = null; S.res = null; S.ans = ''; S.show = false; return; }
      if (a === 'show') { S.show = true; return; }
      if (a === 'check') {
        var q = KIND.calc.q(l, S), v = parseNum(S.ans), tol = q.tol == null ? 0.01 : q.tol;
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
    if (!LABS.length) { $('#p-sims').innerHTML = '<p class="oc-lead">No labs for this chapter yet.</p>'; return; }
    var cur = curLab();
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Practice labs</h2><p class="oc-lead">Work it out yourself: fresh numbers every time, graphs you can move, and sorting and ordering drills. Every lab checks your answer and shows the working.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      LABS.map(function (l) { return '<button type="button" class="oc-card" data-lab="' + l.id + '" style="text-align:left;font-family:inherit;' + (l.id === cur.id ? 'border:2px solid var(--or);' : '') + '"><h3>' + l.icon + ' ' + esc(l.title) + '</h3><p>' + l.desc + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="labbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + cur.desc + '</p></div></div><div id="labbody">' + labBody() + '</div></div>';
    requestAnimationFrame(labUpdate);
  }

  /* ------------------------------------------------------------------ practice questions */
  function qOpts(q) { return q.t === 'AR' && !q.o ? AR : q.o; }
  function renderQuiz() {
    var list = QZ.map(function (q, i) { return i; }).filter(function (i) { var q = QZ[i]; return (state.qt === 'all' || q.t === state.qt) && (state.qf === 'all' || q.topic === state.qf) && (state.ql === 'all' || (state.ql === 'S' ? q.lv === 'S' : q.lv !== 'S')) && (state.qw !== true || (store.q[i] != null && store.q[i] !== QZ[i].a)); });
    var tried = Object.keys(store.q).filter(function (k) { return k < QZ.length; }), right = tried.filter(function (k) { return store.q[k] === QZ[k].a; }).length;
    var types = ['MCQ', 'AR', 'CASE'].filter(function (t) { return QZ.some(function (q) { return q.t === t; }); });
    var tops = T.filter(function (t) { return QZ.some(function (q) { return q.topic === t.id; }); });
    $('#p-quiz').innerHTML = '<h2 class="oc-sec">Practice questions</h2><p class="oc-lead">' + QZ.length + ' questions in the CBSE board style. Pick an answer to see whether it is right and why. Your score is kept in this browser only.</p>' +
      '<div class="oc-grid oc-g3"><div class="oc-card"><div class="oc-big">' + right + '/' + tried.length + '</div><p>right out of tried</p></div><div class="oc-card"><div class="oc-big">' + (QZ.length - tried.length) + '</div><p>not tried yet</p></div>' +
      '<div class="oc-card"><div class="oc-btns" style="margin:0"><button type="button" class="oc-btn ghost" data-q="wrong" aria-pressed="' + (state.qw === true) + '">' + (state.qw === true ? 'Show all questions' : 'Only my wrong answers') + '</button><button type="button" class="oc-btn ghost" data-q="clear">↻ Clear my answers</button></div></div></div>' +
      '<div class="oc-ctl" style="margin-top:12px"><label>Type</label><button type="button" class="oc-pill" data-qt="all" aria-pressed="' + (state.qt === 'all') + '">All</button>' + types.map(function (t) { return '<button type="button" class="oc-pill" data-qt="' + t + '" aria-pressed="' + (state.qt === t) + '">' + TYPE[t] + '</button>'; }).join('') + '</div>' +
      (QZ.some(function (q) { return q.lv === 'S'; }) ? '<div class="oc-ctl"><label>Level</label>' + [['all', 'All'], ['B', 'Both papers'], ['S', 'Standard level']].map(function (x) { return '<button type="button" class="oc-pill" data-ql="' + x[0] + '" aria-pressed="' + (state.ql === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>' : '') +
      '<div class="oc-ctl"><label>Topic</label><button type="button" class="oc-pill" data-qf="all" aria-pressed="' + (state.qf === 'all') + '">All topics</button>' + tops.map(function (t) { return '<button type="button" class="oc-pill" data-qf="' + t.id + '" aria-pressed="' + (state.qf === t.id) + '">' + t.icon + ' ' + esc(t.name) + '</button>'; }).join('') + '</div>' +
      (list.length ? list.map(function (i) {
        var q = QZ[i], p = store.q[i], o = qOpts(q);
        return '<div class="oc-card" style="margin-top:12px"><span class="oc-chip">Q' + (i + 1) + ' · ' + TYPE[q.t] + '</span>' + (q.topic ? ' <span class="oc-tag">' + esc(topicName(q.topic)) + '</span>' : '') + (q.lv === 'S' ? ' <span class="oc-tag or">Standard level</span>' : '') +
          (q.passage ? '<div class="oc-out" style="margin-top:10px;color:var(--ink)">' + q.passage + '</div>' : '') +
          (q.t === 'AR' ? '<p style="margin-top:10px;color:var(--ink)"><b>Assertion (A):</b> ' + q.as + '</p><p style="margin-top:4px;color:var(--ink)"><b>Reason (R):</b> ' + q.re + '</p>' : '<p style="margin-top:10px;color:var(--ink)"><b>' + q.q + '</b></p>') +
          '<div class="oc-list" style="margin-top:8px">' + o.map(function (x, k) {
            var mark = p == null ? '' : k === q.a ? 'border-color:#1a7f4b;background:var(--ok2)' : k === p ? 'border-color:var(--bad);background:var(--bad2)' : 'opacity:.75';
            return '<button type="button" class="oc-card" data-ans="' + i + ':' + k + '" style="text-align:left;font-family:inherit;padding:10px 12px;cursor:pointer;' + mark + '"' + (p != null ? ' disabled' : '') + '><b>' + '(' + 'abcd'[k] + ')</b> ' + x + '</button>';
          }).join('') + '</div>' +
          (p != null ? '<div class="' + (p === q.a ? 'oc-good' : 'oc-alert') + '">' + (p === q.a ? '✓ Right. ' : '✗ The answer is (' + 'abcd'[q.a] + '). ') + '<span style="font-weight:400;color:var(--ink)">' + q.why + '</span></div>' : '') + '</div>';
      }).join('') : '<p class="oc-lead" style="margin-top:12px">No questions match. ' + (state.qw === true ? 'You have no wrong answers here.' : '') + '</p>');
  }

  /* ------------------------------------------------------------------ exam weight */

  /* ------------------------------------------------------------------ exam weight */
  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, CH = L.chapters || {}, th = ANA.theory, uc = ANA.unit_chapters || [], b = ANA.board || {}, PP = ANA.papers || [];
    var FMT = { MCQ: 'Multiple choice', AR: 'Assertion-reason', SA: 'Short answer', LA: 'Long answer', CASE: 'Case-based' };
    $('#p-papers').innerHTML = '<h2 class="oc-sec">Exam weight: how much this unit counts</h2><p class="oc-lead">CBSE gives marks to units, not chapters. These are the Class 10 Mathematics marks for ' + esc(ANA.session) + ', from the CBSE curriculum. They are the same for the Standard (041) and Basic (241) papers.</p>' +
      '<div class="oc-grid oc-g3"><div class="oc-card"><span class="oc-chip ok">Class 10 Maths</span><div class="oc-big" style="margin-top:8px">' + th + ' + ' + ANA.internal + '</div><p>a board theory paper of ' + th + ' marks (3 hours) and ' + ANA.internal + ' marks of internal assessment by your school</p></div>' +
      '<div class="oc-card"><span class="oc-chip or">This chapter’s unit</span><div class="oc-big" style="margin-top:8px">' + ANA.unit_marks + ' of ' + th + '</div><p>' + esc(ANA.unit_name) + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip">Shared by</span><div class="oc-big" style="margin-top:8px">' + uc.length + ' chapter' + (uc.length > 1 ? 's' : '') + '</div><p>' + (uc.length > 1 ? 'the unit’s marks cover all of them together' : 'this chapter has the unit to itself') + '</p></div></div>' +
      '<h3 class="oc-sub">Unit marks in the board paper</h3><div class="oc-bars val">' + ANA.units.map(function (u) { var me = u.n === ANA.unit_n; return '<div class="oc-bar"><span' + (me ? ' style="font-weight:700;color:var(--navy)"' : '') + '>Unit ' + u.roman + ': ' + esc(u.name) + (me ? ' (this chapter)' : '') + '</span><div class="tr"><i class="fl' + (me ? ' or' : '') + '" style="width:' + Math.round(u.marks / th * 100) + '%"></i></div><b>' + u.marks + ' marks</b></div>'; }).join('') + '</div>' +
      (uc.length > 1 ? '<h3 class="oc-sub">Chapters in this unit</h3><div class="oc-grid oc-g3">' + uc.map(function (c) { var me = c.id === ANA.chapter, url = CH[c.id]; return (url && !me ? '<a class="oc-card oc-tool" href="' + url + '">' : '<div class="oc-card"' + (me ? ' style="border:2px solid var(--or)"' : '') + '>') + '<h3>Chapter ' + c.n + ': ' + esc(c.title) + '</h3><p>' + (me ? 'You are here.' : url ? 'Open this chapter →' : 'Coming soon.') + '</p>' + (url && !me ? '</a>' : '</div>'); }).join('') + '</div>' : '') +
      (ANA.limit ? '<div class="oc-note"><b>Syllabus limit for ' + esc(ANA.session) + ':</b> ' + esc(ANA.limit) + '</div>' : '') +
      '<h3 class="oc-sub">This chapter in CBSE sample papers</h3><p class="oc-lead">Every question CBSE set from this chapter in its last three sample papers, in our words. Try them from the paper itself, then check with CBSE’s marking scheme.</p>' +
      (PP.length ? PP.map(function (p) {
        return '<div class="oc-card" style="margin-top:12px"><span class="oc-chip or">' + p.marks + ' of ' + th + ' marks</span><h3 style="margin-top:8px">' + esc(p.name) + '</h3>' +
          '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Question</th><th>Marks</th><th>Type</th><th>What it asks</th></tr>' + p.rows.map(function (r) {
            return '<tr><td><b style="color:var(--navy)">Q' + r.q + (r.or ? ' (or)' : '') + '</b></td><td>' + r.marks + '</td><td>' + FMT[r.format] + '</td><td>' + esc(r.what) + (r.or ? ' <span class="oc-small">(the internal choice)</span>' : '') + '</td></tr>'; }).join('') + '</table></div>' +
          '<div class="oc-btns" style="margin-top:10px"><a class="oc-btn ghost" href="' + p.qp + '" target="_blank" rel="noopener">📄 Question paper (CBSE PDF)</a><a class="oc-btn ghost" href="' + p.ms + '" target="_blank" rel="noopener">✅ Marking scheme (CBSE PDF)</a></div></div>';
      }).join('') : '<p class="oc-lead">No question from this chapter in these papers.</p>') +
      '<h3 class="oc-sub">Standard or Basic: what the questions test</h3><div class="oc-grid oc-g2">' + (ANA.competency || []).map(function (c) {
        return '<div class="oc-card"><span class="oc-chip">' + esc(c.paper) + '</span><div class="oc-bars val" style="margin-top:10px">' + c.rows.map(function (t) { return '<div class="oc-bar"><span>' + esc(t.type) + '</span><div class="tr"><i class="fl" style="width:' + t.pct + '%"></i></div><b>' + t.marks + ' marks · ' + t.pct + '%</b></div>'; }).join('') + '</div></div>'; }).join('') + '</div>' +
      '<p class="oc-small" style="margin-top:8px">' + esc(ANA.typology) + '</p>' +
      (ANA.levels ? '<div class="oc-note"><b>Which paper?</b> ' + esc(ANA.levels) + '</div>' : '') +
      '<h3 class="oc-sub">Internal assessment (' + ANA.internal + ' marks, by your school)</h3><div class="oc-grid oc-g3">' + ANA.ia.map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:28px">' + x[1] + '</div><p>' + esc(x[0]) + '</p></div>'; }).join('') + '</div>' +
      (b.text ? '<h3 class="oc-sub">The 2027 board exam</h3><div class="oc-card"><p style="color:var(--ink)">' + esc(b.text) + '</p>' + (b.source ? '<p class="oc-small" style="margin-top:6px">Source: ' + esc(b.source) + '</p>' : '') + '</div>' : '') +
      '<h3 class="oc-sub">Keep going</h3><div class="oc-grid oc-g2">' +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico or">📐</span><h3>Maths Studio (Class 10)</h3><p>All fourteen chapters, each with topics, worked examples, practice labs, board-style questions and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.next ? '<a class="oc-card oc-tool" href="' + L.next.url + '"><span class="oc-ico">➡️</span><h3>' + esc(L.next.title) + '</h3><p>' + esc(L.next.why) + '</p><span class="oc-go">Open →</span></a>' : '') + '</div>' +
      '<p class="oc-note">CBSE sets one paper for all schools, but how many marks come from one chapter changes from year to year. Treat the unit marks and the sample papers as a guide.</p>';
  }
  function renderCards() {
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + CARDS.length + ' cards. Say the answer, then tap to flip.</p><div class="oc-grid oc-g3">' + CARDS.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(D.name || 'Class 10 Maths') + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + x[0] + '</b></div><div class="oc-face back"><small>Answer</small><span>' + x[1] + '</span></div></div></div>'; }).join('') + '</div>';
  }
  function renderExam() {
    var E = D.exam || {};
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">' + (E.intro || '') + '</p><h3 class="oc-sub">How to score in this chapter</h3><ol class="oc-steps">' + (E.steps || []).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Presentation</span><ul class="oc-list" style="margin-top:10px">' + (E.present || []).map(function (t) { return '<li>✅ ' + t + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Common traps</span><ul class="oc-list" style="margin-top:10px">' + (E.traps || []).map(function (t) { return '<li>⚠️ ' + t + '</li>'; }).join('') + '</ul></div></div>' +
      (E.plan && E.plan.length ? '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + E.plan.map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + w[1] + '</p></div>'; }).join('') + '</div>' : '');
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
    var t = e.target.closest('[data-tab],[data-goto],[data-topic],[data-lab],[data-openlab],[data-act],[data-ans],[data-qt],[data-qf],[data-ql],[data-q],.oc-flip'); if (!t || !t.closest('#oc')) return; var d = t.dataset;
    if (d.tab) return show(d.tab);
    if (d.goto) { show(d.goto); return toTabs(); }
    if (d.topic) { state.topic = d.topic; show('topics'); return toTabs(); }
    if (d.openlab) { state.lab = d.openlab; show('sims'); return toTabs(); }
    if (d.lab) { state.lab = d.lab; show('sims'); var b = $('#labbox'); if (b && b.scrollIntoView) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.act) { var l = curLab(); KIND[l.type].act(l, st(l), d.act); return rerender(); }
    if (d.ans) { var p = d.ans.split(':'); if (store.q[p[0]] == null) { store.q[p[0]] = +p[1]; save(); } return renderQuiz(); }
    if (d.qt) { state.qt = d.qt; return renderQuiz(); }
    if (d.qf) { state.qf = d.qf; return renderQuiz(); }
    if (d.ql) { state.ql = d.ql; return renderQuiz(); }
    if (d.q === 'wrong') { state.qw = state.qw === true ? false : true; return renderQuiz(); }
    if (d.q === 'clear') { store.q = {}; save(); state.qw = false; return renderQuiz(); }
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

  window.MA10_ENGINE = { rng: rng, parseNum: parseNum, KIND: KIND, texify: texify, plot: plot };   // used by the repo's checks
  texify(document.getElementById('oc'));
  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && LABS.some(function (l) { return l.id === h[1]; })) state.lab = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'quiz', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
