/* Hybrid engineering courses analytics (/hybrid-engineering-courses). Data: app/data/hybrid_courses.json, embedded in the page. */
(function () {
  'use strict';
  var D = JSON.parse(document.getElementById('hy-data').textContent), B = D.branches;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var V = { genuinely_valuable: 'Valuable', genuinely_valuable_at_A_only: 'Valuable at top colleges only', marketing_trap: 'Marketing trap' };
  var VC = { genuinely_valuable: '#1F8B5C', genuinely_valuable_at_A_only: '#E3A82B', marketing_trap: '#C23A3A' };
  var FC = { A: '#0E3A8A', B: '#1E88A8', C: '#C24F00', D: '#1F8B5C', E: '#7C3AED' };
  var FAM = {}; D.families.forEach(function (f) { FAM[f.id] = f.name; });
  var BY = {}; B.forEach(function (b) { BY[b.id] = b; b.onTrapList = D.trap_top5.indexOf(b.id) >= 0; b.topPick = D.valuable_top5.indexOf(b.id) >= 0; });
  var badge = function (b) { return '<span class="hy-v v-' + b.bucket + '">' + esc(V[b.bucket] || b.bucket) + '</span>' + (b.onTrapList ? ' <span class="hy-v v-caution" title="' + esc(b.caution || '') + '">On the caution list</span>' : ''); };
  /* fee bands: "₹8-25L total" -> [8, 25] lakh; "$18,000-$35,000" -> [18, 35] thousand */
  function range(s) {
    if (!s || /not applicable/i.test(s)) return null;
    var n = (String(s).replace(/,/g, '').match(/\d+(\.\d+)?/g) || []).map(Number);
    if (!n.length) return null;
    if (/\$/.test(s)) n = n.map(function (x) { return x >= 1000 ? x / 1000 : x; });
    return [n[0], n.length > 1 ? n[1] : n[0]];
  }
  B.forEach(function (b) { b.priv = range(b.fee_range && b.fee_range.private_inr); b.nri = range(b.fee_range && b.fee_range.nri_usd); });
  var NS = 'http://www.w3.org/2000/svg', IMG = D.img || {};
  var tile = function (b, lazy) { return IMG[b.id] ? '<img class="hy-tile" src="' + esc(IMG[b.id]) + '" width="900" height="450"' + (lazy ? ' loading="lazy"' : '') + ' alt="Illustration for ' + esc(b.name) + '">' : ''; };

  /* ---------- header ---------- */
  var med = B.map(function (b) { return b.median_package_lpa; }).sort(function (a, b) { return a - b; });
  var cnt = function (k) { return B.filter(function (b) { return b.bucket === k; }).length; };
  $('kpis').innerHTML = [[B.length, 'hybrid branches'], [D.families.length, 'branch families'], [cnt('genuinely_valuable'), 'valuable at most good colleges'],
    [cnt('genuinely_valuable_at_A_only'), 'valuable at top colleges only'], [D.trap_top5.length, 'on the caution list'], ['₹' + med[0] + '–' + med[med.length - 1] + 'L', 'median package range (estimate)']]
    .map(function (k) { return '<div><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');

  /* ---------- tabs ---------- */
  var TABS = ['overview', 'analytics', 'explore', 'pairs', 'compare', 'check'];
  function show(t, noScroll) {
    if (TABS.indexOf(t) < 0) t = 'overview';
    document.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.dataset.panel !== t; });
    document.querySelectorAll('#tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === t ? 'true' : 'false'); if (b.dataset.tab === t && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
    try { history.replaceState(null, '', '#' + t); } catch (e) { /* file preview */ }
    if (!noScroll) { var top = $('tabs').getBoundingClientRect().top + window.scrollY - 4; if (window.scrollY > top) window.scrollTo(0, top); }
  }
  $('tabs').addEventListener('click', function (e) { var b = e.target.closest('button[data-tab]'); if (b) show(b.dataset.tab); });
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); openBranch(o.dataset.open); }
    var g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); show(g.dataset.go); }
  });

  /* ---------- small SVG helpers ---------- */
  function el(n, a, txt) { var x = document.createElementNS(NS, n); Object.keys(a || {}).forEach(function (k) { x.setAttribute(k, a[k]); }); if (txt != null) x.textContent = txt; return x; }
  function hbars(rows, opt) {
    /* rows: {label, v (number) or [lo, hi], color, id, tip}; opt: {max, unit, fmt} */
    var W = opt.W || 760, L = opt.L || 250, R = 70, rh = opt.rh || 26, H = rows.length * rh + 26, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': opt.aria || 'Bar chart' });
    var max = opt.max || Math.max.apply(null, rows.map(function (r) { return Array.isArray(r.v) ? r.v[1] : r.v; }));
    var x = function (v) { return L + (W - L - R) * v / max; };
    for (var t = 0; t <= 4; t++) { var tv = max * t / 4, tx = x(tv); svg.appendChild(el('line', { x1: tx, x2: tx, y1: 4, y2: H - 20, stroke: '#EFE7D4' })); svg.appendChild(el('text', { x: tx, y: H - 6, 'text-anchor': 'middle', 'class': 'lbl' }, (opt.fmt || String)(Math.round(tv)))); }
    rows.forEach(function (r, i) {
      var y = 6 + i * rh, g = el('g', { 'class': 'bar', 'data-open': r.id || '', tabindex: r.id ? 0 : -1, role: r.id ? 'button' : 'img', 'aria-label': r.label + ': ' + r.tip });
      g.appendChild(el('title', {}, r.label + ': ' + r.tip));
      g.appendChild(el('text', { x: L - 8, y: y + 15, 'text-anchor': 'end' }, r.label.length > (opt.cut || 34) ? r.label.slice(0, (opt.cut || 34) - 1) + '…' : r.label));
      var lo = Array.isArray(r.v) ? r.v[0] : 0, hi = Array.isArray(r.v) ? r.v[1] : r.v;
      g.appendChild(el('rect', { 'class': 'b', x: x(lo), y: y + 3, width: Math.max(3, x(hi) - x(lo)), height: rh - 9, rx: 4, fill: r.color }));
      g.appendChild(el('text', { x: x(hi) + 6, y: y + 15, 'font-weight': 700 }, r.text));
      svg.appendChild(g);
    });
    svg.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('[data-open]'); if (g && g.dataset.open && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openBranch(g.dataset.open); } });
    return svg;
  }
  function donut(parts, label) {
    var svg = el('svg', { viewBox: '0 0 150 150', role: 'img', 'aria-label': label }), tot = parts.reduce(function (s, p) { return s + p.n; }, 0), a0 = -Math.PI / 2;
    parts.forEach(function (p) {
      if (!p.n) return;
      var a1 = a0 + 2 * Math.PI * p.n / tot, big = a1 - a0 > Math.PI ? 1 : 0, r = 62, ri = 38, c = 75;
      var d = 'M' + (c + r * Math.cos(a0)) + ' ' + (c + r * Math.sin(a0)) + ' A' + r + ' ' + r + ' 0 ' + big + ' 1 ' + (c + r * Math.cos(a1)) + ' ' + (c + r * Math.sin(a1)) +
        ' L' + (c + ri * Math.cos(a1)) + ' ' + (c + ri * Math.sin(a1)) + ' A' + ri + ' ' + ri + ' 0 ' + big + ' 0 ' + (c + ri * Math.cos(a0)) + ' ' + (c + ri * Math.sin(a0)) + 'Z';
      var path = el('path', { d: d, fill: p.color }); path.appendChild(el('title', {}, p.label + ': ' + p.n)); svg.appendChild(path); a0 = a1;
    });
    svg.appendChild(el('text', { x: 75, y: 80, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700 }, tot));
    return svg;
  }
  var legend = function (parts) { return '<div class="hy-legend">' + parts.map(function (p) { return '<span><i style="background:' + p.color + '"></i>' + esc(p.label) + ' (' + p.n + ')</span>'; }).join('') + '</div>'; };

  /* ---------- overview ---------- */
  var pick = function (id, note) { var b = BY[id]; return b ? '<li><button type="button" data-open="' + id + '"><span><b>' + esc(b.name) + '</b><small>' + esc(note) + '</small></span></button></li>' : ''; };
  var sur = BY[D.surprise.id];
  $('p-overview').innerHTML =
    '<div class="hy-card hy-rule"><h2>The rule we never break</h2><p style="margin:0">' + esc(D.rule) + ' <b>College &gt; branch &gt; specialisation.</b> Choose the best college you can, then the strongest parent branch, and only then let the hybrid label decide.</p>' +
    '<div class="hy-steps">' + D.framework.map(function (s, i) { return (i ? '<i>→</i>' : '') + '<span>' + (i + 1) + '. ' + esc(s) + '</span>'; }).join('') + '</div></div>' +
    '<div class="hy-grid">' +
    '<div class="hy-card"><h2>✓ Worth it at good colleges</h2><p class="hy-note">The five hybrids with demand that is structural, not hype.</p><ul class="hy-picks">' + D.valuable_top5.map(function (id) { return pick(id, '≈ ₹' + BY[id].median_package_lpa + 'L median · ' + BY[id].family_name); }).join('') + '</ul></div>' +
    '<div class="hy-card"><h2>⚠ The caution list</h2><p class="hy-note">Check these hard before paying a higher fee for the label.</p><ul class="hy-picks">' + D.trap_top5.map(function (id) { return pick(id, BY[id].caution || ''); }).join('') + '</ul></div>' +
    '<div class="hy-card hy-surprise"><h2>★ The surprise</h2><h3>' + esc(D.surprise.title) + '</h3><p style="margin:4px 0 8px">' + esc(D.surprise.text) + '</p>' + (sur ? '<button class="hy-btn g" type="button" data-open="' + sur.id + '">Open the profile</button>' : '') + '</div>' +
    '</div>' +
    '<div class="hy-g2"><div class="hy-card hy-chart"><h2>Verdict by branch family</h2><p class="hy-note">How many hybrids in each family are worth it. Tap a bar for the branches.</p><div id="famChart"></div></div>' +
    '<div class="hy-card"><h2>Verdict mix</h2><div class="hy-donuts" id="mixDonut"></div><p class="hy-note">"Valuable at top colleges only" means the same label is a real programme at an IIT, IIIT or top private college and mostly a rebrand elsewhere.</p>' +
    '<button class="hy-btn" type="button" data-go="explore" style="margin-top:8px">Explore all 18 branches →</button></div></div>';
  var mix = Object.keys(V).map(function (k) { return { label: V[k], n: cnt(k), color: VC[k] }; });
  var md = $('mixDonut'); md.appendChild(donut(mix, 'Branches by verdict')); md.insertAdjacentHTML('beforeend', legend(mix));
  /* stacked bars per family */
  (function () {
    var W = 560, L = 190, rh = 34, H = D.families.length * rh + 10, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Verdict by family' }), max = Math.max.apply(null, D.families.map(function (f) { return f.count; }));
    D.families.forEach(function (f, i) {
      var y = 4 + i * rh, x0 = L, g = el('g', { 'class': 'bar', 'data-fam': f.id, tabindex: 0, role: 'button', 'aria-label': f.name });
      g.appendChild(el('text', { x: L - 8, y: y + 19, 'text-anchor': 'end' }, f.name));
      Object.keys(V).forEach(function (k) {
        var n = B.filter(function (b) { return b.family === f.id && b.bucket === k; }).length; if (!n) return;
        var w = (W - L - 20) * n / max; var r = el('rect', { 'class': 'b', x: x0, y: y + 4, width: w - 2, height: rh - 10, rx: 4, fill: VC[k] }); r.appendChild(el('title', {}, f.name + ' · ' + V[k] + ': ' + n));
        g.appendChild(r); g.appendChild(el('text', { x: x0 + w / 2 - 1, y: y + 19, 'text-anchor': 'middle', fill: '#fff', 'font-weight': 700 }, n)); x0 += w;
      });
      svg.appendChild(g);
    });
    svg.addEventListener('click', function (e) { var g = e.target.closest('[data-fam]'); if (g) { F.fam = g.dataset.fam; F.bucket = ''; F.q = ''; drawFilters(); drawCards(); show('explore'); } });
    svg.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('[data-fam]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); F.fam = g.dataset.fam; F.bucket = ''; F.q = ''; drawFilters(); drawCards(); show('explore'); } });
    $('famChart').appendChild(svg); $('famChart').insertAdjacentHTML('beforeend', legend(mix));
  })();

  /* ---------- analytics ---------- */
  $('p-analytics').innerHTML =
    '<div class="hy-card hy-chart"><h2>Median package by branch</h2><p class="hy-note">₹ lakh a year, all college tiers taken together (estimate). Colour = verdict. Tap a bar for the profile. The median at a top college can be two to three times this; at a weak college, half.</p><div id="medChart"></div></div>' +
    '<div class="hy-g2"><div class="hy-card hy-chart"><h2>Private-college fee band</h2><p class="hy-note">Whole programme, ₹ lakh. The bar runs from the low to the high end reported.</p><div id="privChart"></div></div>' +
    '<div class="hy-card hy-chart"><h2>NRI fee band</h2><p class="hy-note">Whole programme, US$ thousand, for NRI or DASA seats. Government and IIT seats cost far less; see each profile.</p><div id="nriChart"></div></div></div>' +
    '<div class="hy-card hy-chart"><h2>Average median package by family</h2><p class="hy-note">Simple average of the branch medians in each family (estimate).</p><div id="famMed"></div></div>';
  var byMed = B.slice().sort(function (a, b) { return b.median_package_lpa - a.median_package_lpa; });
  $('medChart').appendChild(hbars(byMed.map(function (b) { return { label: b.name, v: b.median_package_lpa, color: VC[b.bucket], id: b.id, text: '₹' + b.median_package_lpa + 'L', tip: '≈ ₹' + b.median_package_lpa + 'L median · ' + V[b.bucket] }; }), { aria: 'Median package by branch', fmt: function (v) { return '₹' + v + 'L'; } }));
  $('medChart').insertAdjacentHTML('beforeend', legend(mix));
  var withPriv = B.filter(function (b) { return b.priv; }).sort(function (a, b) { return b.priv[1] - a.priv[1]; });
  $('privChart').appendChild(hbars(withPriv.map(function (b) { return { label: b.name, v: b.priv, color: FC[b.family], id: b.id, text: '₹' + b.priv[0] + '–' + b.priv[1] + 'L', tip: b.fee_range.private_inr }; }), { W: 520, L: 200, rh: 24, cut: 26, aria: 'Private-college fee bands', fmt: function (v) { return '₹' + v + 'L'; } }));
  var withNri = B.filter(function (b) { return b.nri; }).sort(function (a, b) { return b.nri[1] - a.nri[1]; });
  $('nriChart').appendChild(hbars(withNri.map(function (b) { return { label: b.name, v: b.nri, color: FC[b.family], id: b.id, text: '$' + b.nri[0] + '–' + b.nri[1] + 'k', tip: b.fee_range.nri_usd }; }), { W: 520, L: 200, rh: 24, cut: 26, aria: 'NRI fee bands', fmt: function (v) { return '$' + v + 'k'; } }));
  var famLeg = D.families.map(function (f) { return { label: f.name, n: f.count, color: FC[f.id] }; });
  $('privChart').insertAdjacentHTML('beforeend', legend(famLeg)); $('nriChart').insertAdjacentHTML('beforeend', legend(famLeg));
  $('famMed').appendChild(hbars(D.families.map(function (f) {
    var xs = B.filter(function (b) { return b.family === f.id; }).map(function (b) { return b.median_package_lpa; }), avg = Math.round(10 * xs.reduce(function (s, x) { return s + x; }, 0) / xs.length) / 10;
    return { label: f.name, v: avg, color: FC[f.id], text: '₹' + avg + 'L', tip: '≈ ₹' + avg + 'L average of ' + xs.length + ' branches' };
  }), { aria: 'Average median package by family', fmt: function (v) { return '₹' + v + 'L'; } }));

  /* ---------- explore ---------- */
  var F = { fam: '', bucket: '', q: '', sort: 'median' };
  $('p-explore').innerHTML = '<div class="hy-filters" id="flt"></div><p class="hy-note" id="fcount" style="margin:0"></p><div class="hy-cards" id="cards"></div>';
  function drawFilters() {
    var b = function (k, v, t) { return '<button type="button" data-f="' + k + '" data-v="' + v + '" aria-pressed="' + (F[k] === v) + '">' + esc(t) + '</button>'; };
    $('flt').innerHTML = '<div class="hy-fl"><small>Family</small>' + b('fam', '', 'All') + D.families.map(function (f) { return b('fam', f.id, f.name); }).join('') + '</div>' +
      '<div class="hy-fl"><small>Verdict</small>' + b('bucket', '', 'All') + Object.keys(V).map(function (k) { return b('bucket', k, V[k]); }).join('') + b('bucket', 'caution', 'Caution list') + '</div>' +
      '<input type="search" id="fq" placeholder="Search a branch, college or skill" aria-label="Search branches" value="' + esc(F.q) + '">' +
      '<label class="hy-small">Sort <select id="fs" aria-label="Sort branches"><option value="median">Highest median first</option><option value="name">A to Z</option><option value="fee">Lowest private fee first</option></select></label>';
    $('fs').value = F.sort;
  }
  $('p-explore').addEventListener('click', function (e) { var x = e.target.closest('button[data-f]'); if (x) { F[x.dataset.f] = x.dataset.v; drawFilters(); drawCards(); } });
  $('p-explore').addEventListener('input', function (e) { if (e.target.id === 'fq') { F.q = e.target.value.trim().toLowerCase(); drawCards(); } });
  $('p-explore').addEventListener('change', function (e) { if (e.target.id === 'fs') { F.sort = e.target.value; drawCards(); } });
  function drawCards() {
    var maxM = Math.max.apply(null, B.map(function (b) { return b.median_package_lpa; }));
    var list = B.filter(function (b) {
      if (F.fam && b.family !== F.fam) return false;
      if (F.bucket === 'caution' ? !b.onTrapList : (F.bucket && b.bucket !== F.bucket)) return false;
      if (F.q && (b.name + ' ' + b.parent + ' ' + b.family_name + ' ' + b.what_it_is + ' ' + b.colleges_A.join(' ') + ' ' + b.colleges_B.join(' ')).toLowerCase().indexOf(F.q) < 0) return false;
      return true;
    });
    list.sort(F.sort === 'name' ? function (a, b) { return a.name.localeCompare(b.name); } : F.sort === 'fee' ? function (a, b) { return (a.priv ? a.priv[0] : 999) - (b.priv ? b.priv[0] : 999); } : function (a, b) { return b.median_package_lpa - a.median_package_lpa; });
    $('fcount').textContent = list.length + ' of ' + B.length + ' branches';
    $('cards').innerHTML = list.length ? list.map(function (b) {
      return '<button type="button" class="hy-bc" data-open="' + b.id + '" style="--c:' + FC[b.family] + '">' + tile(b, true) + '<span class="fam">' + esc(b.family_name) + ' · parent: ' + esc(b.parent) + '</span><h3>' + esc(b.name) + '</h3><span>' + badge(b) + '</span>' +
        '<span class="hy-meter"><span>Median (est.)</span><span class="tr"><i style="width:' + (100 * b.median_package_lpa / maxM) + '%;background:' + VC[b.bucket] + '"></i></span><b>₹' + b.median_package_lpa + 'L</b></span>' +
        '<span class="hy-meter"><span>Private fee</span><span class="tr"><i style="width:' + (b.priv ? 100 * b.priv[1] / 40 : 0) + '%;background:' + FC[b.family] + '"></i></span><b>' + (b.priv ? '₹' + b.priv[0] + '–' + b.priv[1] + 'L' : '—') + '</b></span>' +
        '<p>' + esc((b.pair && b.pair.hybrid_short) || '') + '</p></button>';
    }).join('') : '<div class="hy-card">No branch matches. Clear a filter to see more.</div>';
  }
  drawFilters(); drawCards();

  /* ---------- hybrid vs parent ---------- */
  var parents = []; B.forEach(function (b) { if (parents.indexOf(b.parent) < 0) parents.push(b.parent); });
  var PP = '';
  $('p-pairs').innerHTML = '<div class="hy-card"><h2>Hybrid or the parent branch?</h2><p class="hy-note" style="margin:0">Choosing between a pure branch and its hybrid at the same college, or across two colleges of the same tier? Each pair shows what you gain and what you give up.</p></div><div class="hy-filters"><div class="hy-fl" id="pfl"><small>Parent</small></div></div><div class="hy-grid" id="pairs" style="grid-template-columns:minmax(0,1fr)"></div>';
  function drawPairs() {
    $('pfl').innerHTML = '<small>Parent</small>' + ['', ].concat(parents).map(function (p) { return '<button type="button" data-p="' + esc(p) + '" aria-pressed="' + (PP === p) + '">' + esc(p || 'All') + '</button>'; }).join('');
    $('pairs').innerHTML = B.filter(function (b) { return b.pair && (!PP || b.parent === PP); }).map(function (b) {
      return '<div class="hy-pair"><div class="pure"><span class="tag">Pure</span><h3>' + esc(b.pair.pure) + '</h3><p>' + esc(b.pair.pure_desc) + '</p></div><div class="vs">vs</div>' +
        '<div class="hyb"><span class="tag">Hybrid</span><h3>' + esc(b.name) + '</h3><p>' + esc(b.pair.hybrid_short) + '</p><div class="foot">' + badge(b) + '<span>≈ ₹' + b.median_package_lpa + 'L median</span><button type="button" class="hy-link" data-open="' + b.id + '">Full profile →</button></div></div></div>';
    }).join('');
  }
  $('p-pairs').addEventListener('click', function (e) { var x = e.target.closest('button[data-p]'); if (x) { PP = x.dataset.p; drawPairs(); } });
  drawPairs();

  /* ---------- compare ---------- */
  var opts = B.map(function (b) { return '<option value="' + b.id + '">' + esc(b.name) + '</option>'; }).join('');
  $('p-compare').innerHTML = '<div class="hy-card"><h2>Compare up to three branches</h2><p class="hy-note">Pick the branches you are weighing; the table lines them up row by row.</p><div class="hy-pick" style="margin-top:8px">' +
    [0, 1, 2].map(function (i) { return '<select id="c' + i + '" aria-label="Branch ' + (i + 1) + '"><option value="">' + (i === 2 ? 'Optional third branch' : 'Choose a branch') + '</option>' + opts + '</select>'; }).join('') + '</div></div><div class="hy-tablewrap" id="cmp"></div>';
  $('c0').value = 'cse-aiml'; $('c1').value = 'cse-cyber';
  function drawCompare() {
    var sel = [0, 1, 2].map(function (i) { return BY[$('c' + i).value]; }).filter(Boolean);
    if (!sel.length) { $('cmp').innerHTML = '<p style="padding:12px">Choose at least one branch.</p>'; return; }
    var row = function (h, f) { return '<tr><th scope="row">' + h + '</th>' + sel.map(function (b) { return '<td>' + f(b) + '</td>'; }).join('') + '</tr>'; };
    var ul = function (a) { return '<ul class="hy-list">' + (a || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
    $('cmp').innerHTML = '<table class="hy-table"><thead><tr><th></th>' + sel.map(function (b) { return '<th>' + esc(b.name) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      row('Verdict', badge) + row('Median package (est.)', function (b) { return '<b>≈ ₹' + b.median_package_lpa + 'L</b>'; }) + row('Parent branch', function (b) { return esc(b.parent); }) +
      row('What it is', function (b) { return esc(b.what_it_is); }) + row('Placements by tier', function (b) { return esc(b.placements); }) +
      row('Fees', function (b) { return 'Govt: ' + esc(b.fee_range.govt_inr) + '<br>Private: ' + esc(b.fee_range.private_inr) + '<br>NRI: ' + esc(b.fee_range.nri_usd); }) +
      row('Top-tier colleges', function (b) { return esc(b.colleges_A.join(', ')); }) + row('Consider it if', function (b) { return ul(b.reasons_to_consider); }) +
      row('Avoid it if', function (b) { return ul(b.reasons_to_avoid); }) + row('AI impact', function (b) { return esc(b.ai_impact); }) + row('Verdict in full', function (b) { return esc(b.verdict); }) + '</tbody></table>';
  }
  $('p-compare').addEventListener('change', drawCompare); drawCompare();

  /* ---------- trap checker ---------- */
  $('p-check').innerHTML = '<div class="hy-g2"><div class="hy-card"><h2>Is this hybrid a marketing trap?</h2><p class="hy-note">Think of one college\'s hybrid programme and tick every warning sign that is true. Check the department page, faculty list, lab photos and the placement report for that programme.</p><ul class="hy-check" id="flags"></ul></div>' +
    '<div class="hy-card"><h2>Risk</h2><div class="hy-risk"><svg viewBox="0 0 170 100" id="gauge" role="img" aria-label="Trap risk"></svg><div><b id="rk"></b><p class="hy-note" id="rt" style="margin:4px 0 0"></p></div></div>' +
    '<h3 style="margin-top:14px">Five questions to ask the college</h3><ol class="hy-list" id="five"></ol><button class="hy-btn g" type="button" id="clr" style="margin-top:10px">Clear ticks</button></div></div>';
  $('flags').innerHTML = D.trap_flags.map(function (t, i) { return '<li><label><input type="checkbox" data-i="' + i + '"><span>' + esc(t) + '</span></label></li>'; }).join('');
  $('five').innerHTML = D.five_questions.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('');
  function gauge() {
    var n = document.querySelectorAll('#flags input:checked').length, tot = D.trap_flags.length, f = n / tot, g = $('gauge');
    while (g.firstChild) g.removeChild(g.firstChild);
    var arc = function (a0, a1, col) { var r = 70, c = [85, 88]; var p = function (a) { return [c[0] - r * Math.cos(a), c[1] - r * Math.sin(a)]; }; var s = p(a0), e = p(a1); g.appendChild(el('path', { d: 'M' + s[0] + ' ' + s[1] + ' A' + r + ' ' + r + ' 0 0 1 ' + e[0] + ' ' + e[1], fill: 'none', stroke: col, 'stroke-width': 16 })); };
    arc(0, Math.PI / 3, '#1F8B5C'); arc(Math.PI / 3, 2 * Math.PI / 3, '#E3A82B'); arc(2 * Math.PI / 3, Math.PI, '#C23A3A');
    var a = Math.PI * f; g.appendChild(el('line', { x1: 85, y1: 88, x2: 85 - 58 * Math.cos(a), y2: 88 - 58 * Math.sin(a), stroke: '#0E1B3D', 'stroke-width': 4, 'stroke-linecap': 'round' }));
    g.appendChild(el('circle', { cx: 85, cy: 88, r: 6, fill: '#0E1B3D' }));
    var lvl = n <= 1 ? ['Low risk', 'Few warning signs. Still confirm the placement median for this exact programme.'] : n <= 3 ? ['Look closer', 'Several warning signs. Ask the five questions in writing and compare with the plain parent branch at the same college.'] : ['High risk', 'Many warning signs: the label is probably marketing. The plain parent branch, or a better college, is likely the safer choice.'];
    $('rk').textContent = lvl[0] + ' · ' + n + ' of ' + tot + ' signs'; $('rt').textContent = lvl[1];
  }
  $('flags').addEventListener('change', gauge);
  $('clr').addEventListener('click', function () { document.querySelectorAll('#flags input').forEach(function (c) { c.checked = false; }); gauge(); });
  gauge();

  /* ---------- profile ---------- */
  var dlg = $('dlg');
  function years(s) { var parts = String(s || '').split(/Yr\s*(\d)\s*:/).slice(1), out = []; for (var i = 0; i < parts.length; i += 2) out.push('<div><b>Year ' + parts[i] + '</b>' + esc(parts[i + 1].trim().replace(/\.$/, '')) + '</div>'); return out.length ? '<div class="hy-years">' + out.join('') + '</div>' : '<p>' + esc(s) + '</p>'; }
  function openBranch(id) {
    var b = BY[id]; if (!b) return;
    var ul = function (a) { return '<ul class="hy-list">' + (a || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
    $('dlg-body').innerHTML = '<div class="hy-dh"><div><div class="fam">' + esc(b.family_name) + ' · parent: ' + esc(b.parent) + '</div><h2 id="dlg-h">' + esc(b.name) + '</h2><div style="margin-top:6px">' + badge(b) + ' <span class="hy-v" style="background:#fff;color:#0E3A8A">≈ ₹' + b.median_package_lpa + 'L median</span></div></div>' +
      '<div style="display:flex;gap:6px"><button type="button" id="dprint">Print</button><button type="button" id="dclose">Close</button></div></div><div class="hy-db">' +
      (IMG[b.id] ? '<figure class="hy-hero-img">' + tile(b) + '<figcaption>Illustration made in Canva, not a photograph of a college.</figcaption></figure>' : '') + '<div class="hy-verdict"><b>Our verdict.</b> ' + esc(b.verdict) + '</div>' + (b.caution ? '<div class="hy-warnbox"><b>On the caution list:</b> ' + esc(b.caution) + '</div>' : '') + (b.check ? '<div class="hy-warnbox"><b>Check first:</b> ' + esc(b.check) + '</div>' : '') +
      '<div><h3>What it actually is</h3><p style="margin:0">' + esc(b.what_it_is) + '</p></div>' +
      (b.pair ? '<div class="hy-pair"><div class="pure"><span class="tag">Pure</span><h3>' + esc(b.pair.pure) + '</h3><p>' + esc(b.pair.pure_desc) + '</p></div><div class="vs">vs</div><div class="hyb"><span class="tag">Hybrid</span><h3>' + esc(b.name) + '</h3><p>' + esc(b.pair.hybrid_short) + '</p></div></div>' : '') +
      '<div><h3>Four-year curriculum</h3>' + years(b.curriculum) + '</div>' +
      '<div><h3>Placements</h3><p style="margin:0">' + esc(b.placements) + '</p></div>' +
      '<div><h3>Fees (whole programme, estimate)</h3><div class="hy-fees"><div><b>Government</b>' + esc(b.fee_range.govt_inr) + '</div><div><b>Private</b>' + esc(b.fee_range.private_inr) + '</div><div><b>NRI / DASA</b>' + esc(b.fee_range.nri_usd) + '</div></div></div>' +
      '<div><h3>Where it is real</h3><div class="hy-tiers"><div class="tA"><b>Top tier: genuine</b>' + ul(b.colleges_A) + '</div><div class="tB"><b>Middle tier: decent</b>' + ul(b.colleges_B) + '</div><div class="tC"><b>Lower tier: be careful</b>' + ul(b.colleges_C) + '</div></div><p class="hy-note">' + esc(b.nirf_proxy) + '</p></div>' +
      '<div class="hy-pc"><div class="pro"><b>Consider it if</b>' + ul(b.reasons_to_consider) + '</div><div class="con"><b>Avoid it if</b>' + ul(b.reasons_to_avoid) + '</div></div>' +
      '<div><h3>Why students pick it</h3>' + ul(b.benefits) + '</div>' +
      '<div><h3>AI impact</h3><p style="margin:0">' + esc(b.ai_impact) + '</p></div>' +
      '<p class="hy-small">Figures are EduAakashaA planning estimates, not official data. Confirm the programme, fee and placement report with the college.</p></div>';
    $('dclose').onclick = function () { dlg.close(); }; $('dprint').onclick = function () { window.print(); };
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    dlg.scrollTop = 0;
  }
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  window.addEventListener('hashchange', function () { show((location.hash || '').slice(1), true); });
  show((location.hash || '').slice(1), true);
})();
