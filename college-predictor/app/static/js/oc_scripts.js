/* Studio pages: show Unicode superscripts and subscripts (10⁻¹⁹, CH₃, E₀) as real <sup> and <sub> text.
   The page font has some of these characters but not others (¹ yes, ⁻ and ⁹ no), so the browser mixes fonts and the exponent looks uneven.
   <sup>/<sub> use the page font for every digit. Runs once on load and again whenever the page draws new content. */
(function () {
  'use strict';
  var root = document.getElementById('oc'); if (!root) return;
  var SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '−', '⁺': '+' };
  var SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '₊': '+', '₋': '−' };
  var RE = /([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+)|([₀₁₂₃₄₅₆₇₈₉₊₋]+)/g, SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, OPTION: 1, SELECT: 1, TITLE: 1, SUP: 1, SUB: 1, svg: 1, SVG: 1 }; /* svg: figures keep their own Unicode text (an HTML <sup> inside SVG text does not draw) */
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
    if (n.nodeType === 3) { if (n.parentNode && !SKIP[n.parentNode.nodeName] && !(n.parentNode.closest && n.parentNode.closest('.oc-tex'))) conv(n); return; }
    if (n.nodeType !== 1 || SKIP[n.nodeName] || (n.closest && n.closest('.oc-tex'))) return;
    [].slice.call(n.childNodes).forEach(walk);
  }
  /* LaTeX formulas: ocTex('v_d = eEτ / m') returns a span that KaTeX turns into typeset maths.
     The plain text stays inside the span as a fallback (offline, or while KaTeX loads). */
  var GREEK = { 'α': '\\alpha', 'β': '\\beta', 'γ': '\\gamma', 'δ': '\\delta', 'ε': '\\varepsilon', 'ζ': '\\zeta', 'η': '\\eta', 'θ': '\\theta', 'λ': '\\lambda', 'μ': '\\mu', 'ν': '\\nu', 'π': '\\pi', 'ρ': '\\rho', 'σ': '\\sigma', 'τ': '\\tau', 'φ': '\\varphi', 'χ': '\\chi', 'ψ': '\\psi', 'ω': '\\omega', 'Δ': '\\Delta', 'Σ': '\\Sigma', 'Φ': '\\Phi', 'Ω': '\\Omega', 'Γ': '\\Gamma', 'Λ': '\\Lambda', 'Π': '\\Pi', 'Θ': '\\Theta' };
  var SYM = { '×': '\\times ', '·': '\\cdot ', '−': '-', '–': '-', '≈': '\\approx ', '≠': '\\neq ', '≤': '\\le ', '≥': '\\ge ', '≪': '\\ll ', '≫': '\\gg ', '→': '\\to ', '∝': '\\propto ', '±': '\\pm ', '∞': '\\infty ', '°': '^{\\circ}', '∥': '\\parallel ', '⟂': '\\perp ', '∮': '\\oint ', '∫': '\\int ', '∑': '\\sum ', '∇': '\\nabla ', '∂': '\\partial ', '→': '\\to ', '↔': '\\leftrightarrow ', '≡': '\\equiv ', '∼': '\\sim ', '′': "'", '%': '\\%', '#': '\\#', '&': '\\&', '{': '\\{', '}': '\\}', '∣': '|', '…': '\\dots ' };
  var FUNCS = { sin: 1, cos: 1, tan: 1, cot: 1, sec: 1, ln: 1, log: 1, exp: 1, max: 1, min: 1, sinh: 1, cosh: 1, tanh: 1 };
  function ucsub(t) {
    return t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, function (m) { return '^{' + m.split('').map(function (c) { return SUP[c]; }).join('') + '}'; })
      .replace(/[₀₁₂₃₄₅₆₇₈₉₊₋]+/g, function (m) { return '_{' + m.split('').map(function (c) { return SUB[c]; }).join('') + '}'; });
  }
  function top(str, ch) { /* index of a top-level character (outside brackets), or -1 */
    var d = 0, i; for (i = 0; i < str.length; i++) { var c = str[i]; if ('([{'.indexOf(c) >= 0) d++; else if (')]}'.indexOf(c) >= 0) d--; else if (d === 0 && c === ch) return i; } return -1;
  }
  function stripPar(x) { x = x.trim(); if (x[0] === '(' && x[x.length - 1] === ')') { var d = 0, i; for (i = 0; i < x.length - 1; i++) { if (x[i] === '(') d++; else if (x[i] === ')') d--; if (d === 0) return x; } return x.slice(1, -1).trim(); } return x; }
  var SHORT = { a: 1, an: 1, and: 1, at: 1, for: 1, 'in': 1, it: 1, of: 1, per: 1, so: 1, sum: 1, to: 1 };
  function isWord(x, i, w) { /* a short English word on its own ("0 in a uniform field"), not symbols multiplied (v = u + at) */
    if (!SHORT[w]) return false;
    var before = x.slice(0, i), after = x.slice(i + w.length);
    if ((before && !/[\s(]$/.test(before)) || (after && !/^[\s):;,.]/.test(after))) return false;
    if (w === 'a') return /^\s+[a-z]{4,}/.test(after) || /\b(at|for|in|of|to)\s+$/.test(before);
    if (w === 'at' || w === 'it') return /\S\s*$/.test(before) && !/[=+−–×·\/(-]\s*$/.test(before);
    return true;
  }
  function math(x) { /* plain-text maths -> TeX, symbol by symbol */
    x = ucsub(x).replace(/\^\(([^()]*)\)/g, '^{$1}'); var out = '', i = 0, m; /* ^(3/2) raises the whole bracket */
    x = x.replace(/√\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, function (_, a) { return '\\sqrt{' + math(a) + '}'; }).replace(/√([A-Za-z0-9α-ωΑ-Ω]+)/g, '\\sqrt{$1}');
    while (i < x.length) {
      var c = x[i];
      if (c === '\\') { m = /^\\[a-zA-Z]+/.exec(x.slice(i)); if (m) { out += m[0] + ' '; i += m[0].length; continue; } }
      if ((c === '_' || c === '^') && x[i + 1] === '{') { var d = 0, j = i + 1; for (; j < x.length; j++) { if (x[j] === '{') d++; else if (x[j] === '}') { d--; if (d === 0) break; } } out += c + x.slice(i + 1, j + 1); i = j + 1; continue; }
      if (c === '_' && (m = /^_([A-Za-z0-9]+)/.exec(x.slice(i)))) { out += '_{' + m[1] + '}'; i += m[0].length; continue; }
      if (/[A-Za-z]/.test(c)) { m = /^[A-Za-z]+/.exec(x.slice(i))[0]; if (FUNCS[m]) out += '\\' + m + ' '; else if ((m.length >= 4 && /^.[a-z]+$/.test(m)) || isWord(x, i, m)) out += '\\text{ ' + m + ' }'; else out += m; i += m.length; continue; }
      if (GREEK[c]) { out += GREEK[c] + ' '; i++; continue; }
      if (SYM[c] !== undefined && !(c === '{' || c === '}')) { out += SYM[c]; i++; continue; }
      out += c; i++;
    }
    /* neighbouring words become one run; no space before punctuation or after "(" */
    return out.replace(/ \} +\\text\{ /g, ' ').replace(/ \}(?=[,;:.)])/g, '}').replace(/\(\\text\{ /g, '(\\text{');
  }
  function frac(part) { /* "a / b" with no top-level + or - becomes a fraction */
    if (part.indexOf(' / ') < 0) return math(part);
    var bits = clauses(part); /* "…/ (q B), f" : what follows a comma is not part of the denominator */
    if (bits.length > 1) return bits.map(function (b, i) { return i % 2 ? (b === '≈' ? '\\approx ' : b) : frac(b.trim()); }).join(' ').replace(/ \} (?=[,;])/g, '} ');
    var k = topSlash(part); if (k < 0 || /[+−-]/.test(topStrip(part))) return math(part);
    var den = part.slice(k + 3), tail = '', q = /\s+(?=(between|outside|inside|when|where|eV|MeV|nm|m\/s)\b)/.exec(den);
    if (q) { tail = math(den.slice(q.index).trim()); den = den.slice(0, q.index); }
    if (tail && tail.indexOf('\\text') !== 0) tail = '\\ ' + tail;
    return '\\dfrac{' + math(stripPar(part.slice(0, k))) + '}{' + math(stripPar(den)) + '}' + tail;
  }
  function clauses(s) { /* [clause, separator, clause, …], split at commas, semicolons and ≈ outside brackets */
    var d = 0, o = [], last = 0, i;
    for (i = 0; i < s.length; i++) { var c = s[i]; if ('([{'.indexOf(c) >= 0) d++; else if (')]}'.indexOf(c) >= 0) d--; else if (d === 0 && (c === ',' || c === ';' || c === '≈') && s[i + 1] === ' ') { o.push(s.slice(last, i), c); last = i + 1; } }
    o.push(s.slice(last)); return o;
  }
  function topSlash(s) { var d = 0, i, k = -1, n = 0; for (i = 0; i < s.length; i++) { var c = s[i]; if ('([{'.indexOf(c) >= 0) d++; else if (')]}'.indexOf(c) >= 0) d--; else if (d === 0 && c === '/' && s[i - 1] === ' ' && s[i + 1] === ' ') { k = i - 1; n++; } } return n === 1 ? k : -1; }
  function topStrip(s) { var d = 0, o = '', i; for (i = 0; i < s.length; i++) { var c = s[i]; if ('([{'.indexOf(c) >= 0) d++; else if (')]}'.indexOf(c) >= 0) d--; else if (d === 0) o += c; } return o; }
  function toTex(str) {
    var t = String(str), pre = '', k = t.indexOf(': ');
    if (k > 0 && !/[=_^]/.test(t.slice(0, k))) { /* "T_C: …" starts with a symbol, so it is not a text label */ pre = '\\text{' + t.slice(0, k).replace(/[\\{}$%&#_^~]/g, ' ') + ':}\\;\\; '; t = t.slice(k + 2); }
    var parts = [], cur = '', d = 0, i;
    for (i = 0; i < t.length; i++) { var c = t[i]; if ('([{'.indexOf(c) >= 0) d++; else if (')]}'.indexOf(c) >= 0) d--; if (d === 0 && c === '=' ) { parts.push(cur); cur = ''; parts.push('='); } else cur += c; }
    parts.push(cur);
    return pre + parts.map(function (p) { return p === '=' ? '=' : (p.trim() ? frac(p.trim()) : ''); }).join(' ');
  }
  function ocTex(str) {
    var s = String(str), words = (s.replace(/^[^:]*:\s/, '').match(/[A-Za-z]{4,}/g) || []).filter(function (w) { return !FUNCS[w.toLowerCase()]; });
    if (words.length >= 3) return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); /* a sentence, not a formula: leave as text */
    var tx = toTex(s);
    return '<span class="oc-tex" data-tex="' + tx.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') + '">' + s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</span>';
  }
  window.ocTex = ocTex; window.ocToTex = toTex;
  function renderTex(scope) {
    if (!window.katex) return;
    [].slice.call((scope || root).querySelectorAll('.oc-tex:not([data-ok])')).forEach(function (el) {
      var src = el.getAttribute('data-tex'); el.setAttribute('data-ok', '1');
      try { window.katex.render(src, el, { throwOnError: true, displayMode: false, strict: 'ignore' }); } catch (e) { el.setAttribute('data-ok', 'fail'); }
    });
  }
  window.addEventListener('load', function () { renderTex(); });
  var tt = setInterval(function () { if (window.katex) { clearInterval(tt); renderTex(); } }, 300); setTimeout(function () { clearInterval(tt); }, 15000);
  var busy = false, mo = new MutationObserver(function (list) {
    if (busy) return; busy = true;
    try { list.forEach(function (m) { [].slice.call(m.addedNodes).forEach(walk); }); renderTex(); } finally { busy = false; }
  });
  walk(root); mo.observe(root, { childList: true, subtree: true });
})();
