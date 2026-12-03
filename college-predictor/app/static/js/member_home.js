/* Member dashboard: live search, category + type filters, collapsible sidebar, "recently opened" (this browser only).
   Everything is progressive: without JavaScript all resources stay visible. */
(function () {
  'use strict';
  var root = document.querySelector('.md');
  if (!root) return;
  var errBox = document.getElementById('md-error');

  function store(get, key, val) {
    try { if (get) return window.localStorage.getItem(key); window.localStorage.setItem(key, val); } catch (e) { /* private mode */ }
    return null;
  }

  try {
    var q = document.getElementById('md-q');
    var cards = Array.prototype.slice.call(document.querySelectorAll('#md-results ~ .md-cat .md-card'));
    var sections = Array.prototype.slice.call(document.querySelectorAll('.md-cat'));
    var count = document.getElementById('md-count');
    var empty = document.getElementById('md-empty');
    var state = { text: '', cat: 'all', type: 'all' };
    var total = cards.length;

    function match(c) {
      if (state.cat !== 'all' && c.dataset.cat !== state.cat) return false;
      var locked = c.dataset.locked === '1';
      if (state.type === 'roadmap' && c.dataset.tag !== 'roadmap') return false;
      if (state.type === 'report' && c.dataset.tag !== 'report') return false;
      if (state.type === 'open' && (locked || c.classList.contains('is-soon'))) return false;
      if (state.type === 'locked' && !locked) return false;
      if (state.type === 'fav' && c.dataset.fav !== '1') return false;
      if (state.text) {
        var words = state.text.split(/\s+/).filter(Boolean), hay = c.dataset.text || '';
        for (var i = 0; i < words.length; i++) if (hay.indexOf(words[i]) < 0) return false;
      }
      return true;
    }

    function apply() {
      var shown = 0;
      cards.forEach(function (c) { var ok = match(c); c.hidden = !ok; if (ok) shown++; });
      sections.forEach(function (s) {
        var any = s.querySelector('.md-card:not([hidden])');
        s.hidden = !any;
      });
      count.textContent = shown === total && !state.text && state.cat === 'all' && state.type === 'all'
        ? 'Showing ' + total + ' resources' : 'Showing ' + shown + ' of ' + total + ' resources';
      empty.hidden = shown !== 0;
      var filtering = state.text !== '' || state.cat !== 'all' || state.type !== 'all';
      sections.forEach(function (s) { s.classList.toggle('is-open', filtering || s.dataset.open === '1'); var m = s.querySelector('[data-more]'); if (m) { m.hidden = filtering; m.setAttribute('aria-expanded', s.dataset.open === '1' ? 'true' : 'false'); m.textContent = s.dataset.open === '1' ? 'Show fewer' : 'Show all ' + s.querySelectorAll('.md-card').length; } });
      var fv = document.getElementById('md-favs');
      if (fv) fv.hidden = fv.dataset.has !== '1' || filtering;
      var rec = document.getElementById('md-recent');
      if (rec) rec.hidden = rec.dataset.has !== '1' || state.text !== '' || state.cat !== 'all' || state.type !== 'all';
    }

    function setCat(cat, scroll) {
      state.cat = cat;
      document.querySelectorAll('.md-fchip').forEach(function (b) { var on = b.dataset.cat === cat; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      document.querySelectorAll('.md-nav[data-cat]').forEach(function (a) { var on = a.dataset.cat === cat; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
      apply();
      if (scroll) { var t = document.getElementById('md-results'); if (t) t.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
    }
    function setType(type) {
      state.type = type;
      document.querySelectorAll('.md-tchip').forEach(function (b) { var on = b.dataset.type === type; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      apply();
    }

    document.querySelectorAll('[data-more]').forEach(function (b) {
      b.addEventListener('click', function () { var s = b.closest('.md-cat'); s.dataset.open = s.dataset.open === '1' ? '0' : '1'; apply(); });
    });
    q.addEventListener('input', function () { state.text = q.value.trim().toLowerCase(); apply(); });
    document.querySelectorAll('.md-fchip').forEach(function (b) { b.addEventListener('click', function () { setCat(b.dataset.cat, false); }); });
    document.querySelectorAll('.md-tchip').forEach(function (b) { b.addEventListener('click', function () { setType(b.dataset.type); }); });
    document.querySelectorAll('.md-nav[data-cat]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); setCat(a.dataset.cat, true); });
    });
    document.getElementById('md-clear').addEventListener('click', function () { q.value = ''; state.text = ''; setType('all'); setCat('all', false); q.focus(); });
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      if (e.key === '/' && tag !== 'input' && tag !== 'textarea' && tag !== 'select') { e.preventDefault(); q.focus(); }
      if (e.key === 'Escape' && document.activeElement === q && q.value) { q.value = ''; state.text = ''; apply(); }
    });

    // student details: open the form from the sidebar / account menu / welcome card
    document.querySelectorAll('[data-open-details]').forEach(function (a) {
      a.addEventListener('click', function () {
        var d = document.getElementById('details'); if (d) d.open = true;
        var m = document.querySelector('.md-menu'); if (m) m.open = false;
      });
    });
    document.addEventListener('click', function (e) { var m = document.querySelector('.md-menu'); if (m && m.open && !m.contains(e.target)) m.open = false; });

    // collapsible sidebar (remembered)
    var btn = document.getElementById('md-collapse');
    function collapsed(on) { root.dataset.collapsed = on ? '1' : '0'; btn.setAttribute('aria-expanded', on ? 'false' : 'true'); btn.setAttribute('aria-label', on ? 'Expand navigation' : 'Collapse navigation'); store(false, 'md_collapsed', on ? '1' : '0'); }
    if (store(true, 'md_collapsed') === '1') collapsed(true);
    btn.addEventListener('click', function () { collapsed(root.dataset.collapsed !== '1'); });

    // recently opened: ids of the last cards you opened in this browser, shown only if they are still available to you
    var KEY = 'md_recent';
    function recent() { try { return JSON.parse(store(true, KEY) || '[]'); } catch (e) { return []; } }
    cards.forEach(function (c) {
      if (c.tagName !== 'A' || c.dataset.locked === '1') return;
      c.addEventListener('click', function () {
        var ids = recent().filter(function (x) { return x !== c.dataset.id; }); ids.unshift(c.dataset.id);
        store(false, KEY, JSON.stringify(ids.slice(0, 4)));
      });
    });
    var grid = document.getElementById('md-recent-grid'), recBox = document.getElementById('md-recent');
    var ids = recent(), n = 0;
    ids.forEach(function (id) {
      var src = document.querySelector('.md-card[data-id="' + id + '"]');
      if (!src || src.tagName !== 'A' || src.dataset.locked === '1') return;
      var clone = src.cloneNode(true); clone.removeAttribute('data-id'); clone.removeAttribute('data-text'); clone.removeAttribute('data-cat'); clone.classList.remove('md-extra');
      grid.appendChild(clone); n++;
    });
    if (n) { recBox.dataset.has = '1'; recBox.hidden = false; }

    // favourites: the star saves to the member's account; the top row is a copy of the starred cards
    var favBox = document.getElementById('md-favs'), favGrid = document.getElementById('md-favs-grid'), favMsg = document.getElementById('md-favs-msg'), favN = document.getElementById('md-favs-n');
    function paintStar(s, on) {
      var name = s.dataset.name || 'this tool';
      s.textContent = on ? '★' : '☆'; s.setAttribute('aria-pressed', on ? 'true' : 'false');
      s.setAttribute('aria-label', (on ? 'Remove ' : 'Add ') + name + (on ? ' from' : ' to') + ' my favourites'); s.title = (on ? 'Remove from' : 'Add to') + ' my favourites';
    }
    function drawFavs() {
      while (favGrid.firstChild) favGrid.removeChild(favGrid.firstChild);
      var k = 0;
      cards.forEach(function (c) {
        if (c.dataset.fav !== '1') return;
        var clone = c.cloneNode(true); clone.removeAttribute('data-id'); clone.removeAttribute('data-text'); clone.removeAttribute('data-cat'); clone.classList.remove('md-extra'); clone.hidden = false;
        favGrid.appendChild(clone); k++;
      });
      favBox.dataset.has = k ? '1' : '0'; favN.textContent = k;
    }
    function setFav(key, on) {
      cards.forEach(function (c) { if (c.dataset.key === key) c.dataset.fav = on ? '1' : '0'; });
      document.querySelectorAll('.md-fav[data-fav-key="' + key + '"]').forEach(function (s) { paintStar(s, on); });
      drawFavs(); apply();
    }
    function toggleFav(s) {
      var key = s.dataset.favKey, on = s.getAttribute('aria-pressed') !== 'true', name = s.dataset.name || 'Tool';
      setFav(key, on);                                             // show it at once; undo if the save fails
      favMsg.textContent = on ? name + ' added to your favourites.' : name + ' removed from your favourites.';
      fetch(favBox.dataset.url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify({ key: key, on: on }) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j.ok, j: j }; }); })
        .then(function (res) { if (!res.ok) { setFav(key, !on); favMsg.textContent = res.j.error || 'Could not save that favourite. Please try again.'; } })
        .catch(function () { setFav(key, !on); favMsg.textContent = 'Could not save that favourite. Check your connection and try again.'; });
    }
    if (favBox && favGrid) {
      // capture phase: the star sits inside the card link, so stop the click before the link or the "recently opened" tracker sees it
      root.addEventListener('click', function (e) { var s = e.target.closest ? e.target.closest('.md-fav') : null; if (!s) return; e.preventDefault(); e.stopPropagation(); toggleFav(s); }, true);
      root.addEventListener('keydown', function (e) { var s = e.target.classList && e.target.classList.contains('md-fav') ? e.target : null; if (!s || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); e.stopPropagation(); toggleFav(s); }, true);
      drawFavs();
    }
    apply();
  } catch (err) {
    if (errBox) errBox.hidden = false;             // the page stays fully usable: every card is a normal link
    if (window.console) console.error(err);
  }
})();
