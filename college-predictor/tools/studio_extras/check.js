// Checks the data files of the studio add-on tabs (Quick sheet, Tips and tricks, Infographic), static/js/sx/<studio>_<id>.js, against the
// shared engine static/js/studio_extras.js. Each file is loaded after static/js/studio_figs.js (window.SX_FIG), as the chapter page loads it,
// and must set window.SX = { studio, id, sheet, tips, map } with exactly the parts that STUDIOS in app/services/studio_extras.py gives the studio.
// Usage, from college-predictor/:  node tools/studio_extras/check.js [studio or studio_id ...]   (no arguments: every file in static/js/sx)
//   --svg DIR   also writes every figure to DIR/<studio>_<id>-<part>-<n>.svg, so it can be looked at or rasterised.
// Prints one line per file and exits 1 if any has a problem. tests/test_studio_extras.py runs it.
//
// sheet (one-page quick reference), the same shape as the TN Chemistry 12 sheets:
//   { title, sub (optional), lead (optional), parts: [{ name, panels: [{ name, given (optional), fig (optional svg), f: [formulas], pts: [points], wide }] }],
//     boxes: [{ kind: 'trick' | 'tip' | 'mistake' | 'key', title, items: [...] }] }       1 to 3 parts, 6 to 14 panels, half with a figure, a 'mistake' box
// tips (poster of shortcuts), the same shape as the TN Chemistry 12 tips:
//   { title, tagline, about: { text, fig }, example: { text, fig }, remember: [2 to 5], tips: [4 to 9 of { icon, col, title, how, fig, ex: [...] }],
//     types: { title, items: [1 to 5 of { name, note, fig }] } (optional), checklist: [...], motto }                       at least 3 figures
// map (Infographic: a concept map of the chapter):
//   { title, theme: 'the concept theme in a few words', big: 'the big idea in one or two sentences',
//     hub: { name (optional), fig: svg, f: [1 to 4 core formulas or facts] },
//     nodes: [4 to 8 of { name, fig (optional svg), key: 'the formula or fact', note: 'one line' }],      at least half with a figure
//     links: [[i, j, 'how node i leads to node j'], ...] (2 to 8, node indices from 0),
//     flow: { title, steps: [3 to 6] }, numbers: [[value, meaning], ...] (optional, up to 6), connect: { before: [...], after: [...] } (optional) }
// Plain text may use Unicode sub/superscripts (H₂SO₄, x²). Class 7 (maths7, science7) uses no TeX at all: those pages load no KaTeX. Elsewhere maths is TeX between dollar signs, with the backslash doubled in the JS source;
// inside $...$ no Unicode superscripts or subscripts and no < or > (use \\lt, \\gt).
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), JS = path.join(ROOT, 'app', 'static', 'js'), DIR = path.join(JS, 'sx');
const argv = process.argv.slice(2); let svgDir = null;
const si = argv.indexOf('--svg'); if (si >= 0) { svgDir = argv[si + 1]; argv.splice(si, 2); fs.mkdirSync(svgDir, { recursive: true }); }

// the studios and their parts, read from the Python service so the two never disagree
const py = fs.readFileSync(path.join(ROOT, 'app', 'services', 'studio_extras.py'), 'utf8'), STUDIOS = {};
py.replace(/^\s+'(\w+)': \(\(([^)]*)\)/gm, (_, k, parts) => { STUDIOS[k] = (parts.match(/'(\w+)'/g) || []).map(x => x.slice(1, -1)); return _; });

