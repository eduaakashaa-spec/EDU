// Checks the data files of the Answer writing pages, static/js/aw/<studio>.js, against the engine static/js/answer_writing.js.
// Usage, from college-predictor/:  node tools/answer_writing/check.js [studio ...]   (no arguments: every file in static/js/aw)
// Prints one line per file and exits 1 if any has a problem. tests/test_answer_writing.py runs it.
//
// window.AW = {
//   studio: '<the file name>',
//   pattern: { paper, total (number), time, extra (optional), rows: [[part, 'question numbers', 'kind', marks each, marks]] (marks add up to total),
//              choice (optional), source: 'where the pattern was read, with the date', marking: [3 to 7 points on where the step marks are] },
//   questions: [5 to 8 of {
//     ch: 'Chapter n · Title', sec: 'Section C', marks, kind: 'Numerical' | 'Derivation' | ..., q: 'question (HTML)', fig (optional svg),
//     scheme: [['value point', marks], ...]  (adds up to marks, halves allowed),
//     sheets: { poor, medium, good, excellent: { score, lines: [...], why } }   0 <= poor < medium < good < excellent = marks,
//     gap: { concept: 'what separates the four in understanding the idea', question: 'what separates them in reading what was asked' } }],
//   tips: [6 to 10 of { t, d }], common: [5 to 10 of { m, fix }], careless: [5 to 10 of { m, fix }],
//   info: { title (optional), anatomy: [4 to 7], time: [[part, minutes], ...], length: [[marks, how much to write], ...], verbs: [[word, what it wants], 4 to 8],
//           slips: [3 to 6], motto (optional) } }
// A line of an answer sheet is a string (plain handwriting) or { t | fig | box | cut, m (marks for that line, in halves), k, n (examiner's red note) }:
//   t text, fig an <svg> drawn by the student, box a boxed answer, cut struck-out text; k 'ok' tick, 'half' part credit, 'no' cross, 'care' careless slip.
// The marks m on a sheet's lines add up to its score. Each page flags at least 3 careless slips (k 'care') across its sheets.
// Text is HTML with only sub, sup, b, i, u, em, strong, s, small, br, span; no dashes (— or –), no script or on* attributes.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), DIR = path.join(ROOT, 'app', 'static', 'js', 'aw');
const py = fs.readFileSync(path.join(ROOT, 'app', 'services', 'answer_writing.py'), 'utf8');
const KNOWN = new Set(); py.replace(/^\s+'(\w+)': \('main\./gm, (_, k) => { KNOWN.add(k); return _; });
const LV = ['poor', 'medium', 'good', 'excellent'];
const TAGS = new Set(['sub', 'sup', 'b', 'i', 'u', 'em', 'strong', 's', 'small', 'br', 'span']);

function checkFile(file) {
  const errs = [], studio = path.basename(file, '.js'), ctx = { window: {} };
  try { vm.runInNewContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file }); } catch (e) { return ['does not run: ' + e.message]; }
  const A = ctx.window.AW;
  if (!A) return ['does not set window.AW'];
  const E = m => errs.push(m);
  if (A.studio !== studio) E('studio is ' + A.studio + ', file is ' + studio);
  if (!KNOWN.has(studio)) E('studio ' + studio + ' is not in STUDIOS of app/services/answer_writing.py');
  const half = x => typeof x === 'number' && x >= 0 && Math.abs(x * 2 - Math.round(x * 2)) < 1e-9;
  function text(s, where, svgOk) {
    if (typeof s !== 'string' || !s.trim()) { E(where + ': empty'); return; }
    if (/[—–]/.test(s)) E(where + ': has a dash (— or –)');
    if (/<script|\son\w+\s*=|javascript:/i.test(s)) E(where + ': script or event attribute');
    if (svgOk && /^\s*<svg[\s\S]*<\/svg>\s*$/.test(s)) return;
    const stack = [];
    s.replace(/<(\/?)([a-zA-Z]+)[^>]*?(\/?)>/g, (m, close, tag, self) => {
      tag = tag.toLowerCase();
      if (!TAGS.has(tag)) E(where + ': tag <' + tag + '> not allowed');
      else if (tag === 'br' || self) { /* void */ }
      else if (close) { if (stack.pop() !== tag) E(where + ': tags out of order at </' + tag + '>'); }
      else stack.push(tag);
      return m;
    });
    if (stack.length) E(where + ': unclosed <' + stack.join('>, <') + '>');
  }
  const P = A.pattern || {};
  ['paper', 'time', 'source'].forEach(k => text(P[k], 'pattern.' + k));
  if (typeof P.total !== 'number') E('pattern.total is not a number');
  if (!Array.isArray(P.rows) || !P.rows.length) E('pattern.rows missing');
  else {
    const sum = P.rows.reduce((a, r) => a + (+r[4] || 0), 0);
    if (Math.abs(sum - P.total) > 1e-9) E('pattern.rows add up to ' + sum + ', total is ' + P.total);
    P.rows.forEach((r, i) => { if (!Array.isArray(r) || r.length !== 5) E('pattern.rows[' + i + '] is not [part, questions, kind, each, marks]'); });
  }
  if (P.extra) text(P.extra, 'pattern.extra'); if (P.choice) text(P.choice, 'pattern.choice');
  if (!/\d{4}/.test(P.source || '')) E('pattern.source has no year or date');
  if (!Array.isArray(P.marking) || P.marking.length < 3 || P.marking.length > 7) E('pattern.marking: 3 to 7 points');
  (P.marking || []).forEach((x, i) => text(x, 'pattern.marking[' + i + ']'));

  const Q = A.questions || [];
  if (Q.length < 5 || Q.length > 8) E('questions: ' + Q.length + ', want 5 to 8');
  let care = 0;
  Q.forEach((q, i) => {
    const w = 'Q' + (i + 1);
    ['ch', 'sec', 'kind', 'q'].forEach(k => text(q[k], w + '.' + k));
    if (q.fig) text(q.fig, w + '.fig', true);
    if (!half(q.marks) || !q.marks) E(w + ': marks ' + q.marks);
    const ss = (q.scheme || []).reduce((a, r) => { if (!half(r[1]) || !r[1]) E(w + ': scheme mark ' + r[1]); text(r[0], w + '.scheme'); return a + r[1]; }, 0);
    if (Math.abs(ss - q.marks) > 1e-9) E(w + ': scheme adds up to ' + ss + ', marks ' + q.marks);
    let prev = -1;
    LV.forEach(lv => {
      const s = (q.sheets || {})[lv], wl = w + '.' + lv;
      if (!s) { E(wl + ': missing'); return; }
      if (!half(s.score)) E(wl + ': score ' + s.score);
      if (!(s.score > prev)) E(wl + ': score ' + s.score + ' is not above the level before (' + prev + ')');
      prev = s.score;
      text(s.why, wl + '.why');
      if (!Array.isArray(s.lines) || s.lines.length < 2) { E(wl + ': fewer than 2 lines'); return; }
      let got = 0;
      s.lines.forEach((l, j) => {
        const wj = wl + '.lines[' + j + ']';
        if (typeof l === 'string') { text(l, wj); return; }
        if (l.gap) return;
        const keys = ['t', 'fig', 'box', 'cut'].filter(k => l[k] != null);
        if (keys.length !== 1) { E(wj + ': needs exactly one of t, fig, box, cut'); return; }
        text(l[keys[0]], wj, keys[0] === 'fig');
        if (keys[0] === 'fig' && !/^\s*<svg/.test(l.fig)) E(wj + ': fig is not an <svg>');
        if (l.n) text(l.n, wj + '.n');
        if (l.k && !['ok', 'half', 'no', 'care'].includes(l.k)) E(wj + ': k ' + l.k);
        if (l.k === 'care') care++;
        if (l.m != null) { if (!half(l.m)) E(wj + ': m ' + l.m); got += l.m; }
        if (l.k === 'no' && l.m) E(wj + ': a cross with marks');
      });
      if (Math.abs(got - s.score) > 1e-9) E(wl + ': line marks add up to ' + got + ', score ' + s.score);
    });
    const ex = (q.sheets || {}).excellent;
    if (ex && Math.abs(ex.score - q.marks) > 1e-9) E(w + ': excellent scores ' + ex.score + ', not full marks ' + q.marks);
    if (!q.gap) E(w + ': gap missing'); else { text(q.gap.concept, w + '.gap.concept'); text(q.gap.question, w + '.gap.question'); }
  });
  if (care < 3) E('only ' + care + ' careless slips flagged (k: care), want at least 3');
  const n = (a, lo, hi, w) => { if (!Array.isArray(a) || a.length < lo || a.length > hi) E(w + ': ' + (a ? a.length : 0) + ', want ' + lo + ' to ' + hi); };
  n(A.tips, 6, 10, 'tips'); (A.tips || []).forEach((t, i) => { text(t.t, 'tips[' + i + '].t'); text(t.d, 'tips[' + i + '].d'); });
  n(A.common, 5, 10, 'common'); (A.common || []).forEach((t, i) => { text(t.m, 'common[' + i + '].m'); text(t.fix, 'common[' + i + '].fix'); });
  n(A.careless, 5, 10, 'careless'); (A.careless || []).forEach((t, i) => { text(t.m, 'careless[' + i + '].m'); text(t.fix, 'careless[' + i + '].fix'); });
  const I = A.info || {};
  n(I.anatomy, 4, 7, 'info.anatomy'); n(I.verbs, 4, 8, 'info.verbs'); n(I.slips, 3, 6, 'info.slips'); n(I.time, 2, 8, 'info.time'); n(I.length, 2, 6, 'info.length');
  (I.anatomy || []).concat(I.slips || []).forEach((x, i) => text(x, 'info item ' + i));
  (I.verbs || []).concat(I.time || [], I.length || []).forEach((r, i) => { text(String(r[0]), 'info row ' + i); text(String(r[1]), 'info row ' + i); });
  if (I.title) text(I.title, 'info.title'); if (I.motto) text(I.motto, 'info.motto');
  return errs;
}

const args = process.argv.slice(2);
const files = (args.length ? args.map(a => path.join(DIR, a.replace(/\.js$/, '') + '.js')) : (fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => f.endsWith('.js')).map(f => path.join(DIR, f)) : []));
let bad = 0;
files.forEach(f => {
  if (!fs.existsSync(f)) { console.log(path.basename(f) + ': missing'); bad++; return; }
  const e = checkFile(f);
  if (e.length) { bad++; console.log(path.basename(f) + ': ' + e.length + ' problem(s)\n  ' + e.slice(0, 40).join('\n  ')); } else console.log(path.basename(f) + ': ok');
});
if (!files.length) console.log('no data files');
process.exit(bad ? 1 : 0);
