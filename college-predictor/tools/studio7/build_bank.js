/* Builds the mock test question banks for the Class 7 studios from the chapter data files.
   Run from college-predictor/:  node tools/studio7/build_bank.js   (add --check to verify the committed banks are current)
   Reads app/static/js/science7_chN.js and maths7_chN.js (each sets window.SCI7) and writes app/static/data/science7_bank.json and maths7_bank.json:
   { q: [ { c: 'ch1', l: 1|2|3, q, o: [4], a, why }, ... ] }.  Re-run after editing any chapter quiz; tests/test_studio_mock.py fails if a bank is stale. */
var fs = require('fs'), path = require('path');
var JS = path.join(__dirname, '..', '..', 'app', 'static', 'js'), OUT = path.join(__dirname, '..', '..', 'app', 'static', 'data');
var check = process.argv.indexOf('--check') >= 0, stale = [];
[['science7', 12], ['maths7', 15]].forEach(function (s) {
  var q = [];
  for (var n = 1; n <= s[1]; n++) {
    global.window = {}; global.document = {};
    eval(fs.readFileSync(path.join(JS, s[0] + '_ch' + n + '.js'), 'utf8'));
    window.SCI7.quiz.forEach(function (x) {
      if ([1, 2, 3].indexOf(x.l) < 0 || x.o.length !== 4 || !(x.a >= 0 && x.a < 4)) throw new Error(s[0] + ' ch' + n + ': bad question ' + x.q);
      q.push({ c: 'ch' + n, l: x.l, q: x.q, o: x.o, a: x.a, why: x.why });
    });
  }
  var text = JSON.stringify({ q: q }), file = path.join(OUT, s[0] + '_bank.json');
  if (check) { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) stale.push(s[0]); }
  else { fs.writeFileSync(file, text); console.log(s[0], q.length, 'questions'); }
});
if (stale.length) { console.log('stale bank: ' + stale.join(', ') + ' (run node tools/studio7/build_bank.js)'); process.exit(1); }
