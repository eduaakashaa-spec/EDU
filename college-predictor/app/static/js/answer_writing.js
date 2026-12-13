/* Answer writing page (members): draws templates/answer_writing.html from window.AW, set by static/js/aw/<studio>.js (loaded first, deferred).
   Shape of window.AW and its checks: tools/answer_writing/check.js. Styles: static/css/answer_writing.css.
   Parts, in order: how the paper is marked, the four answer sheets of each question (one question shown at a time), exam tips, common and careless
   mistakes, and a printable infographic. Text is HTML (sub, sup, b, i, u allowed); the answer sheets are set in a handwriting typeface. */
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
      '<div class="aw-selftot"><b data-awself>0</b> / ' + fr(tot) + '</div></div></div>';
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

  root.innerHTML = pat + sheets + tips + mist + info;

  /* ---------------------------------------------------------- behaviour */
  function show(i) {
    [].forEach.call(root.querySelectorAll('[data-awq]'), function (el) { el.hidden = el.getAttribute('data-awq') !== String(i); });
    [].forEach.call(root.querySelectorAll('[data-awgo]'), function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-awgo') === String(i))); });
  }
  root.addEventListener('click', function (e) {
    var t = e.target.closest('[data-awgo],[data-awprint]'); if (!t) return;
    if (t.hasAttribute('data-awgo')) show(t.getAttribute('data-awgo'));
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
  var h = (location.hash || '').match(/^#q(\d+)$/); if (h && Q[h[1] - 1]) { show(h[1] - 1); var s = document.getElementById('aw-sheets'); if (s && s.scrollIntoView) s.scrollIntoView(); }
})();