let files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => /\.js$/.test(f)).sort() : [];
if (argv.length) files = files.filter(f => argv.some(a => f === a + '.js' || f.startsWith(a + '_')));
const BANNED = [['—', 'em dash'], ['Dubai', 'Dubai'], ['+971', '+971'], ['undefined', 'the word undefined'], ['Rs.', 'Rs. (use ₹)'], ['<script', 'a script tag'], ['NaN', 'NaN']];
const TN_BANNED = [['CBSE', 'CBSE'], ['NCERT', 'NCERT']];
const KINDS = ['trick', 'tip', 'mistake', 'key'];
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
  // outside maths and outside tags, a stray < or & would break the HTML
  const plain = str.replace(/\$[^$]+\$/g, '').replace(/<\/?(b|i|em|strong|br|u|small|span)( class="[\w -]+")?\s*\/?>/g, '');
  if (/<|&(?!amp;|lt;|gt;|nbsp;|#\d+;)/.test(plain)) E(where + ': a raw < or & outside maths (write &lt; or &amp;, or put it in $...$): ' + JSON.stringify(str.slice(0, 70)));
}
function svgCheck(s, where, E) {
  if (typeof s !== 'string' || !/^<svg[\s>]/.test(s) || !/<\/svg>$/.test(s)) { E(where + ': figure is not one <svg>...</svg>'); return; }
  if (!/viewBox="[\d. -]+"/.test(s)) E(where + ': figure has no viewBox');
  if (!/aria-label="[^"]+"/.test(s)) E(where + ': figure has no aria-label');
  if (/NaN|Infinity|undefined/.test(s)) E(where + ': figure has NaN, Infinity or undefined in it');
  const stack = [], re = /<(\/?)([a-zA-Z][\w:-]*)((?:\s+[\w:-]+="[^"<]*")*)\s*(\/?)>|<|&(?!amp;|lt;|gt;|quot;|#\d+;)/g; let m;
  while ((m = re.exec(s))) {
    if (!m[2]) { E(where + ': figure has a stray ' + m[0] + ' near ' + JSON.stringify(s.slice(m.index, m.index + 40))); return; }
    if (m[4]) continue;
    if (m[1]) { const top = stack.pop(); if (top !== m[2]) { E(where + ': figure closes <' + m[2] + '> but <' + top + '> is open'); return; } }
    else stack.push(m[2]);
  }
  if (stack.length) E(where + ': figure leaves <' + stack.join('>, <') + '> open');
}
const figSrc = fs.readFileSync(path.join(JS, 'studio_figs.js'), 'utf8');
let bad = 0;
for (const f of files) {
  const m = f.match(/^([a-z0-9]+)_(.+)\.js$/), errs = [], E = x => errs.push(x), stats = [];
  const studio = m && m[1], cid = m && m[2], file = path.join(DIR, f);
  let S = null, FIG = null, n = 0; const gids = [];
  const fig = (s, w, part) => { svgCheck(s, w, E); (s.match(/\sid="([^"]+)"/g) || []).forEach(x => gids.push(x)); if (svgDir) fs.writeFileSync(path.join(svgDir, f.replace('.js', '') + '-' + part + '-' + String(++n).padStart(2, '0') + '.svg'), s); };
  if (!m || !STUDIOS[studio]) E('file name is not <studio>_<id>.js for a studio in services/studio_extras.py');
  try {
    const src = fs.readFileSync(file, 'utf8');
    for (const [b, nm] of BANNED.concat(/^tn/.test(studio || '') ? TN_BANNED : [])) if (src.includes(b)) E('contains ' + nm);
    if (/^(maths7|science7)$/.test(studio || '') && /\$/.test(src)) E('contains $: the Class 7 pages load no KaTeX, so write maths as plain text with Unicode (x², ÷, ×, √)');
    const lone = src.replace(/\\\\/g, '').match(/\\[a-tv-zA-Z]/); if (lone) E('single backslash before a letter in the source (' + lone[0] + '): write TeX commands with a doubled backslash');
    const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(figSrc, ctx); vm.runInContext(src, ctx, { filename: file });
    S = ctx.window.SX; FIG = ctx.window.SX_FIG;
  } catch (e) { E('does not load: ' + e.message); }
  if (S && m && STUDIOS[studio]) {
    if (S.studio !== studio || S.id !== cid) E('studio and id are ' + JSON.stringify([S.studio, S.id]) + ', expected ' + JSON.stringify([studio, cid]));
    const want = STUDIOS[studio], have = { info: 'sheet', tips: 'tips', map: 'map' };
    Object.keys(have).forEach(k => { const on = want.indexOf(k) >= 0, got = !!S[have[k]]; if (on && !got) E('missing ' + have[k]); if (!on && got) E(have[k] + ' is not drawn for this studio: leave it out'); });
    // ---- sheet
    const Q = S.sheet;
    if (Q) {
      let panels = 0, figs = 0;
      texCheck(Q.title, 'sheet.title', E); if (Q.sub != null) texCheck(Q.sub, 'sheet.sub', E); if (Q.lead != null) texCheck(Q.lead, 'sheet.lead', E);
      if (!Array.isArray(Q.parts) || Q.parts.length < 1 || Q.parts.length > 3) E('sheet.parts: need 1 to 3');
      (Q.parts || []).forEach((pt, i) => {
        const w = 'sheet.parts[' + i + ']'; texCheck(pt.name, w + '.name', E);
        if (!Array.isArray(pt.panels) || !pt.panels.length) { E(w + ': no panels'); return; }
        pt.panels.forEach((p, j) => {
          const q = w + '.panels[' + j + ']'; panels++;
          texCheck(p.name, q + '.name', E); if (p.given != null) texCheck(p.given, q + '.given', E);
          if (p.fig != null) { figs++; fig(p.fig, q + '.fig', 'sheet'); }
          if (!(p.f && p.f.length) && !(p.pts && p.pts.length)) E(q + ': no formulas and no points');
          (p.f || []).forEach((x, k) => texCheck(x, q + '.f[' + k + ']', E));
          (p.pts || []).forEach((x, k) => texCheck(x, q + '.pts[' + k + ']', E));
        });
      });
      if (panels < 6 || panels > 14) E('sheet: ' + panels + ' panels, aim for 6 to 14');
      if (figs < Math.ceil(panels / 2)) E('sheet: only ' + figs + ' of ' + panels + ' panels have a figure');
      if (!Array.isArray(Q.boxes) || Q.boxes.length < 2) E('sheet.boxes: need at least 2');
      (Q.boxes || []).forEach((b, i) => {
        const w = 'sheet.boxes[' + i + ']'; if (KINDS.indexOf(b.kind) < 0) E(w + '.kind must be one of ' + KINDS.join(', '));
        texCheck(b.title, w + '.title', E);
        if (!Array.isArray(b.items) || b.items.length < 2) E(w + ': need at least 2 items'); else b.items.forEach((x, k) => texCheck(x, w + '.items[' + k + ']', E));
      });
      if (!(Q.boxes || []).some(b => b.kind === 'mistake')) E('sheet: no box of common mistakes');
      stats.push('sheet ' + panels + ' panels/' + figs + ' figs');
    }
    // ---- tips
    const T = S.tips;
    if (T) {
      let figs = 0; const tf = (s, w) => { figs++; fig(s, w, 'tips'); };
      texCheck(T.title, 'tips.title', E); if (T.tagline != null) texCheck(T.tagline, 'tips.tagline', E);
      ['about', 'example'].forEach(k => { if (!T[k]) { E('tips.' + k + ': missing'); return; } texCheck(T[k].text, 'tips.' + k + '.text', E); if (T[k].fig != null) tf(T[k].fig, 'tips.' + k + '.fig'); });
      if (!Array.isArray(T.remember) || T.remember.length < 2 || T.remember.length > 5) E('tips.remember: 2 to 5 lines'); else T.remember.forEach((x, k) => texCheck(x, 'tips.remember[' + k + ']', E));
      if (!Array.isArray(T.tips) || T.tips.length < 4 || T.tips.length > 9) E('tips.tips: 4 to 9'); else T.tips.forEach((t, k) => {
        const w = 'tips.tips[' + k + ']'; texCheck(t.title, w + '.title', E); texCheck(t.how, w + '.how', E);
        if (FIG.ICONS.indexOf(t.icon) < 0) E(w + '.icon must be one of ' + FIG.ICONS.join(', '));
        if (t.col != null && FIG.ICOLS.indexOf(t.col) < 0) E(w + '.col must be one of ' + FIG.ICOLS.join(', '));
        if (!Array.isArray(t.ex) || !t.ex.length) E(w + ': needs a worked example (ex)'); else t.ex.forEach((x, j) => texCheck(x, w + '.ex[' + j + ']', E));
        if (t.fig != null) tf(t.fig, w + '.fig');
      });
      if (T.types) {
        texCheck(T.types.title, 'tips.types.title', E);
        (T.types.items || []).forEach((x, k) => { texCheck(x.name, 'tips.types.items[' + k + '].name', E); if (x.note != null) texCheck(x.note, 'tips.types.items[' + k + '].note', E); if (x.fig != null) tf(x.fig, 'tips.types.items[' + k + '].fig'); });
        if (!(T.types.items || []).length || T.types.items.length > 5) E('tips.types: 1 to 5 items');
      }
      if (T.checklist) T.checklist.forEach((x, k) => texCheck(x, 'tips.checklist[' + k + ']', E));
      if (T.motto != null) texCheck(T.motto, 'tips.motto', E);
      if (figs < 3) E('tips: only ' + figs + ' figures, aim for at least 3');
      stats.push('tips ' + (T.tips || []).length + ' tips/' + figs + ' figs');
    }
    // ---- map
    const M = S.map;
    if (M) {
      let figs = 0; const mf = (s, w) => { figs++; fig(s, w, 'map'); };
      texCheck(M.title, 'map.title', E); texCheck(M.theme, 'map.theme', E); texCheck(M.big, 'map.big', E);
      if (typeof M.theme === 'string' && M.theme.replace(/\$[^$]*\$/g, 'x').split(/\s+/).length > 8) E('map.theme: keep the concept theme to a few words');
      if (!M.hub) E('map.hub: missing'); else {
        if (M.hub.name != null) texCheck(M.hub.name, 'map.hub.name', E);
        if (M.hub.fig == null) E('map.hub: needs a figure'); else mf(M.hub.fig, 'map.hub.fig');
        if (!Array.isArray(M.hub.f) || M.hub.f.length < 1 || M.hub.f.length > 4) E('map.hub.f: 1 to 4 lines'); else M.hub.f.forEach((x, k) => texCheck(x, 'map.hub.f[' + k + ']', E));
      }
      const N = M.nodes || [];
      if (N.length < 4 || N.length > 8) E('map.nodes: 4 to 8');
      let nf = 0;
      N.forEach((nd, k) => {
        const w = 'map.nodes[' + k + ']'; texCheck(nd.name, w + '.name', E); texCheck(nd.key, w + '.key', E); if (nd.note != null) texCheck(nd.note, w + '.note', E);
        if (nd.fig != null) { nf++; mf(nd.fig, w + '.fig'); }
      });
      if (nf < Math.ceil(N.length / 2)) E('map: only ' + nf + ' of ' + N.length + ' nodes have a figure');
      if (!Array.isArray(M.links) || M.links.length < 2 || M.links.length > 8) E('map.links: 2 to 8');
      (M.links || []).forEach((l, k) => {
        if (!Array.isArray(l) || l.length !== 3 || !(l[0] >= 0 && l[0] < N.length) || !(l[1] >= 0 && l[1] < N.length) || l[0] === l[1] || (l[0] | 0) !== l[0] || (l[1] | 0) !== l[1]) E('map.links[' + k + ']: needs [i, j, label] with two different node numbers from 0 to ' + (N.length - 1));
        else texCheck(l[2], 'map.links[' + k + '][2]', E);
      });
      if (!M.flow) E('map.flow: missing'); else {
        texCheck(M.flow.title, 'map.flow.title', E);
        if (!Array.isArray(M.flow.steps) || M.flow.steps.length < 3 || M.flow.steps.length > 6) E('map.flow.steps: 3 to 6'); else M.flow.steps.forEach((x, k) => texCheck(x, 'map.flow.steps[' + k + ']', E));
      }
      if (M.numbers != null) { if (!Array.isArray(M.numbers) || M.numbers.length > 6) E('map.numbers: up to 6'); else M.numbers.forEach((x, k) => { if (!Array.isArray(x) || x.length !== 2) E('map.numbers[' + k + ']: [value, meaning]'); else { texCheck(x[0], 'map.numbers[' + k + '][0]', E); texCheck(x[1], 'map.numbers[' + k + '][1]', E); } }); }
      if (M.connect != null) ['before', 'after'].forEach(k => (M.connect[k] || []).forEach((x, j) => texCheck(x, 'map.connect.' + k + '[' + j + ']', E)));
      stats.push('map ' + N.length + ' nodes/' + figs + ' figs');
    }
    if (new Set(gids).size !== gids.length) E('two figures share an id (gradient or marker): build a figure afresh for each place it is used, so a hidden copy never holds the only gradient');
  }
  if (errs.length) { bad++; console.log('FAIL ' + f + ': ' + errs.length + ' problem(s)'); errs.slice(0, 40).forEach(x => console.log('  - ' + x)); }
  else console.log('ok   ' + f + ': ' + stats.join(', ') + (katex ? '' : ' (katex not found: maths not parsed)'));
}
if (!files.length) { console.log('no data files found'); bad = 1; }
process.exit(bad ? 1 : 0);
