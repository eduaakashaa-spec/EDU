// Checks the Thinking lab data files, static/js/think/<studio>_<id>.js, against the engine static/js/studio_think.js.
// Each file must set window.TK = { studio, id, model, critical, worked, stuck, checks } for a studio listed in app/services/studio_extras.py.
// Usage, from college-predictor/:  node tools/studio_think/check.js [studio or studio_id ...]   (no arguments: every file in static/js/think)
// Prints one line per file and exits 1 if any has a problem. tests/test_studio_think.py runs it.
//
// model:    { name, idea, steps: [3 to 6 of { k, ask, tip }], cues: [3 to 8 of [when the question says, think of this first]] }
// critical: [6 to 10 of { type, q, hint, answer }], type one of why, whatif, predict, flaw, compare, real; at least 4 different types
// worked:   [2 to 4 of { title, level, q, hard, steps: [3 to 8 of { move, think, write (optional) }], answer, carry }]
//           move one of Read, Picture, Recall, Plan, Idea, Reason, Do, Check; each problem starts by reading or picturing and ends with Check
// stuck:    [4 to 8 of { move, how, eg, fig, cap }], at least 4 with a picture
// life:     { examples: [2 to 4 of { title, q, life, solve, fig, cap }] }: a chapter question linked to everyday life, then solved        checks: [2 to 6 sentences]
// fig (optional on model, each critical question, each worked problem and each worked step) is a small inline SVG with a viewBox and no
// size, using only the shapes, attributes and classes listed in FIG_TAGS, FIG_ATTRS and FIG_CLASSES below (colours come from the classes in
// studio_think.css); cap is its caption, plain words. At most 4 figures on one worked problem's steps.
// Text rules are the same as the other add-on tabs (tools/studio_extras/check.js): maths is TeX between dollar signs with the backslash
// doubled in the JS source, no < or > and no Unicode super/subscripts inside $...$, no raw < or & outside maths. Class 7 pages load no KaTeX,
// so maths7 and science7 files use no $ at all. TN studios do not mention CBSE or NCERT.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), DIR = path.join(ROOT, 'app', 'static', 'js', 'think');
const argv = process.argv.slice(2);
const py = fs.readFileSync(path.join(ROOT, 'app', 'services', 'studio_extras.py'), 'utf8'), STUDIOS = {};
py.replace(/^\s+'(\w+)': \(\(([^)]*)\)/gm, (_, k) => { STUDIOS[k] = 1; return _; });

let files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => /\.js$/.test(f)).sort() : [];
if (argv.length) files = files.filter(f => argv.some(a => f === a + '.js' || f.startsWith(a + '_')));
const BANNED = [['—', 'em dash'], ['Dubai', 'Dubai'], ['+971', '+971'], ['undefined', 'the word undefined'], ['Rs.', 'Rs. (use ₹)'], ['<script', 'a script tag'], ['NaN', 'NaN'], ['TODO', 'TODO'], ['lorem', 'placeholder text']];
const TN_BANNED = [['CBSE', 'CBSE'], ['NCERT', 'NCERT']];
const TYPES = ['why', 'whatif', 'predict', 'flaw', 'compare', 'real'];
const MOVES = ['read', 'picture', 'recall', 'plan', 'idea', 'reason', 'do', 'check'];
const FIG_TAGS = ['svg', 'g', 'path', 'line', 'circle', 'ellipse', 'rect', 'polygon', 'polyline', 'text', 'tspan'];
const FIG_ATTRS = ['viewBox', 'class', 'd', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'width', 'height', 'points', 'transform',
  'marker-end', 'marker-start', 'text-anchor', 'dx', 'dy'];
const FIG_CLASSES = ['k', 'k1', 'a', 'g', 'r', 'm', 'd', 'dd', 'w3', 'w4', 'w5', 'fs', 'fn', 'fo', 'fg', 'fw', 'pos', 'neg', 'dot', 'ink',
  't', 'ts', 'to', 'tn', 'tg', 'tr', 'tw'];
