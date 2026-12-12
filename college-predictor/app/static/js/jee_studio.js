/* JEE Main Studio chapter page (templates/jee_studio_chapter.html): pick or type an answer, check it against the NTA answer
   (data-ans on each question), filter by papers and type, jump to another chapter. Results stay in this browser (localStorage). */
(function () {
  var KEY = 'eaJeeStudio';
  var store = {};
  try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { store = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* private mode: keep for this visit */ } }

  var qs = Array.prototype.slice.call(document.querySelectorAll('.jq'));
  var scoreEl = document.getElementById('jq-score');

  function num(s) {
    s = String(s || '').trim().replace(/−/g, '-').replace(/,/g, '');
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
    return parseFloat(s);
  }
  function judge(ans, v) {
    if (ans.t === 'MCQ') return ans.ok.indexOf(v) >= 0;
    var x = num(v);
    if (x === null) return null;
    for (var i = 0; i < ans.ok.length; i++) {
      var r = ans.ok[i];
      if (x >= r[0] - 1e-9 && x <= r[1] + 1e-9) return true;
    }
    return false;
  }
  function score() {
    var tried = 0, right = 0;
    qs.forEach(function (q) {
      var s = store[q.dataset.id];
      if (s === 1 || s === 0) { tried++; right += s; }
    });
    scoreEl.textContent = tried ? right + ' right of ' + tried + ' tried · ' + qs.length + ' here' : qs.length + ' questions';
  }

  qs.forEach(function (q) {
    var ans = JSON.parse(q.dataset.ans), picked = null;
    var res = q.querySelector('.jq-res'), sol = q.querySelector('.jq-sol'), input = q.querySelector('.jq-ans input');
    var chs = Array.prototype.slice.call(q.querySelectorAll('.jq-ans .ch'));
    chs.forEach(function (b) {
      b.addEventListener('click', function () {
        picked = b.dataset.v;
        chs.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      });
    });
    function check() {
      var v = ans.t === 'MCQ' ? picked : (input ? input.value : '');
      if (v === null || v === '') { res.className = 'jq-res'; res.textContent = ans.t === 'MCQ' ? 'Pick an option first.' : 'Type a number first.'; return; }
      var ok = judge(ans, v);
      if (ok === null) { res.className = 'jq-res'; res.textContent = 'Type a number, such as 12 or 0.5.'; return; }
      res.className = 'jq-res ' + (ok ? 'ok' : 'bad');
      res.textContent = ok ? 'Right. Well done.' : 'Not this time. The NTA answer and the steps are below.';
      if (store[q.dataset.id] !== 1) store[q.dataset.id] = ok ? 1 : 0;   // the first right answer stays right
      save(); score();
      sol.classList.add('open');
    }
    q.querySelector('.go').addEventListener('click', check);
    if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    q.querySelector('.show').addEventListener('click', function () { sol.classList.toggle('open'); });
    var s = store[q.dataset.id];
    if (s === 1 || s === 0) { res.className = 'jq-res ' + (s ? 'ok' : 'bad'); res.textContent = s ? 'You got this right before.' : 'You tried this before. Try it again.'; }
  });

  var src = document.getElementById('jq-src'), typ = document.getElementById('jq-type');
  function filter() {
    qs.forEach(function (q) {
      var show = (!src.value || q.dataset.src === src.value) && (!typ.value || q.dataset.t === typ.value);
      q.hidden = !show;
    });
  }
  src.addEventListener('change', filter);
  typ.addEventListener('change', filter);
  var jump = document.getElementById('jq-jump');
  if (jump) jump.addEventListener('change', function () { if (jump.value) location.href = jump.value; });
  score();
})();
