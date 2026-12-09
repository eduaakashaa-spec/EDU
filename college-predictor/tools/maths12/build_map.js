/* Maths Studio (Class 12) content map: reads the topic and lab lists out of app/static/js/maths12_ch*.js
   and writes app/data/maths12_map.json. Run after changing a chapter's topics or labs:
     node tools/maths12/build_map.js          (write)
     node tools/maths12/build_map.js --check  (exit 1 if the file is stale) */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), JS = path.join(ROOT, 'app', 'static', 'js'), OUT = path.join(ROOT, 'app', 'data', 'maths12_map.json');
const SUP = { '2': '²', '3': '³', 'n': 'ⁿ' };
function plain(s) {                       // topic names are short; turn the few TeX pieces into text
  return String(s).replace(/\$([^$]*)\$/g, function (_, t) {
    return t.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)').replace(/\^\{?([23n])\}?/g, function (_, d) { return SUP[d]; })
      .replace(/\\pm/g, '±').replace(/\\le/g, '≤').replace(/\\ge/g, '≥').replace(/\\times/g, '×').replace(/\\[,;! ]/g, ' ').replace(/[{}\\]/g, '').replace(/\s+/g, ' ').trim();
  });
}
const JEE = /\s*\((?:JEE|Enrichment)[^)]*\)|JEE \/ enrichment, beyond CBSE 2025-26:?|^JEE extras:?/i;
function topic(t) {
  const name = plain(t.name), jee = /JEE|enrichment/i.test(name);
  let short = name.replace(JEE, '').replace(/\s+/g, ' ').trim().replace(/^[:,]\s*/, '');
  short = short.charAt(0).toUpperCase() + short.slice(1);
  return { id: t.id, name: short, icon: t.icon || '', jee: jee, formulas: (t.f || []).length, examples: (t.ex || []).length };
}
const out = {};
for (let n = 1; n <= 13; n++) {
  let data = null;
  const H = new Proxy(function () {}, { get: function (t, k) { return k === 'S' ? {} : (k === Symbol.toPrimitive ? function () { return ''; } : H); }, apply: function () { return ''; } });
  const win = { M12H: H, M12start: function (d) { data = d; }, addEventListener: function () {} };
  const doc = { addEventListener: function () {}, getElementById: function () { return null; }, querySelector: function () { return null; } };
  new Function('window', 'document', 'M12H', 'M12start', fs.readFileSync(path.join(JS, 'maths12_ch' + n + '.js'), 'utf8'))(win, doc, H, win.M12start);
  if (!data || !data.T || !data.SIMS) throw new Error('maths12_ch' + n + '.js: no topics or labs found');
  out['ch' + n] = { topics: data.T.map(topic), labs: data.SIMS.map(function (s) { return { id: s.id, name: plain(s.title).replace(/\s*\(JEE\)/, ''), icon: s.icon || '', jee: /JEE/.test(s.title) }; }) };
}
const text = JSON.stringify(out, null, 1) + '\n';
if (process.argv.indexOf('--check') >= 0) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : '';
  if (cur !== text) { console.error('maths12_map.json is stale: run node tools/maths12/build_map.js'); process.exit(1); }
  console.log('maths12_map.json is up to date');
} else {
  fs.writeFileSync(OUT, text);
  console.log('wrote', OUT, Object.keys(out).map(function (k) { return k + ':' + out[k].topics.length + '/' + out[k].labs.length; }).join(' '));
}
