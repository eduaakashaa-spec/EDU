// Checks Maths Studio (Class 10) chapter data files against the contract in static/js/maths10_core.js.
// Usage, from college-predictor/:  node tools/maths10/check_chapter.js [ch1 ch2 ...]   (no arguments: every file that exists)
// Prints one line per chapter and exits 1 if any chapter has a problem. tests/test_maths10_studio.py runs it.
// Maths checks: every $...$ is closed, holds no HTML tag, no Unicode superscript and no control character (a single backslash
// such as '\frac' in the source turns into a form feed: TeX needs the backslash doubled), and, when the katex package can be
// loaded (npm install katex, or KATEX=/path/to/katex), every piece of maths parses. Calculator labs are run for 60 seeds each.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const JS = path.join(__dirname, '..', '..', 'app', 'static', 'js');
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Array.from({ length: 14 }, (_, i) => 'ch' + (i + 1)).filter(id => fs.existsSync(path.join(JS, 'maths10_' + id + '.js')));
const BANNED = [['—', 'em dash'], ['Dubai', 'Dubai'], ['+971', '+971'], ['JEE', 'JEE'], ['undefined', 'the word undefined'], ['Rs.', 'Rs. (use ₹)']];
let katex = null;
try { katex = require(process.env.KATEX || 'katex'); } catch (e) { try { katex = require(path.join(__dirname, 'node_modules', 'katex')); } catch (e2) { katex = null; } }
const SUPSUB = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺₀₁₂₃₄₅₆₇₈₉₊₋]/;
function texCheck(str, where, E) {
  if (typeof str !== 'string') return;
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
function walkStrings(o, where, E, depth) {
  if (depth > 8 || o == null) return;
  if (typeof o === 'string') { if (!/^\s*<svg/.test(o)) texCheck(o, where, E); return; }
  if (Array.isArray(o)) { o.forEach((x, i) => walkStrings(x, where, E, depth + 1)); return; }
  if (typeof o === 'object') Object.keys(o).forEach(k => walkStrings(o[k], where + (where ? '.' : '') + k, E, depth + 1));
}
function rng(seed) {
  let s = seed >>> 0 || 1; const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  return { rnd: r, int: (a, b) => a + Math.floor(r() * (b - a + 1)), pick: a => a[Math.floor(r() * a.length)], real: (a, b, d) => { const p = Math.pow(10, d || 1); return Math.round((a + r() * (b - a)) * p) / p; } };
}
let bad = 0;
for (const id of ids) {
  const file = path.join(JS, 'maths10_' + id + '.js'), errs = [], E = m => errs.push(m);
  let D;
  try { const src = fs.readFileSync(file, 'utf8'); for (const [b, n] of BANNED) if (src.includes(b)) E('contains ' + n); const lone = src.replace(/\\\\/g, '').match(/\\[a-tv-zA-Z]/); if (lone) E('single backslash before a letter in the source (' + lone[0] + '): write TeX commands with a doubled backslash'); const ctx = { window: {} }; vm.runInNewContext(src, ctx, { filename: file }); D = ctx.window.MA10; } catch (e) { E('does not load: ' + e.message); }
  if (D) {
    const req = (c, m) => { if (!c) E(m); };
    req(D.id === id, 'id is ' + D.id + ', expected ' + id);
    req(typeof D.lead === 'string' && D.lead.length > 80, 'lead missing or short');
    req(Array.isArray(D.path) && D.path.length >= 4 && D.path.every(p => p.length === 2), 'path needs 4+ [title, text] steps');
    req(Array.isArray(D.cold) && D.cold.length === 6 && D.cold.every(p => p.length === 2), 'cold needs exactly 6 [result, what it says]');
    walkStrings(D, '', E, 0);
    const T = D.topics || [], tids = new Set(T.map(t => t.id)), lids = new Set((D.labs || []).map(l => l.id));
    req(T.length >= 4, 'needs 4+ topics');
    req(tids.size === T.length, 'duplicate topic ids');
    T.forEach(t => {
      const w = 'topic ' + t.id + ': ';
      ['id', 'icon', 'name', 'idea', 'board'].forEach(k => req(typeof t[k] === 'string' && t[k].length, w + k + ' missing'));
      ['f', 'ex', 'rules', 'hooks', 'mist', 'ask'].forEach(k => req(Array.isArray(t[k]), w + k + ' must be an array'));
      req((t.f || []).length >= 3, w + 'needs 3+ facts');
      req((t.ex || []).length >= 1, w + 'needs a worked example');
      req((t.rules || []).length >= 1, w + 'needs a thumb rule');
      req((t.hooks || []).length >= 1, w + 'needs a memory hook');
      req((t.mist || []).length >= 2, w + 'needs 2+ mistakes');
      [['f', 2], ['ex', 2], ['rules', 2], ['hooks', 2]].forEach(([k, n]) => (t[k] || []).forEach(x => req(Array.isArray(x) && x.length === n && x.every(y => typeof y === 'string' && y.length), w + k + ' items must be ' + n + ' strings')));
      if (t.lab) req(lids.has(t.lab), w + 'lab ' + t.lab + ' does not exist');
      if (t.fig) req(/^\s*<svg[\s\S]*<\/svg>\s*$/.test(t.fig) && /viewBox=/.test(t.fig), w + 'fig must be one <svg> with a viewBox');
    });
    req(T.some(t => t.fig), 'needs at least one diagram (fig)');
    req(Array.isArray(D.sheet) && D.sheet.length >= 2 && D.sheet.every(s => s.h && Array.isArray(s.rows) && s.rows.length && s.rows.every(r => Array.isArray(r) && r.length >= 2) && (!s.head || s.rows.every(r => r.length === s.head.length))), 'sheet needs 2+ sections of rows');
    const L = D.labs || [];
    req(L.length >= 4, 'needs 4+ labs');
    req(new Set(L.map(l => l.id)).size === L.length, 'duplicate lab ids');
    L.forEach(l => {
      const w = 'lab ' + l.id + ': ';
      ['id', 'icon', 'title', 'desc'].forEach(k => req(typeof l[k] === 'string' && l[k].length, w + k + ' missing'));
      if (l.type === 'sort') {
        req(Array.isArray(l.cats) && l.cats.length >= 2 && l.cats.length <= 5, w + 'sort needs 2 to 5 cats');
        req(Array.isArray(l.items) && l.items.length >= 6, w + 'sort needs 6+ items');
        (l.items || []).forEach(it => req(it.length === 3 && Number.isInteger(it[1]) && it[1] >= 0 && it[1] < l.cats.length && it[2].length > 10, w + 'bad item ' + JSON.stringify(it[0])));
      } else if (l.type === 'calc') {
        req(Array.isArray(l.gens) && l.gens.length >= 1, w + 'calc needs gens');
        (l.gens || []).forEach(g => { for (let s = 1; s <= 60; s++) { let q; try { q = g.gen(rng(s * 7919)); } catch (e) { E(w + g.name + ' throws: ' + e.message); break; } if (!q || typeof q.q !== 'string' || !isFinite(q.ans) || typeof q.steps !== 'string' || /NaN|undefined|Infinity/.test(q.q + q.steps)) { E(w + g.name + ' gave a bad question for seed ' + s); break; } const n0 = errs.length; texCheck(q.q, w + g.name + ' q', E); texCheck(q.steps, w + g.name + ' steps', E); if (errs.length > n0) break; } });
      } else if (l.type === 'order') {
        req(Array.isArray(l.items) && l.items.length >= 4, w + 'order needs 4+ items');
      } else if (l.type === 'custom') {
        req(typeof l.html === 'function', w + 'custom needs html()');
      } else E(w + 'unknown type ' + l.type);
    });
    req(T.some(t => t.lab), 'no topic opens a lab');
    const Q = D.quiz || [];
    req(Q.length >= 20, 'needs 20+ practice questions (has ' + Q.length + ')');
    const kinds = { MCQ: 0, AR: 0, CASE: 0 };
    Q.forEach((q, i) => {
      const w = 'Q' + (i + 1) + ': '; kinds[q.t] = (kinds[q.t] || 0) + 1;
      req(['MCQ', 'AR', 'CASE'].includes(q.t), w + 'bad type');
      req(Number.isInteger(q.a) && q.a >= 0 && q.a <= 3, w + 'answer must be 0 to 3');
      req(typeof q.why === 'string' && q.why.length > 20, w + 'why missing');
      req(!q.topic || tids.has(q.topic), w + 'unknown topic ' + q.topic);
      if (q.t === 'AR') req(q.as && q.re && (!q.o || q.o.length === 4), w + 'AR needs as and re');
      else req(q.q && Array.isArray(q.o) && q.o.length === 4 && new Set(q.o).size === 4, w + 'needs q and 4 different options');
      if (q.t === 'CASE') req(q.passage && q.passage.length > 60, w + 'CASE needs a passage');
      req(q.lv == null || q.lv === 'S', w + 'lv must be S or left out');
    });
    req(kinds.AR >= 3, 'needs 3+ assertion-reason questions');
    req(kinds.CASE >= 2, 'needs 2+ case-based questions');
    req(Q.some(q => q.lv === 'S') && Q.filter(q => q.lv !== 'S').length >= 12, 'needs some Standard-level (lv: S) questions and 12+ for both papers');
    const dist = [0, 0, 0, 0]; Q.forEach(q => dist[q.a]++);
    if (Q.length >= 20 && Math.max.apply(null, dist.slice()) > Q.length * 0.45) E('answers lean too much on one letter: ' + dist.join('/'));
    req(Array.isArray(D.cards) && D.cards.length >= 12 && D.cards.every(c => c.length === 2), 'needs 12+ cards');
    const X = D.exam || {};
    req(X.intro && (X.steps || []).length >= 4 && (X.present || []).length >= 3 && (X.traps || []).length >= 3 && (X.plan || []).length === 4, 'exam needs intro, 4+ steps, 3+ present, 3+ traps, 4 plan items');
  }
  if (errs.length) { bad++; console.log('FAIL ' + id + '\n  ' + errs.slice(0, 25).join('\n  ')); } else console.log('ok   ' + id + (katex ? '' : ' (TeX not parsed: katex not found)') + ': ' + D.topics.length + ' topics, ' + D.labs.length + ' labs, ' + D.quiz.length + ' questions, ' + D.cards.length + ' cards');
}
process.exit(bad ? 1 : 0);
