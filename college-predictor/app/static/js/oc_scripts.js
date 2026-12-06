/* Studio pages: show Unicode superscripts and subscripts (10⁻¹⁹, CH₃, E₀) as real <sup> and <sub> text.
   The page font has some of these characters but not others (¹ yes, ⁻ and ⁹ no), so the browser mixes fonts and the exponent looks uneven.
   <sup>/<sub> use the page font for every digit. Runs once on load and again whenever the page draws new content. */
(function () {
  'use strict';
  var root = document.getElementById('oc'); if (!root) return;
  var SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '−', '⁺': '+' };
  var SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '₊': '+', '₋': '−' };
  var RE = /([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+)|([₀₁₂₃₄₅₆₇₈₉₊₋]+)/g, SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, OPTION: 1, SELECT: 1, TITLE: 1, SUP: 1, SUB: 1 };
  function conv(node) {
    var t = node.nodeValue; RE.lastIndex = 0; if (!RE.test(t)) return; RE.lastIndex = 0;
    var frag = document.createDocumentFragment(), last = 0, m;
    while ((m = RE.exec(t))) {
      if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
      var el = document.createElement(m[1] ? 'sup' : 'sub'), map = m[1] ? SUP : SUB;
      el.textContent = m[0].split('').map(function (c) { return map[c]; }).join(''); frag.appendChild(el); last = RE.lastIndex;
    }
    if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
    node.parentNode.replaceChild(frag, node);
  }
  function walk(n) {
    if (n.nodeType === 3) { if (n.parentNode && !SKIP[n.parentNode.nodeName]) conv(n); return; }
    if (n.nodeType !== 1 || SKIP[n.nodeName]) return;
    [].slice.call(n.childNodes).forEach(walk);
  }
  var busy = false, mo = new MutationObserver(function (list) {
    if (busy) return; busy = true;
    try { list.forEach(function (m) { [].slice.call(m.addedNodes).forEach(walk); }); } finally { busy = false; }
  });
  walk(root); mo.observe(root, { childList: true, subtree: true });
})();
