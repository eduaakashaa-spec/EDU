/* Studio add-on tabs (members): Quick sheet, Tips and tricks and Infographic on any studio chapter page.
   The chapter data file, static/js/sx/<studio>_<id>.js, sets window.SX = { studio, id, sheet, tips, map } before this script runs (all deferred,
   in order: studio_figs.js, the data file, this file). The panels come from templates/_sx_panels.html with the header words in data-sx-* attributes.
   Each studio's own engine shows the panel whose data-panel matches the tab, so this script only fills the panels once, and redraws the
   concept-map wires whenever the Infographic panel is shown or resized. Shapes of the three parts are in tools/studio_extras/check.js.
   Maths is TeX between dollar signs ('$E = mc^2$', backslash doubled in the JS source); it becomes <span class="oc-tex">, which oc_scripts.js
   typesets with KaTeX. Chemical formulas are plain text with Unicode subscripts (H₂SO₄). */
(function () {
  'use strict';
  var S = window.SX, F = window.SX_FIG;
  var root = document.getElementById('oc'); if (!root || !S) return;
  function $(q) { return root.querySelector(q); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function li(a) { return (a || []).map(function (x) { return '<li>' + x + '</li>'; }).join(''); }

  /* $...$ in drawn text becomes a TeX span (oc_scripts.js typesets it; if it is missing, KaTeX is called here) */
  var TEXRE = /\$([^$]+)\$/g;
  function texHtml(h) {
    // only outside tags and outside <svg>...</svg>
    var out = '', i = 0, re = /<svg[\s\S]*?<\/svg>|<[^>]+>/g, m;
    while ((m = re.exec(h))) { out += h.slice(i, m.index).replace(TEXRE, tex) + m[0]; i = re.lastIndex; }
    return out + h.slice(i).replace(TEXRE, tex);
  }
  function tex(_, t) {
    var src = t.replace(/&lt;/g, '\\lt ').replace(/&gt;/g, '\\gt ').replace(/&amp;/g, '&');
    return '<span class="oc-tex" data-tex="' + src.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') + '">' + t + '</span>';
  }
  function katexNow(scope) {
    if (!window.katex) return;
    [].slice.call(scope.querySelectorAll('.oc-tex:not([data-ok])')).forEach(function (el) {
      var src = el.getAttribute('data-tex'); el.setAttribute('data-ok', '1');
      try { window.katex.render(src, el, { throwOnError: true, displayMode: false, strict: 'ignore' }); } catch (e) { el.setAttribute('data-ok', 'fail'); }
    });
  }
  function fill(panel, html) {
    panel.innerHTML = texHtml(html);
    katexNow(panel);
  }
  function words(panel) { return { eye: panel.getAttribute('data-sx-eye') || '', subject: panel.getAttribute('data-sx-subject') || '', name: panel.getAttribute('data-sx-name') || '', title: panel.getAttribute('data-sx-title') || '' }; }
  function foot(w, cls) { return '<footer class="' + cls + '"><span>Edu<b>Aakashaa</b> · ' + esc(w.name) + '</span><span>' + esc(w.title) + '</span></footer>'; }
  var PRINT = '<button type="button" class="oc-btn or" onclick="window.print()">🖨️ Print or save as PDF</button>';
  function btns(extra) { return '<div class="oc-btns" style="margin-top:14px">' + PRINT + (extra || '') + '</div>'; }
  function goto(tab, label) { return root.querySelector('[data-tab="' + tab + '"]') ? '<button type="button" class="oc-btn ghost" data-goto="' + tab + '">' + label + '</button>' : ''; }

  /* ------------------------------------------------------------------ Quick sheet */
  function renderInfo(panel) {
    var Q = S.sheet, w = words(panel), k = 0;
    if (!Q) return;
    function box(p) {
      k++;
      return '<article class="tsh-p' + (p.wide ? ' wide' : '') + '"><div class="tsh-hd"><b class="tsh-n">' + k + '</b><span class="tsh-name">' + p.name + '</span>' +
        (p.given ? '<span class="tsh-given">' + p.given + '</span>' : '') + '</div><div class="tsh-body' + (p.fig ? '' : ' nofig') + '">' +
        (p.fig ? '<div class="tsh-fig">' + p.fig + '</div>' : '') + '<div class="tsh-txt">' +
        (p.f && p.f.length ? '<div class="tsh-fx">' + p.f.map(function (x) { return '<div>' + x + '</div>'; }).join('') + '</div>' : '') +
        (p.pts && p.pts.length ? '<ul class="tsh-pts">' + li(p.pts) + '</ul>' : '') + '</div></div></article>';
    }
    var parts = Q.parts || [], two = parts.length === 2;
    var html = '<div class="tsh"><header class="tsh-top"><div class="tsh-eye">' + esc(w.eye) + ' · Quick reference · ' + esc(w.subject) + '</div>' +
      '<h2>' + Q.title + '</h2>' + (Q.sub ? '<p>' + Q.sub + '</p>' : '') + '</header>' +
      '<div class="tsh-cols' + (two ? ' two' : '') + '">' + parts.map(function (pt, i) {
        return '<section class="tsh-part' + (i % 2 ? ' alt' : '') + '"><div class="tsh-ph"><span>' + pt.name + '</span></div><div class="tsh-grid">' + pt.panels.map(box).join('') + '</div></section>';
      }).join('') + '</div>' +
      (Q.boxes && Q.boxes.length ? '<div class="tsh-boxes">' + Q.boxes.map(function (b) {
        k++;
        return '<section class="tsh-box ' + (b.kind || 'tip') + '"><div class="tsh-hd"><b class="tsh-n">' + k + '</b><span class="tsh-name">' + b.title + '</span></div><ul>' + li(b.items) + '</ul></section>';
      }).join('') + '</div>' : '') + foot(w, 'tsh-foot') + '</div>';
    fill(panel, '<h2 class="oc-sec">Quick-reference sheet</h2><p class="oc-lead">' + (Q.lead || 'The ideas, formulas, figures and key points of this chapter on one sheet, for a last look before a test. Print it or save it as a PDF.') + '</p>' +
      html + btns(goto('tips', '💡 Tips and tricks') + goto('map', '🧠 Infographic')));
  }

  /* ------------------------------------------------------------------ Tips and tricks */
  function renderTips(panel) {
    var T = S.tips, w = words(panel), TINT = ['navy', 'ok', 'or', 'vio', 'teal', 'amber'];
    if (!T) return;
    function ico(t, i) { return F && F.icon ? F.icon(t.icon || 'star', t.col || TINT[i % TINT.length]) : ''; }
    var html = '<div class="ttp"><header class="ttp-top"><div class="tsh-eye">' + esc(w.eye) + ' · Tips and tricks · ' + esc(w.subject) + '</div>' +
      '<h2>' + T.title + ' <em>tips and tricks</em></h2>' + (T.tagline ? '<div class="ttp-tag">' + T.tagline + '</div>' : '') + '</header>' +
      '<div class="ttp-intro"><section class="ttp-card"><div class="ttp-lbl">What this chapter is about</div><div class="ttp-row"><p>' + T.about.text + '</p>' + (T.about.fig ? '<div class="ttp-fig">' + T.about.fig + '</div>' : '') + '</div></section>' +
      '<section class="ttp-card ex"><div class="ttp-lbl">Example</div><div class="ttp-row"><p>' + T.example.text + '</p>' + (T.example.fig ? '<div class="ttp-fig">' + T.example.fig + '</div>' : '') + '</div></section>' +
      '<section class="ttp-note"><div class="ttp-lbl or">Remember</div><ul>' + li(T.remember) + '</ul></section></div>' +
      '<div class="ttp-rib"><span>Helpful tips</span></div><div class="ttp-tips">' + T.tips.map(function (t, i) {
        return '<article class="ttp-tip t' + (i % 6) + '"><div class="ttp-ico">' + ico(t, i) + '</div><h3>' + (i + 1) + '. ' + t.title + '</h3><p>' + t.how + '</p>' +
          (t.fig ? '<div class="ttp-tfig">' + t.fig + '</div>' : '') +
          (t.ex && t.ex.length ? '<div class="ttp-ex"><b>Example:</b>' + t.ex.map(function (x) { return '<div>' + x + '</div>'; }).join('') + '</div>' : '') + '</article>';
      }).join('') + '</div>' +
      '<div class="ttp-foot2">' + (T.types ? '<section class="ttp-types"><div class="ttp-lbl">' + T.types.title + '</div><div class="ttp-tyrow">' + T.types.items.map(function (x) {
        return '<div class="ttp-ty">' + (x.fig ? '<div class="ttp-tyfig">' + x.fig + '</div>' : '') + '<b>' + x.name + '</b>' + (x.note ? '<span>' + x.note + '</span>' : '') + '</div>';
      }).join('') + '</div></section>' : '') +
      (T.checklist ? '<section class="ttp-check"><div class="ttp-lbl ok">Before the exam</div><ul>' + li(T.checklist) + '</ul></section>' : '') + '</div>' +
      (T.motto ? '<div class="ttp-motto"><span>' + T.motto + '</span></div>' : '') + foot(w, 'tsh-foot') + '</div>';
    fill(panel, '<h2 class="oc-sec">Tips and tricks</h2><p class="oc-lead">Short cuts, patterns and traps for this chapter, each with a worked example. Print it or save it as a PDF.</p>' +
      html + btns(goto('info', '🗂️ Quick sheet') + goto('map', '🧠 Infographic')));
  }

  /* ------------------------------------------------------------------ Infographic: concept map */
  function renderMap(panel) {
    var M = S.map, w = words(panel);
    if (!M) return;
    var N = M.nodes || [], half = Math.ceil(N.length / 2);
    function node(nd, i) {
      return '<article class="sxm-node c' + (i % 8) + '" data-sxn="' + i + '"><div class="sxm-nh"><b class="sxm-no">' + (i + 1) + '</b><span class="sxm-nn">' + nd.name + '</span></div>' +
        '<div class="sxm-nb' + (nd.fig ? '' : ' nofig') + '">' + (nd.fig ? '<div class="sxm-nf">' + nd.fig + '</div>' : '') +
        '<div>' + (nd.key ? '<div class="sxm-key">' + nd.key + '</div>' : '') + (nd.note ? '<p class="sxm-note">' + nd.note + '</p>' : '') + '</div></div></article>';
    }
    function chip(i) { return '<span class="sxm-' + (arguments[1] || 'a') + ' sxm-node c' + (i % 8) + '" style="all:unset;display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--navy)"><i style="font-style:normal;display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--sxc);color:var(--sxt,#fff);font-family:JetBrains Mono,monospace;font-size:11px">' + (i + 1) + '</i>' + (N[i] ? N[i].name : '') + '</span>'; }
    var H = M.hub || {};
    var html = '<div class="sxm"><header class="sxm-top"><div><div class="tsh-eye">' + esc(w.eye) + ' · Infographic · ' + esc(w.subject) + '</div>' +
      '<h2>' + M.title + ' <em>at a glance</em></h2>' + (M.theme ? '<span class="sxm-theme"><b>Concept theme</b>' + M.theme + '</span>' : '') + '</div>' +
      (M.big ? '<p class="sxm-big">' + M.big + '</p>' : '') + '</header>' +
      '<div class="sxm-map"><svg class="sxm-wires" aria-hidden="true"></svg><div class="sxm-col">' + N.slice(0, half).map(node).join('') + '</div>' +
      '<section class="sxm-hub"><span class="sxm-lbl">The big idea</span><h3>' + (H.name || M.title) + '</h3>' + (H.fig ? '<div class="sxm-hubfig">' + H.fig + '</div>' : '') +
      (H.f && H.f.length ? '<div class="sxm-hubfx">' + H.f.map(function (x) { return '<div>' + x + '</div>'; }).join('') + '</div>' : '') + '</section>' +
      '<div class="sxm-col">' + N.slice(half).map(function (nd, j) { return node(nd, j + half); }).join('') + '</div></div>' +
      (M.links && M.links.length ? '<section class="sxm-sec"><div class="sxm-h">How the ideas connect</div><div class="sxm-links">' + M.links.map(function (l) {
        return '<div class="sxm-link">' + chip(l[0], 'a') + '<span class="sxm-r">' + l[2] + '</span>' + chip(l[1], 'b') + '</div>';
      }).join('') + '</div></section>' : '') +
      (M.flow ? '<section class="sxm-sec"><div class="sxm-h">' + M.flow.title + '</div><div class="sxm-flow">' + M.flow.steps.map(function (s) { return '<div class="sxm-step">' + s + '</div>'; }).join('') + '</div></section>' : '') +
      ((M.numbers && M.numbers.length) || M.connect ? '<div class="sxm-bottom">' +
        (M.numbers && M.numbers.length ? '<div class="sxm-nums">' + M.numbers.map(function (x) { return '<div class="sxm-num"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>' : '<div></div>') +
        (M.connect ? '<div class="sxm-con">' + (M.connect.before && M.connect.before.length ? '<p><b>Builds on</b>' + M.connect.before.join(' · ') + '</p>' : '') +
          (M.connect.after && M.connect.after.length ? '<p><b>Leads to</b>' + M.connect.after.join(' · ') + '</p>' : '') + '</div>' : '') + '</div>' : '') +
      foot(w, 'sxm-foot') + '</div>';
    fill(panel, '<h2 class="oc-sec">Infographic</h2><p class="oc-lead">The whole chapter as one picture: the big idea in the middle, the key ideas around it, and how they connect. Print it or save it as a PDF.</p>' +
      html + btns(goto('info', '🗂️ Quick sheet') + goto('tips', '💡 Tips and tricks')));
    wires(panel);
  }
  /* curved wires from the hub to each node, drawn from the laid-out positions (hidden on narrow screens by CSS) */
  function wires(panel) {
    var map = panel.querySelector('.sxm-map'), svg = panel.querySelector('.sxm-wires'), hub = panel.querySelector('.sxm-hub');
    if (!map || !svg || !hub || panel.hidden || !map.getBoundingClientRect) return;
    var R = map.getBoundingClientRect(); if (!R.width) return;
    var h = hub.getBoundingClientRect(), hx = h.left - R.left, hw = h.width, hy = h.top - R.top + h.height / 2, out = '';
    [].slice.call(panel.querySelectorAll('.sxm-map .sxm-node')).forEach(function (el) {
      var b = el.getBoundingClientRect(), y = b.top - R.top + b.height / 2, left = b.left < h.left;
      var x1 = left ? b.right - R.left : b.left - R.left, x2 = left ? hx - 9 : hx + hw + 9, mx = (x1 + x2) / 2, col = getComputedStyle(el).getPropertyValue('--sxc') || '#0E3A8A';
      out += '<path d="M' + x1.toFixed(1) + ' ' + y.toFixed(1) + ' C' + mx.toFixed(1) + ' ' + y.toFixed(1) + ' ' + mx.toFixed(1) + ' ' + hy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + hy.toFixed(1) + '" fill="none" stroke="' + col.trim() + '" stroke-width="2" stroke-dasharray="5 4" opacity=".75"/>' +
        '<circle cx="' + x1.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4" fill="' + col.trim() + '"/>';
    });
    svg.setAttribute('viewBox', '0 0 ' + R.width.toFixed(1) + ' ' + R.height.toFixed(1));
    svg.innerHTML = out + '<circle cx="' + (hx - 9).toFixed(1) + '" cy="' + hy.toFixed(1) + '" r="4.5" fill="#FF6B0A"/><circle cx="' + (hx + hw + 9).toFixed(1) + '" cy="' + hy.toFixed(1) + '" r="4.5" fill="#FF6B0A"/>';
  }

  var DRAW = { info: renderInfo, tips: renderTips, map: renderMap };
  [].slice.call(root.querySelectorAll('.sx-panel')).forEach(function (p) {
    var key = p.getAttribute('data-panel');
    if (DRAW[key]) { try { DRAW[key](p); } catch (e) { p.innerHTML = '<p class="oc-lead">This sheet could not be drawn. Please refresh the page.</p>'; if (window.console) console.error(e); } }
  });
  // KaTeX may arrive after this script: typeset again when it does
  if (!window.katex) { var tt = setInterval(function () { if (window.katex) { clearInterval(tt); [].slice.call(root.querySelectorAll('.sx-panel')).forEach(katexNow); redraw(); } }, 300); setTimeout(function () { clearInterval(tt); }, 15000); }
  var mp = root.querySelector('.sx-panel[data-panel="map"]');
  function redraw() { if (mp) wires(mp); }
  if (mp && window.MutationObserver) new MutationObserver(function () { setTimeout(redraw, 30); }).observe(mp, { attributes: true, attributeFilter: ['hidden'] });
  window.addEventListener('resize', function () { clearTimeout(redraw.t); redraw.t = setTimeout(redraw, 120); });
  window.addEventListener('beforeprint', redraw); window.addEventListener('afterprint', redraw);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(redraw);
  // Most studio engines show any panel whose data-panel matches the tab. One that only knows its own tabs (the Class 7 engine sends an unknown
  // tab back to Start) is put right here, after its own click handler has run.
  function showOwn(tab) {
    var panel = root.querySelector('.sx-panel[data-panel="' + tab + '"]');
    if (!panel || !panel.hidden) return;
    [].slice.call(root.querySelectorAll('.oc-tab')).forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-tab') === tab)); });
    [].slice.call(root.querySelectorAll('.oc-panel')).forEach(function (p) { p.hidden = p !== panel; });
    try { history.replaceState(null, '', '#' + tab); } catch (e) { /* ignore */ }
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-tab],[data-goto]'); if (!t || !root.contains(t)) return;
    var tab = t.getAttribute('data-tab') || t.getAttribute('data-goto');
    if (DRAW[tab]) setTimeout(function () { showOwn(tab); }, 0);
  });
  // a link to #info, #tips or #map opens that tab (the studio engines only know their own tabs)
  var h = (location.hash || '').slice(1), tb = h && DRAW[h] && root.querySelector('.oc-tab[data-tab="' + h + '"]');
  if (tb) setTimeout(function () { tb.click(); }, 0);
})();
