/* Maths Studio (TN Class 10), Unit 7 Mensuration: quick-reference sheet (drawn by renderInfo in tnmaths10_core.js). */
(function () {
  var F = window.TM10_FIG, C = F.C;
  // sector bent into a cone
  var sector = F.svg(160, 120,
    '<path d="M30 100 L120 100 A90 90 0 0 0 75 22.1 Z" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.6"/>' +
    '<path d="M54 100 A24 24 0 0 0 42 79.2" fill="none" stroke="' + C.or + '" stroke-width="1.3"/>' + F.lab(58, 88, 'θ') +
    F.lab(72, 110, 'l') + F.lab(46, 58, 'l') + F.lab(118, 44, 'arc', { s: 12 }), 'sector bent into a cone');
  window.TM10_SHEET = {
    id: 'u7',
    title: 'Mensuration',
    sub: 'Surface areas and volumes of solids, combined solids and melting and recasting. Use $\\pi = \\frac{22}{7}$ unless the question says $3.14$.',
    parts: [
      { name: 'Part A: Single solids', panels: [
        { name: 'Cylinder', given: 'Radius $r$, height $h$', fig: F.cylinder(),
          f: ['CSA $= 2\\pi rh$', 'TSA $= 2\\pi r(h + r)$', 'Volume $= \\pi r^{2}h$'] },
        { name: 'Hollow cylinder', given: 'Outer $R$, inner $r$, height $h$', fig: F.hollowCylinder(),
          f: ['CSA $= 2\\pi(R + r)h$', 'TSA $= 2\\pi(R + r)(R - r + h)$', 'Volume $= \\pi(R^{2} - r^{2})h$'],
          pts: ['Thickness of the pipe $= R - r$'] },
        { name: 'Right circular cone', given: 'Radius $r$, height $h$, slant height $l$', fig: F.cone(),
          f: ['$l = \\sqrt{r^{2} + h^{2}}$', 'CSA $= \\pi rl$', 'TSA $= \\pi r(l + r)$', 'Volume $= \\frac{1}{3}\\pi r^{2}h$'] },
        { name: 'Sphere', given: 'Radius $r$', fig: F.sphere(),
          f: ['Surface area $= 4\\pi r^{2}$', 'Volume $= \\frac{4}{3}\\pi r^{3}$', 'Hollow: $\\frac{4}{3}\\pi(R^{3} - r^{3})$'] },
        { name: 'Hemisphere', given: 'Radius $r$', fig: F.hemisphere(),
          f: ['CSA $= 2\\pi r^{2}$', 'TSA $= 3\\pi r^{2}$', 'Volume $= \\frac{2}{3}\\pi r^{3}$'],
          pts: ['Hollow bowl: CSA $= 2\\pi(R^{2} + r^{2})$, TSA $= \\pi(3R^{2} + r^{2})$'] },
        { name: 'Frustum of a cone', given: 'Radii $R \\gt r$, height $h$', fig: F.frustum(),
          f: ['$l = \\sqrt{h^{2} + (R - r)^{2}}$', 'CSA $= \\pi(R + r)l$', 'TSA $= \\pi(R + r)l + \\pi R^{2} + \\pi r^{2}$', 'Volume $= \\frac{1}{3}\\pi h(R^{2} + Rr + r^{2})$'] }
      ] },
      { name: 'Part B: Combined solids and conversion', panels: [
        { name: 'Toy: cone on a hemisphere', given: 'Same radius $r$, cone height $h$', fig: F.coneOnHemisphere(),
          f: ['Surface $= \\pi rl + 2\\pi r^{2}$', 'Volume $= \\frac{1}{3}\\pi r^{2}h + \\frac{2}{3}\\pi r^{3}$'],
          pts: ['The flat circle where they join is hidden, so leave it out of the surface'] },
        { name: 'Capsule', given: 'Cylinder of height $h$ with two hemispheres of radius $r$', fig: F.capsule(),
          f: ['Surface $= 2\\pi rh + 4\\pi r^{2}$', 'Volume $= \\pi r^{2}h + \\frac{4}{3}\\pi r^{3}$'],
          pts: ['Total length $= h + 2r$'] },
        { name: 'Sector bent into a cone', given: 'Sector of radius $l$ and angle $\\theta$', fig: sector,
          f: ['Slant height of the cone $=$ radius of the sector', '$\\frac{\\theta}{360^{\\circ}} \\times 2\\pi l = 2\\pi r$, so $r = \\frac{\\theta}{360^{\\circ}}\\,l$', 'CSA of the cone $=$ area of the sector $= \\pi rl$'] },
        { name: 'Melting and recasting', wide: 1,
          f: ['Volume before $=$ volume after (the surface area changes)', 'Number of small solids $= \\frac{\\text{volume of the big solid}}{\\text{volume of one small solid}}$', 'Water through a pipe each hour $= \\pi r^{2} \\times$ (speed in m/h)', 'Embankment round a well: $\\pi r^{2}d = \\pi[(r + w)^{2} - r^{2}] \\times H$'],
          pts: ['$1$ L $= 1000$ cm³ and $1$ m³ $= 1000$ L', 'Change every length to the same unit before you multiply'] }
      ] }
    ],
    boxes: [
      { kind: 'trick', title: 'Ratio tricks', items: [
        'Cone, hemisphere and cylinder of the same radius $r$ and height $r$: volumes are in the ratio $1 : 2 : 3$',
        'Sphere that just fits in a cylinder ($h = 2r$): volumes $2 : 3$, and the sphere\'s surface $=$ the cylinder\'s CSA',
        'Double the radius: area becomes $4$ times, volume $8$ times',
        'Same radius and height: cone volume $= \\frac{1}{3}$ of the cylinder' ] },
      { kind: 'tip', title: 'Shortcuts', items: [
        'Cancel $\\pi$ on both sides in melting questions before you put in a value',
        'Pick radii that are multiples of $7$ with $\\frac{22}{7}$, so the $7$ cancels',
        'Spot right triangles for $l$: $3, 4, 5$; $5, 12, 13$; $8, 15, 17$; $7, 24, 25$',
        'Frustum volume check: big cone minus small cone' ] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        'Frustum CSA is $\\pi(R + r)l$, not $\\pi(R - r)l$',
        'Slant height is $\\sqrt{r^{2} + h^{2}}$, not $\\sqrt{r^{2} - h^{2}}$',
        'Solid hemisphere TSA is $3\\pi r^{2}$; $2\\pi r^{2}$ is only the curved part',
        'Using the diameter where the formula needs the radius',
        'Counting a hidden joining face in a combined solid\'s surface' ] },
      { kind: 'key', title: 'Remember', items: [
        'CSA is the curved part only; TSA adds the flat ends',
        'Volume units are cubed (cm³), area units squared (cm²)',
        'Write the formula, put in the values, then give the answer with its unit' ] }
    ]
  };
})();
