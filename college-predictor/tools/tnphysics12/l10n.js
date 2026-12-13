// Tamil version helper for Physics Studio (TN Class 12).
//   node l10n.js extract <file.js> <strings.json>        list every string literal a reader may see, with its context
//   node l10n.js inject  <file.js> <ta.json> <out.js>     write a copy of file.js with each listed string replaced by its Tamil
// ta.json maps the string number (i) to the Tamil text, written as the plain value (one backslash before a TeX command, real quotes).
// A string left out of ta.json, or given as null, stays as it is. Needs acorn (npm i acorn).
'use strict';
const fs = require('fs');
const acorn = require(process.env.ACORN || 'acorn');
const [cmd, file, a, b] = process.argv.slice(2);
const src = fs.readFileSync(file, 'utf8');
const SKIP_KEYS = new Set(['id', 't', 'type', 'kind', 'col', 'c', 'color', 'icon', 'fs', 'k', 'cls', 'href', 'url', 'slug', 'tab', 'goto', 'lab']);

function literals() {
  const out = [];
  const ast = acorn.parse(src, { ecmaVersion: 2020, sourceType: 'script', locations: false });
  (function walk(n, parent, key) {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'Literal' && typeof n.value === 'string') out.push({ n, parent, key });
    if (n.type === 'TemplateLiteral') n.quasis.forEach(q => out.push({ n: q, parent: n, key, tpl: true }));
    for (const k of Object.keys(n)) {
      if (k === 'type' || k === 'start' || k === 'end') continue;
      const v = n[k];
      if (Array.isArray(v)) v.forEach(x => walk(x, n, k)); else if (v && typeof v.type === 'string') walk(v, n, k);
    }
  })(ast, null, null);
  return out;
}
function visibleWords(s) {
  if (s === 'use strict') return false;
  const t = s.replace(/\$[^$]*\$/g, ' ').replace(/<[^>]*>/g, ' ').replace(/<[a-zA-Z\/][^>]*$/, ' ').replace(/^[^<]*?>/, m => /["=]/.test(m) ? ' ' : m)
    .replace(/[\w-]+="[^"]*"?/g, ' ').replace(/[\w-]+=$/, ' ').replace(/&[a-z]+;/g, ' ');
  return /[A-Za-z]{3,}/.test(t);
}
function propKey(parent, node) {
  if (parent && parent.type === 'Property' && parent.value === node) return parent.key.name || parent.key.value;
  return null;
}
function callee(parent) {
  if (parent && parent.type === 'CallExpression') { const c = parent.callee; return c.name || (c.property && c.property.name) || null; }
  return null;
}
if (cmd === 'extract') {
  const list = [];
  literals().forEach((L, i) => {
    const value = L.tpl ? L.n.value.cooked : L.n.value;
    if (!visibleWords(value)) return;
    const key = propKey(L.parent, L.n);
    if (key && SKIP_KEYS.has(key)) return;
    if (L.parent && L.parent.type === 'Property' && L.parent.key === L.n) return; // object keys
    if (/^[\w$.#\-\[\]=:"' ()>,*]+$/.test(value) && !/ [a-z]{3,} /.test(' ' + value + ' ') && /[#\[\]=]|^[.a-z][\w-]*$/.test(value)) return; // selectors and class names
    const ctx = src.slice(Math.max(0, L.n.start - 50), L.n.start).replace(/\s+/g, ' ');
    list.push({ i, key: key || undefined, call: callee(L.parent) || undefined, ctx, text: value });
  });
  fs.writeFileSync(a, JSON.stringify(list, null, 1));
  console.log(list.length + ' strings to ' + a);
} else if (cmd === 'inject') {
  const ta = JSON.parse(fs.readFileSync(a, 'utf8'));
  const lits = literals();
  const edits = [];
  for (const [k, v] of Object.entries(ta)) {
    if (v == null) continue;
    const L = lits[+k]; if (!L) throw new Error('no string ' + k);
    if (typeof v !== 'string') throw new Error('string ' + k + ' is not text');
    if (L.tpl) { edits.push([L.n.start, L.n.end, v.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')]); continue; }
    const q = src[L.n.start];
    const esc = v.replace(/\\/g, '\\\\').replace(new RegExp(q, 'g'), '\\' + q).replace(/\n/g, '\\n').replace(/\r/g, '');
    edits.push([L.n.start, L.n.end, q + esc + q]);
  }
  edits.sort((x, y) => y[0] - x[0]);
  let out = src; for (const [s, e, r] of edits) out = out.slice(0, s) + r + out.slice(e);
  fs.writeFileSync(b, out);
  console.log(edits.length + ' strings replaced, written ' + b);
} else { console.error('usage: extract|inject'); process.exit(2); }
