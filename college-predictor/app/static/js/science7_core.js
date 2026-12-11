/* Science Studio and Maths Studio (CBSE Class 7): shared page engine. Each chapter file (science7_chN.js, maths7_chN.js) sets window.SCI7 before this runs.
   Optional for maths: maths: true (changes a few labels) and, in a topic, ex: [['problem', 'worked solution, steps separated by <br>'], ...].
   Shape:
   { big: 'one-sentence big idea', learn: ['what you will learn', ...], facts: [['icon', 'number or word', 'label'], ...],
     topics: [{ id, icon, name, idea, points: ['...'], svg: '<svg ...>', tryit: 'safe activity at home', ask: 'question to think about' }],
     pics: [{ title, svg: '<svg ...>', cap: 'caption' }],
     labs: [{ id, icon, title, desc, html: function () { return '...'; }, init: function (root) { ... } }],
     quiz: [{ q, o: ['a', 'b', 'c', 'd'], a: 0, why }], cards: [['front', 'back']], words: [['term', 'meaning']], mistakes: ['...'] } */
(function () {
  var D = window.SCI7; if (!D) return;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var KEY = 's7-' + (D.id || location.pathname), store = {};
  try { store = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { store = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }

  $('#kpis').innerHTML = [[D.topics.length, 'ideas to explore'], [D.pics.length + D.topics.filter(function (t) { return t.svg; }).length, 'pictures and infographics'], [D.labs.length, 'things to try on screen'], [D.quiz.length, 'quiz questions']]
    .map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');

  function renderStart() {
    $('#p-start').innerHTML = '<h2 class="oc-sec">The big idea</h2><div class="s7-big">' + D.big + '</div>' +
      (D.facts ? '<div class="s7-facts">' + D.facts.map(function (f) { return '<div class="s7-fact"><span>' + f[0] + '</span><b>' + f[1] + '</b><small>' + f[2] + '</small></div>'; }).join('') + '</div>' : '') +
      '<div class="oc-grid oc-g2" style="margin-top:14px"><div class="oc-card"><h3>🎯 What you will learn</h3><ul class="oc-list">' + D.learn.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><h3>🧭 How to use this page</h3><ol class="oc-steps"><li><b>Explore</b> each idea and look at its picture.</li><li>Study the <b>Infographics</b>: each one tells a whole story in one picture.</li><li><b>Try it</b>: move, click and test things on screen.</li><li>Take the <b>Quiz</b>. A wrong answer shows you why, so try again.</li><li>Flip the <b>Memory cards</b> the next day to see what stayed.</li></ol></div></div>' +
      '<h3 class="oc-sub">Chapter map</h3><div class="s7-map">' + D.topics.map(function (t, i) { return '<button type="button" class="s7-node" data-s7topic="' + t.id + '"><span>' + t.icon + '</span><b>' + (i + 1) + '. ' + t.name + '</b></button>'; }).join('<i>→</i>') + '</div>';
  }
  function topicHtml(t, i) {
    return '<div class="oc-card s7-topic" id="t-' + t.id + '"><span class="oc-chip or">Idea ' + (i + 1) + ' of ' + D.topics.length + '</span><h3>' + t.icon + ' ' + t.name + '</h3>' +
      '<div class="s7-two"><div><p class="s7-idea">' + t.idea + '</p><ul class="oc-list">' + (t.points || []).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      (t.ex || []).map(function (x) { return '<div class="s7-ex"><b>✏️ Worked example</b><p>' + x[0] + '</p><details><summary>Show the steps</summary><p>' + x[1] + '</p></details></div>'; }).join('') +
      (t.tryit ? '<div class="oc-good"><b>' + (D.maths ? '📝 Try it yourself:' : '🏠 Try at home (with an adult nearby):') + '</b> ' + t.tryit + '</div>' : '') +
      (t.ask ? '<details class="s7-ask"><summary>🤔 ' + t.ask[0] + '</summary><p>' + t.ask[1] + '</p></details>' : '') + '</div>' +
      (t.svg ? '<div class="s7-svg">' + t.svg + '</div>' : '') + '</div>' + (t.table ? '<div class="s7-tbl" style="margin-top:16px">' + t.table + '</div>' : '') + '</div>';
  }
  function renderLearn() { $('#p-learn').innerHTML = '<h2 class="oc-sec">Explore the ideas</h2><p class="oc-lead">' + (D.maths ? 'One idea at a time. Read it, look at the picture, try the worked example before opening its steps, then open the thinking question.' : 'One idea at a time. Read it, look at the picture, then open the thinking question.') + '</p>' + D.topics.map(topicHtml).join('') + (D.mistakes && D.mistakes.length ? '<h3 class="oc-sub">Mix-ups to avoid</h3><ul class="oc-mist">' + D.mistakes.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul>' : ''); }
  function renderPics() { $('#p-pics').innerHTML = '<h2 class="oc-sec">Infographics</h2><p class="oc-lead">Each picture tells one whole story. Tap a picture to make it bigger.</p><div class="s7-gallery">' + D.pics.map(function (p, i) { return '<figure class="oc-card s7-pic" data-s7pic="' + i + '"><div class="s7-svg">' + p.svg + '</div><figcaption><b>' + p.title + '</b><span>' + (p.cap || '') + '</span></figcaption></figure>'; }).join('') + '</div>'; }
  var labOpen = store.lab || (D.labs[0] && D.labs[0].id);
  function renderLabs() {
    var L = D.labs.filter(function (x) { return x.id === labOpen; })[0] || D.labs[0];
    $('#p-labs').innerHTML = '<h2 class="oc-sec">Try it on screen</h2><p class="oc-lead">' + (D.maths ? 'Play with the numbers and shapes. Predict first, then check.' : 'These are safe models to play with. Change something, predict what will happen, then check.') + '</p><div class="oc-chbar">' + D.labs.map(function (x) { return '<button type="button" class="oc-chbtn' + (x.id === L.id ? ' on' : '') + '" data-s7lab="' + x.id + '" aria-pressed="' + (x.id === L.id) + '"><i>' + x.icon + '</i>' + x.title + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card oc-sim"><div class="oc-simhead"><h3>' + L.icon + ' ' + L.title + '</h3><p>' + L.desc + '</p></div><div id="s7-lab">' + L.html() + '</div></div>';
    try { if (L.init) L.init($('#s7-lab')); } catch (e) { if (window.console) console.error(e); }
  }
  var Q = null;
  function newQuiz() { Q = { list: shuffle(D.quiz).slice(0, Math.min(10, D.quiz.length)).map(function (x) { var order = shuffle(x.o.map(function (_, i) { return i; })); return { q: x.q, o: order.map(function (i) { return x.o[i]; }), a: order.indexOf(x.a), why: x.why }; }), i: 0, score: 0, picked: null }; }
  function renderQuiz() {
    if (!Q) newQuiz();
    var el = $('#p-quiz'), n = Q.list.length;
    if (Q.i >= n) {
      var pct = Math.round(100 * Q.score / n), stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0; store.best = Math.max(store.best || 0, Q.score); save();
      el.innerHTML = '<h2 class="oc-sec">Quiz result</h2><div class="oc-card s7-result"><div class="s7-stars">' + '⭐'.repeat(stars) + '☆'.repeat(3 - stars) + '</div><div class="oc-big">' + Q.score + ' / ' + n + '</div><p>' + (stars === 3 ? 'Excellent! You know this chapter well.' : stars === 2 ? 'Good work. Look again at the questions you missed.' : 'A good start. Explore the ideas again, then retry: the questions change each time.') + '</p><p class="oc-small">Your best so far on this device: ' + store.best + ' / ' + n + '</p><div class="oc-btns" style="justify-content:center"><button type="button" class="oc-btn or" data-s7retry="1">🔁 Try a new set</button><button type="button" class="oc-btn ghost" data-tab="learn">📚 Explore the ideas again</button></div></div>';
      return;
    }
    var x = Q.list[Q.i], done = Q.picked !== null;
    el.innerHTML = '<h2 class="oc-sec">Quiz</h2><div class="s7-prog"><i style="width:' + (100 * Q.i / n) + '%"></i></div><p class="oc-small">Question ' + (Q.i + 1) + ' of ' + n + ' · score ' + Q.score + '</p><div class="oc-card"><h3 class="s7-q">' + x.q + '</h3><div class="s7-opts">' + x.o.map(function (o, i) { var c = !done ? '' : i === x.a ? ' ok' : i === Q.picked ? ' no' : ' dim'; return '<button type="button" class="s7-opt' + c + '" data-s7opt="' + i + '"' + (done ? ' disabled' : '') + '><b>' + 'ABCD'[i] + '</b><span>' + o + '</span></button>'; }).join('') + '</div>' +
      (done ? '<div class="' + (Q.picked === x.a ? 'oc-good' : 'oc-alert') + '" role="status"><b>' + (Q.picked === x.a ? '✅ Correct. ' : '❌ Not quite. ') + '</b>' + x.why + '</div><div class="oc-btns"><button type="button" class="oc-btn or" data-s7next="1">' + (Q.i + 1 < n ? 'Next question →' : 'See my result →') + '</button></div>' : '') + '</div>';
  }
  function renderCards() { $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">Say the answer aloud, then tap the card to check.</p><div class="oc-grid oc-g3 s7-cards">' + D.cards.map(function (c) { return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + c[0] + '</b><small>tap to check</small></div><div class="oc-face back"><span>' + c[1] + '</span></div></div></div>'; }).join('') + '</div>'; }
  function renderWords() { $('#p-words').innerHTML = '<h2 class="oc-sec">Words to know</h2><input type="search" id="s7-find" class="s7-find" placeholder="Search a word" aria-label="Search a word"><div class="s7-words">' + D.words.map(function (w) { return '<div class="s7-word"><b>' + w[0] + '</b><span>' + w[1] + '</span></div>'; }).join('') + '</div>'; }
  var R = { start: renderStart, learn: renderLearn, pics: renderPics, labs: renderLabs, quiz: renderQuiz, cards: renderCards, words: renderWords };
  function show(tab, keep) {
    if (!R[tab]) tab = 'start';
    $$('.oc-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); });
    $$('.oc-panel').forEach(function (p) { p.hidden = p.dataset.panel !== tab; });
    R[tab](); if (!keep) { var m = $('.oc-tabs'); if (m && m.getBoundingClientRect().top < 0) m.scrollIntoView(); }
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-goto],[data-s7topic],[data-s7lab],[data-s7opt],[data-s7next],[data-s7retry],[data-s7pic],.oc-flip,.s7-zoom'); if (!t || !(t.closest('#oc') || t.classList.contains('s7-zoom'))) return; var d = t.dataset;
    if (t.classList.contains('s7-zoom')) return t.remove();
    if (d.tab || d.goto) return show(d.tab || d.goto);
    if (d.s7topic) { show('learn'); var el = $('#t-' + d.s7topic); if (el) el.scrollIntoView({ block: 'start' }); return; }
    if (d.s7lab) { labOpen = d.s7lab; store.lab = labOpen; save(); return renderLabs(); }
    if (d.s7opt !== undefined) { if (Q.picked !== null) return; Q.picked = +d.s7opt; if (Q.picked === Q.list[Q.i].a) Q.score++; return renderQuiz(); }
    if (d.s7next) { Q.i++; Q.picked = null; return renderQuiz(); }
    if (d.s7retry) { newQuiz(); return renderQuiz(); }
    if (d.s7pic !== undefined) { var p = D.pics[+d.s7pic], z = document.createElement('div'); z.className = 's7-zoom'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-label', p.title); z.innerHTML = '<div class="s7-svg">' + p.svg + '</div><p>' + esc(p.title) + ' · tap anywhere to close</p>'; document.body.appendChild(z); return; }
    if (t.classList.contains('oc-flip')) t.classList.toggle('on');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { var z = $('.s7-zoom'); if (z) z.remove(); }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); }
  });
  document.addEventListener('input', function (e) { if (e.target.id !== 's7-find') return; var v = e.target.value.toLowerCase(); $$('.s7-word').forEach(function (w) { w.hidden = v && w.textContent.toLowerCase().indexOf(v) < 0; }); });
  // deep links from the content map: #learn-<topic id> opens Explore at that topic, #labs-<activity id> opens that activity
  var h = (location.hash || '').slice(1).split('-'), hid = h.slice(1).join('-');
  if (h[0] === 'labs' && D.labs.some(function (x) { return x.id === hid; })) labOpen = hid;
  show(R[h[0]] ? h[0] : 'start', true);
  if (h[0] === 'learn' && hid) { var ht = document.getElementById('t-' + hid); if (ht) ht.scrollIntoView({ block: 'start' }); }
})();
