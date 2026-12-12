/* Maths Studio (TN Class 10), Unit 7 Mensuration: tips and tricks page (drawn by renderTips in tnmaths10_core.js). */
(function () {
  var F = window.TM10_FIG;
  window.TM10_TIPS = {
    id: 'u7',
    title: 'Mensuration',
    tagline: 'Surface area wraps the outside, volume fills the inside',
    about: { text: 'Mensuration measures solids: how much covers the outside (surface area, in cm²) and how much fits inside (volume, in cm³). Most questions join two solids or melt one into another.', fig: F.cylinder() },
    example: { text: 'A closed tin has radius $7$ cm and height $10$ cm. TSA $= 2 \\times \\frac{22}{7} \\times 7 \\times (10 + 7) = 748$ cm².', fig: F.cylinder({ r: '7', h: '10' }) },
    remember: ['CSA is the curved part only', 'TSA adds the flat faces', 'Volume is the space inside, in cubic units', 'Use $\\pi = \\frac{22}{7}$ unless told $3.14$'],
    tips: [
      { icon: 'search', title: 'Name the solids first', how: 'Split the object into cones, cylinders and hemispheres before you choose a formula. Sketch it if the question does not.', fig: F.coneOnHemisphere(), ex: ['Toy $=$ cone $+$ hemisphere'] },
      { icon: 'check', title: 'Cancel π early', how: 'In melting and recasting, write volume before $=$ volume after, then cancel $\\pi$ on both sides.', ex: ['$n \\times \\frac{4}{3}\\pi(2)^{3} = \\frac{4}{3}\\pi(6)^{3}$', '$n = \\frac{216}{8} = 27$ small balls'] },
      { icon: 'ruler', title: 'Find l from a triple', how: 'Slant height comes from Pythagoras. Look for $3, 4, 5$ or $5, 12, 13$ and their multiples before you take a square root.', fig: F.cone({ r: '5', h: '12', l: '13' }), ex: ['$r = 5$, $h = 12$: $l = \\sqrt{25 + 144} = 13$'] },
      { icon: 'scale', title: 'Use the 1 : 3 rule', how: 'A cone holds one third of the cylinder with the same radius and height.', ex: ['Cylinder $r = 7$, $h = 12$: $1848$ cm³', 'Cone with the same $r$, $h$: $\\frac{1848}{3} = 616$ cm³'] },
      { icon: 'layers', title: 'Hidden faces drop out', how: 'Where two parts join, the circle between them is inside the solid, so leave it out of the surface area.', fig: F.capsule(), ex: ['Capsule: $2\\pi rh + 4\\pi r^{2}$, no flat circles'] },
      { icon: 'bolt', title: 'Units before numbers', how: 'Change every length to one unit first, then work. Convert the answer at the end if the question asks.', ex: ['Pipe radius $7$ cm $= 0.07$ m', 'Speed $5$ km/h $= 5000$ m per hour', '$1$ m³ $= 1000$ L'] }
    ],
    types: { title: 'Kinds of questions', items: [
      { name: 'Single solid', note: 'one formula', fig: F.sphere() },
      { name: 'Combined solid', note: 'add the parts', fig: F.coneOnHemisphere() },
      { name: 'Hollow solid', note: 'outer minus inner', fig: F.hollowCylinder() },
      { name: 'Frustum', note: 'big cone minus small cone', fig: F.frustum() }
    ] },
    checklist: ['Know the surface area and volume of all eight solids', 'Write the formula, then the values, then the unit', 'Check that the answer is a sensible size', 'Read whether the question wants CSA, TSA or volume'],
    motto: 'Draw it, name it, <b>then calculate</b>'
  };
})();
