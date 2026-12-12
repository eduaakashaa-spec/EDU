// Checks the Chemistry Studio (TN Class 12) quick-reference sheets, static/js/tnchemistry12_sheet_<id>.js, against renderInfo() in
// static/js/tnchemistry12_core.js, and the tips and tricks pages, static/js/tnchemistry12_tips_<id>.js, against renderTips(). Each file is loaded
// after static/js/tnchemistry12_figs.js (window.TC12_FIG), as the unit page loads it.
// Usage, from college-predictor/:  node tools/tnchemistry12/check_sheet.js [u1 u2 ...]   (no arguments: every sheet that exists)
//   --svg DIR   also writes every figure to DIR/<id>-<n>.svg, so it can be looked at or rasterised.
// Prints one line per file and exits 1 if any has a problem. tests/test_tnchemistry12_studio.py runs it.
//
// Shape of window.TC12_SHEET (one-page infographic):
//   { id: 'u1', title: 'unit title', sub: 'one line on what the sheet covers',
//     parts: [{ name: 'part heading', panels: [{ name, given: 'optional small note', fig: '<svg ...>' (optional),
//              f: ['formula, law or reaction', ...], pts: ['key point', ...], wide: true (optional, spans the row) }] }],   1 to 3 parts, 6 to 14 panels
//     boxes: [{ kind: 'trick' | 'tip' | 'mistake' | 'key', title, items: ['...', ...] }] }                                   at least 2 boxes, one of them 'mistake'
// Shape of window.TC12_TIPS (poster of shortcuts):
//   { id, title, tagline, about: { text, fig }, example: { text, fig }, remember: ['2 to 5 lines'],
//     tips: [{ icon (one of FIG.ICONS), col (one of FIG.ICOLS, optional), title, how: 'html', fig (optional), ex: ['worked example line', ...] }],   4 to 9 tips
//     types: { title, items: [{ name, note, fig }] } (optional, 1 to 5), checklist: ['Before the exam ...'], motto: 'html' }
// Chemical formulas are plain text with Unicode subscripts and superscripts (H₂SO₄, Fe³⁺). Maths is TeX between dollar signs, with the backslash
// doubled in the JS source; inside $...$ no Unicode superscripts or subscripts and no < or > (use \\lt, \\gt).
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const JS = path.join(__dirname, '..', '..', 'app', 'static', 'js');
const argv = process.argv.slice(2); let svgDir = null;
const si = argv.indexOf('--svg'); if (si >= 0) { svgDir = argv[si + 1]; argv.splice(si, 2); fs.mkdirSync(svgDir, { recursive: true }); }
const ids = argv.length ? argv : Array.from({ length: 15 }, (_, i) => 'u' + (i + 1)).filter(id => fs.existsSync(path.join(JS, 'tnchemistry12_sheet_' + id + '.js')));
const BANNED = [['—', 'em dash'], ['Dubai', 'Dubai'], ['+971', '+971'], ['JEE', 'JEE'], ['CBSE', 'CBSE'], ['NCERT', 'NCERT'], ['SSLC', 'SSLC'], ['undefined', 'the word undefined'], ['Rs.', 'Rs. (use ₹)'], ['<script', 'a script tag']];
const KINDS = ['trick', 'tip', 'mistake', 'key'];
let katex = null;
try { katex = require(process.env.KATEX || 'katex'); } catch (e) { try { katex = require(path.join(__dirname, '..', 'tnphysics12', 'node_modules', 'katex')); } catch (e2) { katex = null; } }
const SUPSUB = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺₀₁₂₃₄₅₆₇₈₉₊₋]/;
function texCheck(str, where, E) {
  if (typeof str !== 'string') { E(where + ': not text'); return; }
  if (!str.trim()) E(where + ': empty');
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(str)) E(where + ': control character (a single backslash before a TeX command?) in ' + JSON.stringify(str.slice(0, 60)));
  if ((str.match(/\$/g) || []).length % 2) { E(where + ': odd number of $ in ' + JSON.stringify(str.slice(0, 80))); return; }
  (str.match(/\$[^$]+\$/g) || []).forEach(m => {
    const t = m.slice(1, -1);
    if (/[<>]/.test(t)) E(where + ': < or > inside maths (use \\lt, \\gt): ' + m.slice(0, 60));
    if (SUPSUB.test(t)) E(where + ': Unicode superscript or subscript inside maths: ' + m.slice(0, 60));
    if (katex) { try { katex.renderToString(t, { throwOnError: true, strict: 'ignore' }); } catch (e) { E(where + ': TeX does not parse: ' + m.slice(0, 70) + ' (' + String(e.message).slice(0, 80) + ')'); } }
  });
}
// a small well-formedness check: every tag closed in order, attributes quoted, no stray < or &
function svgCheck(s, where, E) {
  if (typeof s !== 'string' || !/^<svg[\s>]/.test(s) || !/<\/svg>$/.test(s)) { E(where + ': figure is not one <svg>...</svg>'); return; }
  if (!/viewBox="[\d. -]+"/.test(s)) E(where + ': figure has no viewBox');
  if (!/aria-label="[^"]+"/.test(s)) E(where + ': figure has no aria-label');
  if (/NaN|Infinity/.test(s)) E(where + ': figure has NaN or Infinity in it');
  const stack = [], re = /<(\/?)([a-zA-Z][\w:-]*)((?:\s+[\w:-]+="[^"<]*")*)\s*(\/?)>|<|&(?!amp;|lt;|gt;|quot;|#\d+;)/g; let m;
  while ((m = re.exec(s))) {
    if (!m[2]) { E(where + ': figure has a stray ' + m[0] + ' near ' + JSON.stringify(s.slice(m.index, m.index + 40))); return; }
    if (m[4]) continue;
    if (m[1]) { const top = stack.pop(); if (top !== m[2]) { E(where + ': figure closes <' + m[2] + '> but <' + top + '> is open'); return; } }
    else stack.push(m[2]);
  }
  if (stack.length) E(where + ': figure leaves <' + stack.join('>, <') + '> open');
}
let bad = 0;
const figSrc = fs.readFileSync(path.join(JS, 'tnchemistry12_figs.js'), 'utf8');
for (const id of ids) {
  const file = path.join(JS, 'tnchemistry12_sheet_' + id + '.js'), errs = [], E = m => errs.push(m);
  let S = null, panels = 0, figs = 0, ids2 = [];
  try {
    const src = fs.readFileSync(file, 'utf8');
    for (const [b, n] of BANNED) if (src.includes(b)) E('contains ' + n);
    const lone = src.replace(/\\\\/g, '').match(/\\[a-tv-zA-Z]/); if (lone) E('single backslash before a letter in the source (' + lone[0] + '): write TeX commands with a doubled backslash');
    const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(figSrc, ctx); vm.runInContext(src, ctx, { filename: file }); S = ctx.window.TC12_SHEET;
  } catch (e) { E('does not load: ' + e.message); }
  if (S) {
    if (S.id !== id) E('id is ' + JSON.stringify(S.id) + ', expected ' + id);
    texCheck(S.title, 'title', E); if (S.sub != null) texCheck(S.sub, 'sub', E);
    if (!Array.isArray(S.parts) || S.parts.length < 1 || S.parts.length > 3) E('parts: need 1 to 3');
    (S.parts || []).forEach((pt, i) => {
      const w = 'parts[' + i + ']'; texCheck(pt.name, w + '.name', E);
      if (!Array.isArray(pt.panels) || !pt.panels.length) { E(w + ': no panels'); return; }
      pt.panels.forEach((p, j) => {
        const q = w + '.panels[' + j + ']'; panels++;
        texCheck(p.name, q + '.name', E); if (p.given != null) texCheck(p.given, q + '.given', E);
        if (p.fig != null) { figs++; svgCheck(p.fig, q + '.fig', E); (p.fig.match(/id="([^"]+)"/g) || []).forEach(x => ids2.push(x));
          if (svgDir) fs.writeFileSync(path.join(svgDir, id + '-' + String(panels).padStart(2, '0') + '.svg'), p.fig); }
        if (!(p.f && p.f.length) && !(p.pts && p.pts.length)) E(q + ': no formulas and no points');
        (p.f || []).forEach((x, k) => texCheck(x, q + '.f[' + k + ']', E));
        (p.pts || []).forEach((x, k) => texCheck(x, q + '.pts[' + k + ']', E));
      });
    });
    if (panels < 6 || panels > 14) E(panels + ' panels: aim for 6 to 14');
    if (figs < Math.ceil(panels / 2)) E('only ' + figs + ' of ' + panels + ' panels have a figure');
    if (new Set(ids2).size !== ids2.length) E('two figures share a gradient id');
    if (!Array.isArray(S.boxes) || S.boxes.length < 2) E('boxes: need at least 2 (tricks, shortcuts, mistakes, key points)');
    (S.boxes || []).forEach((b, i) => {
      const w = 'boxes[' + i + ']'; if (KINDS.indexOf(b.kind) < 0) E(w + '.kind must be one of ' + KINDS.join(', '));
      texCheck(b.title, w + '.title', E);
      if (!Array.isArray(b.items) || b.items.length < 2) E(w + ': need at least 2 items'); else b.items.forEach((x, k) => texCheck(x, w + '.items[' + k + ']', E));
    });
    if (!(S.boxes || []).some(b => b.kind === 'mistake')) E('no box of common mistakes');
  }
  if (errs.length) { bad++; console.log('FAIL ' + id + ': ' + errs.length + ' problem(s)'); errs.slice(0, 30).forEach(x => console.log('  - ' + x)); }
  else console.log('ok   ' + id + ': ' + panels + ' panels, ' + figs + ' figures, ' + S.boxes.length + ' boxes' + (katex ? '' : ' (katex not found: maths not parsed)'));
}

// ---- tips and tricks pages
for (const id of ids) {
  const file = path.join(JS, 'tnchemistry12_tips_' + id + '.js'), errs = [], E = m => errs.push(m);
  if (!fs.existsSync(file)) { bad++; console.log('FAIL ' + id + ' tips: no file tnchemistry12_tips_' + id + '.js'); continue; }
  let T = null, figs = 0, n = 0; const gid = [];
  const fig = (f, w) => { figs++; svgCheck(f, w, E); (f.match(/id="([^"]+)"/g) || []).forEach(x => gid.push(x)); if (svgDir) fs.writeFileSync(path.join(svgDir, id + '-tips-' + String(++n).padStart(2, '0') + '.svg'), f); };
  try {
    const src = fs.readFileSync(file, 'utf8');
    for (const [b, nm] of BANNED) if (src.includes(b)) E('contains ' + nm);
    const lone = src.replace(/\\\\/g, '').match(/\\[a-tv-zA-Z]/); if (lone) E('single backslash before a letter in the source (' + lone[0] + ')');
    const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(figSrc, ctx); vm.runInContext(src, ctx, { filename: file }); T = ctx.window.TC12_TIPS;
    if (T) { T._icons = ctx.window.TC12_FIG.ICONS; T._cols = ctx.window.TC12_FIG.ICOLS; }
  } catch (e) { E('does not load: ' + e.message); }
  if (T) {
    if (T.id !== id) E('id is ' + JSON.stringify(T.id) + ', expected ' + id);
    texCheck(T.title, 'title', E); if (T.tagline != null) texCheck(T.tagline, 'tagline', E);
    ['about', 'example'].forEach(k => { if (!T[k]) { E(k + ': missing'); return; } texCheck(T[k].text, k + '.text', E); if (T[k].fig != null) fig(T[k].fig, k + '.fig'); });
    if (!Array.isArray(T.remember) || T.remember.length < 2 || T.remember.length > 5) E('remember: 2 to 5 lines'); else T.remember.forEach((x, k) => texCheck(x, 'remember[' + k + ']', E));
    if (!Array.isArray(T.tips) || T.tips.length < 4 || T.tips.length > 9) E('tips: 4 to 9'); else T.tips.forEach((t, k) => {
      const w = 'tips[' + k + ']'; texCheck(t.title, w + '.title', E); texCheck(t.how, w + '.how', E);
      if (T._icons.indexOf(t.icon) < 0) E(w + '.icon must be one of ' + T._icons.join(', '));
      if (t.col != null && T._cols.indexOf(t.col) < 0) E(w + '.col must be one of ' + T._cols.join(', '));
      if (!Array.isArray(t.ex) || !t.ex.length) E(w + ': needs a worked example (ex)'); else t.ex.forEach((x, j) => texCheck(x, w + '.ex[' + j + ']', E));
      if (t.fig != null) fig(t.fig, w + '.fig');
    });
    if (T.types) { texCheck(T.types.title, 'types.title', E); (T.types.items || []).forEach((x, k) => { texCheck(x.name, 'types.items[' + k + '].name', E); if (x.note != null) texCheck(x.note, 'types.items[' + k + '].note', E); if (x.fig != null) fig(x.fig, 'types.items[' + k + '].fig'); });
      if (!(T.types.items || []).length || T.types.items.length > 5) E('types: 1 to 5 items'); }
    if (T.checklist) T.checklist.forEach((x, k) => texCheck(x, 'checklist[' + k + ']', E));
    if (T.motto != null) texCheck(T.motto, 'motto', E);
    if (figs < 3) E('only ' + figs + ' figures: aim for at least 3');
    if (new Set(gid).size !== gid.length) E('two figures share a gradient id');
  }
  if (errs.length) { bad++; console.log('FAIL ' + id + ' tips: ' + errs.length + ' problem(s)'); errs.slice(0, 30).forEach(x => console.log('  - ' + x)); }
  else console.log('ok   ' + id + ' tips: ' + T.tips.length + ' tips, ' + figs + ' figures');
}
if (!ids.length) { console.log('no sheets found'); bad = 1; }
process.exit(bad ? 1 : 0);
