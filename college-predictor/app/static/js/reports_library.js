/* Reports Library: search, access and field filters, counters and a gentle 3D tilt on the cards. */
(function () {
  var root = document.querySelector('.rl');
  if (!root) return;
  var q = document.getElementById('q'), count = document.getElementById('count'), empty = document.getElementById('empty');
  var cards = [].slice.call(root.querySelectorAll('.rl-card'));
  var groups = [].slice.call(root.querySelectorAll('.rl-group'));
  var state = { acc: 'all', group: 'all', q: '' };

  function press(sel, attr, val) {
    root.querySelectorAll(sel).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset[attr] === val)); });
  }
  function apply() {
    var words = state.q.toLowerCase().split(/\s+/).filter(Boolean), shown = 0;
    groups.forEach(function (g) {
      var inGroup = state.group === 'all' || g.dataset.group === state.group, any = 0;
      g.querySelectorAll('.rl-card').forEach(function (c) {
        var ok = inGroup && (state.acc === 'all' || c.dataset.acc === state.acc) &&
          words.every(function (w) { return c.dataset.text.indexOf(w) !== -1; });
        c.hidden = !ok;
        if (ok) { any++; shown++; }
      });
      g.hidden = !any;
    });
    empty.hidden = shown > 0;
    var acc = state.acc === 'free' ? ' free' : state.acc === 'premium' ? ' Premium' : '';
    count.textContent = shown === cards.length ? 'Showing all ' + shown + ' reports.' : 'Showing ' + shown + acc + ' of ' + cards.length + ' reports.';
    var h = '#' + (state.group !== 'all' ? state.group : '') + (state.acc !== 'all' ? (state.group !== 'all' ? '&' : '') + state.acc : '');
    history.replaceState(null, '', h === '#' ? location.pathname : h);
  }

  root.querySelectorAll('.rl-seg button').forEach(function (b) {
    b.addEventListener('click', function () { state.acc = b.dataset.acc; press('.rl-seg button', 'acc', state.acc); apply(); });
  });
  root.querySelectorAll('.rl-chip').forEach(function (b) {
    b.addEventListener('click', function () {
      state.group = b.dataset.group; press('.rl-chip', 'group', state.group); apply();
      var t = state.group === 'all' ? document.getElementById('lib') : document.getElementById('g-' + state.group);
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  root.querySelectorAll('[data-access-jump]').forEach(function (a) {
    a.addEventListener('click', function () { state.acc = a.dataset.accessJump; state.group = 'all'; press('.rl-seg button', 'acc', state.acc); press('.rl-chip', 'group', 'all'); apply(); });
  });
  var t;
  q.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { state.q = q.value.trim(); apply(); }, 120); });

  // read #engineering, #premium or #medicine&free from the address
  (location.hash.slice(1) || '').split('&').forEach(function (p) {
    if (p === 'free' || p === 'premium') state.acc = p;
    else if (root.querySelector('.rl-chip[data-group="' + p + '"]')) state.group = p;
  });
  press('.rl-seg button', 'acc', state.acc); press('.rl-chip', 'group', state.group);
  apply();

  // count-up on the hero numbers
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) root.querySelectorAll('[data-count]').forEach(function (el) {
    var n = +el.dataset.count, s = performance.now();
    (function step(now) { var k = Math.min(1, (now - s) / 900); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(s);
  });

  // 3D tilt on pointer devices
  if (!reduce && matchMedia('(hover: hover)').matches) cards.forEach(function (c) {
    c.addEventListener('mousemove', function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = 'perspective(800px) rotateX(' + (-y * 6) + 'deg) rotateY(' + (x * 8) + 'deg) translateY(-3px)';
    });
    c.addEventListener('mouseleave', function () { c.style.transform = ''; });
  });
})();
