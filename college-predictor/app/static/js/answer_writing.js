/* Answer writing page (members): draws templates/answer_writing.html from window.AW, set by static/js/aw/<studio>.js (loaded first, deferred).
   Shape of window.AW and its checks: tools/answer_writing/check.js. Styles: static/css/answer_writing.css.
   Parts, in order: how the paper is marked, the four answer sheets of each question (one question shown at a time), exam tips, common and careless
   mistakes, and a printable infographic. Text is HTML (sub, sup, b, i, u allowed); the answer sheets are set in a handwriting typeface.
   The EduAakashaA mascot guides the student through the chapters: a chapter guide at the top (each question's chapter, in chapter order, with a
   button that opens its answer sheets and a link to the chapter in its studio), a "next chapter" nudge under each question, and a small guide in
   the corner that says what to do in the part of the page in view. The chapter links come from data-aw-links (services/answer_writing.links). */
(function () {
  'use strict';
  var A = window.AW, root = document.getElementById('aw-root');
  if (!A || !root) return;
  var LV = [
    ['poor', 'Poor', 'Knows the topic, misses what was asked. Few steps, so few marks.'],
    ['medium', 'Medium', 'The right idea, with gaps in the steps or one wrong turn.'],
    ['good', 'Good', 'The correct method, with one or two small leaks.'],
    ['excellent', 'Excellent', 'Every value point, in order, nothing left for the examiner to guess.']
  ];
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function fr(x) { // 2.5 -> 2½
    var w = Math.floor(x + 1e-9), h = Math.abs(x - w - 0.5) < 1e-6;
    return (w || !h ? String(w) : '') + (h ? '½' : '');
  }
  function li(a) { return (a || []).map(function (x) { return '<li>' + x + '</li>'; }).join(''); }
  var name = root.getAttribute('data-aw-name') || '', eye = root.getAttribute('data-aw-eye') || '';
  var P = A.pattern || {}, Q = A.questions || [];
  var MS = root.getAttribute('data-aw-mascot') || '', LK = {};
  try { LK = JSON.parse(root.getAttribute('data-aw-links') || '{}') || {}; } catch (e) { LK = {}; }
  function norm(s) { return String(s || '').toLowerCase().replace(/<[^>]*>/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function img(cls, alt) { return MS ? '<img class="' + cls + '" src="' + esc(MS) + '" alt="' + esc(alt || '') + '" width="720" height="720" loading="lazy">' : ''; }

  /* ---------------------------------------------------------- chapters, for the mascot's guide */
  // 'Chapter 6 · Electromagnetic Induction' -> number 6, its studio chapter page if that chapter's title is in the line, else the studio (or, for
  // Chemistry Class 12's organic chapters, the Organic Chemistry Studio)
  var CH = Q.map(function (q, i) {
    var line = String(q.ch || ''), cut = line.indexOf(' · '), lab = cut > 0 ? line.slice(0, cut) : line, title = cut > 0 ? line.slice(cut + 3) : line;
    var m = lab.match(/\d+/), e = m && LK.chapters ? LK.chapters[m[0]] : null, c = { i: i, n: m ? +m[0] : 999, lab: lab, title: title };
    if (e && norm(line).indexOf(norm(e[0])) >= 0) { c.url = e[1]; c.go = 'Revise this chapter'; }
    else if (LK.other) { c.url = LK.other[1]; c.go = 'Open the ' + LK.other[0]; }
    return c;
  });
  var ORD = CH.slice().sort(function (a, b) { return a.n - b.n || a.i - b.i; });
  function after(i) { for (var k = 0; k < ORD.length; k++) if (ORD[k].i === +i) return ORD[k + 1] || null; return null; }
  function revise(c, cls) { return c.url ? '<a class="' + (cls || 'aw-gbtn') + '" href="' + esc(c.url) + '" data-awch="' + esc(c.title) + '">📘 ' + esc(c.go) + '</a>' : ''; }

  var guide = '<section class="aw-sec aw-guide" id="aw-guide"><div class="aw-ghead">' + img('aw-gm', 'The EduAakashaA mascot, an orange cube with a graduation cap and a pen') +
    '<div class="aw-bub"><b>Which chapter are you revising?</b> Pick one and I will open its question. Write your own answer first, then compare it with the four answer sheets and see where each mark went.</div></div>' +
    '<ol class="aw-route"><li><b>1</b><span>Read how the paper is marked</span></li><li><b>2</b><span>Pick a chapter and write the answer yourself</span></li>' +
    '<li><b>3</b><span>Compare the four answer sheets</span></li><li><b>4</b><span>Mark your own answer, step by step</span></li></ol>' +
    '<div class="aw-chs">' + ORD.map(function (c) {
      var q = Q[c.i];
      return '<article class="aw-chc"><span class="aw-chn">' + esc(c.lab) + '</span><h3>' + esc(c.title) + '</h3><p>Q' + (c.i + 1) + ' · ' + q.marks + ' mark' + (q.marks > 1 ? 's' : '') + ' · ' + esc(q.kind) + '</p>' +
        '<div class="aw-chb"><button type="button" class="aw-gbtn or" data-awgo="' + c.i + '" data-awscroll="1">✍️ See its answer sheets</button>' + revise(c) + '</div></article>';
    }).join('') + '</div></section>';

  /* ---------------------------------------------------------- how the paper is marked */
  var pat = '<section class="aw-sec" id="aw-pattern"><h2 class="oc-sec">How the paper is marked</h2>' +
    '<p class="oc-lead">' + esc(P.paper) + ': <b>' + esc(P.total) + ' marks</b> in ' + esc(P.time) + (P.extra ? '. ' + P.extra : '') + '.</p>' +
    '<div class="aw-pat"><div class="aw-tbl"><table><thead><tr><th>Part</th><th>Questions</th><th>Kind</th><th>Marks each</th><th>Marks</th></tr></thead><tbody>' +
    (P.rows || []).map(function (r) {
      return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td class="n">' + r[3] + '</td><td class="n">' + r[4] + '</td></tr>';
    }).join('') + '<tr class="tot"><td colspan="4">Total</td><td class="n">' + esc(P.total) + '</td></tr></tbody></table>' +
    (P.choice ? '<p class="aw-small">' + P.choice + '</p>' : '') + '</div>' +
    '<div class="aw-steps"><div class="aw-lbl">Where the marks are</div><ul>' + li(P.marking) + '</ul></div></div>' +
    '<p class="aw-src"><b>Source of the pattern:</b> ' + P.source + '</p>' +
    '<div class="aw-note"><b>Illustrations, not real scripts.</b> Every answer sheet here was written by EduAakashaA to teach, in a handwriting typeface. ' +
    'The questions are written in the style of the board paper, and the marking schemes beside them are illustrative, in the style of the board\'s own schemes; they are not official schemes. ' +
    'What they show is true of every board paper: marks are given for steps, so how you write decides how much of what you know is counted.</div></section>';

  /* ---------------------------------------------------------- the answer sheets */
  function mark(l) {
    if (l.m == null && !l.k) return '<span class="aw-mg"></span>';
    var k = l.k || (l.m ? 'ok' : 'no');
    var sym = k === 'ok' ? '✓' : k === 'half' ? '✓' : '✗';
    return '<span class="aw-mg ' + k + '">' + (k === 'care' ? '<i class="aw-flag">careless</i>' : '') + '<b>' + sym + '</b>' + (l.m != null ? '<em>' + fr(l.m) + '</em>' : '') + '</span>';
  }
  function line(l) {
    if (typeof l === 'string') l = { t: l };
    var body;
    if (l.gap) return '<div class="aw-ln gap"><span class="aw-tx"></span><span class="aw-mg"></span></div>';
    if (l.fig) body = '<div class="aw-fig">' + l.fig + '</div>';
    else if (l.box) body = '<span class="aw-box">' + l.box + '</span>';
    else if (l.cut) body = '<s class="aw-cut">' + l.cut + '</s>';
    else body = l.t;
    return '<div class="aw-ln' + (l.fig ? ' figln' : '') + (l.k ? ' k-' + l.k : '') + '"><span class="aw-tx">' + body +
      (l.n ? '<span class="aw-rn">' + l.n + '</span>' : '') + '</span>' + mark(l) + '</div>';
  }
  function sheet(q, lv) {
    var s = q.sheets[lv[0]];
    return '<article class="aw-sheet lv-' + lv[0] + '"><header class="aw-sh"><span class="aw-lvl">' + lv[1] + '</span><span class="aw-score"><b>' + fr(s.score) + '</b> / ' + q.marks + '</span></header>' +
      '<div class="aw-paper"><div class="aw-lines">' + s.lines.map(line).join('') + '</div><div class="aw-total" aria-hidden="true">' + fr(s.score) + '<small>/' + q.marks + '</small></div></div>' +
      '<footer class="aw-why"><b>' + lv[1] + '.</b> ' + s.why + '</footer></article>';
  }
  function question(q, i) {
    var tot = q.scheme.reduce(function (a, r) { return a + r[1]; }, 0);
    return '<div class="aw-q" data-awq="' + i + '"' + (i ? ' hidden' : '') + '>' +
      '<div class="aw-qcard"><div class="aw-qmeta"><span class="aw-chip or">' + esc(q.sec) + ' · ' + q.marks + ' mark' + (q.marks > 1 ? 's' : '') + '</span><span class="aw-chip">' + esc(q.kind) + '</span><span class="aw-chip">' + esc(q.ch) + '</span></div>' +
      '<p class="aw-qtext"><b>Q' + (i + 1) + '.</b> ' + q.q + '</p>' + (q.fig ? '<div class="aw-qfig">' + q.fig + '</div>' : '') +
      '<details class="aw-scheme" open><summary>Marking scheme used for these sheets <span>illustrative</span></summary><table><thead><tr><th>Value point</th><th>Marks</th></tr></thead><tbody>' +
      q.scheme.map(function (r) { return '<tr><td>' + r[0] + '</td><td class="n">' + fr(r[1]) + '</td></tr>'; }).join('') +
      '<tr class="tot"><td>Total</td><td class="n">' + fr(tot) + '</td></tr></tbody></table></details></div>' +
      '<div class="aw-grid">' + LV.map(function (lv) { return sheet(q, lv); }).join('') + '</div>' +
      '<div class="aw-gap"><section><div class="aw-lbl">The concept: what separates them</div><p>' + q.gap.concept + '</p></section>' +
      '<section><div class="aw-lbl or">The question: what each one read</div><p>' + q.gap.question + '</p></section></div>' +
      '<div class="aw-self"><div class="aw-lbl ok">Mark your own answer</div><p class="aw-small">Write this question yourself first, then tick each value point your answer earns.</p>' +
      '<ul>' + q.scheme.map(function (r, j) { return '<li><label><input type="checkbox" data-awv="' + r[1] + '"> ' + r[0] + ' <b>(' + fr(r[1]) + ')</b></label></li>'; }).join('') + '</ul>' +
      '<div class="aw-selftot"><b data-awself>0</b> / ' + fr(tot) + '</div></div>' + nudge(i) + '</div>';
  }
  function nudge(i) {
    var c = CH[i], nx = after(i);
    return '<div class="aw-qnext">' + img('aw-qm', '') + '<p>' + (nx ? '<b>Done with ' + esc(c.lab) + '?</b> Next is ' + esc(nx.lab) + ', ' + esc(nx.title) + '.' :
      '<b>That was the last chapter on this page.</b> Read the exam tips next, then print the infographic.') + '</p><div class="aw-chb">' + revise(c) +
      (nx ? '<button type="button" class="aw-gbtn or" data-awgo="' + nx.i + '" data-awscroll="1">Next chapter →</button>' : '<a class="aw-gbtn or" href="#aw-tips">💡 Exam tips →</a>') + '</div></div>';
  }
  var nav = '<div class="aw-qnav" role="tablist" aria-label="Questions">' + Q.map(function (q, i) {
    return '<button type="button" role="tab" class="aw-qb" data-awgo="' + i + '" aria-selected="' + (i ? 'false' : 'true') + '"><b>Q' + (i + 1) + '</b><span>' + q.marks + ' m · ' + esc(q.kind) + '</span></button>';
  }).join('') + '</div>';
  var legend = '<div class="aw-legend">' + LV.map(function (lv) { return '<div class="lv-' + lv[0] + '"><b>' + lv[1] + '</b><span>' + lv[2] + '</span></div>'; }).join('') + '</div>';
  var sheets = '<section class="aw-sec" id="aw-sheets"><h2 class="oc-sec">One question, four answer sheets</h2>' +
    '<p class="oc-lead">Pick a question. Each is answered by four students: Poor, Medium, Good and Excellent. The red pen shows the marks for each step, and amber flags mark the careless slips. Hide the red pen to judge the sheets yourself first.</p>' +
    legend + '<div class="aw-bar">' + nav + '<label class="aw-pen"><input type="checkbox" id="aw-pen" checked> Show the examiner\'s red pen</label></div>' +
    Q.map(question).join('') + '</section>';

  /* ---------------------------------------------------------- tips and mistakes */
  var tips = '<section class="aw-sec" id="aw-tips"><h2 class="oc-sec">Exam tips</h2><p class="oc-lead">Habits that turn what you know into marks.</p><div class="aw-tips">' +
    (A.tips || []).map(function (t, i) { return '<article class="aw-tip t' + (i % 6) + '"><b class="aw-tn">' + (i + 1) + '</b><h3>' + t.t + '</h3><p>' + t.d + '</p></article>'; }).join('') + '</div></section>';
  function mrows(a, cls) {
    return '<div class="aw-mist ' + cls + '">' + a.map(function (m) {
      return '<div class="aw-mrow"><p class="aw-m"><i>' + (cls === 'care' ? '⚑' : '✗') + '</i>' + m.m + '</p><p class="aw-fix"><i>✓</i>' + m.fix + '</p></div>';
    }).join('') + '</div>';
  }
  var mist = '<section class="aw-sec" id="aw-mistakes"><h2 class="oc-sec">Common mistakes</h2><p class="oc-lead">Mistakes in understanding: the idea or the method is wrong. Each with the fix.</p>' +
    mrows(A.common || [], 'com') +
    '<h2 class="oc-sec aw-h2b">Careless mistakes <span class="aw-flag big">careless</span></h2><p class="oc-lead">Slips by students who knew the answer. They cost the same marks, and they are the easiest to stop.</p>' +
    mrows(A.careless || [], 'care') + '</section>';

  /* ---------------------------------------------------------- infographic */
  var I = A.info || {};
  var info = '<section class="aw-sec" id="aw-info"><h2 class="oc-sec">Infographic</h2><p class="oc-lead">The whole page on one sheet. Print it or save it as a PDF and keep it with your notes.</p>' +
    '<div class="aw-ig"><header class="aw-igtop"><div class="aw-igeye">' + esc(eye) + ' · Answer writing</div><h2>' + (I.title || 'How a full-mark answer is built') + '</h2>' +
    '<p>' + esc(P.paper) + ' · ' + esc(P.total) + ' marks · ' + esc(P.time) + '</p></header>' +
    '<div class="aw-igbody"><section class="aw-iganat"><div class="aw-lbl">Anatomy of a full-mark answer</div><ol>' + li(I.anatomy) + '</ol></section>' +
    '<section class="aw-igladder"><div class="aw-lbl or">Same question, four scores</div>' + ladder() + '</section>' +
    '<section><div class="aw-lbl">Plan your time</div><table class="aw-igt">' + (I.time || []).map(function (r) { return '<tr><td>' + r[0] + '</td><td class="n">' + r[1] + '</td></tr>'; }).join('') + '</table></section>' +
    '<section><div class="aw-lbl">How long to write</div><table class="aw-igt">' + (I.length || []).map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td></tr>'; }).join('') + '</table></section>' +
    '<section class="aw-igwide"><div class="aw-lbl">What the question word wants</div><div class="aw-verbs">' + (I.verbs || []).map(function (v) { return '<div><b>' + v[0] + '</b><span>' + v[1] + '</span></div>'; }).join('') + '</div></section>' +
    '<section class="aw-igslips"><div class="aw-lbl red">Stop these careless slips</div><ul>' + li(I.slips) + '</ul></section></div>' +
    (I.motto ? '<div class="aw-igmotto">' + I.motto + '</div>' : '') +
    '<footer class="aw-igfoot"><span>Edu<b>Aakashaa</b> · ' + esc(name) + '</span><span>Answer writing</span></footer></div>' +
    '<div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn or" data-awprint="1">🖨️ Print or save the infographic as a PDF</button></div></section>';
  function ladder() { // average score of each level across the questions, as a share of full marks
    var tot = Q.reduce(function (a, q) { return a + q.marks; }, 0) || 1;
    return '<div class="aw-lad">' + LV.map(function (lv) {
      var got = Q.reduce(function (a, q) { return a + q.sheets[lv[0]].score; }, 0), pc = Math.round(100 * got / tot);
      return '<div class="aw-ladr lv-' + lv[0] + '"><span>' + lv[1] + '</span><i><s style="width:' + pc + '%"></s></i><b>' + pc + '%</b></div>';
    }).join('') + '</div><p class="aw-small">Share of the marks each student got on the ' + Q.length + ' questions on this page (' + fr(tot) + ' marks).</p>';
  }

  root.innerHTML = guide + pat + sheets + tips + mist + info;

  /* ---------------------------------------------------------- behaviour */
  function show0(i) {
    [].forEach.call(root.querySelectorAll('[data-awq]'), function (el) { el.hidden = el.getAttribute('data-awq') !== String(i); });
    [].forEach.call(root.querySelectorAll('[data-awgo]'), function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-awgo') === String(i))); });
  }
  var cur = 0;
  function show(i) {
    cur = +i; show0(i); if (buddy && spot === 'aw-sheets') say('aw-sheets');
  }
  root.addEventListener('click', function (e) {
    var t = e.target.closest('[data-awgo],[data-awprint]'); if (!t) return;
    if (t.hasAttribute('data-awgo')) {
      show(t.getAttribute('data-awgo'));
      if (t.hasAttribute('data-awscroll')) { var sh = document.getElementById('aw-sheets'); if (sh && sh.scrollIntoView) sh.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
    else { document.body.classList.add('aw-print-info'); window.print(); setTimeout(function () { document.body.classList.remove('aw-print-info'); }, 500); }
  });
  root.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'aw-pen') root.classList.toggle('aw-nopen', !t.checked);
    if (t.hasAttribute('data-awv')) {
      var box = t.closest('.aw-self'), sum = 0;
      [].forEach.call(box.querySelectorAll('[data-awv]'), function (c) { if (c.checked) sum += +c.getAttribute('data-awv'); });
      box.querySelector('[data-awself]').textContent = fr(sum);
    }
  });

  /* ---------------------------------------------------------- the mascot in the corner: what to do in the part of the page in view */
  var oc = document.getElementById('oc') || root.parentNode, spot = 'aw-guide', buddy = null;
  var SAY = {
    'aw-guide': function () { return ['<b>Start here.</b> Pick a chapter and I will open its question for you.', ['How the paper is marked', '#aw-pattern']]; },
    'aw-pattern': function () { return ['<b>Marks are given for steps,</b> not only for the final answer. See where they sit before you write.', ['Pick a chapter', '#aw-guide']]; },
    'aw-sheets': function () {
      var c = CH[cur], nx = after(cur);
      return ['<b>' + esc(c.lab) + ': ' + esc(c.title) + '.</b> Write it yourself first, then hide the red pen and judge the four sheets before you read the marks.',
        nx ? ['Next chapter: ' + nx.title, nx.i] : ['Exam tips', '#aw-tips'], c];
    },
    'aw-tips': function () { return ['<b>Habits that turn what you know into marks.</b> Pick two to practise in your next test.', ['Mistakes to avoid', '#aw-mistakes']]; },
    'aw-mistakes': function () { return ['<b>The amber flags are careless slips.</b> They cost the same marks as not knowing, and they are the easiest to stop.', ['The infographic', '#aw-info']]; },
    'aw-info': function () { return ['<b>Print this sheet</b> and keep it with your notes for the last week before the exam.', ['Back to the chapters', '#aw-guide']]; }
  };
  function say(id) {
    if (!buddy || !SAY[id]) return;
    spot = id; var m = SAY[id](), nx = m[1];
    buddy.querySelector('[data-awsay]').innerHTML = m[0];
    buddy.querySelector('[data-awmore]').innerHTML = (m[2] ? revise(m[2], 'aw-bl') : '') +
      (typeof nx[1] === 'number' ? '<button type="button" class="aw-bn" data-awgo="' + nx[1] + '" data-awscroll="1">' + esc(nx[0]) + ' →</button>'
        : '<a class="aw-bn" href="' + nx[1] + '">' + esc(nx[0]) + ' →</a>');
  }
  if (oc && MS) {
    var old = document.querySelector('.aw-buddy'); if (old && old.parentNode) old.parentNode.removeChild(old);
    buddy = document.createElement('aside');
    buddy.className = 'aw-buddy'; buddy.setAttribute('aria-label', 'Your guide on this page');
    buddy.innerHTML = '<div class="aw-bbub" id="aw-bbub"><button type="button" class="aw-bx" data-awhide="1" aria-label="Hide the guide">×</button>' +
      '<p data-awsay aria-live="polite"></p><div class="aw-bmore" data-awmore></div><a class="aw-bl2" href="#aw-guide">All chapters on this page</a></div>' +
      '<button type="button" class="aw-bme" data-awshow="1" aria-controls="aw-bbub" aria-label="Show or hide the guide">' + img('', 'The EduAakashaA mascot') + '</button>';
    oc.appendChild(buddy);
    var keep = null; try { keep = localStorage.getItem('aw-guide'); } catch (e) { }
    var small = window.matchMedia && window.matchMedia('(max-width: 720px)').matches;
    function open(on) {
      buddy.classList.toggle('min', !on); buddy.querySelector('[data-awshow]').setAttribute('aria-expanded', String(on));
      try { localStorage.setItem('aw-guide', on ? 'open' : 'min'); } catch (e) { }
    }
    buddy.classList.toggle('min', keep ? keep === 'min' : small);
    buddy.querySelector('[data-awshow]').setAttribute('aria-expanded', String(!buddy.classList.contains('min')));
    buddy.addEventListener('click', function (e) {
      var t = e.target.closest('[data-awshow],[data-awhide],[data-awgo],a'); if (!t) return;
      if (t.hasAttribute('data-awshow')) open(buddy.classList.contains('min'));
      else if (t.hasAttribute('data-awhide')) open(false);
      else if (t.hasAttribute('data-awgo')) {
        show(t.getAttribute('data-awgo')); var sh = document.getElementById('aw-sheets'); if (sh && sh.scrollIntoView) sh.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    say('aw-guide');
    if (window.__awIO) window.__awIO.disconnect();
    if ('IntersectionObserver' in window) {
      var seen = {};
      window.__awIO = new IntersectionObserver(function (es) {
        es.forEach(function (en) { seen[en.target.id] = en.isIntersecting ? en.intersectionRatio : 0; });
        var best = null; Object.keys(seen).forEach(function (k) { if (seen[k] > 0 && (!best || seen[k] > seen[best])) best = k; });
        if (best && best !== spot) say(best);
      }, { threshold: [0, .15, .3, .5, .75] });
      Object.keys(SAY).forEach(function (k) { var el = document.getElementById(k); if (el) window.__awIO.observe(el); });
    }
  }

  var h = (location.hash || '').match(/^#q(\d+)$/); if (h && Q[h[1] - 1]) { show(h[1] - 1); var s = document.getElementById('aw-sheets'); if (s && s.scrollIntoView) s.scrollIntoView(); }
})();
