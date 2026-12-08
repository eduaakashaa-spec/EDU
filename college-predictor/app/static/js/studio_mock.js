/* Mock test builder for the Class 7 studios (templates/studio_mock.html). The student picks chapters, a level and a length; the paper is drawn from the
   question bank (static/data/<studio>_bank.json, built by tools/studio7/build_bank.js). No instant feedback during the test; the result shows marks by
   chapter and level and a full review. Attempts are kept in this browser only (localStorage). */
(function () {
  var root = document.getElementById('mk'); if (!root) return;
  var CFG = JSON.parse(document.getElementById('mk-cfg').textContent), BANK = null;
  var $ = function (s) { return root.querySelector(s); };
  var LV = { 1: 'Beginner', 2: 'Moderate', 3: 'Hard', 0: 'Mixed' }, SECS = { 1: 60, 2: 90, 3: 120, 0: 90 };
  var CH = {}; CFG.chapters.forEach(function (c) { CH[c.id] = c; });
  var KEY = 'mk-' + CFG.key, hist = [];
  try { hist = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { hist = []; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function mmss(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  var pre = (new URLSearchParams(location.search).get('ch') || '').split(',').filter(function (x) { return CH[x]; });
  var S = { sel: {}, level: 0, count: 10, timed: true }, T = null, tick = null;
  (pre.length ? pre : []).forEach(function (id) { S.sel[id] = 1; });

  function pool(level) { return BANK.q.filter(function (x) { return S.sel[x.c] && (!level || x.l === level); }); }
  // spread the paper evenly over the chosen chapters; Mixed aims for 40% Beginner, 40% Moderate, 20% Hard
  function draw() {
    var n = S.count, want = S.level ? [[S.level, n]] : [[1, Math.round(n * 0.4)], [2, Math.round(n * 0.4)], [3, n - 2 * Math.round(n * 0.4)]], out = [], used = [];
    function take(level, k) {
      var by = {}, ids = shuffle(Object.keys(S.sel)), got = 0, more = true;
      ids.forEach(function (c) { by[c] = shuffle(BANK.q.filter(function (x) { return x.c === c && (!level || x.l === level) && used.indexOf(x) < 0; })); });
      while (got < k && more) { more = false; ids.forEach(function (c) { if (got < k && by[c].length) { var x = by[c].pop(); used.push(x); out.push(x); got++; more = true; } }); }
      return k - got;
    }
    var short = 0; want.forEach(function (w) { short += take(w[0], w[1]); });
    if (short && !S.level) take(0, short);
    return shuffle(out).map(function (x) { var ord = shuffle([0, 1, 2, 3]); return { c: x.c, l: x.l, q: x.q, o: ord.map(function (i) { return x.o[i]; }), a: ord.indexOf(x.a), why: x.why, pick: null, mark: false }; });
  }

  function setup() {
    clearInterval(tick); T = null;
    var areas = CFG.areas.map(function (a) {
      var cs = CFG.chapters.filter(function (c) { return c.area === a; });
      return '<div class="mk-area"><div class="mk-areah"><b>' + a + '</b><button type="button" class="mk-link" data-area="' + esc(a) + '">select all</button></div><div class="mk-chs">' + cs.map(function (c) { return '<button type="button" class="s7-chipx' + (S.sel[c.id] ? ' sel' : '') + '" data-ch="' + c.id + '" aria-pressed="' + !!S.sel[c.id] + '">' + c.icon + ' ' + c.n + '. ' + c.title + '</button>'; }).join('') + '</div></div>';
    }).join('');
    var nsel = Object.keys(S.sel).length, avail = nsel ? pool(S.level).length : 0, n = Math.min(S.count, avail);
    root.innerHTML = '<h2 class="oc-sec">Build your mock test</h2><p class="oc-lead">Choose the chapters, the level and the length. You get your marks, a chapter-by-chapter report and the explanation for every question at the end.</p>' +
      '<div class="oc-card"><h3>1. Chapters <span class="oc-small">(' + nsel + ' selected)</span></h3><div class="oc-ctl"><button type="button" class="s7-btn" data-all="1">Select all chapters</button><button type="button" class="s7-btn" data-all="0">Clear</button></div>' + areas + '</div>' +
      '<div class="oc-grid oc-g3" style="margin-top:14px"><div class="oc-card"><h3>2. Level</h3><div class="oc-ctl">' + [1, 2, 3, 0].map(function (l) { return '<button type="button" class="s7-btn' + (S.level === l ? ' on' : '') + '" data-level="' + l + '">' + LV[l] + '</button>'; }).join('') + '</div><p class="oc-small">' + ['A balanced paper: about 4 Beginner, 4 Moderate and 2 Hard in every 10.', 'Beginner: direct questions on facts and one-step skills.', 'Moderate: two steps, or an idea used in a daily-life situation.', 'Hard: several steps, reasoning and spot-the-error questions.'][S.level] + '</p></div>' +
      '<div class="oc-card"><h3>3. Number of questions</h3><div class="oc-ctl">' + [10, 15, 20, 30].map(function (k) { return '<button type="button" class="s7-btn' + (S.count === k ? ' on' : '') + '" data-count="' + k + '">' + k + '</button>'; }).join('') + '</div><p class="oc-small">' + (nsel ? avail + ' questions are available for this choice.' + (avail < S.count ? ' Your paper will have ' + n + '.' : '') : 'Select at least one chapter.') + '</p></div>' +
      '<div class="oc-card"><h3>4. Timer</h3><div class="oc-ctl"><button type="button" class="s7-btn' + (S.timed ? ' on' : '') + '" data-timed="1">Timed</button><button type="button" class="s7-btn' + (!S.timed ? ' on' : '') + '" data-timed="0">No timer</button></div><p class="oc-small">' + (S.timed ? 'Time allowed: ' + (n ? Math.ceil(n * SECS[S.level] / 60) + ' minutes' : 'set by the paper') + '. The test is submitted when the time ends.' : 'Take as long as you need.') + '</p></div></div>' +
      '<div class="oc-btns"><button type="button" class="oc-btn or" data-start="1"' + (n ? '' : ' disabled style="opacity:.5;cursor:not-allowed"') + '>▶ Start the test' + (n ? ' (' + n + ' questions)' : '') + '</button><a class="oc-btn ghost" href="' + CFG.home + '">← ' + CFG.name + '</a></div>' +
      (hist.length ? '<h3 class="oc-sub" style="margin-top:26px">Your recent tests on this device</h3><div style="overflow-x:auto"><table class="oc-tbl"><tr><th>Date</th><th>Level</th><th>Chapters</th><th>Marks</th><th>Time</th></tr>' + hist.map(function (h) { return '<tr><td>' + esc(h.d) + '</td><td>' + LV[h.l] + '</td><td>' + esc(h.c) + '</td><td><b>' + h.s + ' / ' + h.n + '</b> (' + Math.round(100 * h.s / h.n) + '%)</td><td>' + mmss(h.t) + '</td></tr>'; }).join('') + '</table></div>' : '');
  }

  function start(list) {
    T = { list: list || draw(), i: 0, t0: Date.now(), limit: S.timed ? 0 : null, confirm: false, level: S.level, retry: !!list };
    if (!T.list.length) return setup();
    if (S.timed) T.limit = T.list.reduce(function (s, x) { return s + SECS[list ? x.l : S.level]; }, 0);
    clearInterval(tick);
    tick = setInterval(clock, 500);
    test(); root.scrollIntoView();
  }
  function clock() { if (!T || T.done) return clearInterval(tick); var el = $('#mk-time'); if (T.limit !== null) { var left = T.limit - (Date.now() - T.t0) / 1000; if (left <= 0) return finish(); if (el) { el.textContent = '⏱ ' + mmss(left); el.classList.toggle('low', left < 60); } } else if (el) el.textContent = '⏱ ' + mmss((Date.now() - T.t0) / 1000);
  }
  function test() {
    var x = T.list[T.i], n = T.list.length, done = T.list.filter(function (q) { return q.pick !== null; }).length;
    root.innerHTML = '<div class="mk-bar"><b>' + CFG.name + ' mock test · ' + (T.retry ? 'Retry' : LV[T.level]) + '</b><span>' + done + ' of ' + n + ' answered</span><span id="mk-time" class="mk-time">⏱</span></div>' +
      '<div class="mk-pal" aria-label="Question list">' + T.list.map(function (q, i) { return '<button type="button" class="mk-n' + (i === T.i ? ' cur' : '') + (q.pick !== null ? ' ans' : '') + (q.mark ? ' mark' : '') + '" data-go="' + i + '" aria-label="Question ' + (i + 1) + (q.pick !== null ? ', answered' : ', not answered') + (q.mark ? ', marked for review' : '') + '">' + (i + 1) + '</button>'; }).join('') + '</div>' +
      '<p class="oc-small mk-key"><i class="mk-n ans"></i> answered <i class="mk-n mark"></i> marked for review <i class="mk-n"></i> not answered</p>' +
      '<div class="oc-card"><span class="oc-chip or">Question ' + (T.i + 1) + ' of ' + n + '</span> <span class="oc-chip">' + CH[x.c].title + ' · ' + LV[x.l] + '</span><h3 class="s7-q">' + x.q + '</h3><div class="s7-opts">' + x.o.map(function (o, i) { return '<button type="button" class="s7-opt' + (x.pick === i ? ' picked' : '') + '" data-pick="' + i + '" aria-pressed="' + (x.pick === i) + '"><b>' + 'ABCD'[i] + '</b><span>' + o + '</span></button>'; }).join('') + '</div>' +
      '<div class="oc-btns"><button type="button" class="oc-btn ghost" data-go="' + (T.i - 1) + '"' + (T.i ? '' : ' disabled style="opacity:.4"') + '>← Previous</button><button type="button" class="oc-btn ghost" data-mark="1">' + (x.mark ? '★ Marked for review' : '☆ Mark for review') + '</button>' + (x.pick !== null ? '<button type="button" class="oc-btn ghost" data-clear="1">Clear answer</button>' : '') + (T.i + 1 < n ? '<button type="button" class="oc-btn or" data-go="' + (T.i + 1) + '">Next →</button>' : '') + '</div></div>' +
      '<div class="oc-btns" style="justify-content:flex-end">' + (T.confirm ? '<span class="oc-alert" style="margin:0">' + (n - done ? '<b>' + (n - done) + ' not answered.</b> ' : '') + 'Submit the test now?</span><button type="button" class="oc-btn or" data-submit="2">Yes, submit</button><button type="button" class="oc-btn ghost" data-submit="0">Keep working</button>' : '<button type="button" class="oc-btn ghost" data-print="1">🖨 Print this paper</button><button type="button" class="oc-btn or" data-submit="1">Submit test</button>') + '</div>';
    clock();
  }
  function finish() {
    clearInterval(tick); T.done = true; T.secs = Math.round((Date.now() - T.t0) / 1000);
    var n = T.list.length, score = T.list.filter(function (q) { return q.pick === q.a; }).length, chs = [];
    T.list.forEach(function (q) { if (chs.indexOf(q.c) < 0) chs.push(q.c); });
    if (!T.retry) { hist.unshift({ d: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }), l: T.level, c: chs.length === CFG.chapters.length ? 'All chapters' : chs.map(function (c) { return 'Ch ' + CH[c].n; }).sort().join(', '), s: score, n: n, t: T.secs }); hist = hist.slice(0, 10); try { localStorage.setItem(KEY, JSON.stringify(hist)); } catch (e) {} }
    T.score = score; T.only = false; result(); root.scrollIntoView();
  }
  function result() {
    var n = T.list.length, pct = Math.round(100 * T.score / n), stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0, by = {}, lv = {}, wrong = T.list.filter(function (q) { return q.pick !== q.a; });
    T.list.forEach(function (q) { by[q.c] = by[q.c] || [0, 0]; by[q.c][1]++; lv[q.l] = lv[q.l] || [0, 0]; lv[q.l][1]++; if (q.pick === q.a) { by[q.c][0]++; lv[q.l][0]++; } });
    var rows = Object.keys(by).sort(function (a, b) { return CH[a].n - CH[b].n; }), weak = rows.filter(function (c) { return by[c][0] / by[c][1] < 0.6; });
    function bar(v) { var p = Math.round(100 * v[0] / v[1]); return '<td><b>' + v[0] + ' / ' + v[1] + '</b></td><td style="min-width:120px"><div class="s7-prog"><i style="width:' + p + '%;background:' + (p >= 70 ? '#1f8b5c' : p >= 40 ? '#f7c948' : '#c23a3a') + '"></i></div></td>'; }
    root.innerHTML = '<h2 class="oc-sec">Your result</h2><div class="oc-card s7-result"><div class="s7-stars">' + '⭐'.repeat(stars) + '☆'.repeat(3 - stars) + '</div><div class="oc-big">' + T.score + ' / ' + n + '</div><p><b>' + pct + '%</b> · time taken ' + mmss(T.secs) + ' · ' + (T.retry ? 'retry paper' : LV[T.level] + ' paper') + '</p><p>' + (stars === 3 ? 'Excellent. Try the next level up, or add more chapters.' : stars === 2 ? 'Good work. Read the explanations for the ones you missed, then retry them.' : 'Keep going. Revise the chapters marked below, then retry the questions you missed.') + '</p>' +
      '<div class="oc-btns" style="justify-content:center">' + (wrong.length ? '<button type="button" class="oc-btn or" data-retry="1">🔁 Retry the ' + wrong.length + ' I missed</button>' : '') + '<button type="button" class="oc-btn' + (wrong.length ? ' ghost' : ' or') + '" data-new="1">📝 Build a new test</button></div></div>' +
      '<div class="oc-grid oc-g2" style="margin-top:14px"><div class="oc-card"><h3>By chapter</h3><table class="oc-tbl">' + rows.map(function (c) { return '<tr><td><a href="' + CH[c].url + '">' + CH[c].n + '. ' + CH[c].title + '</a></td>' + bar(by[c]) + '</tr>'; }).join('') + '</table>' + (weak.length ? '<p class="oc-small" style="margin-top:8px">Revise first: ' + weak.map(function (c) { return '<a href="' + CH[c].url + '">' + CH[c].title + '</a>'; }).join(', ') + '.</p>' : '') + '</div>' +
      '<div class="oc-card"><h3>By level</h3><table class="oc-tbl">' + [1, 2, 3].filter(function (l) { return lv[l]; }).map(function (l) { return '<tr><td>' + LV[l] + '</td>' + bar(lv[l]) + '</tr>'; }).join('') + '</table></div></div>' +
      '<h3 class="oc-sub">Review every question</h3><div class="oc-ctl"><button type="button" class="s7-btn' + (!T.only ? ' on' : '') + '" data-only="0">All ' + n + '</button><button type="button" class="s7-btn' + (T.only ? ' on' : '') + '" data-only="1">Only the ' + wrong.length + ' I missed</button></div>' +
      T.list.map(function (q, i) { if (T.only && q.pick === q.a) return ''; return '<div class="oc-card mk-rev"><span class="oc-chip ' + (q.pick === q.a ? 'ok' : 'or') + '">' + (q.pick === q.a ? '✅ Correct' : q.pick === null ? '⚪ Not answered' : '❌ Wrong') + '</span> <span class="oc-chip">Q' + (i + 1) + ' · ' + CH[q.c].title + ' · ' + LV[q.l] + '</span><h3 class="s7-q">' + q.q + '</h3><div class="s7-opts">' + q.o.map(function (o, k) { return '<div class="s7-opt' + (k === q.a ? ' ok' : k === q.pick ? ' no' : ' dim') + '"><b>' + 'ABCD'[k] + '</b><span>' + o + (k === q.a ? ' <i class="oc-small">(correct answer)</i>' : k === q.pick ? ' <i class="oc-small">(your answer)</i>' : '') + '</span></div>'; }).join('') + '</div><div class="oc-note"><b>Why: </b>' + q.why + '</div></div>'; }).join('');
  }
  function printPaper() {
    var w = window.open('', '_blank'); if (!w) return;
    var qs = T.list.map(function (q, i) { return '<div class="q"><p><b>' + (i + 1) + '.</b> ' + q.q + '</p><ol type="A">' + q.o.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ol></div>'; }).join('');
    w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>' + esc(CFG.name) + ' mock test</title><style>body{font-family:Arial,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#0e1b3d}h1{font-size:20px;color:#0e3a8a;margin:0}.q{break-inside:avoid;margin:14px 0}.q p{margin:0 0 4px}ol{margin:0}li{margin:2px 0}.key{break-before:page}.s7-frac{display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;line-height:1.1;margin:0 2px}.s7-frac>span:first-child{border-bottom:1.5px solid}small{color:#5a6278}</style></head><body><h1>EduAakashaA ' + esc(CFG.name) + ': mock test</h1><p><small>CBSE Class 7 · ' + (T.retry ? 'Retry' : LV[T.level]) + ' paper · ' + T.list.length + ' questions' + (T.limit ? ' · time allowed ' + Math.ceil(T.limit / 60) + ' minutes' : '') + ' · Name: ____________________  Date: __________</small></p>' + qs + '<div class="key"><h1>Answer key</h1><p>' + T.list.map(function (q, i) { return (i + 1) + '. ' + 'ABCD'[q.a]; }).join(' &nbsp; ') + '</p></div></body></html>');
    w.document.close(); w.focus(); setTimeout(function () { w.print(); }, 300);
  }

  root.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t || t.disabled) return; var d = t.dataset;
    if (d.ch) { if (S.sel[d.ch]) delete S.sel[d.ch]; else S.sel[d.ch] = 1; return setup(); }
    if (d.area) { CFG.chapters.forEach(function (c) { if (c.area === d.area) S.sel[c.id] = 1; }); return setup(); }
    if (d.all) { S.sel = {}; if (d.all === '1') CFG.chapters.forEach(function (c) { S.sel[c.id] = 1; }); return setup(); }
    if (d.level) { S.level = +d.level; return setup(); }
    if (d.count) { S.count = +d.count; return setup(); }
    if (d.timed) { S.timed = d.timed === '1'; return setup(); }
    if (d.start) return start();
    if (d.pick !== undefined) { T.list[T.i].pick = +d.pick; return test(); }
    if (d.clear) { T.list[T.i].pick = null; return test(); }
    if (d.mark) { T.list[T.i].mark = !T.list[T.i].mark; return test(); }
    if (d.go !== undefined) { T.i = Math.max(0, Math.min(T.list.length - 1, +d.go)); T.confirm = false; return test(); }
    if (d.submit) { if (d.submit === '2') return finish(); T.confirm = d.submit === '1'; return test(); }
    if (d.print) return printPaper();
    if (d.only) { T.only = d.only === '1'; return result(); }
    if (d.retry) { var list = T.list.filter(function (q) { return q.pick !== q.a; }).map(function (q) { var ord = shuffle([0, 1, 2, 3]); return { c: q.c, l: q.l, q: q.q, o: ord.map(function (i) { return q.o[i]; }), a: ord.indexOf(q.a), why: q.why, pick: null, mark: false }; }); return start(shuffle(list)); }
    if (d['new']) return setup();
  });
  window.addEventListener('beforeunload', function (e) { if (T && !T.done) { e.preventDefault(); e.returnValue = ''; } });
  root.innerHTML = '<p class="oc-lead">Loading the question bank…</p>';
  fetch(CFG.bank).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (b) { BANK = b; setup(); }).catch(function () { root.innerHTML = '<div class="oc-alert">The question bank could not be loaded. Check your connection and reload the page.</div>'; });
})();
