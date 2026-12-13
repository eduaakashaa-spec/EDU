/* Mock tests page: search, exam-family and type filters, "Show all" per test centre, and the shared sidebar collapse. No data is sent anywhere. */
(function () {
  'use strict';
  function store(get, key, val) {
    try { if (get) return window.localStorage.getItem(key); window.localStorage.setItem(key, val); } catch (e) { /* private mode */ }
    return null;
  }
  var root = document.getElementById('md-top');
  var btn = document.getElementById('md-collapse');
  if (root && btn) {
    var collapsed = function (on) { root.dataset.collapsed = on ? '1' : '0'; btn.setAttribute('aria-expanded', on ? 'false' : 'true'); btn.setAttribute('aria-label', on ? 'Expand navigation' : 'Collapse navigation'); store(false, 'md_collapsed', on ? '1' : '0'); };
    if (store(true, 'md_collapsed') === '1') collapsed(true);
    btn.addEventListener('click', function () { collapsed(root.dataset.collapsed !== '1'); });
  }

  var q = document.getElementById('mt-q');
  if (!q) return;
  var state = { text: '', group: 'all', kind: 'all' };
  var rows = Array.prototype.slice.call(document.querySelectorAll('.mt-row'));
  var count = document.getElementById('mt-count');
  var empty = document.getElementById('mt-empty');

  function match(r) {
    if (state.text && r.dataset.text.indexOf(state.text) === -1) return false;
    if (state.kind === 'open') return r.dataset.locked !== '1';
    if (state.kind !== 'all' && r.dataset.kind !== state.kind) return false;
    return true;
  }
  function apply() {
    var shown = 0, filtering = !!state.text || state.kind !== 'all';
    root.classList.toggle('mt-searching', filtering);
    document.querySelectorAll('.mt-group').forEach(function (g) {
      var gOn = state.group === 'all' || g.dataset.group === state.group, gShown = 0;
      g.querySelectorAll('.mt-row').forEach(function (r) { var on = gOn && match(r); r.hidden = !on; if (on) gShown++; });
      g.querySelectorAll('.mt-centre').forEach(function (c) { c.hidden = !c.querySelector('.mt-row:not([hidden])'); });
      g.hidden = gShown === 0;
      shown += gShown;
    });
    count.textContent = 'Showing ' + shown + (shown === 1 ? ' test' : ' tests');
    empty.hidden = shown !== 0;
  }
  function pick(sel, attr, val) {
    document.querySelectorAll(sel).forEach(function (b) { var on = b.dataset[attr] === val; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  }
  q.addEventListener('input', function () { state.text = q.value.trim().toLowerCase(); apply(); });
  document.querySelectorAll('.md-fchip[data-group]').forEach(function (b) {
    b.addEventListener('click', function () { state.group = b.dataset.group; pick('.md-fchip[data-group]', 'group', state.group); apply(); });
  });
  document.querySelectorAll('.md-tchip[data-kind]').forEach(function (b) {
    b.addEventListener('click', function () { state.kind = b.dataset.kind; pick('.md-tchip[data-kind]', 'kind', state.kind); apply(); });
  });
  document.querySelectorAll('[data-more]').forEach(function (b) {
    b.addEventListener('click', function () {
      var c = b.closest('.mt-centre'), open = c.dataset.open !== '1';
      c.dataset.open = open ? '1' : '0';
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.textContent = open ? 'Show fewer' : 'Show all ' + c.querySelectorAll('.mt-row').length;
    });
  });
  document.getElementById('mt-clear').addEventListener('click', function () {
    q.value = ''; state = { text: '', group: 'all', kind: 'all' };
    pick('.md-fchip[data-group]', 'group', 'all'); pick('.md-tchip[data-kind]', 'kind', 'all'); apply(); q.focus();
  });
  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    if (e.key === '/' && tag !== 'input' && tag !== 'textarea' && tag !== 'select') { e.preventDefault(); q.focus(); }
    if (e.key === 'Escape' && document.activeElement === q && q.value) { q.value = ''; state.text = ''; apply(); }
  });
  if (location.hash && location.hash.indexOf('#g-') === 0) {
    var g = location.hash.slice(3);
    if (document.querySelector('.md-fchip[data-group="' + g.replace(/[^a-z]/g, '') + '"]')) { state.group = g; pick('.md-fchip[data-group]', 'group', g); apply(); }
  }
})();
