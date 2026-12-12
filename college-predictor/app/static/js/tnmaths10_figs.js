/* Maths Studio (TN Class 10): figure kit for the quick-reference sheets (static/js/tnmaths10_sheet_<id>.js).
   Every function returns an SVG string. Solids are drawn in a light 3D style: shaded gradient faces, hidden edges dashed,
   measurements in orange italics. Unit sheets may also draw their own figures with FIG.svg() and the colours in FIG.C. */
(function () {
  var C = { navy: '#0E3A8A', ink: '#14213d', or: '#FF6B0A', mut: '#5b6785', f1: '#eef3fd', f2: '#c9d8f5', f3: '#9fb8e8', paper: '#FFFDF7', or2: '#ffe2cc', ok: '#1a8f5a' };
  var uid = 0;
  function n(v) { return Math.round(v * 10) / 10; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function svg(w, h, body, label) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + esc(label || 'figure') + '" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,Arial,sans-serif">' + body + '</svg>';
  }
  // shading: a left-to-right gradient for round bodies, flat tints for box faces
  function lin(id, stops, x2, y2) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2 == null ? 1 : x2) + '" y2="' + (y2 || 0) + '">' +
      stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>'; }).join('') + '</linearGradient>';
  }
  function body(id) { return lin(id, [[0, C.f2], [0.35, C.f1], [0.75, C.f2], [1, C.f3]]); }
  function rad(id) { return '<radialGradient id="' + id + '" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="' + C.f1 + '"/><stop offset="1" stop-color="' + C.f3 + '"/></radialGradient>'; }
  function line(x1, y1, x2, y2, o) {
    o = o || {};
    return '<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '" stroke="' + (o.c || C.navy) + '" stroke-width="' + (o.w || 1.6) + '"' +
      (o.dash ? ' stroke-dasharray="4 3"' : '') + ' stroke-linecap="round"/>';
  }
  function lab(x, y, t, o) {
    o = o || {};
    return '<text x="' + n(x) + '" y="' + n(y) + '" fill="' + (o.c || C.or) + '" font-size="' + (o.s || 13) + '" font-style="' + (o.plain ? 'normal' : 'italic') + '" font-weight="' + (o.b ? 700 : 600) + '"' +
      ' text-anchor="' + (o.a || 'middle') + '" dominant-baseline="middle" font-family="' + (o.plain ? 'Plus Jakarta Sans,Arial,sans-serif' : 'Georgia,serif') + '">' + esc(t) + '</text>';
  }
  function dot(x, y, c) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="2.4" fill="' + (c || C.navy) + '"/>'; }
  function poly(pts, o) {
    o = o || {};
    return '<polygon points="' + pts.map(function (p) { return n(p[0]) + ',' + n(p[1]); }).join(' ') + '" fill="' + (o.fill || C.f1) + '" stroke="' + (o.c || C.navy) + '" stroke-width="' + (o.w || 1.6) + '" stroke-linejoin="round"' + (o.dash ? ' stroke-dasharray="4 3"' : '') + '/>';
  }
  function arcFront(cx, cy, rx, ry, o) { return '<path d="M' + n(cx - rx) + ' ' + n(cy) + ' A' + n(rx) + ' ' + n(ry) + ' 0 0 0 ' + n(cx + rx) + ' ' + n(cy) + '" fill="none" stroke="' + ((o && o.c) || C.navy) + '" stroke-width="1.6"/>'; }
  function arcBack(cx, cy, rx, ry) { return '<path d="M' + n(cx - rx) + ' ' + n(cy) + ' A' + n(rx) + ' ' + n(ry) + ' 0 0 1 ' + n(cx + rx) + ' ' + n(cy) + '" fill="none" stroke="' + C.navy + '" stroke-width="1.4" stroke-dasharray="4 3"/>'; }
  function ell(cx, cy, rx, ry, fill) { return '<ellipse cx="' + n(cx) + '" cy="' + n(cy) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + (fill || C.f1) + '" stroke="' + C.navy + '" stroke-width="1.6"/>'; }
  function L(o, k, d) { return o && o[k] != null ? o[k] : d; }

  function cuboid(o) {
    // front face (x0,y0)-(x1,y1), depth offset (dx,-dy)
    var x0 = 22, y0 = 44, x1 = L(o, 'w', 104), y1 = 112, dx = 34, dy = 24, id = 'g' + (++uid);
    var top = [[x0, y0], [x1, y0], [x1 + dx, y0 - dy], [x0 + dx, y0 - dy]], side = [[x1, y0], [x1 + dx, y0 - dy], [x1 + dx, y1 - dy], [x1, y1]];
    return svg(170, 130, '<defs>' + lin(id, [[0, C.f1], [1, C.f2]], 0, 1) + '</defs>' +
      poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { fill: 'url(#' + id + ')' }) + poly(top, { fill: '#f7f9fe' }) + poly(side, { fill: C.f2 }) +
      line(x0 + dx, y0 - dy, x0 + dx, y1 - dy, { dash: 1, w: 1.1, c: C.f3 }) + line(x0 + dx, y1 - dy, x0, y1, { dash: 1, w: 1.1, c: C.f3 }) + line(x0 + dx, y1 - dy, x1 + dx, y1 - dy, { dash: 1, w: 1.1, c: C.f3 }) +
      (L(o, 'diag', 0) ? line(x0, y1, x1 + dx, y0 - dy, { c: C.or, w: 1.4, dash: 1 }) : '') +
      lab((x0 + x1) / 2, y1 + 11, L(o, 'l', 'l')) + lab(x1 + dx + 10, (y0 + y1) / 2 - dy / 2, L(o, 'h', 'h')) + lab(x1 + dx / 2 + 8, y1 - dy / 2 + 6, L(o, 'b', 'b')), L(o, 'label', 'cuboid'));
  }
  function cube(o) { return cuboid({ w: 82, l: L(o, 'a', 'a'), b: L(o, 'a', 'a'), h: L(o, 'a', 'a'), diag: L(o, 'diag', 0), label: 'cube' }); }

  function cylinder(o) {
    var cx = 74, rx = 42, ry = 12, ty = 24, by = 106, id = 'g' + (++uid);
    return svg(160, 130, '<defs>' + body(id) + '</defs>' +
      '<path d="M' + (cx - rx) + ' ' + ty + ' L' + (cx - rx) + ' ' + by + ' A' + rx + ' ' + ry + ' 0 0 0 ' + (cx + rx) + ' ' + by + ' L' + (cx + rx) + ' ' + ty + ' Z" fill="url(#' + id + ')" stroke="none"/>' +
      line(cx - rx, ty, cx - rx, by) + line(cx + rx, ty, cx + rx, by) + arcBack(cx, by, rx, ry) + arcFront(cx, by, rx, ry) + ell(cx, ty, rx, ry, '#f7f9fe') +
      line(cx, ty, cx + rx, ty, { c: C.or, w: 1.4 }) + dot(cx, ty) + lab(cx + rx / 2, ty - 8, L(o, 'r', 'r')) +
      line(cx + rx + 10, ty, cx + rx + 10, by, { c: C.mut, w: 1 }) + lab(cx + rx + 20, (ty + by) / 2, L(o, 'h', 'h')), 'cylinder');
  }
  function cone(o) {
    var cx = 70, rx = 44, ry = 12, ay = 14, by = 108, id = 'g' + (++uid);
    return svg(160, 130, '<defs>' + body(id) + '</defs>' +
      '<path d="M' + (cx - rx) + ' ' + by + ' L' + cx + ' ' + ay + ' L' + (cx + rx) + ' ' + by + ' A' + rx + ' ' + ry + ' 0 0 1 ' + (cx - rx) + ' ' + by + ' Z" fill="url(#' + id + ')" stroke="none"/>' +
      arcBack(cx, by, rx, ry) + line(cx - rx, by, cx, ay) + line(cx + rx, by, cx, ay) + arcFront(cx, by, rx, ry) +
      line(cx, ay, cx, by, { dash: 1, w: 1.3 }) + line(cx, by, cx + rx, by, { c: C.or, w: 1.4 }) + dot(cx, by) +
      '<path d="M' + cx + ' ' + (by - 8) + ' h7 v8" fill="none" stroke="' + C.navy + '" stroke-width="1"/>' +
      lab(cx - 8, (ay + by) / 2 + 6, L(o, 'h', 'h')) + lab(cx + rx / 2, by + 10, L(o, 'r', 'r')) + lab(cx + rx / 2 + 12, (ay + by) / 2 - 6, L(o, 'l', 'l')), 'cone');
  }
  function sphere(o) {
    var cx = 72, cy = 64, r = 46, id = 'g' + (++uid);
    return svg(150, 130, '<defs>' + rad(id) + '</defs>' + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#' + id + ')" stroke="' + C.navy + '" stroke-width="1.6"/>' +
      arcBack(cx, cy, r, 12) + arcFront(cx, cy, r, 12) + line(cx, cy, cx + r, cy, { c: C.or, w: 1.4 }) + dot(cx, cy) + lab(cx + r / 2, cy - 9, L(o, 'r', 'r')), 'sphere');
  }
  function hemisphere(o) {
    var cx = 72, cy = 36, r = 50, ry = 13, id = 'g' + (++uid);
    return svg(150, 110, '<defs>' + rad(id) + '</defs>' +
      '<path d="M' + (cx - r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 0 0 ' + (cx + r) + ' ' + cy + ' Z" fill="url(#' + id + ')" stroke="' + C.navy + '" stroke-width="1.6"/>' +
      ell(cx, cy, r, ry, '#f7f9fe') + line(cx, cy, cx + r, cy, { c: C.or, w: 1.4 }) + dot(cx, cy) + lab(cx + r / 2, cy - 7, L(o, 'r', 'r')), 'hemisphere');
  }
  function frustum(o) {
    var cx = 74, R = 48, r = 26, ty = 22, by = 104, Ry = 13, ry = 7, id = 'g' + (++uid);
    return svg(160, 130, '<defs>' + body(id) + '</defs>' +
      '<path d="M' + (cx - r) + ' ' + ty + ' L' + (cx - R) + ' ' + by + ' A' + R + ' ' + Ry + ' 0 0 0 ' + (cx + R) + ' ' + by + ' L' + (cx + r) + ' ' + ty + ' Z" fill="url(#' + id + ')" stroke="none"/>' +
      arcBack(cx, by, R, Ry) + line(cx - r, ty, cx - R, by) + line(cx + r, ty, cx + R, by) + arcFront(cx, by, R, Ry) + ell(cx, ty, r, ry, '#f7f9fe') +
      line(cx, ty, cx, by, { dash: 1, w: 1.3 }) + line(cx, ty, cx + r, ty, { c: C.or, w: 1.4 }) + line(cx, by, cx + R, by, { c: C.or, w: 1.4 }) + dot(cx, ty) + dot(cx, by) +
      lab(cx + r / 2, ty - 9, L(o, 'r', 'r')) + lab(cx + R / 2, by + 10, L(o, 'R', 'R')) + lab(cx - 8, (ty + by) / 2, L(o, 'h', 'h')) + lab(cx + (r + R) / 2 + 12, (ty + by) / 2, L(o, 'l', 'l')), 'frustum');
  }
  function hollowCylinder(o) {
    var cx = 74, R = 44, r = 26, Ry = 12, ry = 7, ty = 26, by = 106, id = 'g' + (++uid);
    return svg(160, 130, '<defs>' + body(id) + '</defs>' +
      '<path d="M' + (cx - R) + ' ' + ty + ' L' + (cx - R) + ' ' + by + ' A' + R + ' ' + Ry + ' 0 0 0 ' + (cx + R) + ' ' + by + ' L' + (cx + R) + ' ' + ty + ' Z" fill="url(#' + id + ')"/>' +
      line(cx - R, ty, cx - R, by) + line(cx + R, ty, cx + R, by) + arcFront(cx, by, R, Ry) + ell(cx, ty, R, Ry, '#f7f9fe') + ell(cx, ty, r, ry, C.f3) +
      line(cx, ty, cx + R, ty, { c: C.or, w: 1.2 }) + dot(cx, ty) + lab(cx + R / 2 + 6, ty - 9, L(o, 'R', 'R')) + lab(cx + r / 2 - 4, ty + 12, L(o, 'r', 'r'), { s: 12 }) +
      lab(cx + R + 12, (ty + by) / 2, L(o, 'h', 'h')), 'hollow cylinder');
  }
  function coneOnHemisphere(o) {
    var cx = 72, r = 40, ry = 11, ay = 10, my = 70, id = 'g' + (++uid), id2 = 'g' + (++uid);
    return svg(150, 130, '<defs>' + body(id) + rad(id2) + '</defs>' +
      '<path d="M' + (cx - r) + ' ' + my + ' A' + r + ' ' + r + ' 0 0 0 ' + (cx + r) + ' ' + my + ' Z" fill="url(#' + id2 + ')" stroke="' + C.navy + '" stroke-width="1.6"/>' +
      '<path d="M' + (cx - r) + ' ' + my + ' L' + cx + ' ' + ay + ' L' + (cx + r) + ' ' + my + ' A' + r + ' ' + ry + ' 0 0 1 ' + (cx - r) + ' ' + my + ' Z" fill="url(#' + id + ')"/>' +
      line(cx - r, my, cx, ay) + line(cx + r, my, cx, ay) + arcFront(cx, my, r, ry) + line(cx, ay, cx, my, { dash: 1, w: 1.2 }) + line(cx, my, cx + r, my, { c: C.or, w: 1.3 }) +
      lab(cx - 8, (ay + my) / 2, L(o, 'h', 'h')) + lab(cx + r / 2, my + 9, L(o, 'r', 'r')), 'cone on a hemisphere');
  }
  function capsule(o) {
    var cx = 72, r = 26, ry = 8, ty = 34, by = 90, id = 'g' + (++uid), id2 = 'g' + (++uid);
    return svg(150, 130, '<defs>' + body(id) + rad(id2) + '</defs>' +
      '<path d="M' + (cx - r) + ' ' + ty + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + ty + ' Z" fill="url(#' + id2 + ')" stroke="' + C.navy + '" stroke-width="1.6"/>' +
      '<path d="M' + (cx - r) + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (cx + r) + ' ' + by + ' Z" fill="url(#' + id2 + ')" stroke="' + C.navy + '" stroke-width="1.6"/>' +
      '<rect x="' + (cx - r) + '" y="' + ty + '" width="' + 2 * r + '" height="' + (by - ty) + '" fill="url(#' + id + ')"/>' +
      line(cx - r, ty, cx - r, by) + line(cx + r, ty, cx + r, by) + arcFront(cx, ty, r, ry, { c: C.mut }) + arcFront(cx, by, r, ry, { c: C.mut }) +
      line(cx, by, cx + r, by, { c: C.or, w: 1.3 }) + lab(cx + r / 2, by - 8, L(o, 'r', 'r')) + line(cx + r + 9, ty, cx + r + 9, by, { c: C.mut, w: 1 }) + lab(cx + r + 19, (ty + by) / 2, L(o, 'h', 'h')), 'cylinder with hemispherical ends');
  }
  // 2D helpers
  function triangle(o) {
    var A = L(o, 'A', [80, 14]), B = L(o, 'B', [18, 108]), Cc = L(o, 'C', [146, 108]), t = L(o, 'names', ['A', 'B', 'C']);
    return svg(165, 125, poly([A, B, Cc], { fill: C.f1 }) + lab(A[0], A[1] - 8, t[0], { c: C.navy, plain: 1, b: 1 }) + lab(B[0] - 9, B[1] + 6, t[1], { c: C.navy, plain: 1, b: 1 }) + lab(Cc[0] + 9, Cc[1] + 6, t[2], { c: C.navy, plain: 1, b: 1 }) + L(o, 'extra', ''), L(o, 'label', 'triangle'));
  }
  function axes(o) {
    var w = L(o, 'w', 170), h = L(o, 'h', 130), ox = L(o, 'ox', 26), oy = L(o, 'oy', h - 22);
    return svg(w, h, line(6, oy, w - 6, oy, { c: C.mut, w: 1.2 }) + line(ox, h - 6, ox, 6, { c: C.mut, w: 1.2 }) +
      '<path d="M' + (w - 6) + ' ' + oy + ' l-6 -3 v6 z M' + ox + ' 6 l-3 6 h6 z" fill="' + C.mut + '"/>' + lab(w - 10, oy + 10, 'x', { c: C.mut, s: 12 }) + lab(ox - 10, 10, 'y', { c: C.mut, s: 12 }) +
      lab(ox - 8, oy + 9, 'O', { c: C.mut, s: 11, plain: 1 }) + L(o, 'extra', ''), L(o, 'label', 'graph'));
  }

  // round tip icons (white glyph on a coloured disc), for the Tips and tricks page
  var ICON = {
    loop: '<path d="M9 12a7 7 0 0 1 12-4.9M23 8v-4M23 8h-4M23 16a7 7 0 0 1-12 4.9M9 20v4M9 20h4"/>',
    check: '<path d="M8 16.5l5 5 11-11"/>',
    plus: '<path d="M16 8v16M8 16h16"/>',
    search: '<circle cx="14" cy="14" r="6"/><path d="M18.5 18.5l5.5 5.5"/>',
    bolt: '<path d="M18 6l-8 11h6l-2 9 8-11h-6z"/>',
    target: '<circle cx="16" cy="16" r="8"/><circle cx="16" cy="16" r="3"/>',
    ruler: '<path d="M7 21L21 7l4 4-14 14zM11 17l2 2M14 14l2 2M17 11l2 2"/>',
    clock: '<circle cx="16" cy="16" r="9"/><path d="M16 10v6l4 3"/>',
    star: '<path d="M16 6l3 6.5 7 .8-5.2 4.8 1.4 7L16 21.6 9.8 25.1l1.4-7L6 13.3l7-.8z"/>',
    scale: '<path d="M16 7v18M9 25h14M8 11h16M8 11l-3 7h6zM24 11l-3 7h6z"/>',
    layers: '<path d="M16 7l10 5-10 5-10-5zM6 17l10 5 10-5"/>',
    eye: '<path d="M5 16s4-7 11-7 11 7 11 7-4 7-11 7S5 16 5 16z"/><circle cx="16" cy="16" r="3"/>',
    pencil: '<path d="M8 24l2-6 11-11 4 4-11 11zM19 9l4 4"/>',
    split: '<path d="M16 6v8M16 14l-7 9M16 14l7 9"/>'
  };
  var ICOL = { navy: '#0E3A8A', or: '#FF6B0A', ok: '#1a8f5a', vio: '#6b4fd6', teal: '#0f8a8a', amber: '#d98a00' };
  function icon(name, col) {
    return '<svg viewBox="0 0 32 32" width="44" height="44" role="img" aria-label="' + esc(name) + '" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="16" fill="' + (ICOL[col] || ICOL.navy) + '"/>' +
      '<g fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + (ICON[name] || ICON.star) + '</g></svg>';
  }
  window.TM10_FIG = { C: C, svg: svg, line: line, lab: lab, dot: dot, poly: poly, ell: ell, arcFront: arcFront, arcBack: arcBack, lin: lin,
    cube: cube, cuboid: cuboid, cylinder: cylinder, cone: cone, sphere: sphere, hemisphere: hemisphere, frustum: frustum, hollowCylinder: hollowCylinder,
    coneOnHemisphere: coneOnHemisphere, capsule: capsule, triangle: triangle, axes: axes, uid: function () { return 'g' + (++uid); }, icon: icon, ICONS: Object.keys(ICON), ICOLS: Object.keys(ICOL) };
})();
