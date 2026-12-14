/* Thinking lab tab (members) on any studio chapter page: how to think in the chapter, critical questions to answer, hard questions solved
   one step at a time, and ways to get an idea when stuck. Compact: four parts behind one row of buttons, one item on screen at a time,
   with a diagram beside a question or a step wherever a picture helps the student imagine it.
   The chapter data file, static/js/think/<studio>_<id>.js, sets window.TK before this script runs (both deferred, in order). The panel comes from
   templates/_sx_panels.html with the header words in data-sx-* attributes (the same words the other add-on tabs use).
   Shape of window.TK (checked by tools/studio_think/check.js):
     { studio, id,
       model:   { name, idea, steps: [{ k, ask, tip }], cues: [[when you see, think of], ...], fig?, cap? },
       critical:[{ type: 'why' | 'whatif' | 'predict' | 'flaw' | 'compare' | 'real', q, hint, answer, fig?, cap? }],
       worked:  [{ title, level, q, hard, fig?, cap?, steps: [{ move, think, write, fig?, cap? }], answer, carry }],
       stuck:   [{ move, how, eg, fig?, cap? }],
       life:    { examples: [{ title, q, life, solve, fig?, cap? }] },
       checks:  [ ... ] }
   life links a question to something from everyday life and uses it to find the answer; the four steps for doing that (LIFE below)
   are the same for every chapter, the examples are the chapter's own.
   fig is a small inline SVG (viewBox only, no size) drawn with the classes in studio_think.css; arrowheads are marker-end="url(#ar)" (navy),
   url(#ao) (orange), url(#ag) (green) or url(#am) (grey). Each figure gets its own copy of the markers, so ids never clash.
   Maths is TeX between dollar signs, as in the other add-on tabs (none on Class 7 pages, which load no KaTeX). SVG text is plain Unicode.
   A student's own answers are kept only in this browser (localStorage), never sent anywhere. */
