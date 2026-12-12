// Checks Science Studio (TN Class 10) quick-reference sheet files, static/js/tnscience10_sheet_<id>.js, against the contract at the top of
// static/js/tnscience10_sheet.js. Usage, from college-predictor/:  node tools/tnscience10/check_sheet.js [u1 u2 ...]   (no arguments: every
// sheet that exists). Prints one line per sheet and exits 1 if any sheet has a problem. tests/test_tnscience10_studio.py runs it.
// Checks: the shape and counts; every $...$ closed, without HTML, Unicode super/subscripts or control characters, and parsing in KaTeX
// when the katex package can be loaded (KATEX=/path/to/katex); every figure is one <svg> with a viewBox, its tags balance, it has no
// script, event handler or outside link, it uses only the shared gradients, filter and arrowheads of templates/tnscience10_sheet.html or
// its own ids that start with the unit id (e.g. 'u4-g1'), and every number in its coordinates lies inside the viewBox (labels drawn off the
// edge would be cut off); banned words.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const JS = path.join(__dirname, '..', '..', 'app', 'static', 'js');
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Array.from({ length: 23 }, (_, i) => 'u' + (i + 1)).filter(id => fs.existsSync(path.join(JS, 'tnscience10_sheet_' + id + '.js')));
const BANNED = [['—', 'em dash'], ['Dubai', 'Dubai'], ['+971', '+971'], ['JEE', 'JEE'], ['CBSE', 'CBSE'], ['NCERT', 'NCERT'], ['undefined', 'the word undefined'], ['Rs.', 'Rs. (use ₹)'], ['NaN', 'NaN']];
const SHARED = new Set(['tsg-face', 'tsg-side', 'tsg-top', 'tsg-cyl', 'tsg-ball', 'tsg-ball-or', 'tsg-ball-gr', 'tsg-ball-red', 'tsg-ball-grey', 'tsg-metal', 'tsg-copper',
  'tsg-water', 'tsg-glass', 'tsg-leaf', 'tsg-flesh', 'tsg-paper', 'tsg-shadow', 'tsa-navy', 'tsa-or', 'tsa-red', 'tsa-green',
  'tsa-navy-s', 'tsa-or-s', 'tsa-red-s', 'tsa-green-s']);
