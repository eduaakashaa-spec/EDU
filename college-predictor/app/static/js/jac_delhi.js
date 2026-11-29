(function () {
  'use strict';
  var D = window.EA_JAC || {};
  var ROUNDS = D.rounds || [], RIDS = ROUNDS.map(function (r) { return r.id; }), REF = D.ref || '2026-4';
  var NAVY = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RED = '#C23A3A', GREY = '#8C93A6';
  var UCOL = { DTU: OR, NSUT: NAVY, IIITD: GR, IGDTUW: '#B5338A', DSEU: '#7A4FD6' };
  var UORDER = ['DTU', 'NSUT', 'IIITD', 'IGDTUW', 'DSEU'];
  var FAM_ORDER = ['CSE', 'AI', 'IT', 'MATH', 'ENTC', 'ELEC', 'MECH', 'CIVIL', 'CHEM'];
  var FN = D.famNames || {}, UN = D.univ || {}, CATS = D.cats || [];
  var CN = D.catNames || {};
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var nf = function (n) { return n == null ? '–' : Math.round(n).toLocaleString('en-IN'); };
  var rlab = function (rid) { var r = ROUNDS.filter(function (x) { return x.id === rid; })[0]; return r ? r.year + ' Round ' + r.round : rid; };
  var rshort = function (rid) { var r = ROUNDS.filter(function (x) { return x.id === rid; })[0]; return r ? r.year + ' R' + r.round : rid; };
  var catLabel = function (c) { return (CN[c.slice(0, 2)] || c.slice(0, 2)) + (c.slice(2, 4) === 'GL' ? ', girls' : '') + (c[4] === 'D' ? ', Delhi' : ', outside Delhi'); };
  var ushort = function (u) { return (UN[u] || {}).short || u; };
  var store = { get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } } };
  var charts = {};
  if (window.Chart) { Chart.defaults.font.family = "'Plus Jakarta Sans',sans-serif"; Chart.defaults.font.size = 11; }
  function mk(id, cfg) { if (!window.Chart || !$(id)) return; if (charts[id]) charts[id].destroy(); charts[id] = new Chart($(id), cfg); }
  function pd(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fd(s) { return pd(s).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function seg(id, cb) { var el = $(id); if (!el) return; el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; el.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); cb(b.dataset.v); }); }
  function segVal(id) { var b = $(id).querySelector('[aria-pressed=true]'); return b ? b.dataset.v : null; }
  function heat(v) { // closing rank -> colour (log scale; small rank = dark)
    if (v == null) return '#F4F1E8';
    var t = Math.max(0, Math.min(1, 1 - (Math.log10(v) - 3.8) / 1.5));
    var a = [232, 223, 200], b = [14, 58, 138];
    return 'rgb(' + a.map(function (x, i) { return Math.round(x + (b[i] - x) * t); }).join(',') + ')';
  }
  function web(u) { var s = (UN[u] || {}).site; return s ? ' <a class="jd-web" href="' + esc(s) + '" target="_blank" rel="noopener nofollow" title="Official website (opens in a new tab)" onclick="event.stopPropagation()">Website ↗</a>' : ''; }
  var META = {}; (D.courses || []).forEach(function (c) { META[c.u + '|' + c.b] = c; });

  /* ---------- full official file (lazy) ---------- */
  var FULL = null, loading = null;
  function full() {
    if (FULL) return Promise.resolve(FULL);
    if (!loading) loading = fetch(window.EA_JAC_URL).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
      d.ci = {}; d.cats.forEach(function (c, i) { d.ci[c] = i; });
      d.rows.forEach(function (r) { var m = META[r.u + '|' + r.b] || {}; r.f = m.f || 'OTHER'; r.campus = m.campus || ''; r.district = m.district || ''; });
      FULL = d; return d;
    }).catch(function (e) { loading = null; netErr(); throw e; });
    return loading;
  }
  function netErr() {
    var p = document.querySelector('.jd-panel:not([hidden])'); if (!p || p.querySelector('.jd-neterr')) return;
    var n = document.createElement('div'); n.className = 'jd-card jd-note jd-neterr';
    n.innerHTML = '<strong>The closing-rank data did not load.</strong> Check your internet connection, then <button class="jd-btn" type="button">Try again</button>';
    n.querySelector('button').onclick = function () { var tab = p.id.replace('p-', ''); n.remove(); built[tab] = false; show(tab); if (tab === 'predict' && P.done) run(); };
    p.insertBefore(n, p.firstChild);
  }
  function cr(row, rid, cat) { var v = row.r[rid]; return v ? v[FULL.ci[cat]] : null; }
  function rowsOfU(d, u) { return d.rows.filter(function (r) { return r.u === u; }); }

  /* ---------- tabs and navigation ---------- */
  var built = {}, BUILD = {};
  function show(tab) {
    document.querySelectorAll('#tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === tab ? 'true' : 'false'); });
    document.querySelectorAll('.jd-panel').forEach(function (p) { p.hidden = p.id !== 'p-' + tab; });
    if (!built[tab] && BUILD[tab]) { BUILD[tab](); built[tab] = true; }
    var b = document.querySelector('#tabs button[data-tab="' + tab + '"]'); if (b && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'center' });
    try { history.replaceState(null, '', '#' + tab); } catch (e) { /* ignore */ }
  }
  $('tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(b.dataset.tab); });
  document.addEventListener('click', function (e) { var g = e.target.closest('[data-goto-tab]'); if (!g) return; e.preventDefault(); show(g.dataset.gotoTab); $('tabs').scrollIntoView({ behavior: 'smooth' }); });

  /* ---------- KPIs ---------- */
  (function () {
    var t1 = (D.top || [])[0];
    var k = [['20–28 Jan', 'JEE Main 2027 Session 1', 'Session 2: 2–7 Apr 2027'], ['5', 'universities, 15 campuses', 'DTU, NSUT, IIIT-D, IGDTUW, DSEU'],
      [D.n_live, 'B.Tech courses in 2026', 'official closing ranks 2024–2026'], [t1 ? nf(t1.d[REF]) : '–', 'earliest closing rank', t1 ? ushort(t1.u) + ' ' + t1.n + ' (Delhi General, 2026 R4)' : '']];
    $('kpis').innerHTML = k.map(function (x) { return '<div class="jd-kpi"><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span><small>' + esc(x[2]) + '</small></div>'; }).join('');
  })();

  /* ---------- overview ---------- */
  BUILD.overview = function () {
    $('dates').innerHTML = (D.dates || []).map(function (d) {
      var cls = d[4] === 'Official' ? 'd' : d[4] === 'Reported' ? 'p' : 'b';
      return '<div class="jd-gap ' + cls + '"><span class="m">' + fd(d[2]) + (d[3] !== d[2] ? ' – ' + fd(d[3]) : '') + ' · ' + d[4] + '</span><br><b>' + esc(d[1]) + '</b><br><span class="jd-ct">' + esc(d[5]) + '</span></div>';
    }).join('');
    $('pattern').innerHTML = (D.pattern || []).map(function (p) { return '<div class="jd-rate"><b>' + esc(p[0]) + '</b><span style="font-size:13px">' + esc(p[1]) + '</span></div>'; }).join('');
    mk('cSplit', { type: 'doughnut', data: { labels: ['Delhi region 85%', 'Outside Delhi 15%'], datasets: [{ data: [85, 15], backgroundColor: [NAVY, OR], borderWidth: 2 }] },
      options: { maintainAspectRatio: false, cutout: '58%', plugins: { legend: { position: 'right' } } } });
    var top = D.top || [], U = D.univStats || {}, mv = D.move || {}, h = D.hist || [];
    var t = top[0], dtu = top.filter(function (x) { return x.u === 'DTU' && x.b === 'CSE'; })[0], nsut = top.filter(function (x) { return x.u === 'NSUT' && x.b === 'CSE'; })[0];
    var ins = [
      t ? 'The hardest seat in 2026 was ' + ushort(t.u) + ' ' + t.n + ': it closed at Delhi General rank ' + nf(t.d[REF]) + ' in Round 4 (outside Delhi: ' + nf(t.o[REF]) + ').' : '',
      dtu && nsut ? 'DTU and NSUT are close rivals: DTU ' + dtu.n + ' closed at ' + nf(dtu.d[REF]) + ' and NSUT ' + nsut.n + ' at ' + nf(nsut.d[REF]) + ' (Delhi General, 2026 Round 4).' : '',
      'Outside-Delhi seats are only 15%, so they close much earlier: DTU CSE closed at ' + nf(dtu ? dtu.o[REF] : null) + ' for outside Delhi against ' + nf(dtu ? dtu.d[REF] : null) + ' for Delhi.',
      'Ranks keep moving after Round 1: from Round 1 to Round 4 of 2026 the median Delhi General closing rank rose by ' + (mv.DTU || 0) + '% at DTU, ' + (mv.NSUT || 0) + '% at NSUT and ' + (mv.DSEU || 0) + '% at DSEU. If you miss in Round 1, stay in the counselling.',
      'Only ' + ((h[0] || [0, 0])[1] + (h[1] || [0, 0])[1]) + ' of ' + D.n_live + ' courses closed within rank 25,000 for Delhi General; ' + ((h[4] || [0, 0])[1] + (h[5] || [0, 0])[1]) + ' closed past 1 lakh, most of them at DSEU and IGDTUW.',
      'Fees differ a lot: about ₹1.7 lakh a year at IGDTUW and ₹1.9 lakh at DSEU, ₹2.7 lakh at DTU and NSUT and ₹4.5 lakh at IIIT-Delhi in the first year.'
    ].filter(Boolean);
    $('insights').innerHTML = ins.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
  };
  $('ics').addEventListener('click', function () {
    var d8 = function (s) { return s.replace(/-/g, ''); }, nx = function (s) { var x = pd(s); x.setDate(x.getDate() + 1); return x.getFullYear() + String(x.getMonth() + 1).padStart(2, '0') + String(x.getDate()).padStart(2, '0'); };
    var clean = function (s) { return String(s).replace(/[\\;,]/g, function (c) { return '\\' + c; }); };
    var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//EduAakashaA//JAC Delhi 2027//EN', 'X-WR-CALNAME:JEE Main and JAC Delhi 2027'];
    (D.dates || []).forEach(function (d) { L.push('BEGIN:VEVENT', 'UID:' + d[0] + '-jacdelhi2027@eduaakashaa.com', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + d8(d[2]), 'DTEND;VALUE=DATE:' + nx(d[3]), 'SUMMARY:' + clean(d[1] + (d[4] !== 'Official' ? ' (' + d[4].toLowerCase() + ')' : '')), 'DESCRIPTION:' + clean(d[4] + '. ' + d[5] + ' Confirm on jacdelhi.admissions.nic.in.'), 'TRANSP:TRANSPARENT', 'END:VEVENT'); });
    L.push('END:VCALENDAR');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([L.join('\r\n')], { type: 'text/calendar' })); a.download = 'jac-delhi-2027-and-jee-main.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  });

  /* ---------- Delhi map ---------- */
  var RAMP = ['#FBF7EE', '#E8DFC8', '#B7C2DC', '#7B91C2', '#3D5DA3', '#0E3A8A'];
  var CAMP = D.campuses || [], ms = { filter: 'all', sel: null }, GEO = null, path = null, proj = null;
  function campOK(c) { return ms.filter === 'all' || c.u === ms.filter; }
  function agg() { var A = {}; CAMP.filter(campOK).forEach(function (c) { if (!c.district) return; var a = A[c.district] = A[c.district] || { n: 0, courses: 0, list: [] }; a.n++; a.courses += c.courses; a.list.push(c); }); return A; }
  BUILD.map = function () {
    seg('mFilter', function (v) { ms.filter = v; ms.sel = null; drawMap(); });
    $('ukey').innerHTML = UORDER.map(function (u) { return '<span><i style="background:' + UCOL[u] + '"></i>' + esc(ushort(u)) + '</span>'; }).join('');
    if (!window.d3) { $('mapSide').innerHTML = '<p class="jd-sub">The map could not load. The tables below still work.</p>'; }
    else d3.json(window.EA_DL_GEO).then(function (geo) {
      GEO = geo;
      var svg = d3.select('#dlMap'); proj = d3.geoMercator().fitSize([520, 600], geo);
      path = d3.geoPath().projection(proj);
      svg.append('g').attr('class', 'districts'); svg.append('g').attr('class', 'labels'); svg.append('g').attr('class', 'pins');
      svg.select('.districts').selectAll('path').data(geo.features).enter().append('path').attr('class', 'district').attr('d', path)
        .on('mousemove', function (ev, f) { tip(ev, '<b>' + esc(f.properties.district) + '</b><br>' + ((agg()[f.properties.district] || {}).n || 0) + ' campuses in this view<br><span>Click for the list</span>'); })
        .on('mouseleave', function () { $('mapTip').hidden = true; }).on('click', function (ev, f) { ms.sel = f.properties.district; drawMap(); });
      svg.select('.labels').selectAll('text').data(geo.features).enter().append('text').attr('class', 'dlabel')
        .attr('x', function (f) { return path.centroid(f)[0]; }).attr('y', function (f) { return path.centroid(f)[1]; }).text(function (f) { return f.properties.district; });
      drawMap();
    }).catch(function () { $('mapSide').innerHTML = '<p class="jd-sub">The map file could not load. The tables below still work.</p>'; });
    sideCharts();
  };
  function tip(ev, html) {
    var box = $('dlMap').getBoundingClientRect(), t = $('mapTip');
    t.innerHTML = html; t.hidden = false; t.style.left = Math.min(ev.clientX - box.left + 14, box.width - 220) + 'px'; t.style.top = Math.min(ev.clientY - box.top + 14, box.height - 90) + 'px';
  }
  function drawMap() {
    var A = agg(), max = Math.max.apply(null, Object.keys(A).map(function (k) { return A[k].courses; }).concat([1]));
    if (GEO) {
      d3.select('#dlMap .districts').selectAll('path').attr('fill', function (f) { var a = A[f.properties.district]; if (!a) return RAMP[0]; var r = a.courses / max; return r < .15 ? RAMP[1] : r < .35 ? RAMP[2] : r < .6 ? RAMP[3] : r < .85 ? RAMP[4] : RAMP[5]; })
        .classed('selected', function (f) { return f.properties.district === ms.sel; });
      d3.select('#dlMap .labels').selectAll('text').attr('fill', function (f) { var a = A[f.properties.district]; return a && a.courses / max >= .6 ? '#fff' : '#3A4259'; });
      var pts = CAMP.filter(campOK), xy = {};
      // campuses that sit within a pin's width of each other (Okhla, Shakarpur) are fanned out so each stays clickable
      var groups = [];
      pts.forEach(function (c) { var p = proj([c.lng, c.lat]), g0 = groups.filter(function (g) { return Math.hypot(g.x - p[0], g.y - p[1]) < 20; })[0]; if (g0) g0.list.push(c); else groups.push({ x: p[0], y: p[1], list: [c] }); });
      groups.forEach(function (g) { g.list.forEach(function (c, k) { var n = g.list.length, ang = 2 * Math.PI * k / n - Math.PI / 2; xy[c.n] = n > 1 ? [g.x + 12 * Math.cos(ang), g.y + 12 * Math.sin(ang)] : [g.x, g.y]; }); });
      d3.select('#dlMap .pins').selectAll('g.pin').remove();
      var sel = d3.select('#dlMap .pins').selectAll('g.pin').data(pts, function (c) { return c.n; });
      var g = sel.enter().append('g').attr('class', 'pin').attr('transform', function (c) { var p = xy[c.n]; return 'translate(' + p[0] + ',' + p[1] + ')'; })
        .on('mousemove', function (ev, c) { tip(ev, '<b>' + esc(c.n) + '</b><br>' + c.courses + ' course' + (c.courses === 1 ? '' : 's') + (c.best ? '<br>Hardest: ' + esc(c.bestN) + ' · ' + nf(c.best) : '')); })
        .on('mouseleave', function () { $('mapTip').hidden = true; }).on('click', function (ev, c) { ms.sel = c.district; drawMap(); });
      g.append('circle').attr('class', function (c) { return 'u-' + c.u; }).attr('r', 0).transition().duration(350).delay(function (c, i) { return i * 25; }).attr('r', 8);
    }
    $('mapLegend').innerHTML = '<span>JAC courses per district</span>' + RAMP.map(function (c, k) { return '<i style="background:' + c + '"></i><em>' + ['0', '1+', Math.ceil(max * .15) + '+', Math.ceil(max * .35) + '+', Math.ceil(max * .6) + '+', Math.ceil(max * .85) + '+'][k] + '</em>'; }).join('');
    if (ms.sel) drill(ms.sel, A); else listCampuses();
  }
  function campLi(c) { return '<li><b>' + esc(c.n) + '</b>' + web(c.u) + '<div class="jd-chips"><span class="jd-pill" style="border-color:' + UCOL[c.u] + '">' + esc(ushort(c.u)) + '</span>' + ((UN[c.u] || {}).nirf ? '<span class="jd-pill n">NIRF ' + esc(UN[c.u].nirf) + '</span>' : '') + '</div><span class="jd-ct">' + c.courses + ' courses' + (c.best ? ' · hardest: ' + esc(c.bestN) + ' (' + nf(c.best) + ')' : '') + '</span></li>'; }
  function listCampuses() {
    var list = CAMP.filter(campOK).slice().sort(function (a, b) { return (a.best || 1e9) - (b.best || 1e9); });
    $('mapSide').innerHTML = '<h3>Campuses</h3><p class="jd-sub">Hardest course first (Delhi General, 2026 Round 4). Click a district on the map to narrow down.</p><ul class="jd-clist">' + list.map(campLi).join('') + '</ul>';
  }
  function drill(name, A) {
    var a = A[name];
    $('mapSide').innerHTML = '<div class="jd-drillhead"><div><small>District</small><h3>' + esc(name) + '</h3></div><button class="jd-back" id="mapBack">All campuses</button></div>' +
      (a ? '<div class="jd-tiles"><div><b>' + a.n + '</b>campuses</div><div><b>' + a.courses + '</b>courses</div></div><ul class="jd-clist">' + a.list.map(campLi).join('') + '</ul>' : '<p class="jd-sub">No JAC campus in this district for the current filter.</p>');
    $('mapBack').onclick = function () { ms.sel = null; drawMap(); };
  }
  function sideCharts() {
    var U = D.univStats || {};
    mk('cUniv', { type: 'bar', data: { labels: UORDER.map(ushort), datasets: [{ data: UORDER.map(function (u) { return (U[u] || {}).courses; }), backgroundColor: UORDER.map(function (u) { return UCOL[u]; }), borderRadius: 6 }] }, options: { indexAxis: 'y', maintainAspectRatio: false, plugins: { legend: { display: false } } } });
    var F = D.fees || [];
    mk('cFee', { type: 'bar', data: { labels: F.map(function (f) { return ushort(f[0]); }), datasets: [{ data: F.map(function (f) { return f[1]; }), backgroundColor: F.map(function (f) { return UCOL[f[0]]; }), borderRadius: 6 }] }, options: { maintainAspectRatio: false, plugins: { legend: { display: false } } } });
    var h = D.hist || [];
    mk('cHist', { type: 'bar', data: { labels: h.map(function (x) { return x[0]; }), datasets: [{ data: h.map(function (x) { return x[1]; }), backgroundColor: h.map(function (x, i) { return i < 2 ? RED : i < 4 ? OR : NAVY; }), borderRadius: 5 }] }, options: { maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { title: { display: true, text: 'Delhi General closing rank' } } } } });
    $('campTbl').querySelector('tbody').innerHTML = CAMP.slice().sort(function (a, b) { return (a.best || 1e9) - (b.best || 1e9); }).map(function (c) { return '<tr><td><b>' + esc(c.n) + '</b></td><td>' + esc(ushort(c.u)) + web(c.u) + '</td><td class="jd-ct">' + esc(c.district || '') + '</td><td class="n">' + c.courses + '</td><td>' + (c.best ? nf(c.best) + ' <span class="jd-ct">' + esc(c.bestN) + '</span>' : '–') + '</td></tr>'; }).join('');
  }

  /* ---------- eligibility and categories ---------- */
  BUILD.elig = function () {
    $('elig').innerHTML = (D.elig || []).map(function (e) { return '<div class="jd-gap d"><b>' + esc(e[0]) + '</b><br>' + esc(e[1]) + '</div>'; }).join('');
    $('fees').innerHTML = (D.fees || []).map(function (f) { return '<div class="jd-gap b"><b>' + esc(ushort(f[0])) + ': ₹' + nf(f[1]) + '</b> in year 1 · <span class="jd-ct">' + esc(f[2]) + '</span></div>'; }).join('');
    $('catNote').textContent = D.catNote;
    $('resv').innerHTML = '<div class="jd-gap b">' + (D.resv || []).map(function (r) { return '<b>' + esc(r[0]) + '</b> ' + esc(r[1]); }).join(' · ') + '</div>';
    full().then(function (d) {
      var row = d.rows.filter(function (r) { return r.u === 'DTU' && r.b === 'CSE'; })[0];
      $('catTbl').querySelector('tbody').innerHTML = ['GN', 'EW', 'OB', 'SC', 'ST'].map(function (c) { return '<tr><td><b>' + esc(CN[c]) + '</b> <span class="jd-ct">' + c + '</span></td>' + ['GND', 'GLD', 'GNO', 'GLO'].map(function (s) { return '<td class="n">' + nf(row ? cr(row, REF, c + s) : null) + '</td>'; }).join('') + '</tr>'; }).join('');
    });
    var chk = function () {
      var p = +$('eP').value, m = +$('eM').value, b5 = +$('eB').value, c = $('eC').value;
      var need = c === 'OB' ? 55 : (c === 'SC' || c === 'ST') ? 50 : 60, needI = c === 'OB' ? 65 : (c === 'SC' || c === 'ST') ? 60 : 70;
      var ok1 = p >= need, ok2 = b5 >= needI && m >= needI;
      $('eOut').innerHTML = '<div class="jd-gap ' + (ok1 ? 'd' : '') + '"><b>DTU, NSUT, IGDTUW, DSEU: ' + (ok1 ? 'eligible' : 'not eligible') + '</b><br>Needs ' + need + '% in Physics, Chemistry and Mathematics together; you entered ' + p + '%.</div>' +
        '<div class="jd-gap ' + (ok2 ? 'd' : '') + '"><b>IIIT-Delhi: ' + (ok2 ? 'eligible' : 'not eligible') + '</b><br>Needs ' + needI + '% in the best five subjects (with PCM) and ' + needI + '% in Mathematics; you entered ' + b5 + '% and ' + m + '%.</div>' +
        '<div class="jd-gap b">You also need a JEE Main 2027 Paper 1 rank, a pass in English and in every subject. Confirm in the 2027 brochure.</div>';
    };
    ['eP', 'eM', 'eB', 'eC'].forEach(function (id) { $(id).addEventListener('input', chk); $(id).addEventListener('change', chk); }); chk();
  };

  /* ---------- universities and top 20 ---------- */
  BUILD.top = function () {
    var U = D.univStats || {}, FEE = {}; (D.fees || []).forEach(function (f) { FEE[f[0]] = f[1]; });
    $('ucards').innerHTML = UORDER.map(function (u) { var x = U[u] || {}; return '<div class="jd-ucard" style="border-top:4px solid ' + UCOL[u] + '"><h3>' + esc(x.short) + web(u) + '</h3><span class="jd-ct">' + esc(x.name) + '</span>' +
      '<b class="big">' + nf(x.bestRank) + '</b><span class="jd-ct">best: ' + esc(x.best || '') + '</span><span class="jd-ct">median course ' + nf(x.med) + ' · outside Delhi best ' + nf(x.bestOut) + '</span>' +
      '<div class="jd-chips">' + (x.nirf ? '<span class="jd-pill n">NIRF ' + esc(x.nirf) + '</span>' : '<span class="jd-pill">Not in NIRF 2025 engineering</span>') + '<span class="jd-pill">' + x.courses + ' courses</span><span class="jd-pill">₹' + nf(FEE[u]) + ' yr 1</span></div><span class="jd-ct" style="margin-top:6px">' + esc(x.note) + '</span></div>'; }).join('');
    var top = D.top || [];
    $('topTbl').querySelector('tbody').innerHTML = top.map(function (t, i) {
      return '<tr data-i="' + i + '"><td><span class="jd-rk">' + (i + 1) + '</span></td><td><b>' + esc(t.n) + '</b><div class="jd-ct">' + esc(FN[t.f] || '') + ' · ' + esc(t.campus) + '</div></td><td>' + esc(ushort(t.u)) + web(t.u) + '</td>' +
        ['2024-5', '2025-5', '2026-1', REF].map(function (rid) { return '<td class="n">' + (rid === REF ? '<b>' + nf(t.d[rid]) + '</b>' : nf(t.d[rid])) + '</td>'; }).join('') + '<td class="n">' + nf(t.o[REF]) + '</td></tr>';
    }).join('');
    $('topTbl').addEventListener('click', function (e) {
      var tr = e.target.closest('tr[data-i]'); if (!tr) return;
      var t = top[+tr.dataset.i]; full().then(function (d) { var row = d.rows.filter(function (r) { return r.u === t.u && r.b === t.b; })[0]; var el = $('topDetail'); el.hidden = false; el.innerHTML = courseTable(row, '<h2>' + esc(ushort(t.u)) + ' · ' + esc(t.n) + '</h2>'); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    });
    $('nirf').innerHTML = (D.nirfNot || []).map(function (n) { return '<div class="jd-gap b">' + esc(n) + '</div>'; }).join('');
  };
  function courseTable(row, head) {
    if (!row) return head;
    var rids = RIDS.filter(function (rid) { return row.r[rid]; });
    var cats = CATS.filter(function (c) { return rids.some(function (rid) { return cr(row, rid, c) != null; }); });
    return head + '<p class="jd-sub">' + esc(row.campus) + ' · closing JEE Main CRL rank for each category. Your rank must be this or smaller.</p><div class="jd-tablewrap"><table class="jd-table"><thead><tr><th>Category</th>' +
      rids.map(function (rid) { return '<th class="n">' + esc(rshort(rid)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      cats.map(function (c) { return '<tr' + (c === 'GNGND' || c === 'GNGNO' ? ' style="font-weight:700"' : '') + '><td>' + c + ' <span class="jd-ct">' + esc(catLabel(c)) + '</span></td>' + rids.map(function (rid) { return '<td class="n"' + (rid === REF ? ' style="background:#FFF6EA"' : '') + '>' + nf(cr(row, rid, c)) + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>';
  }

  /* ---------- branch selection ---------- */
  BUILD.branch = function () {
    var f = D.fam || {};
    mk('cFam', { type: 'bar', data: { labels: FAM_ORDER.map(function (k) { return FN[k]; }), datasets: [['best', 'Hardest course', NAVY], ['med', 'Median course', OR]].map(function (s) { return { label: s[1], backgroundColor: s[2], data: FAM_ORDER.map(function (k) { return f[k] && f[k][REF] ? f[k][REF][s[0]] : null; }) }; }) },
      options: { maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, scales: { y: { title: { display: true, text: 'Delhi General closing rank (smaller = harder)' } } } } });
    mk('cMove', { type: 'bar', data: { labels: FAM_ORDER.map(function (k) { return FN[k]; }), datasets: [['2026-1', '#B7C2DC'], [REF, NAVY]].map(function (s) { return { label: rlab(s[0]), backgroundColor: s[1], data: FAM_ORDER.map(function (k) { return f[k] && f[k][s[0]] ? f[k][s[0]].med : null; }) }; }) },
      options: { maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, scales: { y: { title: { display: true, text: 'Median Delhi General closing rank' } } } } });
    $('guide').innerHTML = (D.guide || []).map(function (g) { return '<div class="jd-gap d"><b>' + esc(FN[g[0]] || g[0]) + '</b><br>' + esc(g[1]) + '</div>'; }).join('');
    var draw = function () {
      var rank = +$('bR').value, cat = 'GNGN' + $('bG').value;
      full().then(function (d) {
        $('bTbl').querySelector('tbody').innerHTML = FAM_ORDER.map(function (fk) {
          var best = null, n = 0;
          d.rows.forEach(function (r) { if (r.f !== fk) return; var v = cr(r, REF, cat); if (v == null || rank > v) return; n++; if (!best || v < best.v) best = { r: r, v: v }; });
          return '<tr><td><b>' + esc(FN[fk]) + '</b></td><td>' + (best ? esc(ushort(best.r.u)) + ' · ' + esc(best.r.n) + web(best.r.u) + '<div class="jd-ct">' + esc(best.r.campus) + '</div>' : '<span class="jd-ct">none at this rank</span>') + '</td><td class="n">' + (best ? nf(best.v) : '–') + '</td><td class="n">' + n + '</td></tr>';
        }).join('');
      });
    };
    $('bR').addEventListener('input', draw); $('bG').addEventListener('change', draw); draw();
  };

  /* ---------- rank check ---------- */
  BUILD.calc = function () {
    var f = D.fam || {};
    $('cMove2').innerHTML = UORDER.filter(function (u) { return (D.move || {})[u] != null; }).map(function (u) { return '<div class="jd-rate"><span>' + esc(ushort(u)) + '</span><b>+' + D.move[u] + '%</b></div>'; }).join('');
    full().then(function (d) {
      var med = function (cat) { var v = d.rows.map(function (r) { return cr(r, REF, cat); }).filter(function (x) { return x != null; }).sort(function (a, b) { return a - b; }); return v.length ? v[Math.floor(v.length / 2)] : null; };
      $('cReg').innerHTML = [['Delhi, General', 'GNGND'], ['Outside Delhi, General', 'GNGNO'], ['Delhi, girls (GL)', 'GNGLD'], ['Delhi, OBC-NCL', 'OBGND'], ['Delhi, SC', 'SCGND']].map(function (x) { return '<div class="jd-rate"><span>' + x[0] + '</span><b>' + nf(med(x[1])) + '</b></div>'; }).join('');
      var pos = function () {
        var r = Math.max(1, +$('cR').value || 1), cat = 'GNGN' + $('cG').value;
        var all = d.rows.filter(function (x) { return cr(x, REF, cat) != null; }), ok = all.filter(function (x) { return r <= cr(x, REF, cat); });
        $('cPos').textContent = ok.length + ' of ' + all.length + ' courses';
        $('cPosN').textContent = 'closed at rank ' + nf(r) + ' or later for ' + ($('cG').value === 'D' ? 'Delhi' : 'outside Delhi') + ' General seats in 2026 Round 4. Category and girl seats add more: use the predictor.';
      };
      $('cR').addEventListener('input', pos); $('cG').addEventListener('change', pos); pos();
      $('cI').innerHTML = UORDER.map(function (u) { return '<option value="' + u + '">' + esc(ushort(u)) + '</option>'; }).join('');
      var fillB = function () { $('cB').innerHTML = rowsOfU(d, $('cI').value).map(function (r, k) { return '<option value="' + k + '">' + esc(r.n) + '</option>'; }).join(''); need(); };
      var need = function () { var r = rowsOfU(d, $('cI').value)[+$('cB').value]; $('cNeed').innerHTML = courseTable(r, '<h3 style="margin:10px 0 4px">' + esc(ushort(r.u)) + ' · ' + esc(r.n) + web(r.u) + '</h3>'); };
      $('cI').addEventListener('change', fillB); $('cB').addEventListener('change', need); fillB();
    });
  };

  /* ---------- closing-rank analytics ---------- */
  BUILD.trend = function () {
    var cs = D.courses || [];
    full().then(function (d) {
      $('heat').innerHTML = '<thead><tr><th>University</th>' + FAM_ORDER.map(function (f) { return '<th>' + esc((FN[f] || f).split(' ')[0].replace(',', '')) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        UORDER.map(function (u) { return '<tr><td class="nm">' + esc(ushort(u)) + '</td>' + FAM_ORDER.map(function (f) { var v = null; rowsOfU(d, u).forEach(function (r) { var x = cr(r, REF, 'GNGND'); if (r.f === f && x != null && (v == null || x < v)) v = x; }); return '<td style="background:' + heat(v) + ';color:' + (v != null && v < 35000 ? '#fff' : '#3A4259') + '">' + (v == null ? '' : nf(v)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>';
      $('tU').innerHTML += UORDER.map(function (u) { return '<option value="' + u + '">' + esc(ushort(u)) + '</option>'; }).join('');
      $('tF').innerHTML += FAM_ORDER.map(function (f) { return '<option value="' + f + '">' + esc(FN[f]) + '</option>'; }).join('');
      $('tCat').innerHTML = CATS.map(function (c) { return '<option value="' + c + '">' + c + ' · ' + esc(catLabel(c)) + '</option>'; }).join('');
      $('tHead').innerHTML = '<th>Course</th><th>University</th>' + RIDS.map(function (rid) { return '<th class="n">' + esc(rshort(rid)) + '</th>'; }).join('') + '<th class="n">2025 R5→2026 R4</th>';
      var draw = function () {
        var q = $('tQ').value.trim().toLowerCase(), u = $('tU').value, f = $('tF').value, cat = $('tCat').value, s = $('tS').value;
        var out = d.rows.filter(function (r) { return (!q || (r.n + ' ' + r.campus + ' ' + ushort(r.u)).toLowerCase().indexOf(q) >= 0) && (!u || r.u === u) && (!f || r.f === f); })
          .map(function (r) { var v = RIDS.map(function (rid) { return cr(r, rid, cat); }); var a = cr(r, '2025-5', cat), b = cr(r, REF, cat); return { r: r, v: v, ch: a != null && b != null ? b - a : null, ref: b }; })
          .filter(function (o) { return o.v.some(function (x) { return x != null; }); });
        out.sort(function (a, b) {
          if (s === 'name') return UORDER.indexOf(a.r.u) - UORDER.indexOf(b.r.u) || a.r.n.localeCompare(b.r.n);
          if (s === 'up') return (a.ch == null ? 1e9 : a.ch) - (b.ch == null ? 1e9 : b.ch);
          if (s === 'down') return (b.ch == null ? -1e9 : b.ch) - (a.ch == null ? -1e9 : a.ch);
          return (a.ref == null ? 1e9 : a.ref) - (b.ref == null ? 1e9 : b.ref);
        });
        $('tCount').textContent = out.length + ' courses';
        $('tTbl').querySelector('tbody').innerHTML = out.map(function (o) { return '<tr><td><b>' + esc(o.r.n) + '</b><div class="jd-ct">' + esc(o.r.campus) + '</div></td><td>' + esc(ushort(o.r.u)) + '</td>' + o.v.map(function (x) { return '<td class="n">' + nf(x) + '</td>'; }).join('') + '<td class="n" style="color:' + (o.ch == null ? GREY : o.ch <= 0 ? RED : GR) + '">' + (o.ch == null ? '–' : (o.ch > 0 ? '+' : '') + nf(o.ch)) + '</td></tr>'; }).join('') || '<tr><td colspan="10">No courses match.</td></tr>';
      };
      ['tU', 'tF', 'tCat', 'tS'].forEach(function (id) { $(id).addEventListener('change', draw); }); $('tQ').addEventListener('input', draw); draw();
      $('gI').innerHTML = UORDER.map(function (u) { return '<option value="' + u + '">' + esc(ushort(u)) + '</option>'; }).join('');
      var fillB = function () { $('gB').innerHTML = rowsOfU(d, $('gI').value).map(function (r, k) { return '<option value="' + k + '">' + esc(r.n) + '</option>'; }).join(''); plot(); };
      var plot = function () {
        var r = rowsOfU(d, $('gI').value)[+$('gB').value]; if (!r) return;
        var series = [['GNGND', NAVY], ['GNGNO', OR], ['GNGLD', '#B5338A'], ['EWGND', '#0A8FA8'], ['OBGND', GR], ['SCGND', RED]];
        mk('cTrend', { type: 'line', data: { labels: RIDS.map(rshort), datasets: series.map(function (s) { return { label: s[0] + ' · ' + catLabel(s[0]), data: RIDS.map(function (rid) { return cr(r, rid, s[0]); }), borderColor: s[1], backgroundColor: s[1], spanGaps: true, tension: .2 }; }) },
          options: { maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, scales: { y: { reverse: true, title: { display: true, text: 'Closing rank (top = harder)' } } } } });
      };
      $('gI').addEventListener('change', fillB); $('gB').addEventListener('change', plot); fillB();
    });
  };

  /* ---------- predictor ---------- */
  var P = store.get('jac_pred') || {}, RES = [];
  var FIELDS = ['pR', 'pG', 'pC', 'pS', 'pU', 'pF', 'pY'];
  BUILD.predict = function () {
    $('pU').innerHTML += UORDER.map(function (u) { return '<option value="' + u + '">' + esc(ushort(u)) + '</option>'; }).join('');
    $('pF').innerHTML += FAM_ORDER.map(function (f) { return '<option value="' + f + '">' + esc(FN[f]) + '</option>'; }).join('');
    $('pY').innerHTML = RIDS.slice().reverse().map(function (rid) { return '<option value="' + rid + '">' + esc(rlab(rid)) + ' closing ranks</option>'; }).join('');
    FIELDS.forEach(function (id) { if (P[id] != null) $(id).value = P[id]; });
    seg('pShow', function () { render(); });
    if (P.done) run();
  };
  function run() {
    FIELDS.forEach(function (id) { P[id] = $(id).value; }); P.done = true; store.set('jac_pred', P);
    $('pOut').hidden = false; $('pSum').textContent = 'Loading the official tables…';
    full().then(function (d) {
      var rank = Math.max(1, +P.pR), g = P.pG, c = P.pC, fem = P.pS === 'F', rid = P.pY || REF;
      var seats = ['GNGN' + g]; if (c !== 'GN') seats.push(c + 'GN' + g); if (fem) { seats.push('GNGL' + g); if (c !== 'GN') seats.push(c + 'GL' + g); }
      var other = rid === REF ? '2025-5' : REF;
      RES = [];
      d.rows.forEach(function (r) {
        if (r.u === 'IGDTUW' && !fem) return; if (P.pU && r.u !== P.pU) return; if (P.pF && r.f !== P.pF) return;
        var best = null; seats.forEach(function (k) { var v = cr(r, rid, k); if (v != null && (!best || v > best.v)) best = { v: v, k: k }; });
        if (!best) return;
        var chance = rank <= best.v * 0.8 ? 'Safe' : rank <= best.v ? 'Likely' : rank <= best.v * 1.25 ? 'Reach' : null;
        if (!chance) return;
        RES.push({ r: r, v: best.v, k: best.k, ov: cr(r, other, best.k), chance: chance });
      });
      RES.sort(function (a, b) { return a.v - b.v; });
      var n = { Safe: 0, Likely: 0, Reach: 0 }; RES.forEach(function (x) { n[x.chance]++; });
      $('nS').textContent = n.Safe; $('nL').textContent = n.Likely; $('nRe').textContent = n.Reach;
      $('pSum').textContent = 'JEE Main CRL rank ' + nf(rank) + ' against ' + rlab(rid) + ' closing ranks for ' + seats.map(function (k) { return k; }).join(', ') + '. "Other round" shows ' + rlab(other) + ' for the same seat. Sorted from the hardest seat down.';
      render();
    });
  }
  function render() {
    var sh = segVal('pShow') || 'all', rows = RES.filter(function (x) { return sh === 'all' || x.chance === sh; });
    $('pCount').textContent = rows.length + ' courses';
    $('pTbl').querySelector('tbody').innerHTML = rows.map(function (x) {
      return '<tr><td><span class="jd-chance ' + x.chance + '">' + x.chance + '</span></td><td><b>' + esc(x.r.n) + '</b><div class="jd-ct">' + esc(x.r.campus) + '</div></td><td>' + esc(ushort(x.r.u)) + web(x.r.u) + '</td><td class="jd-ct">' + x.k + ' · ' + esc(catLabel(x.k)) + '</td><td class="n">' + nf(x.v) + '</td><td class="n">' + nf(x.ov) + '</td></tr>';
    }).join('') || '<tr><td colspan="6">No courses within reach with these filters. Try All universities, All branches or a later round.</td></tr>';
  }
  $('pGo').addEventListener('click', run);

  /* ---------- previous / next ---------- */
  var ORDER = [].map.call(document.querySelectorAll('#tabs button'), function (b) { return [b.dataset.tab, b.textContent.trim()]; });
  ORDER.forEach(function (t, k) {
    var p = $('p-' + t[0]); if (!p) return;
    var nav = document.createElement('div'); nav.className = 'jd-pn';
    nav.innerHTML = (k > 0 ? '<button data-goto-tab="' + ORDER[k - 1][0] + '" class="prev">← ' + esc(ORDER[k - 1][1]) + '</button>' : '<span></span>') + (k < ORDER.length - 1 ? '<button data-goto-tab="' + ORDER[k + 1][0] + '" class="next">' + esc(ORDER[k + 1][1]) + ' →</button>' : '');
    p.appendChild(nav);
  });
  var start = (location.hash || '').slice(1);
  show(BUILD[start] ? start : 'overview');
})();