(function () {
  'use strict';
  var T = window.TK;
  var root = document.getElementById('oc'); if (!root || !T) return;
  var panel = root.querySelector('.tk-panel'); if (!panel) return;

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var TEXRE = /\$([^$]+)\$/g;
  function tex(_, t) {
    var src = t.replace(/&lt;/g, '\\lt ').replace(/&gt;/g, '\\gt ').replace(/&amp;/g, '&');
    return '<span class="oc-tex" data-tex="' + src.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') + '">' + t + '</span>';
  }
  function texHtml(h) {
    var out = '', i = 0, re = /<svg[\s\S]*?<\/svg>|<textarea[\s\S]*?<\/textarea>|<[^>]+>/g, m;
    while ((m = re.exec(h))) { out += h.slice(i, m.index).replace(TEXRE, tex) + m[0]; i = re.lastIndex; }
    return out + h.slice(i).replace(TEXRE, tex);
  }
  function katexNow(scope) {
    if (!window.katex) return;
    [].slice.call(scope.querySelectorAll('.oc-tex:not([data-ok])')).forEach(function (el) {
      var src = el.getAttribute('data-tex'); el.setAttribute('data-ok', '1');
      try { window.katex.render(src, el, { throwOnError: true, displayMode: false, strict: 'ignore' }); } catch (e) { el.setAttribute('data-ok', 'fail'); }
    });
  }
  function plain(s) { return String(s || '').replace(/<[^>]+>/g, '').replace(/\$([^$]+)\$/g, '$1').replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, ''); }

  var w = { eye: panel.getAttribute('data-sx-eye') || '', subject: panel.getAttribute('data-sx-subject') || '', name: panel.getAttribute('data-sx-name') || '', title: panel.getAttribute('data-sx-title') || '' };
  var TYPES = {
    why: ['Why?', 'Explain the reason, not just the fact'], whatif: ['What if?', 'Change one thing and follow what happens'],
    predict: ['Predict', 'Say what will happen before you calculate'], flaw: ['Spot the flaw', 'Find the mistake in the reasoning'],
    compare: ['Compare', 'Say what is the same and what is different'], real: ['Real world', 'Use the idea outside the textbook']
  };
  // line icons, 24 x 24, drawn in the current colour
  var ICON = {
    read: '<path d="M3 5h6a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5H3zM21 5h-6a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5H21z"/>',
    picture: '<path d="M4 20l4.5-1 11-11-3.5-3.5-11 11z"/><path d="M14.5 6.5l3 3"/>',
    plan: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
    recall: '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 3.5v5h5"/><path d="M12 7.5V12l3 2"/>',
    idea: '<path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2V17h5v-1c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/><path d="M9.5 20.5h5"/>',
    reason: '<circle cx="10.5" cy="10.5" r="6"/><path d="M20 20l-5-5"/>',
    do: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h1.5M14 12h1.5M8.5 16h1.5M14 16h1.5"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
    mirror: '<path d="M12 3v18" stroke-dasharray="2 2.5"/><path d="M9 7l-5 5 5 5z"/><path d="M15 7l5 5-5 5z"/>',
    units: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7.5 12.5l2 2M10.5 9.5l2 2M13.5 6.5l2 2"/>',
    extreme: '<path d="M3 12h18"/><path d="M7 8l-4 4 4 4M17 8l4 4-4 4"/>',
    build: '<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M12 4v16M4 12h16"/>',
    back: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
    answer: '<path d="M6 3h9l4 4v14H6z"/><path d="M9.5 13l2 2 3.5-4"/>',
    life: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
  };
  var LIFE = [['Where have I seen this?', 'Name an everyday thing that works the same way.'], ['What happens there?', 'Say what you already know happens in it.'],
    ['What matches what?', 'Match each part of the question to a part of the real thing.'], ['Now solve', 'Predict the answer from the real thing, then prove it with the chapter\'s law.']];
  function ico(k, cls) { return '<svg class="tk-i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICON[k] || ICON.idea) + '</svg>'; }
  function stuckIcon(name) {
    var n = String(name).toLowerCase();
    if (/draw|sketch|picture|diagram|label|table|list/.test(n)) return 'picture';
    if (/symmetr|pattern in|mirror/.test(n)) return 'mirror';
    if (/unit|dimension|measure|estimate|round/.test(n)) return 'units';
    if (/extreme|special|limit|simple number|small number|easy case|test/.test(n)) return 'extreme';
    if (/borrow|solved|example|similar|remember|recall|textbook/.test(n)) return 'read';
    if (/build|split|break|piece|part|chunk|complete/.test(n)) return 'build';
    if (/backward|work back|reverse|from the answer/.test(n)) return 'back';
    if (/check|verify/.test(n)) return 'check';
    return 'idea';
  }

  var figN = 0;
  var MARKS = { ar: 'mk-n', ao: 'mk-o', ag: 'mk-g', am: 'mk-m' };
  function fig(svg, cap, cls) {
    if (!svg) return '';
    var id = 'tkf' + (++figN), defs = '<defs>' + Object.keys(MARKS).map(function (k) {
      return '<marker id="' + id + k + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="' + MARKS[k] + '"/></marker>';
    }).join('') + '</defs>';
    var s = String(svg).replace(/url\(#(ar|ao|ag|am)\)/g, function (_, k) { return 'url(#' + id + k + ')'; })
      .replace(/^\s*<svg([^>]*)>/, '<svg$1 class="tk-svg" role="img" aria-label="' + esc(plain(cap) || 'Diagram') + '" focusable="false">' + defs);
    return '<figure class="tk-fig' + (cls ? ' ' + cls : '') + '">' + s + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>';
  }

  var store = (function () { try { var k = '__tk'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return localStorage; } catch (e) { return null; } })();
  var KEY = 'tk:' + (T.studio || '') + ':' + (T.id || '') + ':';
  function two(i) { return (i < 9 ? '0' : '') + (i + 1); }

  function draw() {
    var M = T.model || {}, C = T.critical || [], W = T.worked || [], S = T.stuck || [], K = T.checks || [], MS = M.steps || [];
    var h = '<h2 class="oc-sec">Thinking lab</h2><p class="oc-lead">How to think in this chapter, one step at a time: the pattern to follow, questions to answer yourself, hard problems solved step by step, and what to do when you are stuck.</p>';
    h += '<div class="tk"><header class="tk-top"><div class="tk-eye">' + esc(w.eye) + ' · Thinking lab · ' + esc(w.subject) + '</div>' +
      '<h2>' + esc(w.title.replace(/^[^:]*:\s*/, '')) + ' <em>think it through</em></h2>' +
      '<div class="tk-nav" role="tablist" aria-label="Parts of the Thinking lab">' +
      [['model', 'plan', 'Thinking model', MS.length + ' steps'], ['crit', 'reason', 'Think and answer', C.length + ' questions'],
        ['worked', 'do', 'Solved, step by step', W.length + ' problems'], ['stuck', 'idea', 'When you are stuck', S.length + ' moves' + ((T.life || {}).examples ? ' · real life' : '')]].map(function (p, i) {
        return '<button type="button" role="tab" class="tk-tab" data-pane="' + p[0] + '" id="tk-t-' + p[0] + '" aria-controls="tk-p-' + p[0] + '" aria-selected="' + (i ? 'false' : 'true') + '">' +
          '<b>' + (i + 1) + '</b>' + ico(p[1]) + '<span>' + p[2] + '<small>' + p[3] + '</small></span></button>';
      }).join('') + '</div></header><div class="tk-body">';

    // 1. thinking model: the steps as a track, one open at a time, beside the chapter's picture
    h += '<section class="tk-pane" data-pane="model" id="tk-p-model" role="tabpanel" aria-labelledby="tk-t-model">' +
      '<div class="tk-mg' + (M.fig ? ' has-fig' : '') + '"><div class="tk-mm">' +
      '<div class="tk-kick">The pattern for this chapter</div><h3>' + M.name + '</h3>' +
      (M.idea ? '<p class="tk-idea">' + M.idea + '</p>' : '') +
      '<ol class="tk-track" style="--n:' + MS.length + '">' + MS.map(function (s, i) {
        return '<li><button type="button" class="tk-node" data-k="' + i + '" aria-pressed="' + (i ? 'false' : 'true') + '"><span class="tk-nn">' + (i + 1) + '</span><span class="tk-nl">' + s.k + '</span></button></li>';
      }).join('') + '</ol>' +
      '<div class="tk-sd">' + MS.map(function (s, i) {
        return '<div class="tk-sdi" data-k="' + i + '"' + (i ? ' hidden' : '') + '><div class="tk-sdh"><span>Step ' + (i + 1) + ' of ' + MS.length + '</span><b>' + s.k + '</b></div>' +
          '<p class="tk-ask"><span>Ask yourself</span>' + s.ask + '</p>' + (s.tip ? '<p class="tk-tip">' + s.tip + '</p>' : '') +
          (i < MS.length - 1 ? '<button type="button" class="tk-b sm" data-tk-step="' + (i + 1) + '">Next step →</button>' : '<button type="button" class="tk-b sm or" data-tk-go="crit">Try the questions →</button>') + '</div>';
      }).join('') + '</div></div>' + (M.fig ? '<aside class="tk-ma">' + fig(M.fig, M.cap || 'Picture it') + '</aside>' : '') + '</div>' +
      ((M.cues || []).length ? '<div class="tk-cues"><div class="tk-cues-h">' + ico('reason') + 'Spot the cue: when the question says…, think of this first</div><div class="tk-cuel">' + M.cues.map(function (c) {
        return '<div class="tk-cue"><span>' + c[0] + '</span><i aria-hidden="true">→</i><b>' + c[1] + '</b></div>';
      }).join('') + '</div></div>' : '') + '</section>';

    // 2. critical questions, one card at a time
    h += '<section class="tk-pane" data-pane="crit" id="tk-p-crit" role="tabpanel" aria-labelledby="tk-t-crit" hidden>' +
      '<div class="tk-qbar"><div class="tk-dots">' + C.map(function (q, i) {
        return '<button type="button" class="tk-dot ty-' + (q.type || 'why') + '" data-q="' + i + '" aria-label="Question ' + (i + 1) + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + (i + 1) + '</button>';
      }).join('') + '</div><span class="tk-count" aria-live="polite"></span></div>' +
      '<p class="tk-note">Write your answer first, even a rough one. Open the hint only if you are stuck, then compare with the model answer. Your answers stay on this device.</p>' +
      C.map(function (q, i) {
        var ty = TYPES[q.type] || TYPES.why;
        return '<article class="tk-q ty-' + (q.type || 'why') + (q.fig ? ' has-fig' : '') + '" data-q="' + i + '"' + (i ? ' hidden' : '') + '>' +
          '<div class="tk-qh"><span class="tk-qn">Q·' + two(i) + '</span><span class="tk-ty" title="' + ty[1] + '">' + ty[0] + '</span><span class="tk-qof">' + ty[1] + '</span></div>' +
          '<div class="tk-qg"><div class="tk-qm"><p class="tk-qq">' + q.q + '</p>' +
          '<label class="tk-lab" for="tk-a' + i + '">Your answer</label><textarea id="tk-a' + i + '" class="tk-ans" rows="3" data-i="' + i + '" placeholder="Think first. Write what you believe and why."></textarea>' +
          '<div class="tk-qb"><button type="button" class="tk-b" data-tk-open="h' + i + '" aria-expanded="false">Hint</button><button type="button" class="tk-b ok" data-tk-open="m' + i + '" aria-expanded="false">Model answer</button>' +
          '<span class="tk-sp"></span>' + (i ? '<button type="button" class="tk-b ghost" data-tk-q="' + (i - 1) + '">← Back</button>' : '') +
          (i < C.length - 1 ? '<button type="button" class="tk-b or" data-tk-q="' + (i + 1) + '">Next question →</button>' : '<button type="button" class="tk-b or" data-tk-go="worked">See problems solved →</button>') + '</div>' +
          '<div class="tk-rev hint" id="tk-h' + i + '" hidden><b>Hint</b>' + q.hint + '</div><div class="tk-rev model" id="tk-m' + i + '" hidden><b>Model answer</b>' + q.answer + '</div></div>' +
          (q.fig ? fig(q.fig, q.cap || 'Picture it') : '') + '</div></article>';
      }).join('') + '</section>';

    // 3. worked problems: one problem at a time, its steps on a rail, one step on screen
    h += '<section class="tk-pane" data-pane="worked" id="tk-p-worked" role="tabpanel" aria-labelledby="tk-t-worked" hidden>' +
      '<div class="tk-pnav">' + W.map(function (x, i) {
        return '<button type="button" class="tk-pb" data-tk-w="' + i + '" aria-pressed="' + (i ? 'false' : 'true') + '"><span>Problem ' + (i + 1) + '</span>' + x.title + '</button>';
      }).join('') + '</div>' +
      W.map(function (x, i) {
        var n = x.steps.length;
        return '<article class="tk-w" data-w="' + i + '" data-at="0" data-max="0"' + (i ? ' hidden' : '') + '>' +
          '<div class="tk-wh">' + (x.level ? '<span class="tk-lv">' + x.level + '</span>' : '') + '<h4>' + x.title + '</h4></div>' +
          '<div class="tk-wg' + (x.fig ? ' has-fig' : '') + '"><div><div class="tk-wq">' + x.q + '</div>' + (x.hard ? '<p class="tk-hard"><b>Why it feels hard</b>' + x.hard + '</p>' : '') + '</div>' +
          (x.fig ? fig(x.fig, x.cap || 'The question in a picture') : '') + '</div>' +
          '<p class="tk-try">Try it on paper first. Then go one step at a time.</p>' +
          '<ol class="tk-rail" style="--n:' + (n + 1) + '">' + x.steps.map(function (s, j) {
            var mv = String(s.move || '').toLowerCase();
            return '<li><button type="button" class="tk-rn" data-j="' + j + '"' + (j ? ' disabled' : ' aria-current="step"') + '>' + ico(mv) + '<span>' + esc(s.move) + '</span></button></li>';
          }).join('') + '<li><button type="button" class="tk-rn end" data-j="' + n + '" disabled>' + ico('answer') + '<span>Answer</span></button></li></ol>' +
          '<div class="tk-stage">' + x.steps.map(function (s, j) {
            var mv = String(s.move || '').toLowerCase();
            return '<div class="tk-wst' + (s.fig ? ' has-fig' : '') + '" data-j="' + j + '"' + (j ? ' hidden' : '') + '><div class="tk-wsb">' +
              '<div class="tk-wsh">' + ico(mv) + '<span>Step ' + (j + 1) + ' of ' + n + ' · ' + esc(s.move) + '</span></div>' +
              '<p class="tk-think"><span>I think</span>' + s.think + '</p>' + (s.write ? '<div class="tk-write"><span>I write</span>' + s.write + '</div>' : '') + '</div>' +
              (s.fig ? fig(s.fig, s.cap || '') : '') + '</div>';
          }).join('') +
          '<div class="tk-wst tk-wend" data-j="' + n + '" hidden><div class="tk-wa"><b>Answer</b>' + x.answer + '</div>' + (x.carry ? '<div class="tk-carry"><b>Carry this forward</b>' + x.carry + '</div>' : '') + '</div></div>' +
          '<div class="tk-wctl"><button type="button" class="tk-b ghost" data-tk-ws="-1" disabled>← Back</button><span class="tk-wpos">Step 1 of ' + n + '</span>' +
          '<button type="button" class="tk-b or" data-tk-ws="1">Next step →</button></div></article>';
      }).join('') + '</section>';

    // 4. stuck: the moves one at a time with an example and a picture, then how to link a question to real life
    var L = (T.life || {}).examples || [];
    h += '<section class="tk-pane" data-pane="stuck" id="tk-p-stuck" role="tabpanel" aria-labelledby="tk-t-stuck" hidden>' +
      '<p class="tk-note">A blank mind is normal. Pick a move, try it on paper, and the next idea usually follows.</p>' +
      '<div class="tk-mvs">' + S.map(function (s, i) {
        return '<button type="button" class="tk-mvb" data-tk-s="' + i + '" aria-pressed="' + (i ? 'false' : 'true') + '"><span class="tk-smi">' + ico(stuckIcon(s.move)) + '</span><span class="tk-mvt"><small>Move ' + (i + 1) + '</small>' + s.move + '</span></button>';
      }).join('') + '</div>' +
      S.map(function (s, i) {
        return '<article class="tk-sm' + (s.fig ? ' has-fig' : '') + '" data-s="' + i + '"' + (i ? ' hidden' : '') + '><div class="tk-smm"><div class="tk-smt"><span>Move ' + (i + 1) + ' of ' + S.length + '</span><h4>' + s.move + '</h4></div>' +
          '<p>' + s.how + '</p>' + (s.eg ? '<div class="tk-eg"><b>Example from this chapter</b>' + s.eg + '</div>' : '') +
          (i < S.length - 1 ? '<button type="button" class="tk-b sm" data-tk-s="' + (i + 1) + '">Next move →</button>' : '') + '</div>' +
          (s.fig ? fig(s.fig, s.cap || 'The example in a picture') : '') + '</article>';
      }).join('') +
      (L.length ? '<div class="tk-life"><div class="tk-life-h"><span class="tk-smi">' + ico('life') + '</span><div><div class="tk-kick">When a question feels abstract</div><h4>Link it to real life, then solve</h4></div></div>' +
        '<ol class="tk-lsteps">' + LIFE.map(function (x, i) { return '<li><b>' + (i + 1) + '</b><span>' + x[0] + '<small>' + x[1] + '</small></span></li>'; }).join('') + '</ol>' +
        '<div class="tk-pnav">' + L.map(function (e, i) {
          return '<button type="button" class="tk-pb" data-tk-l="' + i + '" aria-pressed="' + (i ? 'false' : 'true') + '"><span>Example ' + (i + 1) + '</span>' + e.title + '</button>';
        }).join('') + '</div>' +
        L.map(function (e, i) {
          return '<article class="tk-lx' + (e.fig ? ' has-fig' : '') + '" data-l="' + i + '"' + (i ? ' hidden' : '') + '><div class="tk-lxm"><div class="tk-lq"><b>The question</b>' + e.q + '</div>' +
            '<div class="tk-lc life"><b>' + ico('life') + 'Real-life link</b>' + e.life + '</div><div class="tk-lc solve"><b>' + ico('do') + 'Use it to solve</b>' + e.solve + '</div></div>' +
            (e.fig ? fig(e.fig, e.cap || 'The real-life picture') : '') + '</article>';
        }).join('') + '</div>' : '') +
      (K.length ? '<div class="tk-checks"><div class="tk-ck-h">' + ico('check') + 'Before you finish: quick checks</div><ul>' + K.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul></div>' : '') + '</section>';

    h += '</div><footer class="tk-foot"><span>Edu<b>Aakashaa</b> · ' + esc(w.name) + '</span><span>' + esc(w.title) + '</span></footer></div>';
    h += '<div class="oc-btns tk-pr"><button type="button" class="oc-btn or" data-tk-print="sheet">Print as a worksheet (no answers)</button>' +
      '<button type="button" class="oc-btn ghost" data-tk-print="all">Print with answers</button></div>';
    panel.innerHTML = texHtml(h);
    katexNow(panel);
  }

  function $$(sel, sc) { return [].slice.call((sc || panel).querySelectorAll(sel)); }
  function count() {
    var el = panel.querySelector('.tk-count'); if (!el) return;
    var all = $$('.tk-ans'), n = 0;
    all.forEach(function (t) { var on = !!t.value.trim(); if (on) n++; var d = panel.querySelector('.tk-dot[data-q="' + t.getAttribute('data-i') + '"]'); if (d) d.classList.toggle('done', on); });
    el.textContent = n + ' of ' + all.length + ' answered';
  }
  function pane(name) {
    $$('.tk-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-pane') === name)); });
    $$('.tk-pane').forEach(function (p) { p.hidden = p.getAttribute('data-pane') !== name; });
    var top = panel.querySelector('.tk-top'); if (top && top.getBoundingClientRect && top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function modelStep(k) {
    $$('.tk-node').forEach(function (b) { var j = +b.getAttribute('data-k'); b.setAttribute('aria-pressed', String(j === k)); b.classList.toggle('seen', j < k); });
    $$('.tk-sdi').forEach(function (d) { d.hidden = +d.getAttribute('data-k') !== k; });
  }
  function question(i) {
    $$('.tk-dot').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-q') === i)); });
    $$('.tk-q').forEach(function (a) { a.hidden = +a.getAttribute('data-q') !== i; });
  }
  function problem(i) {
    $$('.tk-pb').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-tk-w') === i)); });
    $$('.tk-w').forEach(function (a) { a.hidden = +a.getAttribute('data-w') !== i; });
  }
  function sel(btn, attr, item, itemAttr, i) {
    $$(btn).forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute(attr) === i)); });
    $$(item).forEach(function (a) { a.hidden = +a.getAttribute(itemAttr) !== i; });
  }
  function wstep(art, j) {
    var st = $$('.tk-wst', art), n = st.length - 1;
    j = Math.max(0, Math.min(n, j));
    var max = Math.max(+art.getAttribute('data-max'), j);
    art.setAttribute('data-at', j); art.setAttribute('data-max', max);
    st.forEach(function (d) { d.hidden = +d.getAttribute('data-j') !== j; });
    $$('.tk-rn', art).forEach(function (b) {
      var k = +b.getAttribute('data-j'); b.disabled = k > max;
      b.classList.toggle('seen', k <= max && k !== j);
      if (k === j) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    var back = art.querySelector('[data-tk-ws="-1"]'), next = art.querySelector('[data-tk-ws="1"]'), pos = art.querySelector('.tk-wpos');
    back.disabled = j === 0;
    next.hidden = j >= n;
    next.textContent = j === n - 1 ? 'Show the answer →' : 'Next step →';
    pos.textContent = j < n ? 'Step ' + (j + 1) + ' of ' + n : 'Answer';
  }

  function wire() {
    $$('.tk-ans').forEach(function (t) {
      if (store) { try { t.value = store.getItem(KEY + t.getAttribute('data-i')) || ''; } catch (e) { /* ignore */ } }
      t.addEventListener('input', function () {
        if (store) { try { if (t.value.trim()) store.setItem(KEY + t.getAttribute('data-i'), t.value); else store.removeItem(KEY + t.getAttribute('data-i')); } catch (e) { /* ignore */ } }
        count();
      });
    });
    count();
    panel.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b || !panel.contains(b) || b.disabled) return;
      var a = function (k) { return b.getAttribute(k); };
      if (a('data-pane') != null) pane(a('data-pane'));
      else if (a('data-tk-go') != null) pane(a('data-tk-go'));
      else if (b.classList.contains('tk-node')) modelStep(+a('data-k'));
      else if (a('data-tk-step') != null) modelStep(+a('data-tk-step'));
      else if (b.classList.contains('tk-dot')) question(+a('data-q'));
      else if (a('data-tk-q') != null) question(+a('data-tk-q'));
      else if (a('data-tk-w') != null) problem(+a('data-tk-w'));
      else if (a('data-tk-s') != null) sel('.tk-mvb', 'data-tk-s', '.tk-sm', 'data-s', +a('data-tk-s'));
      else if (a('data-tk-l') != null) sel('.tk-pb[data-tk-l]', 'data-tk-l', '.tk-lx', 'data-l', +a('data-tk-l'));
      else if (b.classList.contains('tk-rn')) wstep(b.closest('.tk-w'), +a('data-j'));
      else if (a('data-tk-ws') != null) { var art = b.closest('.tk-w'); wstep(art, +art.getAttribute('data-at') + (+a('data-tk-ws'))); }
      else if (a('data-tk-open') != null) {
        var box = panel.querySelector('#tk-' + a('data-tk-open')); if (!box) return;
        box.hidden = !box.hidden; b.setAttribute('aria-expanded', String(!box.hidden));
      } else if (a('data-tk-print') != null) {
        panel.classList.add(a('data-tk-print') === 'all' ? 'tk-print-all' : 'tk-print-sheet');
        window.print();
        setTimeout(function () { panel.classList.remove('tk-print-all', 'tk-print-sheet'); }, 500);
      }
    });
    // arrow keys move between the four parts when a part button has focus
    panel.addEventListener('keydown', function (e) {
      var b = e.target; if (!b.classList || !b.classList.contains('tk-tab') || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      var tabs = $$('.tk-tab'), i = tabs.indexOf(b) + (e.key === 'ArrowRight' ? 1 : -1); i = (i + tabs.length) % tabs.length;
      tabs[i].focus(); pane(tabs[i].getAttribute('data-pane')); e.preventDefault();
    });
    window.addEventListener('afterprint', function () { panel.classList.remove('tk-print-all', 'tk-print-sheet'); });
  }

  try { draw(); wire(); } catch (e) { panel.innerHTML = '<p class="oc-lead">This page could not be drawn. Please refresh the page.</p>'; if (window.console) console.error(e); }
  if (!window.katex) { var tt = setInterval(function () { if (window.katex) { clearInterval(tt); katexNow(panel); } }, 300); setTimeout(function () { clearInterval(tt); }, 15000); }

  // Most studio engines show the panel whose data-panel matches the tab. One that knows only its own tabs (Class 7) is put right here.
  function showOwn() {
    if (!panel.hidden) return;
    [].slice.call(root.querySelectorAll('.oc-tab')).forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-tab') === 'think')); });
    [].slice.call(root.querySelectorAll('.oc-panel')).forEach(function (p) { p.hidden = p !== panel; });
    try { history.replaceState(null, '', '#think'); } catch (e) { /* ignore */ }
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-tab],[data-goto]'); if (!t || !root.contains(t)) return;
    if ((t.getAttribute('data-tab') || t.getAttribute('data-goto')) === 'think') setTimeout(showOwn, 0);
  });
  var tb = location.hash === '#think' && root.querySelector('.oc-tab[data-tab="think"]');
  if (tb) setTimeout(function () { tb.click(); }, 0);
})();
