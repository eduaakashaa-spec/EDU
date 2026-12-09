/* Content maps for the Physics, Chemistry (with Organic), Science (Class 7) and Maths (Class 7) studios.
   Reads the topic and lab lists out of the chapter scripts in app/static/js and writes app/data/studio_map.json.
   Run after changing a chapter's topics or labs:
     node tools/studio_map/build_map.js          (write)
     node tools/studio_map/build_map.js --check  (exit 1 if the file is stale)
   The Class 12 Maths map has its own builder: tools/maths12/build_map.js. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), JS = path.join(ROOT, 'app', 'static', 'js'), OUT = path.join(ROOT, 'app', 'data', 'studio_map.json');
const read = function (f) { return fs.readFileSync(path.join(JS, f), 'utf8'); };
const count = function (n) { return fs.readdirSync(JS).filter(function (f) { return new RegExp('^' + n + '_ch\\d+\\.js$').test(f); }).length; };

// the text of `var NAME = [ ... ]` in a script, found by matching brackets (strings and comments skipped)
function arrayText(src, name) {
  const m = new RegExp('var ' + name + ' = \\[').exec(src);
  if (!m) return null;
  let i = m.index + m[0].length - 1, depth = 0, q = null;
  for (; i < src.length; i++) {
    const c = src[i];
    if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '/' && src[i + 1] === '/') { i = src.indexOf('\n', i); if (i < 0) break; continue; }
    if (c === '/' && src[i + 1] === '*') { i = src.indexOf('*/', i) + 1; continue; }
    if (c === '[') depth++;
    else if (c === ']' && --depth === 0) return src.slice(m.index + m[0].length - 1, i + 1);
  }
  return null;
}
// evaluate an array literal; names it mentions that are not defined (pictures, helpers) become empty values
function evalArray(text) {
  const stub = new Proxy(function () {}, { get: function (t, k) { return k === Symbol.toPrimitive ? function () { return ''; } : stub; }, apply: function () { return ''; } });
  const scope = new Proxy({}, { has: function () { return true; }, get: function (t, k) { return k === Symbol.unscopables ? undefined : (k in globalThis ? globalThis[k] : stub); } });
  return new Function('scope', 'with (scope) { return ' + text + '; }')(scope);
}
const EXTRA = /\s*\([^)]*(?:JEE|enrichment|beyond|CBSE|NCERT|Chapter \d|elementary facts)[^)]*\)|JEE \/ enrichment, beyond CBSE 2025-26:?|^JEE extras:?/i;
function clean(s) {
  let t = String(s).replace(/<[^>]+>/g, '').replace(EXTRA, '').replace(/\s+/g, ' ').trim().replace(/^[:,]\s*/, '');
  return t.charAt(0).toUpperCase() + t.slice(1);
}
const isExtra = function (s) { return /JEE|enrichment|beyond CBSE/i.test(String(s)); };
const len = function (a) { return Array.isArray(a) ? a.length : 0; };

// Class 12 Physics and Chemistry: `var T = [...]` (topics) and `var SIMS = [...]` (simulations) inside each chapter script
function board(prefix) {
  const out = {};
  for (let n = 1; n <= count(prefix); n++) {
    const src = read(prefix + '_ch' + n + '.js'), T = evalArray(arrayText(src, 'T')), S = evalArray(arrayText(src, 'SIMS'));
    if (!len(T) || !len(S)) throw new Error(prefix + '_ch' + n + '.js: no topics or simulations found');
    out['ch' + n] = {
      topics: T.map(function (t) { return { id: t.id, name: clean(t.name), icon: t.icon || '', extra: isExtra(t.name), formulas: len(t.f), rules: len(t.rules) }; }),
      labs: S.map(function (s) { return { id: s.id, name: clean(s.title), icon: s.icon || '', extra: isExtra(s.title) }; })
    };
  }
  return out;
}
// Organic Chemistry Study Guide: one entry of T per chapter (the first is the Class 11 foundation); simulations carry the unit they belong to
function organic() {
  const src = read('organic_guide.js'), T = evalArray(arrayText(src, 'CH')), S = evalArray(arrayText(src, 'SIMS')), out = {};
  T.forEach(function (t) {
    const unit = String(t.unit || '');
    out[t.id] = {
      name: t.name, icon: t.icon || '', unit: unit, marks: t.marks || 0,
      topics: (t.rules || []).map(function (r, i) { return { id: t.id, name: clean(r[0]), icon: '', extra: false }; }),
      named: len(t.named), rules: len(t.rules), hooks: len(t.hooks),
      labs: S.filter(function (s) { return s.ch === unit; }).map(function (s) { return { id: s.id, name: clean(s.title), icon: s.icon || '', extra: false }; })
    };
  });
  return out;
}
// Class 7 Science and Maths: each chapter script sets window.SCI7 = { topics, pics, labs, quiz, cards, words }
function class7(prefix) {
  const out = {};
  for (let n = 1; n <= count(prefix); n++) {
    const win = {}, doc = { addEventListener: function () {}, getElementById: function () { return null; }, querySelector: function () { return null; }, querySelectorAll: function () { return []; } };
    new Function('window', 'document', read(prefix + '_ch' + n + '.js'))(win, doc);
    const D = win.SCI7;
    if (!D || !len(D.topics)) throw new Error(prefix + '_ch' + n + '.js: no topics found');
    out['ch' + n] = {
      topics: D.topics.map(function (t) { return { id: t.id, name: clean(t.name), icon: t.icon || '', extra: false, examples: len(t.ex) }; }),
      labs: (D.labs || []).map(function (s) { return { id: s.id, name: clean(s.title), icon: s.icon || '', extra: false }; }),
      pics: len(D.pics), quiz: len(D.quiz), cards: len(D.cards), words: len(D.words)
    };
  }
  return out;
}
const out = { physics: board('physics'), chemistry: board('chemistry'), organic: organic(), science7: class7('science7'), maths7: class7('maths7') };
const text = JSON.stringify(out, null, 1) + '\n';
if (process.argv.indexOf('--check') >= 0) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : '';
  if (cur !== text) { console.error('studio_map.json is stale: run node tools/studio_map/build_map.js'); process.exit(1); }
  console.log('studio_map.json is up to date');
} else {
  fs.writeFileSync(OUT, text);
  Object.keys(out).forEach(function (k) { console.log(k, Object.keys(out[k]).map(function (c) { return c + ':' + out[k][c].topics.length + '/' + out[k][c].labs.length; }).join(' ')); });
}