let katex = null;
try { katex = require(process.env.KATEX || 'katex'); } catch (e) { try { katex = require(path.join(__dirname, '..', 'maths10', 'node_modules', 'katex')); } catch (e2) { katex = null; } }
const SUPSUB = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺₀₁₂₃₄₅₆₇₈₉₊₋]/;
function texCheck(str, where, E) {
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(str)) E(where + ': control character (a single backslash before a TeX command?) in ' + JSON.stringify(str.slice(0, 60)));
  const n = (str.match(/\$/g) || []).length;
  if (n % 2) { E(where + ': odd number of $ in ' + JSON.stringify(str.slice(0, 80))); return; }
  (str.match(/\$[^$]+\$/g) || []).forEach(m => {
    const t = m.slice(1, -1);
    if (/[<>]/.test(t)) E(where + ': < or > inside maths (use \\lt, \\gt): ' + m.slice(0, 60));
    if (SUPSUB.test(t)) E(where + ': Unicode superscript or subscript inside maths: ' + m.slice(0, 60));
    if (katex) { try { katex.renderToString(t, { throwOnError: true, strict: 'ignore' }); } catch (e) { E(where + ': TeX does not parse: ' + m.slice(0, 70) + ' (' + String(e.message).slice(0, 80) + ')'); } }
  });
}
const VOID = new Set(['path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'stop', 'use', 'feDropShadow', 'image']);
function svgCheck(svg, id, where, E) {
  if (!/^\s*<svg[^>]*viewBox="[^"]+"[\s\S]*<\/svg>\s*$/.test(svg)) { E(where + ': fig must be one <svg> with a viewBox'); return; }
  if ((svg.match(/<svg\b/g) || []).length !== 1) E(where + ': more than one <svg>');
  if (/<script|\son[a-z]+=|href=|xlink:|<foreignObject|<image/i.test(svg)) E(where + ': script, event handler, link, image or foreignObject in a figure');
  if (/marker-start="url\(#tsa-(navy|or|red|green)\)"/.test(svg)) E(where + ': marker-start needs the start arrowheads, url(#tsa-navy-s) and so on');
  if (/\$/.test(svg)) E(where + ': $ inside a figure (maths is not typeset inside drawings: write V = IR as plain text)');
  const vb = svg.match(/viewBox="\s*([-\d.]+)[ ,]+([-\d.]+)[ ,]+([-\d.]+)[ ,]+([-\d.]+)\s*"/);
  if (!vb) { E(where + ': viewBox needs four numbers'); return; }
  const [x0, y0, w, h] = vb.slice(1).map(Number);
  if (w > 420 || h > 260 || w < 120 || h < 60) E(where + ': viewBox ' + w + ' × ' + h + ' is outside 120 to 420 wide and 60 to 260 high');
  // tags balance
  const stack = []; let m; const re = /<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g;
  while ((m = re.exec(svg))) {
    const [, close, tag, , self] = m;
    if (self || (!close && VOID.has(tag) && /\/\s*$/.test(m[3]))) continue;
    if (close) { const top = stack.pop(); if (top !== tag) { E(where + ': tag </' + tag + '> closes <' + top + '>'); return; } } else stack.push(tag);
  }
  if (stack.length) E(where + ': unclosed <' + stack.join('>, <') + '>');
  // ids and references
  const own = new Set((svg.match(/\sid="([^"]+)"/g) || []).map(s => s.slice(5, -1)));
  own.forEach(x => { if (!x.startsWith(id + '-')) E(where + ': own id "' + x + '" must start with ' + id + '-'); });
  (svg.match(/url\(#([^)]+)\)/g) || []).map(s => s.slice(5, -1)).forEach(r => { if (!SHARED.has(r) && !own.has(r)) E(where + ': url(#' + r + ') is not a shared or own id'); });
  // text inside the viewBox: each label's width is estimated from its length and font size (inherited from <g> or <svg>), so a label that
  // runs off the edge is caught (the figure would cut it off)
  const tre = /<(\/?)(svg|g|text)\b([^>]*)>([^<]*)/g, st = [{ fs: 12, an: 'start', fw: 400 }]; let t;
  while ((t = tre.exec(svg))) {
    const [, close, tag, attrs, body] = t;
    if (close) { if (tag !== 'text') st.pop(); continue; }
    const cur = Object.assign({}, st[st.length - 1]);
    const a = k => (attrs.match(new RegExp('\\s' + k + '="([^"]+)"')) || [])[1];
    if (a('font-size')) cur.fs = parseFloat(a('font-size'));
    if (a('text-anchor')) cur.an = a('text-anchor');
    if (a('font-weight')) cur.fw = parseFloat(a('font-weight')) || (a('font-weight') === 'bold' ? 700 : 400);
    if (tag !== 'text') { if (!/\/\s*$/.test(attrs)) st.push(cur); continue; }
    const x = a('x'), y = a('y'); if (x == null || y == null) continue;
    const txt = body.replace(/&[a-z]+;|&#\d+;/g, 'x').trim(); if (!txt) continue;
    const wdt = [...txt].length * cur.fs * (cur.fw >= 600 ? 0.6 : 0.55) * (a('letter-spacing') ? 1.25 : 1);
    const L = cur.an === 'middle' ? +x - wdt / 2 : cur.an === 'end' ? +x - wdt : +x, R = L + wdt;
    if (L < x0 - 2 || R > x0 + w + 2) E(where + ': label "' + txt.slice(0, 30) + '" runs off the ' + (L < x0 - 2 ? 'left' : 'right') + ' edge (about ' + Math.round(L) + ' to ' + Math.round(R) + ', viewBox ' + x0 + ' to ' + (x0 + w) + ')');
    if (+y - cur.fs * 0.8 < y0 - 1 || +y + cur.fs * 0.25 > y0 + h + 1) E(where + ': label "' + txt.slice(0, 30) + '" runs off the top or bottom edge');
  }
  // text content: no HTML entities other than the basic five, no empty labels
  (svg.match(/<text\b[^>]*>([^<]*)<\/text>/g) || []).forEach(t => { const s = t.replace(/<[^>]+>/g, ''); if (/&(?!amp;|lt;|gt;|quot;|#\d+;)/.test(s)) E(where + ': raw & in a label'); });
}
function strings(o, where, E, depth) {
  if (depth > 8 || o == null) return;
  if (typeof o === 'string') { if (!/^\s*<svg/.test(o)) texCheck(o, where, E); return; }
  if (Array.isArray(o)) { o.forEach((x, i) => strings(x, where + '[' + i + ']', E, depth + 1)); return; }
  if (typeof o === 'object') Object.keys(o).forEach(k => strings(o[k], where + '.' + k, E, depth + 1));
}
let bad = 0;
ids.forEach(id => {
  const file = path.join(JS, 'tnscience10_sheet_' + id + '.js');
  const errs = [], E = s => errs.push(s);
  if (!fs.existsSync(file)) { console.log(id + ': no file'); bad++; return; }
  const src = fs.readFileSync(file, 'utf8');
  BANNED.forEach(([w, name]) => { if (src.includes(w)) E('contains ' + name); });
  if (!src.startsWith('/* Science Studio (TN Class 10), Unit ')) E('first line must be the standard comment');
  const ctx = { window: {} }; vm.createContext(ctx);
  try { vm.runInContext(src, ctx, { filename: file }); } catch (e) { console.log(id + ': does not run: ' + e.message); bad++; return; }
  const D = ctx.window.TS10S;
  if (!D) { console.log(id + ': window.TS10S not set'); bad++; return; }
  const req = (c, msg) => { if (!c) E(msg); };
  req(D.id === id, 'id must be ' + id);
  req(typeof D.sub === 'string' && D.sub.length > 30, 'sub: one line on what the sheet covers');
  req(Array.isArray(D.parts) && D.parts.length >= 2 && D.parts.length <= 4, 'parts: 2 to 4');
  let panels = 0, figs = 0;
  (D.parts || []).forEach((P, i) => {
    const w = 'parts[' + i + ']';
    req(typeof P.h === 'string' && /^Part [A-D]: /.test(P.h), w + '.h must start "Part A: " (B, C, D)');
    req(P.h && P.h.startsWith('Part ' + 'ABCD'[i] + ':'), w + '.h: parts go A, B, C, D in order');
    req(Array.isArray(P.panels) && P.panels.length >= 2, w + ': at least 2 panels');
    (P.panels || []).forEach((p, j) => {
      const pw = w + '.panels[' + j + ']'; panels++;
      req(typeof p.t === 'string' && p.t.length > 2 && p.t.length <= 48, pw + '.t: a short title (3 to 48 characters)');
      req((p.box && p.box.length) || (p.pts && p.pts.length) || (p.rows && p.rows.length), pw + ': needs box, pts or rows');
      if (p.box) req(Array.isArray(p.box) && p.box.length <= 6, pw + '.box: at most 6 lines');
      if (p.pts) req(Array.isArray(p.pts) && p.pts.length <= 5, pw + '.pts: at most 5 points');
      if (p.rows) { req(Array.isArray(p.rows) && p.rows.length <= 8, pw + '.rows: at most 8'); const n = p.head ? p.head.length : (p.rows[0] || []).length; p.rows.forEach((r, k) => req(r.length === n, pw + '.rows[' + k + ']: ' + r.length + ' cells, expected ' + n)); }
      if (p.fig) { figs++; svgCheck(p.fig, id, pw + '.fig', E); }
      Object.keys(p).forEach(k => req(['t', 'given', 'fig', 'cap', 'box', 'pts', 'head', 'rows', 'wide'].includes(k), pw + ': unknown key ' + k));
    });
  });
  req(panels >= 10 && panels <= 20, 'panels: ' + panels + ' (want 10 to 20)');
  req(figs >= 8, 'figures: ' + figs + ' (want 8 or more)');
  req(Array.isArray(D.tricks) && D.tricks.length >= 2 && D.tricks.length <= 6, 'tricks: 2 to 6');
  req(Array.isArray(D.tips) && D.tips.length >= 3 && D.tips.length <= 6, 'tips: 3 to 6');
  req(Array.isArray(D.mist) && D.mist.length >= 3 && D.mist.length <= 6, 'mist: 3 to 6');
  Object.keys(D).forEach(k => req(['id', 'sub', 'parts', 'tricks', 'tips', 'mist'].includes(k), 'unknown key ' + k));
  strings(D, id, E, 0);
  if (errs.length) { bad++; console.log(id + ': ' + errs.length + ' problem(s)\n  ' + errs.slice(0, 25).join('\n  ')); }
  else console.log(id + ': ok (' + panels + ' panels, ' + figs + ' figures' + (katex ? ', maths parsed' : '') + ')');
});
process.exit(bad ? 1 : 0);
