/* Chemistry Studio (TN Class 12): figure kit for the quick-reference sheets (static/js/tnchemistry12_sheet_<id>.js) and the tips and tricks
   pages (static/js/tnchemistry12_tips_<id>.js). Every wrapped function returns one SVG string; the small helpers (line, lab, poly, ring, bond,
   arrow, atom, curve) return SVG fragments to compose inside FIG.svg(w, h, body, label). Colours are in FIG.C.
   Labels: lab(x, y, text, { c, s, a: 'start'|'middle'|'end', b: bold, it: italic }). Text is plain, so write formulas with Unicode
   subscripts (H₂O, SO₄²⁻); & and < are escaped for you. */
(function () {
  var C = { navy: '#0E3A8A', ink: '#14213d', or: '#FF6B0A', mut: '#5b6785', f1: '#eef3fd', f2: '#c9d8f5', f3: '#9fb8e8', paper: '#FFFDF7',
    or2: '#ffe2cc', ok: '#1a8f5a', ok2: '#dff3e8', bad: '#c23a3a', vio: '#6b4fd6', teal: '#0f8a8a', amber: '#d98a00', blue: '#2f6fd6', water: '#d7e9fb' };
  var uid = 0;
  function n(v) { return Math.round(v * 10) / 10; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function L(o, k, d) { return o && o[k] != null ? o[k] : d; }
  function svg(w, h, body, label) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + esc(label || 'figure') + '" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,Arial,sans-serif">' + body + '</svg>';
  }
  function lin(id, stops, x2, y2) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2 == null ? 1 : x2) + '" y2="' + (y2 || 0) + '">' +
      stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>'; }).join('') + '</linearGradient>';
  }
  function rad(id, c1, c2) { return '<radialGradient id="' + id + '" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="' + (c1 || C.f1) + '"/><stop offset="1" stop-color="' + (c2 || C.f3) + '"/></radialGradient>'; }
  function line(x1, y1, x2, y2, o) {
    o = o || {};
    return '<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '" stroke="' + (o.c || C.navy) + '" stroke-width="' + (o.w || 1.6) + '"' +
      (o.dash ? ' stroke-dasharray="4 3"' : '') + ' stroke-linecap="round"/>';
  }
  function lab(x, y, t, o) {
    o = o || {};
    return '<text x="' + n(x) + '" y="' + n(y) + '" fill="' + (o.c || C.ink) + '" font-size="' + (o.s || 12) + '" font-style="' + (o.it ? 'italic' : 'normal') + '" font-weight="' + (o.b ? 700 : 500) + '"' +
      ' text-anchor="' + (o.a || 'middle') + '" dominant-baseline="middle">' + esc(t) + '</text>';
  }
  function dot(x, y, c, r) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + (r || 2.6) + '" fill="' + (c || C.navy) + '"/>'; }
  function circ(x, y, r, o) { o = o || {}; return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + (o.fill || 'none') + '" stroke="' + (o.c || C.navy) + '" stroke-width="' + (o.w || 1.6) + '"' + (o.dash ? ' stroke-dasharray="4 3"' : '') + '/>'; }
  function rect(x, y, w, h, o) { o = o || {}; return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + (o.r || 0) + '" fill="' + (o.fill || 'none') + '" stroke="' + (o.c || C.navy) + '" stroke-width="' + (o.w == null ? 1.6 : o.w) + '"' + (o.dash ? ' stroke-dasharray="4 3"' : '') + '/>'; }
  function poly(pts, o) {
    o = o || {};
    return '<polygon points="' + pts.map(function (p) { return n(p[0]) + ',' + n(p[1]); }).join(' ') + '" fill="' + (o.fill || C.f1) + '" stroke="' + (o.c || C.navy) + '" stroke-width="' + (o.w || 1.6) + '" stroke-linejoin="round"' + (o.dash ? ' stroke-dasharray="4 3"' : '') + '/>';
  }
  function path(d, o) { o = o || {}; return '<path d="' + d + '" fill="' + (o.fill || 'none') + '" stroke="' + (o.c || C.navy) + '" stroke-width="' + (o.w || 1.6) + '" stroke-linecap="round" stroke-linejoin="round"' + (o.dash ? ' stroke-dasharray="4 3"' : '') + '/>'; }
  function ell(cx, cy, rx, ry, fill, c) { return '<ellipse cx="' + n(cx) + '" cy="' + n(cy) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + (fill || C.f1) + '" stroke="' + (c || C.navy) + '" stroke-width="1.6"/>'; }
  // an arrow from (x1,y1) to (x2,y2); o.both for a double head, o.eq for the two half-arrows of an equilibrium
  function arrow(x1, y1, x2, y2, o) {
    o = o || {};
    var c = o.c || C.navy, a = Math.atan2(y2 - y1, x2 - x1), h = o.h || 7;
    function head(x, y, ang) { return '<path d="M' + n(x) + ' ' + n(y) + ' L' + n(x - h * Math.cos(ang - 0.42)) + ' ' + n(y - h * Math.sin(ang - 0.42)) + ' L' + n(x - h * Math.cos(ang + 0.42)) + ' ' + n(y - h * Math.sin(ang + 0.42)) + ' Z" fill="' + c + '"/>'; }
    if (o.eq) {
      var dx = -Math.sin(a) * 3, dy = Math.cos(a) * 3;
      return line(x1 - dx, y1 - dy, x2 - dx, y2 - dy, { c: c, w: o.w || 1.4 }) + '<path d="M' + n(x2 - dx) + ' ' + n(y2 - dy) + ' L' + n(x2 - dx - h * Math.cos(a) + 0.6 * h * Math.sin(a)) + ' ' + n(y2 - dy - h * Math.sin(a) - 0.6 * h * Math.cos(a)) + '" stroke="' + c + '" stroke-width="' + (o.w || 1.4) + '" fill="none"/>' +
        line(x1 + dx, y1 + dy, x2 + dx, y2 + dy, { c: c, w: o.w || 1.4 }) + '<path d="M' + n(x1 + dx) + ' ' + n(y1 + dy) + ' L' + n(x1 + dx + h * Math.cos(a) - 0.6 * h * Math.sin(a)) + ' ' + n(y1 + dy + h * Math.sin(a) + 0.6 * h * Math.cos(a)) + '" stroke="' + c + '" stroke-width="' + (o.w || 1.4) + '" fill="none"/>';
    }
    return line(x1, y1, x2, y2, { c: c, w: o.w || 1.6, dash: o.dash }) + head(x2, y2, a) + (o.both ? head(x1, y1, a + Math.PI) : '');
  }
  // a curly arrow (electron movement) from (x1,y1) to (x2,y2) bowing by o.bow (default 18)
  function curly(x1, y1, x2, y2, o) {
    o = o || {};
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1, b = L(o, 'bow', 18);
    var qx = mx - dy / len * b, qy = my + dx / len * b, a = Math.atan2(y2 - qy, x2 - qx), c = o.c || C.or, h = 6;
    return path('M' + n(x1) + ' ' + n(y1) + ' Q' + n(qx) + ' ' + n(qy) + ' ' + n(x2) + ' ' + n(y2), { c: c, w: 1.5 }) +
      '<path d="M' + n(x2) + ' ' + n(y2) + ' L' + n(x2 - h * Math.cos(a - 0.45)) + ' ' + n(y2 - h * Math.sin(a - 0.45)) + ' L' + n(x2 - h * Math.cos(a + 0.45)) + ' ' + n(y2 - h * Math.sin(a + 0.45)) + ' Z" fill="' + c + '"/>';
  }
  // a bond of order 1, 2 or 3 between two points, shortened by o.gap at each end (room for atom labels); o.wedge, o.hash for 3D bonds
  function bond(x1, y1, x2, y2, order, o) {
    o = o || {};
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / len, uy = dy / len, g1 = L(o, 'g1', L(o, 'gap', 0)), g2 = L(o, 'g2', L(o, 'gap', 0));
    var ax = x1 + ux * g1, ay = y1 + uy * g1, bx = x2 - ux * g2, by = y2 - uy * g2, px = -uy, py = ux, c = o.c || C.ink, s = '';
    if (o.wedge) return '<polygon points="' + n(ax) + ',' + n(ay) + ' ' + n(bx + px * 4) + ',' + n(by + py * 4) + ' ' + n(bx - px * 4) + ',' + n(by - py * 4) + '" fill="' + c + '"/>';
    if (o.hash) { for (var i = 1; i <= 6; i++) { var t = i / 6, w = 4 * t; s += line(ax + (bx - ax) * t + px * w, ay + (by - ay) * t + py * w, ax + (bx - ax) * t - px * w, ay + (by - ay) * t - py * w, { c: c, w: 1.2 }); } return s; }
    order = order || 1;
    if (order === 1) return line(ax, ay, bx, by, { c: c, w: 1.6 });
    if (order === 2) return line(ax + px * 2.4, ay + py * 2.4, bx + px * 2.4, by + py * 2.4, { c: c, w: 1.5 }) + line(ax - px * 2.4, ay - py * 2.4, bx - px * 2.4, by - py * 2.4, { c: c, w: 1.5 });
    return line(ax, ay, bx, by, { c: c, w: 1.4 }) + line(ax + px * 3.6, ay + py * 3.6, bx + px * 3.6, by + py * 3.6, { c: c, w: 1.3 }) + line(ax - px * 3.6, ay - py * 3.6, bx - px * 3.6, by - py * 3.6, { c: c, w: 1.3 });
  }
  // an atom symbol with a small paper-coloured halo so bonds stop short of it
  function atom(x, y, t, o) { o = o || {}; return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + (o.r || 8) + '" fill="' + (o.bg || C.paper) + '"/>' + lab(x, y + 0.5, t, { c: o.c || C.navy, s: o.s || 13, b: 1 }); }
  // a six-membered ring centred at (cx,cy), radius r, flat sides left and right (vertex 0 at the top, clockwise).
  // o.arom draws the inner circle; o.dbl = [0, 2, 4] draws Kekule double bonds on sides starting at those vertices;
  // o.subs = { 0: 'OH', 3: 'NO₂' } puts a bond and a label out from those vertices. Returns a fragment.
  function ringPts(cx, cy, r) { var p = []; for (var i = 0; i < 6; i++) { var a = -Math.PI / 2 + i * Math.PI / 3; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return p; }
  function ring(cx, cy, r, o) {
    o = o || {};
    var p = ringPts(cx, cy, r), s = poly(p, { fill: o.fill || 'none', c: C.ink, w: 1.6 }), dbl = o.dbl || [];
    dbl.forEach(function (i) { var a = p[i], b = p[(i + 1) % 6], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, k = 0.78;
      var ix = cx + (mx - cx) * k, iy = cy + (my - cy) * k, hx = (b[0] - a[0]) * 0.32, hy = (b[1] - a[1]) * 0.32; s += line(ix - hx, iy - hy, ix + hx, iy + hy, { c: C.ink, w: 1.5 }); });
    if (o.arom) s += circ(cx, cy, r * 0.58, { c: C.ink, w: 1.3 });
    var subs = o.subs || {};
    Object.keys(subs).forEach(function (k) {
      var v = p[+k], ux = (v[0] - cx) / r, uy = (v[1] - cy) / r, L2 = o.len || r * 0.75, ex = v[0] + ux * L2, ey = v[1] + uy * L2;
      s += line(v[0], v[1], ex - ux * 8, ey - uy * 8, { c: C.ink, w: 1.6 }) + lab(ex + ux * 6, ey + uy * 4, subs[k], { c: C.navy, s: o.s || 12.5, b: 1, a: Math.abs(ux) < 0.2 ? 'middle' : ux > 0 ? 'start' : 'end' });
    });
    return s;
  }
  function benzene(o) {
    var w = L(o, 'w', 150), h = L(o, 'h', 130), r = L(o, 'r', 30);
    return svg(w, h, ring(w / 2, h / 2, r, { arom: L(o, 'kek', 0) ? 0 : 1, dbl: L(o, 'kek', 0) ? [0, 2, 4] : [], subs: L(o, 'subs', {}) }) + (o && o.extra || ''), L(o, 'label', 'benzene ring'));
  }
  // a smooth curve through points [[x,y],...] (Catmull-Rom), returns a path fragment
  function curve(pts, o) {
    o = o || {};
    if (pts.length < 2) return '';
    var d = 'M' + n(pts[0][0]) + ' ' + n(pts[0][1]);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ' C' + n(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + n(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + n(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + n(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + n(p2[0]) + ' ' + n(p2[1]);
    }
    return path(d, { c: o.c || C.or, w: o.w || 2, dash: o.dash });
  }
  // axes with names; o.extra is drawn on top. The plot area is x from ox to w-10, y from 10 to oy.
  function axes(o) {
    var w = L(o, 'w', 170), h = L(o, 'h', 130), ox = L(o, 'ox', 30), oy = L(o, 'oy', h - 24);
    return svg(w, h, line(ox, oy, w - 8, oy, { c: C.mut, w: 1.2 }) + line(ox, oy, ox, 8, { c: C.mut, w: 1.2 }) +
      '<path d="M' + (w - 6) + ' ' + oy + ' l-7 -3.5 v7 z M' + ox + ' 6 l-3.5 7 h7 z" fill="' + C.mut + '"/>' +
      lab((ox + w) / 2, oy + 14, L(o, 'x', 'x'), { c: C.mut, s: 11 }) +
      '<text x="' + n(ox - 14) + '" y="' + n(oy / 2 + 4) + '" fill="' + C.mut + '" font-size="11" text-anchor="middle" transform="rotate(-90 ' + n(ox - 14) + ' ' + n(oy / 2 + 4) + ')">' + esc(L(o, 'y', 'y')) + '</text>' +
      L(o, 'extra', ''), L(o, 'label', 'graph'));
  }
  // a beaker with liquid; o.fill colour, o.level 0..1, o.extra drawn on top. Fragment if o.frag, else wrapped.
  function beakerFrag(x, y, w, h, o) {
    o = o || {};
    var lv = L(o, 'level', 0.6), ly = y + h * (1 - lv);
    return '<path d="M' + n(x) + ' ' + n(ly) + ' L' + n(x) + ' ' + n(y + h - 6) + ' Q' + n(x) + ' ' + n(y + h) + ' ' + n(x + 6) + ' ' + n(y + h) + ' L' + n(x + w - 6) + ' ' + n(y + h) + ' Q' + n(x + w) + ' ' + n(y + h) + ' ' + n(x + w) + ' ' + n(y + h - 6) + ' L' + n(x + w) + ' ' + n(ly) + ' Z" fill="' + (o.fill || C.water) + '" stroke="none"/>' +
      path('M' + n(x - 4) + ' ' + n(y) + ' L' + n(x) + ' ' + n(y + 4) + ' L' + n(x) + ' ' + n(y + h - 6) + ' Q' + n(x) + ' ' + n(y + h) + ' ' + n(x + 6) + ' ' + n(y + h) + ' L' + n(x + w - 6) + ' ' + n(y + h) + ' Q' + n(x + w) + ' ' + n(y + h) + ' ' + n(x + w) + ' ' + n(y + h - 6) + ' L' + n(x + w) + ' ' + n(y), { c: C.navy, w: 1.8 });
  }
  function beaker(o) { return svg(L(o, 'w', 130), L(o, 'h', 130), beakerFrag(30, 24, 70, 90, o) + L(o, 'extra', ''), L(o, 'label', 'beaker')); }
  // a galvanic cell: two beakers, electrodes, salt bridge, wire and voltmeter. o.an, o.cat (electrode names), o.ansol, o.catsol, o.e (meter reading)
  function cell(o) {
    var s = beakerFrag(14, 64, 64, 66, { level: 0.75 }) + beakerFrag(122, 64, 64, 66, { level: 0.75, fill: '#e3effd' });
    s += rect(34, 46, 10, 70, { fill: '#9aa6bf', c: C.ink, w: 1.2 }) + rect(156, 46, 10, 70, { fill: '#d9a066', c: C.ink, w: 1.2 });
    s += path('M58 84 L58 52 Q58 40 70 40 L130 40 Q142 40 142 52 L142 84', { c: C.mut, w: 9 }) + path('M58 84 L58 52 Q58 40 70 40 L130 40 Q142 40 142 52 L142 84', { c: '#f3ead8', w: 6 });
    s += lab(100, 62, L(o, 'bridge', 'salt bridge'), { c: C.mut, s: 10 });
    s += path('M39 46 L39 14 L84 14', { c: C.ink, w: 1.4 }) + path('M116 14 L161 14 L161 46', { c: C.ink, w: 1.4 }) + circ(100, 14, 12, { fill: '#fff', c: C.ink, w: 1.4 }) + lab(100, 14.5, L(o, 'e', 'V'), { s: 10, b: 1 });
    s += arrow(64, 6, 84, 6, { c: C.or, h: 5, w: 1.2 }) + lab(52, 6, 'e⁻', { c: C.or, s: 10, b: 1 });
    s += lab(39, 140, L(o, 'an', 'anode (−)'), { s: 10.5, b: 1, c: C.navy }) + lab(161, 140, L(o, 'cat', 'cathode (+)'), { s: 10.5, b: 1, c: C.navy });
    s += lab(46, 118, L(o, 'ansol', ''), { s: 10 }) + lab(154, 118, L(o, 'catsol', ''), { s: 10 });
    return svg(200, 150, s + L(o, 'extra', ''), L(o, 'label', 'galvanic cell'));
  }
  // a cubic unit cell: type 'sc', 'bcc' or 'fcc'
  function unitCell(o) {
    var t = L(o, 'type', 'sc'), x0 = 18, y0 = 14, a = 70, dx = 30, dy = 22, id = 'g' + (++uid), s = '<defs>' + rad(id, '#ffd9bd', C.or) + '</defs>';
    function P(i, j, k) { return [x0 + i * a + k * dx, y0 + a - j * a - k * dy + dy]; }
    var E = [[[0, 0, 0], [1, 0, 0]], [[0, 0, 0], [0, 1, 0]], [[1, 0, 0], [1, 1, 0]], [[0, 1, 0], [1, 1, 0]], [[0, 1, 0], [0, 1, 1]], [[1, 1, 0], [1, 1, 1]], [[1, 0, 0], [1, 0, 1]], [[0, 1, 1], [1, 1, 1]], [[1, 0, 1], [1, 1, 1]], [[0, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 1]], [[0, 0, 1], [0, 1, 1]]];
    E.forEach(function (e, i) { var p = P.apply(null, e[0]), q = P.apply(null, e[1]); s += line(p[0], p[1], q[0], q[1], { c: C.navy, w: 1.3, dash: i >= 9 }); });
    var pts = [];
    [0, 1].forEach(function (i) { [0, 1].forEach(function (j) { [0, 1].forEach(function (k) { pts.push([i, j, k]); }); }); });
    if (t === 'bcc') pts.push([0.5, 0.5, 0.5]);
    if (t === 'fcc') pts = pts.concat([[0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5]]);
    pts.sort(function (p, q) { return q[2] - p[2]; }).forEach(function (p) { var c = P(p[0], p[1], p[2]); s += '<circle cx="' + n(c[0]) + '" cy="' + n(c[1]) + '" r="' + (p[0] % 1 || p[1] % 1 || p[2] % 1 ? 7 : 6.5) + '" fill="url(#' + id + ')" stroke="' + C.or + '" stroke-width="1"/>'; });
    return svg(140, 130, s + lab(60, 122, L(o, 'cap', { sc: 'simple cubic', bcc: 'body-centred cubic', fcc: 'face-centred cubic' }[t]), { c: C.mut, s: 10.5 }), L(o, 'label', t + ' unit cell'));
  }
  // energy levels: o.levels = [{ y, x1, x2, t, col }], o.extra; wrapped in w × h
  function levels(o) {
    var s = '';
    (L(o, 'levels', [])).forEach(function (l) { s += line(l.x1, l.y, l.x2, l.y, { c: l.col || C.navy, w: 2.2 }) + (l.t ? lab(l.x2 + 4, l.y, l.t, { a: 'start', s: 10.5, c: l.col || C.navy }) : ''); });
    return svg(L(o, 'w', 170), L(o, 'h', 130), s + L(o, 'extra', ''), L(o, 'label', 'energy levels'));
  }
  // a reaction scheme on one line: parts = ['A', '→', 'B'] laid out across w; arrows may carry a label { a: '→', t: 'H⁺' }
  function scheme(parts, o) {
    o = o || {};
    var w = L(o, 'w', 200), h = L(o, 'h', 60), y = h / 2, s = '', unit = w / parts.length;
    parts.forEach(function (p, i) {
      var x = unit * (i + 0.5);
      if (p === '→' || (p && p.a)) { s += arrow(x - unit * 0.38, y, x + unit * 0.38, y, { c: C.or, eq: p.a === '⇌' }); if (p.t) s += lab(x, y - 10, p.t, { s: 10, c: C.mut }); }
      else s += lab(x, y, p, { s: o.s || 13, b: 1, c: C.navy });
    });
    return svg(w, h, s, L(o, 'label', 'reaction scheme'));
  }

  // round tip icons (white glyph on a coloured disc), for the Tips and tricks page
  var ICON = {
    loop: '<path d="M9 12a7 7 0 0 1 12-4.9M23 8v-4M23 8h-4M23 16a7 7 0 0 1-12 4.9M9 20v4M9 20h4"/>',
    check: '<path d="M8 16.5l5 5 11-11"/>',
    plus: '<path d="M16 8v16M8 16h16"/>',
    search: '<circle cx="14" cy="14" r="6"/><path d="M18.5 18.5l5.5 5.5"/>',
    bolt: '<path d="M18 6l-8 11h6l-2 9 8-11h-6z"/>',
    target: '<circle cx="16" cy="16" r="8"/><circle cx="16" cy="16" r="3"/>',
    clock: '<circle cx="16" cy="16" r="9"/><path d="M16 10v6l4 3"/>',
    star: '<path d="M16 6l3 6.5 7 .8-5.2 4.8 1.4 7L16 21.6 9.8 25.1l1.4-7L6 13.3l7-.8z"/>',
    scale: '<path d="M16 7v18M9 25h14M8 11h16M8 11l-3 7h6zM24 11l-3 7h6z"/>',
    layers: '<path d="M16 7l10 5-10 5-10-5zM6 17l10 5 10-5"/>',
    eye: '<path d="M5 16s4-7 11-7 11 7 11 7-4 7-11 7S5 16 5 16z"/><circle cx="16" cy="16" r="3"/>',
    pencil: '<path d="M8 24l2-6 11-11 4 4-11 11zM19 9l4 4"/>',
    split: '<path d="M16 6v8M16 14l-7 9M16 14l7 9"/>',
    flask: '<path d="M13 6h6M14 6v7l-6 10a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V6M10.5 19h11"/>',
    atom: '<ellipse cx="16" cy="16" rx="10" ry="4"/><ellipse cx="16" cy="16" rx="10" ry="4" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="10" ry="4" transform="rotate(120 16 16)"/>',
    drop: '<path d="M16 6c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z"/>',
    flame: '<path d="M16 6c1 5 6 7 6 13a6 6 0 0 1-12 0c0-3 2-5 3-7 1 3 2 4 3 4 0-4-1-7 0-10z"/>',
    swap: '<path d="M8 12h15l-4-4M24 20H9l4 4"/>',
    ring: '<path d="M16 6l8.7 5v10L16 26l-8.7-5V11z"/><circle cx="16" cy="16" r="4.5"/>',
    battery: '<rect x="6" y="11" width="18" height="10" rx="2"/><path d="M26 14.5v3M10 16h4M12 14v4M18 16h3"/>'
  };
  var ICOL = { navy: '#0E3A8A', or: '#FF6B0A', ok: '#1a8f5a', vio: '#6b4fd6', teal: '#0f8a8a', amber: '#d98a00' };
  function icon(name, col) {
    return '<svg viewBox="0 0 32 32" width="44" height="44" role="img" aria-label="' + esc(name) + '" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="16" fill="' + (ICOL[col] || ICOL.navy) + '"/>' +
      '<g fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + (ICON[name] || ICON.star) + '</g></svg>';
  }
  window.TC12_FIG = { C: C, svg: svg, lin: lin, rad: rad, line: line, lab: lab, dot: dot, circ: circ, rect: rect, poly: poly, path: path, ell: ell,
    arrow: arrow, curly: curly, bond: bond, atom: atom, ring: ring, ringPts: ringPts, benzene: benzene, curve: curve, axes: axes,
    beakerFrag: beakerFrag, beaker: beaker, cell: cell, unitCell: unitCell, levels: levels, scheme: scheme,
    uid: function () { return 'g' + (++uid); }, icon: icon, ICONS: Object.keys(ICON), ICOLS: Object.keys(ICOL) };
})();
