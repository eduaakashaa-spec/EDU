/* Maths Studio (Class 12, members): the shared page engine. Each chapter file (maths12_chN.js) calls M12start({...}) with its data and simulations.
   Loaded after oc_scripts.js (KaTeX rendering of .oc-tex spans) and before the chapter file. Static data; nothing is stored or sent.
   Maths is written as TeX: formula fields are TeX, and running text may hold $...$ pieces. Apostrophes in text use ’. */
(function () {
  'use strict';
  var root = document.getElementById('oc'); if (!root) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  function tex(t, block) { t = String(t); return '<span class="oc-tex' + (block ? ' m12-block' : '') + '" data-tex="' + t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') + '">' + esc(t) + '</span>'; }
  /* running text: HTML-escaped, $...$ becomes typeset maths, and <b> <i> <br> are allowed */
  function rich(s) {
    return String(s == null ? '' : s).split(/(\$[^$]+\$)/).map(function (p) {
      if (p.length > 2 && p[0] === '$' && p[p.length - 1] === '$') return tex(p.slice(1, -1));
      return esc(p).replace(/&lt;(\/?)(b|i|br)&gt;/g, '<$1$2>');
    }).join('');
  }
  function fx(x, d) { if (!isFinite(x)) return x > 0 ? '∞' : x < 0 ? '−∞' : 'not defined'; var v = +x.toFixed(d == null ? 2 : d); if (v === 0) v = 0; return String(v).replace('-', '−'); }

  /* ---- helpers for simulations ---- */
  var S = {}, D = null, SIM = {}, state = { tab: 'start', topic: '', sim: '' };
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + esc(x[0]) + '" aria-pressed="' + (String(x[0]) === String(cur == null ? S[name] : cur)) + '">' + rich(x[1]) + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap"><span>' + rich(label) + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:140px;max-width:320px" aria-label="' + esc(String(label).replace(/\$/g, '')) + '"><b data-show="' + k + '">' + fx(+S[k], 3) + '</b>' + (unit || '') + '</label>'; }
  function num(k, label, min, max, step) { return '<label class="oc-mono" style="font-size:12px;display:inline-flex;gap:6px;align-items:center;margin:4px 10px 4px 0"><span>' + rich(label) + '</span><input type="number" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + (step || 1) + '" value="' + S[k] + '" style="width:74px;padding:6px 8px;border:1.5px solid var(--line);border-radius:10px;font:600 14px \'JetBrains Mono\',monospace" aria-label="' + esc(String(label).replace(/\$/g, '')) + '"></label>'; }
  function btn(act, label, cls) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-act="' + esc(act) + '">' + rich(label) + '</button>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (!w || !h) return null; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function lab(g, s, x, y, col, al, fnt) { g.fillStyle = col || '#5b6785'; g.font = fnt || '11px sans-serif'; g.textAlign = al || 'left'; g.fillText(s, x, y); }
  function labIn(g, s, x, y, col, al, fnt, W) { g.font = fnt || '11px sans-serif'; var w = g.measureText(s).width, a = al || 'left', l = a === 'right' ? x - w : a === 'center' ? x - w / 2 : x; l = Math.max(6, Math.min(l, W - 6 - w)); lab(g, s, l, y, col, 'left', fnt); }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col || '#14213d'; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function dot(g, x, y, col, r) { g.fillStyle = col || '#ff6b0a'; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); }
  function arrow(g, x1, y1, x2, y2, col, wd) { line(g, x1, y1, x2, y2, col, wd || 2); var a = Math.atan2(y2 - y1, x2 - x1), L = 9; g.fillStyle = col || '#14213d'; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - L * Math.cos(a - 0.4), y2 - L * Math.sin(a - 0.4)); g.lineTo(x2 - L * Math.cos(a + 0.4), y2 - L * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function step(span) { var raw = span / 8, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
  /* axes(C, {xmin,xmax,ymin,ymax, xl, yl, pi}) draws a grid with numbered axes and returns {X, Y} to map maths coordinates to pixels. pi: true labels x in multiples of π/2. */
  function axes(C, o) {
    var g = C.g, W = C.w, H = C.h, pl = 34, pr = 12, pt = 12, pb = 22, i, v;
    var X = function (x) { return pl + (x - o.xmin) / (o.xmax - o.xmin) * (W - pl - pr); }, Y = function (y) { return H - pb - (y - o.ymin) / (o.ymax - o.ymin) * (H - pt - pb); };
    var sx = o.pi ? Math.PI / 2 : step(o.xmax - o.xmin), sy = step(o.ymax - o.ymin);
    for (i = Math.ceil(o.xmin / sx - 1e-9); i * sx <= o.xmax + 1e-9; i++) { v = i * sx; line(g, X(v), pt, X(v), H - pb, '#eef1f7', 1); lab(g, o.pi ? (i === 0 ? '0' : (i === 2 ? 'π' : i === -2 ? '−π' : i % 2 === 0 ? (i / 2 + 'π').replace('-', '−') : (i === 1 ? 'π/2' : i === -1 ? '−π/2' : (i + 'π/2').replace('-', '−')))) : fx(v, 4), X(v), H - 7, '#5b6785', 'center', '10px sans-serif'); }
    for (i = Math.ceil(o.ymin / sy - 1e-9); i * sy <= o.ymax + 1e-9; i++) { v = i * sy; line(g, pl, Y(v), W - pr, Y(v), '#eef1f7', 1); lab(g, fx(v, 4), pl - 5, Y(v) + 3, '#5b6785', 'right', '10px sans-serif'); }
    if (o.ymin <= 0 && o.ymax >= 0) line(g, pl, Y(0), W - pr, Y(0), '#14213d', 1.3);
    if (o.xmin <= 0 && o.xmax >= 0) line(g, X(0), pt, X(0), H - pb, '#14213d', 1.3);
    if (o.xl) lab(g, o.xl, W - pr - 2, (o.ymin <= 0 && o.ymax >= 0 ? Y(0) : H - pb) - 5, '#14213d', 'right', 'italic 12px serif');
    if (o.yl) lab(g, o.yl, (o.xmin <= 0 && o.xmax >= 0 ? X(0) : pl) + 6, pt + 10, '#14213d', 'left', 'italic 12px serif');
    return { X: X, Y: Y, o: o, l: pl, r: W - pr, t: pt, b: H - pb };
  }
  /* curve(C, ax, f, colour, width, a, b) plots y = f(x) on [a, b] (default: the whole x-range), lifting the pen at gaps and jumps */
  function curve(C, ax, f, col, wd, a, b) {
    var g = C.g, o = ax.o, x0 = a == null ? o.xmin : Math.max(a, o.xmin), x1 = b == null ? o.xmax : Math.min(b, o.xmax), n = 400, i, pen = false, py = 0, span = o.ymax - o.ymin;
    g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip(); g.strokeStyle = col || '#0e3a8a'; g.lineWidth = wd || 2.2; g.beginPath();
    for (i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = f(x); if (!isFinite(y) || (pen && Math.abs(y - py) > span * 0.8)) { pen = false; py = y; continue; } var yy = Math.max(o.ymin - span, Math.min(o.ymax + span, y)); if (pen) g.lineTo(ax.X(x), ax.Y(yy)); else g.moveTo(ax.X(x), ax.Y(yy)); pen = true; py = y; }
    g.stroke(); g.restore();
  }
  /* shade(C, ax, f, g2, a, b, colour) fills between y = f(x) and y = g2(x) (default 0) for a ≤ x ≤ b */
  function shade(C, ax, f, g2, a, b, col) {
    var g = C.g, n = 160, i, x; g2 = g2 || function () { return 0; }; g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip(); g.fillStyle = col || 'rgba(255,107,10,.25)'; g.beginPath();
    for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; var y = f(x); if (!isFinite(y)) y = 0; if (i) g.lineTo(ax.X(x), ax.Y(y)); else g.moveTo(ax.X(x), ax.Y(y)); }
    for (i = n; i >= 0; i--) { x = a + (b - a) * i / n; var y2 = g2(x); if (!isFinite(y2)) y2 = 0; g.lineTo(ax.X(x), ax.Y(y2)); }
    g.closePath(); g.fill(); g.restore();
  }
  /* drag(id, fn): fn(mx, my) gets the pointer position in CSS pixels inside the canvas while the pointer is down */
  function drag(id, fn) {
    var c = $('#' + id); if (!c || c._m12) return; c._m12 = true; var down = false;
    function at(e) { var r = c.getBoundingClientRect(); fn(e.clientX - r.left, e.clientY - r.top); }
    c.addEventListener('pointerdown', function (e) { down = true; try { c.setPointerCapture(e.pointerId); } catch (x) {} at(e); });
    c.addEventListener('pointermove', function (e) { if (down) at(e); });
    c.addEventListener('pointerup', function () { down = false; }); c.addEventListener('pointercancel', function () { down = false; });
  }
  function frac(n, d) { /* a fraction in lowest terms as TeX, for exact answers */
    if (d === 0) return '\\text{not defined}'; var a = Math.abs(n), b = Math.abs(d), t; while (b) { t = a % b; a = b; b = t; } n /= a; d /= a; if (d < 0) { n = -n; d = -d; }
    return d === 1 ? String(n) : (n < 0 ? '-' : '') + '\\dfrac{' + Math.abs(n) + '}{' + d + '}';
  }
  function matrix(rows, br) { return '\\begin{' + (br || 'b') + 'matrix}' + rows.map(function (r) { return r.join(' & '); }).join(' \\\\ ') + '\\end{' + (br || 'b') + 'matrix}'; }
  function rerender() { var b = $('#simbody'); if (b && SIM[state.sim]) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function update() { if (SIM[state.sim]) SIM[state.sim].update(); }
  window.M12H = { $: $, $$: $$, esc: esc, tex: tex, rich: rich, fx: fx, S: S, pills: pills, slider: slider, num: num, btn: btn, canvas: canvas, ctx2d: ctx2d, lab: lab, labIn: labIn, line: line, dot: dot, arrow: arrow, axes: axes, curve: curve, shade: shade, drag: drag, frac: frac, matrix: matrix, rerender: rerender, update: update };

  /* ---- page ---- */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };
  function jee() { if (!ANA) return null; var ks = Object.keys(ANA.jee || {}); if (!ks.length) return null; var t = { n: 0, e: 0, m: 0, h: 0, jan: 0, apr: 0, pp: [], topics: [], names: ks, tier: ANA.jee[ks[0]].tier };
    ks.forEach(function (k) { var c = ANA.jee[k]; ['n', 'e', 'm', 'h', 'jan', 'apr'].forEach(function (f) { t[f] += c[f] || 0; }); (c.pp || []).forEach(function (v, i) { t.pp[i] = (t.pp[i] || 0) + v; }); t.topics = t.topics.concat(c.topics || []); });
    t.shifts = t.pp.filter(function (v) { return v; }).length; return t; }
  var nf = function () { return D.T.reduce(function (a, t) { return a + t.f.length; }, 0); }, nex = function () { return D.T.reduce(function (a, t) { return a + (t.ex || []).length; }, 0); };

  function renderStart() {
    var ce = jee(), st = D.start;
    $('#kpis').innerHTML = [[D.T.length, 'topics'], [nf(), 'formulas'], [nex(), 'worked examples'], [D.SIMS.length, 'interactive labs'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">' + rich(st.lead) + '</p><ol class="oc-steps">' + st.steps.map(function (x) { return '<li><b>' + rich(x[0]) + '</b> ' + rich(x[1]) + '</li>'; }).join('') + '</ol>' +
      (st.note ? '<p class="oc-note"><b>What is in the syllabus.</b> ' + rich(st.note) + '</p>' : '') +
      '<h3 class="oc-sub">Results to know cold</h3><div class="oc-grid oc-g3">' + st.facts.map(function (x) { return '<div class="oc-card"><div class="oc-big m12-fact">' + tex(x[0]) + '</div><p>' + rich(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">' + rich(st.board[0]) + '</h3><p>' + rich(st.board[1]) + ' See the Past papers tab for the exact questions.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce && ce.n ? ce.n + ' questions in 2026' : 'JEE Main') + '</h3><p>' + (ce && ce.n ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, with ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. ' : '') + rich(st.jee) + '</p></div></div>';
  }
  function table(t) { return '<h3 class="oc-sub">' + rich(t.title) + '</h3><div class="oc-scroll"><table class="oc-tbl"><tr>' + t.head.map(function (h) { return '<th>' + rich(h) + '</th>'; }).join('') + '</tr>' + t.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td>' + (i ? rich(c) : '<b>' + rich(c) + '</b>') + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>' + (t.note ? '<p class="oc-small">' + rich(t.note) + '</p>' : ''); }
  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every result in the chapter on one page, with when to use it. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      D.T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="m12-f">' + tex(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      (D.sheet || []).map(table).join('') + '<div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }
  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = jee(), L = ANA.links, full = ANA.papers.filter(function (p) { return p.full; }), comp = full.map(function (p) { return p.marks; }), lo = comp.length ? Math.min.apply(null, comp) : 0, hi = comp.length ? Math.max.apply(null, comp) : 0;
    var html = '<h2 class="oc-sec">Past papers: where Chapter ' + D.n + ' marks come from</h2><p class="oc-lead">The official CBSE Mathematics (041) sample papers, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE syllabus</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for ' + esc(ANA.unit_name) + ' in the 2025-26 course structure (theory paper of 80). The unit is shared by ' + esc(ANA.unit_chapters) + '.</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + (!comp.length ? '–' : lo === hi ? lo : lo + '–' + hi) + '</div><p>marks from Chapter ' + D.n + ' in each full 80-mark sample paper tagged here, not counting internal-choice alternatives</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + esc(ce.names.join(' + ')) + ' questions of ' + ANA.subj + ' mathematics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts' + (ce.names.length === 1 ? ' (' + esc(ce.tier) + ')' : '') + '</p></div>' : '') +
      (ce && ce.n ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter ' + D.n + ' question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { var a = '<a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a>'; return p.rows.length ? p.rows.map(function (r) { return '<tr><td>' + a + '</td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + rich(r.t) + '</td></tr>'; }).join('') : '<tr><td>' + a + '</td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in this paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Rows marked (or) are the internal-choice alternative and are not counted in the marks per paper. ' + esc(ANA.note || '') + '</p>';
    if (ce && ce.n) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: this chapter across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    } else if (ce) html += '<p class="oc-note">This chapter was not tested in the ' + ANA.shifts + ' JEE Main 2026 shifts analysed here. It still carries board marks.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each mathematics chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign ' + esc(D.title) + ' practice.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div>';
    $('#p-papers').innerHTML = html;
  }
  function renderExam() {
    var x = D.exam, li = function (a, mark) { return a.map(function (t) { return '<li>' + mark + rich(t) + '</li>'; }).join(''); };
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">' + rich(x.lead) + '</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' + li(x.memory, '') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' + li(x.board, '✅ ') + '</ul></div><div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' + li(x.jee, '⚡ ') + '</ul></div></div>' +
      '<h3 class="oc-sub">A study plan for this chapter</h3><div class="oc-grid oc-g2">' + x.plan.map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + rich(w[0]) + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
  }
  function renderTopics() {
    var T = D.T, t = T.filter(function (x) { return x.id === state.topic; })[0] || T[0], k = T.indexOf(t), sims = [t.sim, t.sim2].filter(Boolean).map(function (id) { return D.SIMS.filter(function (s) { return s.id === id; })[0]; }).filter(Boolean);
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x === t) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (k + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + sims.map(function (s) { return '<button type="button" class="oc-btn or" style="margin:12px 8px 0 0;max-width:100%;white-space:normal;text-align:left" data-opensim="' + s.id + '">🧪 Open the lab: ' + rich(s.title) + '</button>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas and results</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="m12-f">' + tex(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      ((t.ex || []).length ? '<h3 class="oc-sub">✍️ Worked examples</h3>' + t.ex.map(function (e, i) { return '<div class="oc-card m12-ex"><span class="oc-chip or">Example ' + (i + 1) + (e.tag ? ' · ' + esc(e.tag) : '') + '</span><p class="m12-q">' + rich(e.q) + '</p><details><summary>Show the solution</summary><ol class="oc-steps">' + e.steps.map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('') + '</ol><p class="m12-ans"><b>Answer: </b>' + rich(e.ans) + '</p></details></div>'; }).join('') : '') +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Board focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (k > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[k - 1].id + '">← Previous topic</button>' : '') + (k < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[k + 1].id + '">Next topic →</button>' : '') + '</div>';
  }
  function renderSims() {
    var cur = D.SIMS.filter(function (s) { return s.id === state.sim; })[0] || D.SIMS[0]; state.sim = cur.id;
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Interactive labs</h2><p class="oc-lead">Predict first, then move the slider and check your prediction against the numbers. The working shown is the method you write in the exam.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      D.SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + rich(s.title) + '</h3><p>' + rich(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + rich(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + rich(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }
  function renderCards() {
    var cards = [];
    D.T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', rich(h[0]), rich(h[1])]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', rich(r[0]), 'Watch out: ' + rich(r[1])]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + rich(f[1]), tex(f[0])]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + x[1] + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + x[2] + '</b></div><div class="oc-face back"><small>Answer</small><span>' + x[3] + '</span></div></div></div>'; }).join('') + '</div>';
  }
  var TABS = ['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'];
  function show(tab, push) {
    state.tab = tab;
    $$('.oc-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); });
    $$('.oc-panel').forEach(function (p) { p.hidden = p.dataset.panel !== tab; });
    ({ topics: renderTopics, formulas: renderFormulas, sims: renderSims, papers: renderPapers, cards: renderCards, exam: renderExam }[tab] || function () {})();
    if (push !== false) { try { history.replaceState(null, '', '#' + tab + (tab === 'topics' ? '-' + state.topic : tab === 'sims' ? '-' + state.sim : '')); } catch (e) {} }
  }
  function toTabs() { var t = $('.oc-tabs'); if (t) t.scrollIntoView({ behavior: 'smooth' }); }

  window.M12start = function (data) {
    D = data; SIM = D.SIM; Object.keys(D.S || {}).forEach(function (k) { S[k] = D.S[k]; });
    state.topic = D.T[0].id; state.sim = D.SIMS[0].id;
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-tab],[data-goto],[data-topic],[data-sim],[data-opensim],[data-pill],[data-act],.oc-flip'); if (!t || !t.closest('#oc')) return; var d = t.dataset;
      if (d.tab) return show(d.tab);
      if (d.goto) { show(d.goto); return toTabs(); }
      if (d.topic) { state.topic = d.topic; show('topics'); return toTabs(); }
      if (d.opensim) { state.sim = d.opensim; show('sims'); return toTabs(); }
      if (d.sim) { state.sim = d.sim; show('sims'); var b = $('#simbox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
      if (d.pill) { S[d.pill] = d.v !== '' && !isNaN(+d.v) ? +d.v : d.v; return rerender(); }
      if (d.act) { var s = SIM[state.sim]; if (s && s.act) s.act(d.act, t); return rerender(); }
    });
    document.addEventListener('input', function (e) {
      var k = e.target.dataset && e.target.dataset.k; if (!k || !e.target.closest('#oc')) return; if (e.target.value === '' || isNaN(+e.target.value)) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = fx(S[k], 3);
      update();
    });
    document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
    window.addEventListener('resize', function () { if (state.tab === 'sims') update(); });
    renderStart();
    var h = (location.hash || '').slice(1).split('-');
    if (h[0] === 'topics' && D.T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
    if (h[0] === 'sims' && D.SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
    show(TABS.indexOf(h[0]) > -1 ? h[0] : 'start', false);
  };
})();
