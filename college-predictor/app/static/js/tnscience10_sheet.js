/* Science Studio (TN Class 10, members): quick-reference infographic sheet for one unit, drawn on templates/tnscience10_sheet.html.
   One sheet per unit of the Tamil Nadu Class 10 Science textbook. Each sheet file, static/js/tnscience10_sheet_<id>.js (u1 to u23), sets
   window.TS10S before this script runs (both scripts are deferred, data first). The sheet is a poster of numbered panels: a drawn figure
   with soft 3D shading, the formulas or key lines in a box, and a few points to remember, ending with tricks, scoring tips and common
   mistakes. It prints on A4 (Print or save as PDF).
   Maths is TeX between dollar signs with the backslash doubled in a JS string ('$\\frac{V}{I}$'), as in tnscience10_core.js.
   Figures are inline <svg viewBox="..."> drawings. The template holds shared gradients, a shadow and arrowheads that any figure may use:
     fills  url(#tsg-face) url(#tsg-side) url(#tsg-top)      light blue solid faces (front, side, top) for boxes, blocks and glass
            url(#tsg-cyl)                                     curved surface of a cylinder or tube (horizontal shading)
            url(#tsg-ball) url(#tsg-ball-or) url(#tsg-ball-gr) url(#tsg-ball-red) url(#tsg-ball-grey)   shaded spheres (atoms, cells, balls)
            url(#tsg-metal) url(#tsg-copper)                  metal rods, wires, electrodes
            url(#tsg-water) url(#tsg-glass)                   liquid in a vessel, glass of a lens or prism
            url(#tsg-leaf) url(#tsg-flesh) url(#tsg-paper)    plant tissue, animal organs, paper or card
     filter url(#tsg-shadow)                                  soft drop shadow under a solid
     arrows marker-end="url(#tsa-navy)" (also tsa-or, tsa-red, tsa-green); at the start of a line marker-start="url(#tsa-navy-s)" (tsa-or-s ...)
   A figure may define its own gradients too, with ids that start with the unit id, e.g. 'u4-g1'.
   Shape of window.TS10S:
   { id: 'u4', sub: 'one line: what the sheet covers',
     parts: [{ h: 'Part A: title', panels: [{
        t: 'panel title', given: 'html: what the letters stand for (optional)', fig: '<svg ...>' (optional), cap: 'tiny caption (optional)',
        box: ['$V = IR$', 'a formula or key line', ...] (the boxed lines, optional), pts: ['point to remember', ...] (optional),
        head: ['col', 'col'] and rows: [['a', 'b'], ...] (a small table, optional), wide: true (panel spans the full width, optional) }] }],
     tricks: ['ratio trick or quick idea', ...], tips: ['scoring tip', ...], mist: ['common mistake', ...] } */
(function () {
  'use strict';
  var D = window.TS10S, root = document.getElementById('tss'); if (!D || !root) return;
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var n = 0;
  function panel(p) {
    n += 1;
    var tbl = p.rows && p.rows.length ? '<table class="tss-tbl">' + (p.head ? '<thead><tr>' + p.head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead>' : '') +
      '<tbody>' + p.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>' : '';
    var box = p.box && p.box.length ? '<div class="tss-box">' + p.box.map(function (b) { return '<div>' + b + '</div>'; }).join('') + '</div>' : '';
    var fig = p.fig ? '<figure class="tss-fig">' + p.fig + (p.cap ? '<figcaption>' + p.cap + '</figcaption>' : '') + '</figure>' : '';
    return '<article class="tss-panel' + (p.wide ? ' wide' : '') + (p.fig ? '' : ' nofig') + '">' +
      '<header class="tss-ph"><span class="tss-n">' + n + '</span><h3>' + p.t + '</h3></header>' +
      (p.given ? '<p class="tss-given">' + p.given + '</p>' : '') +
      '<div class="tss-body">' + fig + '<div class="tss-txt">' + box + tbl +
      (p.pts && p.pts.length ? '<ul class="tss-pts">' + p.pts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') +
      '</div></div></article>';
  }
  function extra(cls, title, items, mark) {
    if (!items || !items.length) return '';
    n += 1;
    return '<article class="tss-extra ' + cls + '"><header class="tss-ph"><span class="tss-n">' + n + '</span><h3>' + title + '</h3></header><ul>' +
      items.map(function (x) { return '<li><span class="mk" aria-hidden="true">' + mark + '</span><span>' + x + '</span></li>'; }).join('') + '</ul></article>';
  }
  var html = (D.parts || []).map(function (P, i) {
    return '<section class="tss-part p' + (i % 3) + '"><h2 class="tss-pt">' + P.h + '</h2><div class="tss-grid">' + P.panels.map(panel).join('') + '</div></section>';
  }).join('');
  html += '<section class="tss-extras">' + extra('trk', 'Quick tricks', D.tricks, '→') + extra('tip', 'Scoring shortcuts', D.tips, '✓') + extra('mis', 'Common mistakes', D.mist, '✗') + '</section>';
  root.innerHTML = html;
  var sub = document.getElementById('tss-sub'); if (sub && D.sub) sub.innerHTML = D.sub;

  /* maths: $...$ becomes a KaTeX span */
  var TEXRE = /\$([^$]+)\$/g, SKIP = { SCRIPT: 1, STYLE: 1, svg: 1, SVG: 1 };
  function texNode(t) {
    var s = t.nodeValue; if (s.indexOf('$') < 0) return; TEXRE.lastIndex = 0; if (!TEXRE.test(s)) return; TEXRE.lastIndex = 0;
    var frag = document.createDocumentFragment(), last = 0, m;
    while ((m = TEXRE.exec(s))) {
      if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
      var sp = document.createElement('span'); sp.className = 'tss-tex'; sp.setAttribute('data-tex', m[1]); sp.textContent = m[1];
      frag.appendChild(sp); last = TEXRE.lastIndex;
    }
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    t.parentNode.replaceChild(frag, t);
  }
  function texify(el) {
    if (el.nodeType === 3) { texNode(el); return; }
    if (el.nodeType !== 1 || SKIP[el.nodeName] || el.namespaceURI === 'http://www.w3.org/2000/svg') return;
    [].slice.call(el.childNodes).forEach(texify);
  }
  texify(root); texify(document.getElementById('tss-head') || root);
  function render() {
    [].slice.call(document.querySelectorAll('.tss-tex')).forEach(function (el) {
      if (el.getAttribute('data-ok')) return;
      try { window.katex.render(el.getAttribute('data-tex'), el, { throwOnError: true, displayMode: false, strict: 'ignore' }); el.setAttribute('data-ok', '1'); } catch (e) { el.setAttribute('data-ok', 'fail'); }
    });
  }
  if (window.katex) render();
  else { var tt = setInterval(function () { if (window.katex) { clearInterval(tt); render(); } }, 200); setTimeout(function () { clearInterval(tt); }, 15000); }
  var pb = document.getElementById('tss-print'); if (pb) pb.addEventListener('click', function () { window.print(); });

  /* scroll reveal */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -40px 0px' });
    [].slice.call(root.querySelectorAll('.tss-panel,.tss-extra')).forEach(function (el) { el.classList.add('rv'); io.observe(el); });
  }
})();