function figCheck(o, where, E, studio) {
  if (!o || o.fig == null) { if (o && o.cap != null) E(where + ': cap without fig'); return 0; }
  const s = o.fig;
  if (typeof s !== 'string' || !/^<svg viewBox="0 0 \d+ \d+">[\s\S]*<\/svg>$/.test(s)) { E(where + '.fig: must be <svg viewBox="0 0 W H">...</svg> with no size'); return 1; }
  const stack = [];
  s.replace(/<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>/g, (m, close, tag, attrs, self) => {
    if (FIG_TAGS.indexOf(tag) < 0) E(where + '.fig: tag <' + tag + '> not allowed');
    if (close) { if (stack.pop() !== tag) E(where + '.fig: </' + tag + '> does not close the open tag'); return m; }
    attrs.replace(/([\w:-]+)\s*=\s*"([^"]*)"/g, (_, a, v) => {
      if (FIG_ATTRS.indexOf(a) < 0) E(where + '.fig: attribute ' + a + ' not allowed (use a class for colours and widths)');
      if (a === 'class') v.split(/\s+/).forEach(c => { if (FIG_CLASSES.indexOf(c) < 0) E(where + '.fig: class ' + c + ' not in studio_think.css'); });
      if (/^marker-/.test(a) && !/^url\(#(ar|ao|ag|am)\)$/.test(v)) E(where + '.fig: marker must be url(#ar), url(#ao), url(#ag) or url(#am)');
      return _;
    });
    if (/[a-zA-Z-]+\s*=\s*'/.test(attrs) || /\son\w+/i.test(attrs)) E(where + '.fig: attributes need double quotes, and no event handlers');
    if (!self) stack.push(tag);
    return m;
  });
  if (stack.length) E(where + '.fig: unclosed <' + stack.join('>, <') + '>');
  if (/[<>&]/.test(s.replace(/<[^>]*>/g, '').replace(/&(amp|lt|gt);/g, ''))) E(where + '.fig: raw <, > or & in the text');
  if (/\$/.test(s)) E(where + '.fig: no $ maths inside a figure (SVG text is plain Unicode)');
  if (o.cap != null) { texCheck(o.cap, where + '.cap', E); if (/^(maths7|science7)$/.test(studio || '') && /\$/.test(o.cap)) E(where + '.cap: no $ on Class 7 pages'); }
  return 1;
}
let katex = null;
for (const k of [process.env.KATEX, 'katex', '/home/claude/tools/node_modules/katex', path.join(ROOT, 'tools', 'tnphysics12', 'node_modules', 'katex')]) {
  if (!k) continue; try { katex = require(k); break; } catch (e) { /* next */ }
}
const SUPSUB = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺₀₁₂₃₄₅₆₇₈₉₊₋]/;
function texCheck(str, where, E) {
  if (typeof str !== 'string') { E(where + ': not text'); return; }
  if (!str.trim()) E(where + ': empty');
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(str)) E(where + ': control character (a single backslash before a TeX command?) in ' + JSON.stringify(str.slice(0, 60)));
  if ((str.replace(/\\\$/g, '').match(/\$/g) || []).length % 2) { E(where + ': odd number of $ in ' + JSON.stringify(str.slice(0, 80))); return; }
  (str.match(/\$[^$]+\$/g) || []).forEach(m => {
    const t = m.slice(1, -1);
    if (/[<>]/.test(t)) E(where + ': < or > inside maths (use \\lt, \\gt): ' + m.slice(0, 60));
    if (SUPSUB.test(t)) E(where + ': Unicode superscript or subscript inside maths: ' + m.slice(0, 60));
    if (katex) { try { katex.renderToString(t, { throwOnError: true, strict: 'ignore' }); } catch (e) { E(where + ': TeX does not parse: ' + m.slice(0, 70) + ' (' + String(e.message).slice(0, 80) + ')'); } }
  });
  const plain = str.replace(/\$[^$]+\$/g, '').replace(/<\/?(b|i|em|strong|br|u|small|sub|sup|span)( class="[\w -]+")?\s*\/?>/g, '');
  if (/<|&(?!amp;|lt;|gt;|nbsp;|#\d+;)/.test(plain)) E(where + ': a raw < or & outside maths (write &lt; or &amp;, or put it in $...$): ' + JSON.stringify(str.slice(0, 70)));
}
function count(a, lo, hi, where, E) {
  if (!Array.isArray(a)) { E(where + ': missing'); return []; }
  if (a.length < lo || a.length > hi) E(where + ': ' + a.length + ' items, need ' + lo + ' to ' + hi);
  return a;
}
let bad = 0;
for (const f of files) {
  const m = f.match(/^([a-z0-9]+)_(.+)\.js$/), errs = [], E = x => errs.push(x);
  const studio = m && m[1], cid = m && m[2];
  let T = null;
  if (!m || !STUDIOS[studio]) E('file name is not <studio>_<id>.js for a studio in services/studio_extras.py');
  try {
    const src = fs.readFileSync(path.join(DIR, f), 'utf8');
    for (const [b, nm] of BANNED.concat(/^tn/.test(studio || '') ? TN_BANNED : [])) if (src.includes(b)) E('contains ' + nm);
    if (/^(maths7|science7)$/.test(studio || '') && /\$/.test(src)) E('contains $: the Class 7 pages load no KaTeX, so write maths as plain text with Unicode (x², ÷, ×, √)');
    const lone = src.replace(/\\\\/g, '').match(/\\[a-tv-zA-Z]/); if (lone) E('single backslash before a letter in the source (' + lone[0] + '): write TeX commands with a doubled backslash');
    const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(src, ctx, { filename: f });
    T = ctx.window.TK;
    if (!T) E('does not set window.TK');
  } catch (e) { E('does not load: ' + e.message); }
  if (T) {
    if (T.studio !== studio || T.id !== cid) E('studio and id are ' + JSON.stringify([T.studio, T.id]) + ', expected ' + JSON.stringify([studio, cid]));
    const M = T.model || {};
    texCheck(M.name, 'model.name', E); texCheck(M.idea, 'model.idea', E); figCheck(M, 'model', E, studio);
    count(M.steps, 3, 6, 'model.steps', E).forEach((s, i) => { ['k', 'ask', 'tip'].forEach(k => texCheck(s[k], 'model.steps[' + i + '].' + k, E)); });
    count(M.cues, 3, 8, 'model.cues', E).forEach((c, i) => { if (!Array.isArray(c) || c.length !== 2) E('model.cues[' + i + ']: need [when, think]'); else c.forEach((x, k) => texCheck(x, 'model.cues[' + i + '][' + k + ']', E)); });
    const C = count(T.critical, 6, 10, 'critical', E), seen = {};
    C.forEach((q, i) => {
      const w = 'critical[' + i + ']';
      if (TYPES.indexOf(q.type) < 0) E(w + '.type must be one of ' + TYPES.join(', ')); else seen[q.type] = 1;
      ['q', 'hint', 'answer'].forEach(k => texCheck(q[k], w + '.' + k, E)); figCheck(q, w, E, studio);
      if (q.answer && q.hint && q.answer.trim() === q.hint.trim()) E(w + ': hint and answer are the same');
    });
    if (Object.keys(seen).length < 4) E('critical: only ' + Object.keys(seen).length + ' kinds of question, use at least 4 (' + TYPES.join(', ') + ')');
    count(T.worked, 2, 4, 'worked', E).forEach((x, i) => {
      const w = 'worked[' + i + ']';
      ['title', 'level', 'q', 'hard', 'answer', 'carry'].forEach(k => texCheck(x[k], w + '.' + k, E)); figCheck(x, w, E, studio);
      const st = count(x.steps, 3, 8, w + '.steps', E); let nf = 0;
      st.forEach((s, j) => {
        const v = w + '.steps[' + j + ']';
        if (MOVES.indexOf(String(s.move || '').toLowerCase()) < 0) E(v + '.move must be one of ' + MOVES.join(', '));
        texCheck(s.think, v + '.think', E); if (s.write != null) texCheck(s.write, v + '.write', E); nf += figCheck(s, v, E, studio);
      });
      if (nf > 4) E(w + ': ' + nf + ' figures on the steps, keep it to 4 at most');
      if (st.length && ['read', 'picture', 'recall'].indexOf(String(st[0].move).toLowerCase()) < 0) E(w + ': start with Read, Picture or Recall');
      if (st.length && String(st[st.length - 1].move).toLowerCase() !== 'check') E(w + ': end with a Check step');
    });
    let sf = 0;
    count(T.stuck, 4, 8, 'stuck', E).forEach((s, i) => { ['move', 'how', 'eg'].forEach(k => texCheck(s[k], 'stuck[' + i + '].' + k, E)); sf += figCheck(s, 'stuck[' + i + ']', E, studio); });
    if (T.stuck && sf < 4) E('stuck: ' + sf + ' moves have a picture, give at least 4 of them one');
    count((T.life || {}).examples, 2, 4, 'life.examples', E).forEach((x, i) => {
      const w = 'life.examples[' + i + ']';
      ['title', 'q', 'life', 'solve'].forEach(k => texCheck(x[k], w + '.' + k, E)); figCheck(x, w, E, studio);
    });
    count(T.checks, 2, 6, 'checks', E).forEach((c, i) => texCheck(c, 'checks[' + i + ']', E));
  }
  if (errs.length) { bad++; console.log('FAIL ' + f); errs.slice(0, 25).forEach(x => console.log('   ' + x)); }
  else {
    const nfig = (JSON.stringify(T).match(/"fig":/g) || []).length;
    console.log('ok   ' + f + '  (' + T.critical.length + ' critical, ' + T.worked.length + ' worked, ' + T.stuck.length + ' stuck moves, ' + nfig + ' figures' + (katex ? '' : ', TeX not parsed: katex not found') + ')');
  }
}
if (!files.length) console.log('no Thinking lab files');
process.exit(bad ? 1 : 0);
