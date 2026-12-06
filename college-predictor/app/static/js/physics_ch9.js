/* Physics Studio · Chapter 9 · Ray Optics and Optical Instruments (members).
   Topics, formula sheet, eight simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: c = 3 × 10⁸ m/s, least distance of distinct vision D = 25 cm, 1 dioptre = 1 m⁻¹. Apostrophes use ’.
   Sign convention (New Cartesian): distances from the pole or optical centre, positive along the direction of the incident light, heights above the axis positive.
   CBSE 2025-26 syllabus text (checked against the CBSE curriculum PDF): reflection of light, spherical mirrors, mirror formula, refraction of light, total internal reflection and optical fibres,
   refraction at spherical surfaces, lenses, thin lens formula, lens maker’s formula, magnification, power of a lens, combination of thin lenses in contact, refraction of light through a prism;
   microscopes and astronomical telescopes (reflecting and refracting) and their magnifying powers.
   The 2025-26 text does NOT list dispersion, scattering of light, the human eye, thin-prism formula, the separated-lens formula or fibre acceptance angle: those are labelled enrichment. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var tx = function (s) { return esc(s).replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };   /* plain text with _x converted to a real subscript */
  var RAD = Math.PI / 180, DNP = 25, INF = 1e-9;
  function f2(x, d) { d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; var s = (+x.toFixed(d)).toString(); if (s === '-0') s = '0'; return s.replace('-', '−'); }
  function sgn(x, d) { var s = f2(x, d); return (x > 0 && s.charAt(0) !== '−') ? '+' + s : s; }
  function size(m) { var a = Math.abs(m); return a > 1.0005 ? 'magnified' : a < 0.9995 ? 'diminished' : 'the same size'; }
  function nature(real, m) { return (real ? 'real' : 'virtual') + ', ' + (m < 0 ? 'inverted' : 'erect') + ', ' + size(m); }
  function deg(x) { return f2(x / RAD, 1) + '°'; }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'mirror', icon: '🪞', name: 'Reflection and spherical mirrors: the mirror formula',
      idea: 'A ray reflects so that the angle of reflection equals the angle of incidence, and the incident ray, the reflected ray and the normal lie in one plane. A spherical mirror has a pole P, a centre of curvature C, a radius R and a principal focus F halfway between P and C, so f = R/2 for rays close to the axis. All distances are measured from the pole with the New Cartesian sign convention: the direction of the incident light is positive. So the object distance u is negative, a concave mirror has a negative f and a convex mirror has a positive f.',
      f: [['1/v + 1/u = 1/f', 'mirror formula: find the image distance v by putting in u and f with their signs'], ['f = R/2', 'focal length is half the radius of curvature, for rays close to the axis'], ['m = h_i / h_o = −v / u', 'linear magnification: negative means inverted (a real image), positive means erect (a virtual image)'], ['Plane mirror: v = −u, m = +1', 'the image is virtual, erect, the same size, and as far behind the mirror as the object is in front'], ['i = r', 'law of reflection; both angles are measured from the normal, not from the surface']],
      rules: [['A concave mirror gives a real, inverted image for any object beyond F, and a virtual, erect, magnified image for an object between P and F', 'At F the reflected rays are parallel, so the image is at infinity.'],
        ['An object at C gives an image at C that is real, inverted and the same size (u = v = 2f, each equal in size to the radius of curvature)', 'Only a concave mirror can do this. It is a quick way to measure f: f = R/2.'],
        ['A convex mirror always gives a virtual, erect, diminished image between P and F', 'This is true for every object position, which is why a convex mirror shows a wide field of view as a rear-view mirror.'],
        ['A ray parallel to the axis passes through F (or appears to come from F); a ray through C returns along itself; a ray at the pole reflects at equal angles about the axis', 'These rules hold only for rays close to the axis; a wide mirror sends the rays to slightly different points (spherical aberration).'],
        ['A real image has v and u of the same sign and a negative m; a virtual image has v and u of opposite signs and a positive m', 'A virtual image is behind the mirror, where light does not actually go.']],
      hooks: [['“Concave: real unless inside F”', 'Beyond F the image is real and inverted; between P and F it is virtual, erect and magnified.'], ['“Convex shows the world small and upright”', 'Virtual, erect and diminished for every object position.'], ['“f is half of R, and the sign follows the mirror: concave −, convex +”', 'with the direction of the incident light taken as positive']],
      mist: ['Writing f = +15 cm for a concave mirror: with the New Cartesian convention it is −15 cm.', 'Forgetting that the object distance u is negative for a real object.', 'Sending a ray that is not parallel to the axis through F after reflection.'],
      board: 'The mirror formula is the groundwork for image questions and for the reflecting telescope. The three sample papers used mirrors only in the Cassegrain telescope question (see the Papers tab).', jee: 'Image position, nature and size from the mirror formula with signs, and the speed or shift of an image when the object moves.', sim: 'mirror' },
    { id: 'refract', icon: '🔆', name: 'Refraction of light and Snell’s law',
      idea: 'When light passes from one transparent medium into another its speed changes, and its path bends at the boundary. The refractive index n = c/v tells how much a medium slows light. Entering a medium with a larger n the ray bends towards the normal; entering one with a smaller n it bends away from the normal. The frequency stays the same, so the wavelength changes in proportion to the speed. A ray along the normal goes straight on.',
      f: [['n = c / v', 'refractive index of a medium; c = 3 × 10⁸ m/s in vacuum, and air is almost the same'], ['n_1 sin i = n_2 sin r', 'Snell’s law: i and r are measured from the normal, each with the index of its own medium'], ['n_21 = n_2 / n_1 = v_1 / v_2', 'refractive index of medium 2 with respect to medium 1'], ['Apparent depth = real depth / n', 'an object in a medium of index n seen from air, looking almost straight down (standard NCERT result)'], ['Shift = t (1 − 1/n)', 'normal shift of an object seen through a slab of thickness t (enrichment, beyond CBSE 2025-26)']],
      rules: [['Entering a denser medium the ray bends towards the normal; entering a rarer medium it bends away', 'A ray along the normal (i = 0) is not bent at all.'],
        ['The frequency never changes at a boundary; the speed and the wavelength change by the same factor', 'The wave view of this is in Chapter 10.'],
        ['A larger n means a smaller speed, v = c/n', 'n depends a little on the colour of the light (violet is bent more than red), so a quoted n is for a stated colour.'],
        ['Light paths are reversible: reverse the ray and it retraces its path', 'This lets you swap i and r to go the other way.'],
        ['An object in a denser medium looks nearer to the surface when seen from air', 'The formula applies to rays close to the normal, that is when you look almost straight down.']],
      hooks: [['“Slow means dense, dense means towards the normal”', 'Larger n, smaller v, and the ray bends towards the normal on entering.'], ['“n sin i is the same on both sides”', 'Snell’s law is the statement that n sin θ does not change across a flat boundary.']],
      mist: ['Measuring the angles from the surface instead of from the normal.', 'Saying that the frequency of light changes in the new medium.', 'Putting the indices the wrong way round in Snell’s law: n_1 goes with the angle in medium 1.'],
      board: 'Snell’s law and n = c/v are used in every prism, lens and fibre question. Check the Papers tab for how they were used.', jee: 'Angle of refraction, lateral shift and apparent depth, often in two or three layers of different n.', sim: 'refract' },
    { id: 'tir', icon: '💎', name: 'Total internal reflection and optical fibres',
      idea: 'If light goes from a denser to a rarer medium and the angle of incidence is bigger than the critical angle C, no light is refracted: all of it is reflected back. This is total internal reflection (TIR). It needs two things: light travelling from larger n to smaller n, and i > C. An optical fibre uses TIR again and again. A glass core of larger n is wrapped in a cladding of smaller n, so light that enters at a small enough angle zigzags along the fibre with very little loss.',
      f: [['sin C = n_2 / n_1', 'critical angle for light going from medium 1 to a rarer medium 2; into air it is sin C = 1/n'], ['i > C, with n_1 > n_2', 'both conditions are needed for total internal reflection'], ['r = 90° at i = C', 'the refracted ray just grazes along the boundary'], ['sin α_max = √(n_1² − n_2²)', 'largest angle in air at which light can enter a fibre and still be guided; n_1 core, n_2 cladding (enrichment, beyond CBSE 2025-26)']],
      rules: [['TIR happens only when light goes from a denser to a rarer medium', 'Light going from air into glass can never be totally reflected, whatever the angle.'],
        ['A larger n gives a smaller critical angle, so TIR is easier', 'Critical angles to air: water (1.33) 48.8°, glass (1.5) 41.8°, diamond (2.42) 24.4°. That is why diamond sparkles.'],
        ['A right-angled prism turns a ray by 90° or 180° through TIR at the long face when n ≥ √2', 'For glass of n = 1.5 the critical angle is 41.8°, less than 45°, so a ray meeting the long face at 45° is totally reflected. For n = √2 it just grazes.'],
        ['In an optical fibre the core has the larger index and the cladding the smaller', 'If the cladding had the larger index there would be refraction out of the core at every bounce (2023-24 Q16: the reason there is false).'],
        ['At i = C the refracted ray grazes the surface; for i > C there is no refracted ray', 'A faint reflected ray exists even for i < C (partial reflection); only for i ≥ C does the reflected ray carry all the light.']],
      hooks: [['“Dense to rare, and beyond C”', 'The two conditions for total internal reflection.'], ['“Sparkle is trapped light”', 'Diamond has a small C, so most rays inside are reflected again and again.'], ['“Core is dense, cladding is rare”', 'The layout of an optical fibre.']],
      mist: ['Using sin C = 1/n when the second medium is not air: use n_2/n_1.', 'Saying that TIR can happen for light going from air into water.', 'Measuring the critical angle from the surface instead of from the normal.'],
      board: 'Optical fibre and the conditions for TIR: 2023-24 Q16 (assertion–reason, the reason is false). A prism in which the ray is totally reflected at a face: 2022-23 Q33 and 2024-25 Q27.', jee: 'Critical angle in two-medium problems, and a ray meeting a painted or coated face of a prism. JEE 2026 had questions of this kind.', sim: 'refract' },
    { id: 'surface', icon: '🔵', name: 'Refraction at a spherical surface',
      idea: 'A curved boundary between two media (index n_1 on the object side, n_2 beyond it) forms an image of an object on the axis. This is the building block of lens theory: a thin lens is two such surfaces. The same sign convention as for mirrors applies: distances from the pole, positive along the incident light, and R positive when the centre of curvature is on the outgoing side.',
      f: [['n_2 / v − n_1 / u = (n_2 − n_1) / R', 'refraction at a spherical surface, for rays close to the axis'], ['m = n_1 v / (n_2 u)', 'linear magnification at the surface'], ['R > 0 if the centre C is on the outgoing side', 'a surface that bulges towards the incident light has R > 0'], ['v = n_2 u / n_1', 'plane surface (R → ∞); looking from air (n_2 = 1) into a medium of index n_1 = n this gives the apparent depth u/n']],
      rules: [['Take the sign of u from the incident light: a real object has u < 0', 'A virtual object (rays already converging) has u > 0.'],
        ['A point at the centre of curvature sends rays along the normal, so they are not bent: its image is at the same point', 'This is 2024-25 Q9: an object at the centre of a glass sphere has its virtual image at the same place, 6 cm from the surface for R = 6 cm.'],
        ['For two surfaces in a row, the image from the first is the object for the second', 'Measure both distances from the correct pole; for a thin lens both poles coincide.'],
        ['For light leaving a sphere the surface is concave to the incident light, so R is negative', 'Check which side the centre of curvature is on before putting in R.']],
      hooks: [['“n over v minus n over u equals the bend over R”', 'The formula in words: image side first, then object side.'], ['“Centre in, no bend”', 'A ray aimed at the centre of curvature meets the surface along the normal.']],
      mist: ['Using R positive for a sphere when the light is leaving it.', 'Swapping n_1 and n_2.', 'Mixing the mirror sign for v with this formula.'],
      board: '2024-25 Q9: object at the centre of a glass sphere (answer 6 cm). It also leads into the lens maker’s formula.', jee: 'Image height and position at a spherical surface, including a sphere with a point object inside. JEE 2026 had a question on image height.', sim: 'surface' },
    { id: 'lens', icon: '🔍', name: 'Thin lenses: lens formula, lens maker’s formula, magnification and power',
      idea: 'A thin lens is two spherical surfaces with negligible thickness between them. A lens that is thicker at the middle than the edge is convex and converges light, provided its material has a larger n than its surroundings. One that is thinner at the middle is concave and diverges. Two rays find the image: one parallel to the axis that passes through F, and one through the optical centre that goes straight on. The power of a lens is P = 1/f, in dioptre when f is in metres.',
      f: [['1/v − 1/u = 1/f', 'thin lens formula, with New Cartesian signs and distances from the optical centre'], ['m = h_i / h_o = v / u', 'linear magnification; negative for a real, inverted image'], ['1/f = (n − 1)(1/R_1 − 1/R_2)', 'lens maker’s formula for a lens of index n in air; R_1 is the first surface the light meets'], ['1/f = (n_l / n_m − 1)(1/R_1 − 1/R_2)', 'lens of index n_l immersed in a medium of index n_m'], ['f_m = f_a (n − 1) / (n/n_m − 1)', 'focal length in the medium from the focal length in air, for the same lens of index n'], ['P = 1/f', 'power in dioptre (D) when f is in metres; P = 100 / f when f is in cm'], ['d_min = 4f', 'least distance between a real object and its real image with a convex lens']],
      rules: [['Convex lens: an object beyond 2F gives a real, inverted, diminished image between F and 2F; at 2F the image is at 2F, real, inverted and the same size; between 2F and F it is real, inverted and magnified, beyond 2F', 'At F the image is at infinity.'],
        ['Convex lens: an object between F and the lens gives a virtual, erect, magnified image on the same side as the object (a magnifying glass)', 'This is the only case where the magnification of a convex lens is positive (2023-24 Q30).'],
        ['Concave lens: always a virtual, erect, diminished image between the lens and F, on the object side', 'This holds for every real object position.'],
        ['A lens bends light because its n differs from that of its surroundings. If n_lens < n_medium, a convex-shaped lens diverges', 'A biconvex lens of n = 1.25 in water (1.33) is diverging (2022-23 Q22). An air bubble in glass also diverges (2023-24 Q30).'],
        ['A real image needs a convex lens with the object beyond F; the object-to-image distance is at least 4f, reached at u = v = 2f', '4f is a minimum only for real images (2023-24 Q21).'],
        ['In the lens maker’s formula the second surface of a biconvex lens has R_2 negative', 'Its centre of curvature is on the incoming side. A convex surface facing the light has R > 0.']],
      hooks: [['“Lens formula: minus; mirror formula: plus”', '1/v − 1/u = 1/f for a lens and 1/v + 1/u = 1/f for a mirror; only the sign in front of 1/u differs.'], ['“Power is 100 over f in cm”', 'A 25 cm convex lens is +4 D.'], ['“Real is inverted, virtual is erect”', 'For a single lens or mirror, m < 0 means real and m > 0 means virtual.']],
      mist: ['Using the mirror formula’s plus sign for a lens.', 'Putting f in cm into P = 1/f and calling it dioptre without converting to metres.', 'Taking R_2 of a biconvex lens as positive.', 'Using the air formula for a lens in water: n becomes n_l/n_m.'],
      board: 'Lens maker’s formula and an immersed lens: 2023-24 Q31 (derive it, then f of a lens in a liquid) and 2022-23 Q22 (converging or diverging in water). The 4f result: 2023-24 Q21. A case study on lenses: 2023-24 Q30.', jee: 'Focal length from radii and n, a lens in a liquid, and image formation with a lens. JEE 2026 had a question on focal length from radius and refractive index.', sim: 'lens', sim2: 'lensmaker' },
    { id: 'combo', icon: '🔗', name: 'Combination of thin lenses in contact',
      idea: 'Two thin lenses touching act as one lens. The image of the first lens is the object of the second, and when the two lenses are in contact the distances are measured from the same point. The reciprocals of the focal lengths add, which means the powers add, and the magnifications multiply.',
      f: [['1/f = 1/f_1 + 1/f_2', 'two thin lenses in contact; use the sign of each f'], ['P = P_1 + P_2', 'powers (in dioptre) simply add'], ['m = m_1 × m_2', 'total magnification of the combination'], ['f = f_1 f_2 / (f_1 + f_2)', 'the same result for two lenses, in terms of f'], ['1/f = 1/f_1 + 1/f_2 − d / (f_1 f_2)', 'two thin lenses a distance d apart (enrichment, beyond CBSE 2025-26)']],
      rules: [['Add the powers with their signs: convex +, concave −', 'A convex lens of focal length f and a concave lens of focal length −f in contact have P = 0 and act like a flat glass plate.'],
        ['The combination converges if the net power is positive', 'A weak concave lens with a strong convex lens still converges, but with a longer focal length.'],
        ['Two convex lenses in contact give a shorter focal length than either lens alone', 'The combined f is smaller than the smaller of the two.'],
        ['The total magnification is the product m = m_1 m_2', 'Keep the signs: two inversions give an erect final image.']],
      hooks: [['“Powers add like parallel resistors’ conductances”', 'Add the 1/f values, not the f values.'], ['“Convex plus concave, subtract”', 'Mixed lenses reduce the net power.']],
      mist: ['Adding the focal lengths instead of the powers.', 'Forgetting the minus sign of a concave lens.', 'Using the contact formula for lenses that are far apart.'],
      board: '2023-24 Q30 (i): a combination of focal length 80 cm with one lens of 20 cm needs a second lens of −26.7 cm.', jee: 'Equivalent focal length and power, including a lens cut into parts and lenses with a liquid between.', sim: 'combo' },
    { id: 'prism', icon: '🔺', name: 'Refraction through a prism',
      idea: 'A prism bends a ray towards its base. At the first face the ray bends towards the normal, and at the second face away from the normal. The angle of deviation D is the angle between the original and the emergent ray. As the angle of incidence grows, D first falls to a minimum D_m and then rises. At minimum deviation i = e, and inside the prism the ray is parallel to the base (for a prism with equal base angles).',
      f: [['A = r_1 + r_2', 'prism angle equals the sum of the two internal angles of refraction'], ['D = i + e − A', 'angle of deviation, from the incident angle i and the emergent angle e'], ['n = sin((A + D_m) / 2) / sin(A/2)', 'refractive index from the angle of minimum deviation'], ['At minimum deviation: i = e and r_1 = r_2 = A/2', 'the ray passes symmetrically through the prism'], ['n sin r_2 ≤ 1', 'condition for the ray to emerge at the second face; otherwise it is totally reflected'], ['D = (n − 1) A', 'thin prism with a small angle A (enrichment, beyond CBSE 2025-26)']],
      rules: [['The ray always deviates towards the base of the prism', 'This holds when the prism is denser than its surroundings; in a denser medium the deviation would be towards the apex.'],
        ['D is smallest when the ray passes symmetrically (i = e)', 'For any other D there are two angles of incidence, i and e, that swap by reversibility.'],
        ['A ray emerges only if n sin r_2 ≤ 1: for a given prism there is a smallest angle of incidence below which it is totally reflected at the second face', 'In an equilateral glass prism (n = 1.5) a ray at normal incidence has r_2 = 60°, more than C = 41.8°, so it is totally reflected.'],
        ['Always measure i, r_1, r_2 and e from the normal to each face', 'The prism angle A is between the faces, so r_1 + r_2 = A.'],
        ['For a 60° prism at minimum deviation n = 2 sin(30° + D_m/2)', 'It follows from the general formula when A = 60°.']],
      hooks: [['“Bends to the base”', 'The deviation is always towards the base.'], ['“Symmetric means minimum”', 'i = e, and r_1 = r_2 = A/2, at D_m.'], ['“D equals i plus e minus A”', 'Two bends add up to a total, and the prism angle is subtracted.']],
      mist: ['Writing D = i + e + A (it is minus A).', 'Measuring the angles from the face instead of from the normal.', 'Using the minimum-deviation formula when the ray is not symmetric.'],
      board: 'Prism problems: 2022-23 Q33(b) (normal incidence on a 60° prism, grazing emergence, D = 30°), 2023-24 Q19 (i = e = 3A/4, D = 30°, n = √2) and 2024-25 Q27 (a right-angled prism, TIR or refraction at a liquid boundary).', jee: 'Thin-prism and minimum-deviation numerical problems, and TIR on a prism face. JEE 2026 had questions on minimum deviation and on a prism with a painted face.', sim: 'prism' },
    { id: 'instr', icon: '🔭', name: 'Optical instruments: compound microscope and astronomical telescope',
      idea: 'A compound microscope has an objective of small focal length that makes a real, magnified image of a close object, and an eyepiece that works as a magnifying glass on that image. An astronomical telescope has an objective of large focal length that makes a real image of a distant object in its focal plane, and an eyepiece that magnifies it. Normal adjustment means the final image is at infinity, so the eye is relaxed. A reflecting telescope uses a concave mirror as its objective.',
      f: [['M = (v_o / |u_o|)(1 + D / f_e)', 'compound microscope, final image at the near point D = 25 cm'], ['M = (v_o / |u_o|)(D / f_e)', 'compound microscope, final image at infinity'], ['M ≈ (L / f_o)(D / f_e)', 'microscope with a long tube; L is the distance between the second focus of the objective and the first focus of the eyepiece'], ['M = f_o / f_e', 'astronomical telescope in normal adjustment; the lens separation is f_o + f_e'], ['M = (f_o / f_e)(1 + f_e / D)', 'telescope with the final image at the near point'], ['h = f_o θ', 'height of the real image a distant object of angular size θ forms in the focal plane of the objective']],
      rules: [['In a microscope f_o and f_e are both small and f_o < f_e; in a telescope f_o is large and f_o > f_e', 'The microscope views small, near objects; the telescope views distant ones.'],
        ['Normal adjustment puts the final image at infinity, so the eye is relaxed (least strain on the ciliary muscles)', 'The image at the near point gives a larger M but strains the eye.'],
        ['Image at the near point has the factor (1 + D/f_e); image at infinity has D/f_e', 'They differ by 1: M_near = M_inf + m_o in magnitude.'],
        ['To raise a telescope’s magnification use a larger f_o or a smaller f_e; for a microscope use small f_o and f_e and a long tube', 'In a telescope the objective aperture matters too: it sets how much light is collected.'],
        ['A reflecting telescope (for example the Cassegrain) uses a concave primary mirror and a small convex secondary mirror', 'The secondary blocks a little of the incoming light, but a hole in the primary lets the final image form behind it.'],
        ['Advantages of a mirror objective: no chromatic aberration, a parabolic mirror has no spherical aberration, large mirrors can be supported from behind, and a larger aperture gathers more light', 'Mirrors must be re-coated from time to time.']],
      hooks: [['“Microscope: both short; telescope: objective long”', 'f_o small and f_e larger for the microscope; f_o large and f_e small for the telescope.'], ['“Telescope M is f_o over f_e”', 'Objective focal length over eyepiece focal length, at normal adjustment.'], ['“Mirror telescope: no colours, no sag”', 'No chromatic aberration; the mirror can be supported from the back.']],
      mist: ['Using M = f_o/f_e for a microscope.', 'Taking |u_o| = f_o: the object sits just beyond F_o.', 'Forgetting that the lens separation is v_o + |u_e| for a microscope and f_o + f_e for a telescope in normal adjustment.'],
      board: 'Case study on instruments: 2022-23 Q34. Telescope with a line on its objective: 2023-24 Q21 (or). Cassegrain ray diagram and advantages: 2024-25 Q24. Telescope M and the moon’s image, or microscope object distance and M: 2024-25 Q33.', jee: 'Magnifying power, tube length and the focal lengths of simple instruments.', sim: 'instr' },
    { id: 'extra', icon: '🌅', name: 'Dispersion, scattering of light and the human eye (enrichment, beyond CBSE 2025-26)',
      idea: 'The CBSE 2025-26 chapter text does not list dispersion, scattering of light or the human eye, although NCERT and JEE treat them. The refractive index depends on wavelength, so a prism spreads white light into colours (dispersion), with violet deviated most. Very small particles scatter short wavelengths far more than long ones (Rayleigh scattering, intensity proportional to 1/λ⁴): that makes the sky blue and the Sun red at sunrise and sunset. A normal eye has a near point of 25 cm and a far point at infinity. A myopic eye needs a concave lens; a hypermetropic eye needs a convex lens.',
      f: [['n_v > n_r', 'refractive index is larger for violet than for red, so D_v > D_r'], ['δ = (n_v − n_r) A', 'angular dispersion of a thin prism'], ['I ∝ λ⁻⁴', 'Rayleigh scattering by particles much smaller than the wavelength'], ['(700 / 400)⁴ ≈ 9.4', 'blue light of 400 nm scatters about nine times as strongly as red light of 700 nm'], ['Myopia: f = −x_far', 'concave lens whose focal length has the same size as the far point x_far'], ['Hypermetropia: 1/f = 1/25 − 1/N', 'near point N in cm; the lens makes an object at 25 cm appear at N; the answer is in 1/cm']],
      rules: [['Violet is bent most and red least in glass', 'In vacuum all colours travel at the same speed, so the spread happens only inside a material.'],
        ['Rayleigh scattering needs particles much smaller than the wavelength', 'Larger water drops in clouds and fog scatter all colours alike, so clouds look white.'],
        ['The sky is blue because blue is scattered sideways more; the Sun is red near the horizon because the long path scatters the blue out of the beam', 'Violet scatters even more, but the Sun emits less violet and the eye is less sensitive to it.'],
        ['A myopic eye is corrected with a concave lens and a hypermetropic eye with a convex lens', 'Each lens places the image at the eye’s own far or near point.']],
      hooks: [['“Short wave, strong scatter”', 'Blue is scattered much more than red.'], ['“Myopia minus, hypermetropia plus”', 'The sign of the power of the corrective lens.']],
      mist: ['Saying that different colours travel at different speeds in vacuum.', 'Saying the sky is violet because violet scatters most.', 'Using a convex lens for short sight.'],
      board: 'These ideas are not in the CBSE 2025-26 text of this chapter, so give them little board time. They are NCERT content and may help in general-knowledge or entrance questions.', jee: 'Dispersion through a thin prism and the correction of eye defects are standard practice material.', sim: 'prism' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'mirror', icon: '🪞', title: 'Spherical mirrors: ray diagram and image', desc: 'Move the object in front of a concave or convex mirror and watch the two rays, the image position and the mirror formula with signs.' },
    { id: 'refract', icon: '🔆', title: 'Snell’s law, total internal reflection and optical fibre', desc: 'Change the two refractive indices and the angle: see the bent ray, the critical angle, TIR and a ray guided along a fibre.' },
    { id: 'surface', icon: '🔵', title: 'Refraction at a spherical surface', desc: 'A curved boundary between two media forms an image. Check n₂/v − n₁/u = (n₂ − n₁)/R, including the glass sphere of 2024-25 Q9.' },
    { id: 'lens', icon: '🔍', title: 'Thin lens: ray diagram, image and magnification', desc: 'Move the object along the axis of a convex or concave lens and read v, m and the nature of the image.' },
    { id: 'lensmaker', icon: '⚙️', title: 'Lens maker’s formula and a lens in a liquid', desc: 'Set n and the two radii, then put the lens into water or a liquid and see its focal length change or even reverse.' },
    { id: 'combo', icon: '🔗', title: 'Two thin lenses in contact', desc: 'Pick two lenses: the equivalent f, the power P₁ + P₂ and the image, checked lens by lens.' },
    { id: 'prism', icon: '🔺', title: 'Prism: deviation and minimum deviation (dispersion mode is enrichment, beyond CBSE 2025-26)', desc: 'Change the prism angle, n and angle of incidence: follow the ray, see D against i, and find the minimum.' },
    { id: 'instr', icon: '🔭', title: 'Compound microscope, astronomical telescope and Cassegrain telescope', desc: 'Ray diagrams and magnifying power for the instruments of the syllabus, with the 2024-25 numbers.' }
  ];
  var S = {
    mtype: 'conc', mu: 25, mf: 15,
    rmode: 'iface', rn1: 1.5, rn2: 1, ri: 35, rfa: 15, rfn1: 1.5, rfn2: 1.45,
    sn1: 1, sn2: 1.5, sR: 'out', sRm: 10, su: 30,
    ltype: 'conv', lu: 25, lf: 10,
    lmn: 1.5, lmm: 1, lmr1: 20, lmr2: -20,
    c1: 'conv', c2: 'conc', cf1: 20, cf2: 60, cu: 45,
    pA: 60, pn: 1.5, pi: 40, pmode: 'one',
    imode: 'micro', ifin: 'inf', mfo: 2, mfe: 6.25, msep: 15, tfo: 100, tfe: 5, kf1: 100, kd: 60, kf2: 50
  };
  var state = { tab: 'start', topic: 'mirror', sim: 'mirror' };
  var RERENDER = ['mtype', 'rmode', 'sR', 'ltype', 'c1', 'c2', 'pmode', 'imode', 'ifin'];

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:140px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.setLineDash([]); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* world (cm) to canvas pixels: T.X(x), T.Y(y) with y up. sx and sy are separate (heights are drawn exaggerated, as in textbook diagrams). */
  function mkT(x0, yc, sx, sy) { return { X: function (x) { return x0 + x * sx; }, Y: function (y) { return yc - y * sy; }, sx: sx, sy: sy }; }
  /* a ray segment in world coordinates; solid ones get a small arrowhead in the middle to show the direction of travel */
  function seg(g, T, x1, y1, x2, y2, col, dash, wd) {
    var a = T.X(x1), b = T.Y(y1), c = T.X(x2), d = T.Y(y2); g.save(); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 1.8; g.setLineDash(dash ? [5, 4] : []); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); g.restore();
    if (!dash && Math.hypot(c - a, d - b) > 46) { var mx = (a + c) / 2, my = (b + d) / 2, an = Math.atan2(d - b, c - a); g.save(); g.fillStyle = col; g.beginPath(); g.moveTo(mx + 5 * Math.cos(an), my + 5 * Math.sin(an)); g.lineTo(mx - 5 * Math.cos(an - 0.55), my - 5 * Math.sin(an - 0.55)); g.lineTo(mx - 5 * Math.cos(an + 0.55), my - 5 * Math.sin(an + 0.55)); g.closePath(); g.fill(); g.restore(); }
  }
  function vArrow(g, T, x, y2, col, dash, lab) { /* object or image: arrow from the axis (y = 0) to y2 */
    var a = T.X(x), b = T.Y(0), c = T.Y(y2), up = c < b; g.save(); g.strokeStyle = g.fillStyle = col; g.lineWidth = 3; g.setLineDash(dash ? [5, 4] : []); g.beginPath(); g.moveTo(a, b); g.lineTo(a, c); g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(a, c); g.lineTo(a - 5, c + (up ? 9 : -9)); g.lineTo(a + 5, c + (up ? 9 : -9)); g.closePath(); g.fill();
    if (lab) { g.font = 'bold 12px sans-serif'; g.textAlign = 'center'; g.fillText(lab, a, up ? c - 6 : c + 15); } g.restore();
  }
  function mark(g, T, x, lab, col, up) { var px = T.X(x), py = T.Y(0); g.save(); g.fillStyle = g.strokeStyle = col || '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(px, py - 4); g.lineTo(px, py + 4); g.stroke(); g.font = 'bold 11px sans-serif'; g.textAlign = 'center'; g.fillText(lab, px, py + (up ? -9 : 17)); g.restore(); }
  function axis(g, T, W) { g.save(); g.strokeStyle = '#8a93ad'; g.lineWidth = 1.2; g.setLineDash([]); g.beginPath(); g.moveTo(4, T.Y(0)); g.lineTo(W - 4, T.Y(0)); g.stroke(); g.restore(); }
  function lensSym(g, T, x, A, conv, off) { /* thin lens symbol: arrowheads outward for convex, inward for concave */
    var px = T.X(x) + (off || 0), t = T.Y(A), b = T.Y(-A), k = conv ? 1 : -1; g.save(); g.strokeStyle = g.fillStyle = '#14213d'; g.lineWidth = 2.5; g.setLineDash([]); g.beginPath(); g.moveTo(px, t); g.lineTo(px, b); g.stroke();
    g.beginPath(); g.moveTo(px, t - (conv ? 8 : 0)); g.lineTo(px - 7, t + (conv ? 4 : -8)); g.lineTo(px + 7, t + (conv ? 4 : -8)); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(px, b + (conv ? 8 : 0)); g.lineTo(px - 7, b - (conv ? 4 : -8)); g.lineTo(px + 7, b - (conv ? 4 : -8)); g.closePath(); g.fill(); g.restore(); void k;
  }

  /* pixel-space ray with an arrowhead in the middle (used where the geometry is computed in pixels) */
  function pseg(g, x1, y1, x2, y2, col, wd, dash) {
    g.save(); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.setLineDash(dash ? [5, 4] : []); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore();
    if (!dash && Math.hypot(x2 - x1, y2 - y1) > 40) { var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, an = Math.atan2(y2 - y1, x2 - x1); g.save(); g.fillStyle = col; g.beginPath(); g.moveTo(mx + 6 * Math.cos(an), my + 6 * Math.sin(an)); g.lineTo(mx - 5 * Math.cos(an - 0.55), my - 5 * Math.sin(an - 0.55)); g.lineTo(mx - 5 * Math.cos(an + 0.55), my - 5 * Math.sin(an + 0.55)); g.closePath(); g.fill(); g.restore(); }
  }
  function txt(g, s, x, y, col, al, font) { g.save(); g.fillStyle = col || '#14213d'; g.font = font || 'bold 12px sans-serif'; g.textAlign = al || 'left'; g.fillText(s, x, y); g.restore(); }
  var BLUE = '#2a6be0', ORG = '#c2410c', RED = '#e5484d', NAVY = '#14213d', GRN = '#1a8f5a';

  /* 1 · spherical mirrors */
  SIM.mirror = {
    html: function () { return '<div class="oc-ctl"><label>Mirror</label>' + pills('mtype', [['conc', 'Concave'], ['conv', 'Convex']], S.mtype, 'or') + '</div>' + slider('mu', 'object distance |u| (cm)', 4, 60, 1) + slider('mf', 'focal length |f| (cm)', 5, 30, 1) + canvas('cv-m', 290) + '<div class="oc-out" id="o-m"></div>'; },
    update: function () {
      var o = $('#o-m'), X = ctx2d('cv-m'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, conc = S.mtype === 'conc', F = S.mf, f = conc ? -F : F, d = S.mu, u = -d, den = 1 / f - 1 / u, inf = Math.abs(den) < INF, v = inf ? Infinity : 1 / den, m = inf ? Infinity : -v / u, h = 3;
      var x0 = W * 0.68, s = (x0 - 12) / 66, sy = H * 0.042, T = mkT(x0, H / 2 - 4, s, sy), xl = -x0 / s, R = 2 * F, Ym = Math.min((H / 2 - 20) / sy, 0.95 * R), y, k = conc ? -1 : 1;
      axis(g, T, W);
      g.save(); g.strokeStyle = NAVY; g.lineWidth = 3.5; g.beginPath(); for (y = -Ym; y <= Ym + 1e-9; y += 0.25) { var xx = k * (R - Math.sqrt(R * R - y * y)); if (y === -Ym) g.moveTo(T.X(xx), T.Y(y)); else g.lineTo(T.X(xx), T.Y(y)); } g.stroke();
      g.lineWidth = 1; g.strokeStyle = '#8a93ad'; for (y = -Ym; y <= Ym; y += 0.9) { var xh = k * (R - Math.sqrt(R * R - y * y)); g.beginPath(); g.moveTo(T.X(xh), T.Y(y)); g.lineTo(T.X(xh) + 8, T.Y(y) - 7); g.stroke(); } g.restore();
      mark(g, T, 0, 'P'); mark(g, T, f, 'F', NAVY); mark(g, T, 2 * f, 'C', NAVY);
      vArrow(g, T, u, h, NAVY, false, 'O');
      seg(g, T, u, h, 0, h, BLUE); seg(g, T, 0, h, xl, h * (1 - xl / f), BLUE);
      seg(g, T, u, h, 0, 0, ORG); seg(g, T, 0, 0, xl, (h / d) * xl, ORG);
      if (!inf) {
        if (v > 0) { seg(g, T, 0, h, v, h * (1 - v / f), BLUE, true); seg(g, T, 0, 0, v, (h / d) * v, ORG, true); }
        vArrow(g, T, v, m * h, RED, v > 0, 'I');
      }
      txt(g, 'light travels left to right; heights are drawn larger than distances', 8, H - 8, '#5b6785', 'left', '11px sans-serif');
      var real = !inf && v < 0;
      o.innerHTML = '<div class="oc-eq">f = ' + f2(f, 1) + ' cm (' + (conc ? 'concave' : 'convex') + ') · u = ' + f2(u, 1) + ' cm → 1/v = 1/f − 1/u = ' + f2(1 / f, 4) + ' − (' + f2(1 / u, 4) + ') = ' + f2(den, 4) + ' cm⁻¹ → <b>v = ' + (inf ? '∞' : f2(v, 2) + ' cm') + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">m = −v/u = <b>' + (inf ? '∞' : f2(m, 2)) + '</b>' + (inf ? '' : ' · for an object of ' + h + ' cm the image is ' + f2(m * h, 2) + ' cm high') + '</div>' +
        (inf ? '<div class="oc-good"><b>The object is at F.</b> The reflected rays are parallel, so the image is at infinity.</div>' : '<div class="oc-good"><b>' + nature(real, m) + '</b>, ' + (real ? 'in front of' : 'behind') + ' the mirror, ' + f2(Math.abs(v), 1) + ' cm from the pole.</div>') +
        '<p class="oc-why">Blue ray: parallel to the axis, reflected through (or as if from) F. Orange ray: aimed at the pole, reflected at equal angles about the axis. Where the two meet, the image forms; dashed lines are extensions behind the mirror, where light does not really go. Try |u| less than |f| for the concave mirror, and any |u| for the convex mirror: the image is virtual and erect there (always diminished for the convex mirror).</p>' +
        '<p class="oc-small">Paraxial model: the rays are drawn turning at the vertical line through the pole. New Cartesian signs: the incident light direction is positive, so a real object has u &lt; 0, and f is negative for a concave mirror.</p>';
    }
  };

  /* 2 · Snell, TIR, fibre */
  function drawIface(X) {
    var g = X.g, W = X.w, H = X.h, n1 = S.rn1, n2 = S.rn2, i = S.ri * RAD, cx = W / 2, cy = H / 2, L = Math.min(W * 0.4, H * 0.42), sr = n1 * Math.sin(i) / n2, C = n1 > n2 ? Math.asin(n2 / n1) : null, tir = C !== null && i > C + 1e-9, r = tir ? null : Math.asin(Math.min(1, sr)), a;
    g.fillStyle = 'rgba(42,107,224,' + (0.04 + 0.1 * (n1 - 1)) + ')'; g.fillRect(0, 0, W, cy); g.fillStyle = 'rgba(42,107,224,' + (0.04 + 0.1 * (n2 - 1)) + ')'; g.fillRect(0, cy, W, H - cy);
    g.strokeStyle = NAVY; g.lineWidth = 2; g.beginPath(); g.moveTo(0, cy); g.lineTo(W, cy); g.stroke();
    g.setLineDash([4, 4]); g.strokeStyle = '#5b6785'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(cx, cy - L - 12); g.lineTo(cx, cy + L + 12); g.stroke(); g.setLineDash([]);
    txt(g, 'normal', cx + 6, cy - L - 14, '#5b6785', 'left', '11px sans-serif');
    pseg(g, cx - L * Math.sin(i), cy - L * Math.cos(i), cx, cy, BLUE, 3);
    pseg(g, cx, cy, cx + L * Math.sin(i), cy - L * Math.cos(i), tir ? ORG : 'rgba(194,65,12,.45)', tir ? 3 : 1.4);
    if (!tir) pseg(g, cx, cy, cx + L * Math.sin(r), cy + L * Math.cos(r), GRN, 3);
    g.lineWidth = 1.5; g.strokeStyle = BLUE; g.beginPath(); g.arc(cx, cy, 36, -Math.PI / 2 - i, -Math.PI / 2); g.stroke(); a = -Math.PI / 2 - i / 2; txt(g, 'i', cx + 50 * Math.cos(a) - 4, cy + 50 * Math.sin(a) + 4, BLUE);
    g.strokeStyle = ORG; g.beginPath(); g.arc(cx, cy, 44, -Math.PI / 2, -Math.PI / 2 + i); g.stroke(); a = -Math.PI / 2 + i / 2; txt(g, 'i′', cx + 60 * Math.cos(a) - 4, cy + 60 * Math.sin(a) + 4, ORG);
    if (!tir) { g.strokeStyle = GRN; g.beginPath(); g.arc(cx, cy, 36, Math.PI / 2 - r, Math.PI / 2); g.stroke(); a = Math.PI / 2 - r / 2; txt(g, 'r', cx + 52 * Math.cos(a) - 4, cy + 52 * Math.sin(a) + 12, GRN); }
    txt(g, 'n₁ = ' + f2(n1, 2), 10, 20); txt(g, 'n₂ = ' + f2(n2, 2), 10, H - 12);
    txt(g, 'blue: incident · orange: reflected · green: refracted', W - 8, H - 12, '#5b6785', 'right', '11px sans-serif');
    var out = '<div class="oc-eq">n₁ sin i = ' + f2(n1, 2) + ' × sin ' + deg(i) + ' = ' + f2(n1 * Math.sin(i), 3) + (tir ? ' &gt; n₂ = ' + f2(n2, 2) + ': no refracted ray is possible' : ' = n₂ sin r → sin r = ' + f2(sr, 3) + ' → <b>r = ' + deg(r) + '</b>') + '</div>' +
      '<div class="oc-eq" style="margin-top:6px">' + (C !== null ? 'Critical angle C = sin⁻¹(n₂/n₁) = sin⁻¹(' + f2(n2 / n1, 3) + ') = <b>' + deg(C) + '</b>' : 'Light goes into a denser (or equal) medium, so there is no critical angle and no total internal reflection.') + '</div>';
    if (tir) out += '<div class="oc-good"><b>Total internal reflection.</b> The light goes from the denser medium and i = ' + deg(i) + ' is greater than C = ' + deg(C) + ', so all of it is reflected (the orange ray).</div>';
    else out += '<div class="oc-good"><b>Refraction.</b> ' + (n2 > n1 ? 'Into the denser medium the ray bends towards the normal (r &lt; i).' : n2 < n1 ? 'Into the rarer medium the ray bends away from the normal (r &gt; i).' : 'The two indices are equal, so the ray goes straight on.') + ' A faint reflected ray also exists (partial reflection).' + (sr > 0.995 && n1 > n2 ? ' Here i is just below C, so r is close to 90° and the refracted ray almost grazes the boundary.' : '') + '</div>';
    return out + '<p class="oc-small">Angles are measured from the normal. n₁ is the index on the incident side (top).</p>';
  }
  function drawFibre(X) {
    var g = X.g, W = X.w, H = X.h, n1 = S.rfn1, n2 = S.rfn2, a = S.rfa * RAD, th = Math.asin(Math.sin(a) / n1), phi = Math.PI / 2 - th, C = n2 < n1 ? Math.asin(n2 / n1) : null, tir = C !== null && phi >= C - 1e-9;
    var yc = H / 2, w = H * 0.2, xs = 26, xe = W - 26, top = yc - w / 2, bot = yc + w / 2, x = xs, y = yc, dx = Math.cos(th), dy = -Math.sin(th), pts = [[x, y]], leak = null, k;
    g.fillStyle = 'rgba(194,65,12,.12)'; g.fillRect(xs, top - w * 0.7, xe - xs, w * 0.7); g.fillRect(xs, bot, xe - xs, w * 0.7); g.fillStyle = 'rgba(42,107,224,.16)'; g.fillRect(xs, top, xe - xs, w);
    g.strokeStyle = NAVY; g.lineWidth = 1.5; g.strokeRect(xs, top, xe - xs, w); g.strokeRect(xs, top - w * 0.7, xe - xs, w * 2.4);
    txt(g, 'core n₁ = ' + f2(n1, 2), xs + 8, bot - 6, NAVY); txt(g, 'cladding n₂ = ' + f2(n2, 2), xs + 8, top - w * 0.7 + 14, ORG);
    if (Math.abs(dy) < 1e-9) { pts.push([xe, y]); } else {
      for (k = 0; k < 80; k++) {
        var tY = dy < 0 ? top : bot, t = (tY - y) / dy, nx = x + t * dx;
        if (nx >= xe) { y += (xe - x) * dy / dx; x = xe; pts.push([x, y]); break; }
        x = nx; y = tY; pts.push([x, y]); if (!tir) { leak = { x: x, y: y, up: dy < 0 }; break; } dy = -dy;
      }
    }
    var sx0 = xs - 54 * Math.cos(a), sy0 = yc + 54 * Math.sin(a); pseg(g, sx0, sy0, xs, yc, BLUE, 2.5);
    for (k = 1; k < pts.length; k++) pseg(g, pts[k - 1][0], pts[k - 1][1], pts[k][0], pts[k][1], GRN, 2.5);
    if (leak) { var psi = Math.asin(Math.min(1, n1 * Math.sin(phi) / n2)); pseg(g, leak.x, leak.y, leak.x + 60 * Math.sin(psi), leak.y + (leak.up ? -1 : 1) * 60 * Math.cos(psi), ORG, 2.5); txt(g, 'leaks into the cladding', Math.min(leak.x + 8, W - 150), leak.y + (leak.up ? -w * 0.3 : w * 0.3 + 8), ORG); }
    else if (pts.length > 1 && Math.abs(Math.sin(a)) > 1e-9) { var last = pts[pts.length - 1], up = (last[1] - pts[pts.length - 2][1]) < 0; pseg(g, last[0], last[1], last[0] + 22 * Math.cos(a), last[1] + (up ? -1 : 1) * 22 * Math.sin(a), BLUE, 2.5); }
    txt(g, 'α', xs - 40, yc + (a > 0 ? 28 : 0), BLUE);
    var amax = n1 * n1 - n2 * n2 >= 1 ? 90 : n1 * n1 - n2 * n2 > 0 ? Math.asin(Math.sqrt(n1 * n1 - n2 * n2)) / RAD : null;
    return '<div class="oc-eq">At the end face: sin θ = sin α / n₁ = sin ' + deg(a) + ' / ' + f2(n1, 2) + ' → θ = ' + deg(th) + ' to the axis. At the wall the angle of incidence is φ = 90° − θ = <b>' + deg(phi) + '</b></div>' +
      '<div class="oc-eq" style="margin-top:6px">' + (C !== null ? 'Critical angle C = sin⁻¹(n₂/n₁) = <b>' + deg(C) + '</b>' : 'n₂ is not smaller than n₁: there is no critical angle') + '</div>' +
      (tir ? '<div class="oc-good"><b>φ ≥ C: total internal reflection at every bounce.</b> The ray is guided along the fibre and leaves the far end at angle α again.</div>' : '<div class="oc-eq" style="color:#b42318"><b>φ &lt; C (or no critical angle): the ray is refracted into the cladding and lost.</b> Reduce α or increase n₁ − n₂.</div>') +
      '<p class="oc-small">Enrichment, beyond CBSE 2025-26: the largest launch angle that is still guided is sin α<sub>max</sub> = √(n₁² − n₂²)' + (amax === null ? ' (not defined here)' : ' = ' + f2(amax, 1) + '°') + '. The CBSE syllabus asks only for the idea that light is guided by total internal reflection.</p>';
  }
  SIM.refract = {
    html: function () {
      var ifc = S.rmode === 'iface';
      return '<div class="oc-ctl"><label>Show</label>' + pills('rmode', [['iface', 'Flat boundary'], ['fibre', 'Optical fibre']], S.rmode, 'or') + '</div>' +
        (ifc ? '<div class="oc-ctl"><label>Presets</label>' + pills('rpre', [['ag', 'Air → glass'], ['ga', 'Glass → air'], ['wa', 'Water → air'], ['da', 'Diamond → air'], ['gw', 'Glass → water']], '', 'or') + '<button type="button" class="oc-pill" data-pill="rcrit" data-v="1">Set i to the critical angle</button></div>' + slider('rn1', 'n₁ (top, incident side)', 1, 2.5, 0.01) + slider('rn2', 'n₂ (bottom)', 1, 2.5, 0.01) + slider('ri', 'angle of incidence i (°)', 0, 89.5, 0.5)
          : slider('rfn1', 'core index n₁', 1.2, 2, 0.01) + slider('rfn2', 'cladding index n₂', 1, 1.99, 0.01) + slider('rfa', 'launch angle α in air (°)', 0, 60, 0.5)) +
        canvas('cv-r', 300) + '<div class="oc-out" id="o-r"></div>';
    },
    update: function () { var o = $('#o-r'), X = ctx2d('cv-r'); if (!o || !X) return; o.innerHTML = S.rmode === 'iface' ? drawIface(X) : drawFibre(X); }
  };

  /* 3 · refraction at a spherical surface */
  SIM.surface = {
    html: function () { return '<div class="oc-ctl"><label>Surface</label>' + pills('sR', [['out', 'Centre of curvature on the outgoing side (R > 0)'], ['in', 'Centre on the incoming side (R < 0)']], S.sR, 'or') + '</div><div class="oc-ctl"><label>Presets</label>' + pills('spre', [['gl', 'Air → glass, R = +10 cm'], ['q9', '2024-25 Q9: object at the centre of a glass sphere']], '', 'or') + '</div>' + slider('sn1', 'n₁ (object side)', 1, 2, 0.01) + slider('sn2', 'n₂ (image side)', 1, 2, 0.01) + slider('sRm', 'radius |R| (cm)', 6, 30, 1) + slider('su', 'object distance |u| (cm)', 3, 60, 1) + canvas('cv-su', 290) + '<div class="oc-out" id="o-su"></div>'; },
    update: function () {
      var o = $('#o-su'), X = ctx2d('cv-su'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, n1 = S.sn1, n2 = S.sn2, R = S.sR === 'out' ? S.sRm : -S.sRm, u = -S.su, den = (n2 - n1) / R + n1 / u, inf = Math.abs(den) < INF, v = inf ? Infinity : n2 / den, m = inf ? Infinity : n1 * v / (n2 * u), h = 3;
      var s = (W - 24) / 170, x0 = 12 + 60 * s, sy = H * 0.042, T = mkT(x0, H / 2 - 4, s, sy), xr = (W - x0) / s, A = Math.min((H / 2 - 20) / sy, 0.97 * Math.abs(R)), y;
      function sag(yy) { return R * (1 - Math.sqrt(1 - (yy / R) * (yy / R))); }
      function tint(n) { var al = 0.04 + 0.1 * (n - 1), c = [42, 107, 224].map(function (q) { return Math.round(255 - al * (255 - q)); }); return 'rgb(' + c.join(',') + ')'; }
      g.fillStyle = tint(n1); g.fillRect(0, 0, W, H);
      g.fillStyle = tint(n2); g.beginPath(); g.moveTo(T.X(sag(A)), 0); for (y = A; y >= -A - 1e-9; y -= 0.25) g.lineTo(T.X(sag(y)), T.Y(y)); g.lineTo(T.X(sag(-A)), H); g.lineTo(W, H); g.lineTo(W, 0); g.closePath(); g.fill();
      g.strokeStyle = NAVY; g.lineWidth = 3; g.beginPath(); for (y = A; y >= -A - 1e-9; y -= 0.25) { if (y === A) g.moveTo(T.X(sag(y)), T.Y(y)); else g.lineTo(T.X(sag(y)), T.Y(y)); } g.stroke();
      axis(g, T, W); mark(g, T, 0, 'P'); mark(g, T, R, 'C', NAVY);
      vArrow(g, T, u, h, NAVY, false, 'O'); var sp = (n1 / n2) * (h / u);
      if (Math.abs(R - u) > 1e-6) seg(g, T, u, h, xr, h * (R - xr) / (R - u), BLUE);   /* aimed at C: not bent */
      else if (!inf) { var ys = 0.7 * A, sl2 = (m * h - ys) / (v - 0); seg(g, T, u, h, 0, ys, BLUE); seg(g, T, 0, ys, xr, ys + sl2 * xr, BLUE); if (v < 0) seg(g, T, 0, ys, v, m * h, BLUE, true); }
      seg(g, T, u, h, 0, 0, ORG); seg(g, T, 0, 0, xr, sp * xr, ORG);           /* to the pole: bent by Snell's law */
      if (!inf && v < 0) { seg(g, T, 0, 0, v, sp * v, ORG, true); if (v < u) seg(g, T, u, h, v, m * h, BLUE, true); }
      if (!inf) vArrow(g, T, v, m * h, RED, v < 0, 'I');
      txt(g, 'n₁ = ' + f2(n1, 2), 8, 18); txt(g, 'n₂ = ' + f2(n2, 2), W - 8, 18, NAVY, 'right');
      txt(g, 'orange: meets the pole and bends · blue: aimed at C goes straight (or, if the object is at C, a ray refracted at height 0.7A)', 8, H - 8, '#5b6785', 'left', '11px sans-serif');
      o.innerHTML = '<div class="oc-eq">R = ' + sgn(R, 1) + ' cm · u = ' + f2(u, 1) + ' cm → n₂/v = n₁/u + (n₂ − n₁)/R = ' + f2(n1 / u, 4) + ' + ' + f2((n2 - n1) / R, 4) + ' = ' + f2(den, 4) + ' → <b>v = ' + (inf ? '∞' : f2(v, 2) + ' cm') + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">m = n₁v/(n₂u) = <b>' + (inf ? '∞' : f2(m, 2)) + '</b></div>' +
        (inf ? '<div class="oc-good">The refracted rays are parallel: the image is at infinity.</div>' : '<div class="oc-good"><b>' + nature(v > 0, m) + '</b>, on the ' + (v > 0 ? 'far side of the surface (real)' : 'object side (virtual)') + ', ' + f2(Math.abs(v), 1) + ' cm from the pole.</div>') +
        (n1 === 1.5 && n2 === 1 && R === -6 && u === -6 ? '<p class="oc-why">This is 2024-25 Q9: the object is at the centre of the sphere, so every ray meets the surface along the normal and is not bent. The image is virtual, at the same point, 6 cm from the surface (answer C).</p>' : '<p class="oc-why">Put the object at C (|u| = |R| with the centre on the incoming side, R &lt; 0): the image does not move. The blue ray, aimed at C, always goes straight; the orange ray meets the pole and bends towards the normal if n₂ &gt; n₁.</p>') +
        '<p class="oc-small">Paraxial model (rays close to the axis); rays are drawn turning at the vertical line through the pole.</p>';
    }
  };

  /* shared thin-lens ray diagram: equivalent focal length f (cm, Infinity for a plane plate), object distance d, optional pair of lenses drawn in contact */
  function lensPlot(X, f, d, twin) {
    var g = X.g, W = X.w, H = X.h, xr = 68, x0 = W / 2, s = (W / 2 - 14) / xr, sy = H * 0.042, T = mkT(x0, H / 2 - 4, s, sy), h = 3, A = (H / 2 - 22) / sy, xmax = (W - x0) / s, ip = isFinite(f) ? 1 / f : 0, u = -d, iv = ip + 1 / u, inf = Math.abs(iv) < INF, v = inf ? Infinity : 1 / iv, m = inf ? Infinity : v / u;
    axis(g, T, W);
    if (twin) { lensSym(g, T, 0, A, twin[0] > 0, -3); lensSym(g, T, 0, A, twin[1] > 0, 3); } else lensSym(g, T, 0, A, f > 0, 0);
    if (isFinite(f)) { var af = Math.abs(f); mark(g, T, -af, 'F'); mark(g, T, af, 'F′'); if (f > 0) { mark(g, T, -2 * af, '2F'); mark(g, T, 2 * af, '2F′'); } }
    vArrow(g, T, u, h, NAVY, false, 'O');
    seg(g, T, u, h, 0, h, BLUE); seg(g, T, 0, h, xmax, h * (1 - ip * xmax), BLUE);
    seg(g, T, u, h, 0, 0, ORG); seg(g, T, 0, 0, xmax, -(h / d) * xmax, ORG);
    if (!inf && v < 0) { seg(g, T, 0, h, v, h * (1 - ip * v), BLUE, true); if (-v > d) seg(g, T, u, h, v, m * h, ORG, true); }
    if (!inf) vArrow(g, T, v, m * h, RED, v < 0, 'I');
    txt(g, 'light travels left to right; heights are drawn larger than distances', 8, H - 8, '#5b6785', 'left', '11px sans-serif');
    return { v: v, m: m, inf: inf, real: !inf && v > 0 };
  }
  SIM.lens = {
    html: function () { return '<div class="oc-ctl"><label>Lens</label>' + pills('ltype', [['conv', 'Convex (converging)'], ['conc', 'Concave (diverging)']], S.ltype, 'or') + '</div>' + slider('lu', 'object distance |u| (cm)', 4, 60, 1) + slider('lf', 'focal length |f| (cm)', 5, 30, 1) + canvas('cv-l', 290) + '<div class="oc-out" id="o-l"></div>'; },
    update: function () {
      var o = $('#o-l'), X = ctx2d('cv-l'); if (!o || !X) return; var conv = S.ltype === 'conv', f = conv ? S.lf : -S.lf, d = S.lu, u = -d, r = lensPlot(X, f, d);
      o.innerHTML = '<div class="oc-eq">f = ' + sgn(f, 1) + ' cm (' + (conv ? 'convex' : 'concave') + ') · u = ' + f2(u, 1) + ' cm → 1/v = 1/f + 1/u = ' + f2(1 / f, 4) + ' + (' + f2(1 / u, 4) + ') = ' + f2(1 / f + 1 / u, 4) + ' cm⁻¹ → <b>v = ' + (r.inf ? '∞' : sgn(r.v, 2) + ' cm') + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">m = v/u = <b>' + (r.inf ? '∞' : f2(r.m, 2)) + '</b> · power P = 100/f = <b>' + sgn(100 / f, 2) + ' D</b>' + (r.inf ? '' : ' · image height ' + f2(r.m * 3, 2) + ' cm for a 3 cm object') + '</div>' +
        (r.inf ? '<div class="oc-good"><b>The object is at F.</b> The emerging rays are parallel: the image is at infinity.</div>' : '<div class="oc-good"><b>' + nature(r.real, r.m) + '</b>, on the ' + (r.v > 0 ? 'other side of the lens' : 'same side as the object') + ', ' + f2(Math.abs(r.v), 1) + ' cm from the lens.</div>') +
        '<p class="oc-why">Blue ray: parallel to the axis, then through F′ (or as if from F for a concave lens). Orange ray: through the optical centre, not bent. Their meeting point is the image; dashed lines are virtual extensions. For the convex lens the image is real and inverted when |u| &gt; f and virtual, erect and magnified when |u| &lt; f. The concave lens always gives a virtual, erect, diminished image.</p>' +
        '<p class="oc-small">Thin-lens model: the rays turn at the vertical line through the optical centre. A real image needs the object beyond F; the object-to-image distance is at least 4f (try |u| = 2f: v = 2f and the distance is exactly 4f).</p>';
    }
  };

  /* 5 · lens maker's formula and immersion */
  function kfac() { var a = S.lmr1 ? 1 / S.lmr1 : 0, b = S.lmr2 ? 1 / S.lmr2 : 0; return a - b; }
  function shapeName() {
    var a = S.lmr1, b = S.lmr2; if (!a && !b) return 'a flat plate';
    if (a > 0 && b < 0) return 'biconvex'; if (a < 0 && b > 0) return 'biconcave'; if ((a > 0 && !b) || (!a && b < 0)) return 'plano-convex'; if ((a < 0 && !b) || (!a && b > 0)) return 'plano-concave';
    return 'a meniscus (both centres of curvature on the same side)';
  }
  SIM.lensmaker = {
    html: function () { return '<div class="oc-ctl"><label>Presets</label>' + pills('lmpre', [['std', 'n = 1.5, R = ±20 cm'], ['q22', '2022-23 Q22: n = 1.25 in water'], ['q31', '2023-24 Q31: n = 1.6, f = 10 cm in air, liquid 1.3']], '', 'or') + '</div>' + slider('lmn', 'lens index n', 1.1, 2.2, 0.01) + slider('lmm', 'surrounding medium index n_m', 1, 1.7, 0.01) + slider('lmr1', 'R₁ (cm; 0 means flat)', -50, 50, 1) + slider('lmr2', 'R₂ (cm; 0 means flat)', -50, 50, 1) + canvas('cv-lm', 280) + '<div class="oc-out" id="o-lm"></div>'; },
    update: function () {
      var o = $('#o-lm'), X = ctx2d('cv-lm'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, n = S.lmn, nm = S.lmm, K = kfac(), ia = (n - 1) * K, im = (n / nm - 1) * K, fa = Math.abs(ia) < INF ? Infinity : 1 / ia, fm = Math.abs(im) < INF ? Infinity : 1 / im;
      var xr = 100, x0 = W / 2, s = (W / 2 - 14) / xr, sy = H * 0.04, T = mkT(x0, H / 2 - 4, s, sy), xmax = (W - x0) / s, xmin = -x0 / s, tc = 0.8, y;
      g.fillStyle = 'rgba(42,107,224,' + (0.04 + 0.13 * (nm - 1)) + ')'; g.fillRect(0, 0, W, H); axis(g, T, W);
      function sag(R, yy) { return R ? R * (1 - Math.sqrt(1 - (yy / R) * (yy / R))) : 0; }
      var lim = 8, Y; [S.lmr1, S.lmr2].forEach(function (R) { if (R) lim = Math.min(lim, 0.97 * Math.abs(R)); }); Y = lim; while (Y > 0.5 && (tc / 2 + sag(S.lmr2, Y)) < (-tc / 2 + sag(S.lmr1, Y)) + 0.05) Y -= 0.25;
      g.beginPath(); for (y = Y; y >= -Y - 1e-9; y -= 0.25) { var px = T.X(-tc / 2 + sag(S.lmr1, y)); if (y === Y) g.moveTo(px, T.Y(y)); else g.lineTo(px, T.Y(y)); } for (y = -Y; y <= Y + 1e-9; y += 0.25) g.lineTo(T.X(tc / 2 + sag(S.lmr2, y)), T.Y(y)); g.closePath(); g.fillStyle = 'rgba(255,255,255,.9)'; g.fill(); g.fillStyle = 'rgba(42,107,224,' + (0.1 + 0.2 * (n - 1)) + ')'; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 2.5; g.stroke();
      var ys = [-4, -2, 2, 4], conv = im > INF;
      ys.forEach(function (y0) { if (Math.abs(y0) > Y) return; seg(g, T, xmin, y0, 0, y0, BLUE); seg(g, T, 0, y0, xmax, y0 * (1 - im * xmax), BLUE); if (im < -INF) seg(g, T, 0, y0, fm, 0, BLUE, true); });
      if (isFinite(fm)) { mark(g, T, fm, 'F', ORG, true); g.save(); g.fillStyle = ORG; g.beginPath(); g.arc(T.X(fm), T.Y(0), 4, 0, 7); g.fill(); g.restore(); }
      txt(g, 'surrounding medium: n = ' + f2(nm, 2), 8, 18); txt(g, 'parallel rays from the left; heights are drawn larger than distances', 8, H - 8, '#5b6785', 'left', '11px sans-serif');
      var Rs = function (R) { return R ? sgn(R, 0) + ' cm' : '∞ (flat)'; };
      o.innerHTML = '<div class="oc-eq">Shape: <b>' + shapeName() + '</b> · R₁ = ' + Rs(S.lmr1) + ', R₂ = ' + Rs(S.lmr2) + ' → (1/R₁ − 1/R₂) = ' + f2(K, 4) + ' cm⁻¹</div>' +
        '<div class="oc-eq" style="margin-top:6px">In air: 1/f = (n − 1)(1/R₁ − 1/R₂) = ' + f2(n - 1, 2) + ' × ' + f2(K, 4) + ' = ' + f2(ia, 4) + ' cm⁻¹ → <b>f = ' + (isFinite(fa) ? sgn(fa, 2) + ' cm' : '∞') + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">In the medium: 1/f = (n/n<sub>m</sub> − 1)(1/R₁ − 1/R₂) = ' + f2(n / nm - 1, 4) + ' × ' + f2(K, 4) + ' = ' + f2(im, 4) + ' cm⁻¹ → <b>f = ' + (isFinite(fm) ? sgn(fm, 2) + ' cm' : '∞') + '</b></div>' +
        '<div class="oc-good">' + (!isFinite(fm) ? 'In this medium the lens does not bend the rays at all: no focus.' : conv ? '<b>Converging</b> in this medium (f &gt; 0): parallel rays meet at F, ' + f2(fm, 1) + ' cm beyond the lens. Power P = ' + sgn(100 / fm, 2) + ' D.' : '<b>Diverging</b> in this medium (f &lt; 0): the rays spread out as if from F, ' + f2(-fm, 1) + ' cm on the incoming side. Power P = ' + sgn(100 / fm, 2) + ' D.') + '</div>' +
        '<p class="oc-why">A lens that is thicker in the middle converges only if n &gt; n<sub>m</sub>. If n &lt; n<sub>m</sub> (try n = 1.25 in water, 2022-23 Q22) the sign of f reverses. Check 2023-24 Q31: with n = 1.6 and f = 10 cm in air, the liquid of index 1.3 gives f = 26 cm (use the preset).</p><p class="oc-small">The presets use the n values of the board questions. For Q31 the radii R = ±12 cm are chosen to give f = 10 cm in air; for Q22 the radii are not given, so R = ±20 cm is only illustrative.</p>';
    }
  };

  /* 6 · two lenses in contact */
  SIM.combo = {
    html: function () { return '<div class="oc-ctl"><label>Lens 1</label>' + pills('c1', [['conv', 'Convex'], ['conc', 'Concave']], S.c1, 'or') + '</div>' + slider('cf1', '|f₁| (cm)', 5, 60, 1) + '<div class="oc-ctl"><label>Lens 2</label>' + pills('c2', [['conv', 'Convex'], ['conc', 'Concave']], S.c2, 'or') + '</div>' + slider('cf2', '|f₂| (cm)', 5, 60, 1) + slider('cu', 'object distance |u| (cm)', 5, 60, 1) + canvas('cv-c', 290) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var o = $('#o-c'), X = ctx2d('cv-c'); if (!o || !X) return; var f1 = S.c1 === 'conv' ? S.cf1 : -S.cf1, fb = S.c2 === 'conv' ? S.cf2 : -S.cf2, d = S.cu, u = -d, P1 = 100 / f1, P2 = 100 / fb, P = P1 + P2, ip = 1 / f1 + 1 / fb, flat = Math.abs(ip) < INF, fe = flat ? Infinity : 1 / ip;
      var r = lensPlot(X, fe, d, [f1, fb]), iv1 = 1 / f1 + 1 / u, v1 = Math.abs(iv1) < INF ? Infinity : 1 / iv1, iv2 = 1 / fb + iv1, v2 = Math.abs(iv2) < INF ? Infinity : 1 / iv2;
      o.innerHTML = '<div class="oc-eq">P₁ = 100/(' + f2(f1, 1) + ') = ' + sgn(P1, 2) + ' D · P₂ = 100/(' + f2(fb, 1) + ') = ' + sgn(P2, 2) + ' D → P = P₁ + P₂ = <b>' + sgn(P, 2) + ' D</b> → ' + (flat ? '<b>f = ∞: the pair acts like a flat plate</b>' : '1/f = 1/f₁ + 1/f₂ = ' + f2(ip, 4) + ' cm⁻¹ → <b>f = ' + sgn(fe, 2) + ' cm</b> (' + (fe > 0 ? 'converging' : 'diverging') + ')') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Lens by lens: 1/v₁ = 1/f₁ + 1/u = ' + f2(iv1, 4) + ' → v₁ = ' + (isFinite(v1) ? f2(v1, 2) + ' cm (m₁ = ' + f2(v1 / u, 2) + ')' : '∞ (parallel rays)') + '. This image is the object of lens 2: 1/v₂ = 1/f₂ + 1/v₁ = ' + f2(iv2, 4) + ' → <b>v₂ = ' + (isFinite(v2) ? f2(v2, 2) + ' cm' : '∞') + '</b>' + (isFinite(v1) && isFinite(v2) ? ' (m₂ = ' + f2(v2 / v1, 2) + ')' : '') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Equivalent lens: 1/v = 1/f + 1/u → v = <b>' + (r.inf ? '∞' : f2(r.v, 2) + ' cm') + '</b> · m = m₁m₂ = v/u = <b>' + (r.inf ? '∞' : f2(r.m, 2)) + '</b>: the same answer both ways.</div>' +
        (r.inf ? '<div class="oc-good">The image is at infinity.</div>' : '<div class="oc-good"><b>' + nature(r.real, r.m) + '</b> image, ' + f2(Math.abs(r.v), 1) + ' cm from the lenses, on the ' + (r.v > 0 ? 'far side' : 'object side') + '.</div>') +
        '<p class="oc-why">The pair is drawn as one equivalent lens of power P₁ + P₂ (the two thin lenses touch at the vertical line). Try a convex lens with a concave lens of the same |f|: P = 0 and the image is as large as the object, as with a flat plate. With the defaults (20 cm convex, 60 cm concave) f = 30 cm.</p>';
    }
  };

  /* 7 · prism */
  function trace(A, n, i) {
    var r1 = Math.asin(Math.sin(i) / n), r2 = A - r1, s2 = n * Math.sin(r2), tir = Math.abs(s2) > 1 + 1e-12, e = tir ? null : Math.asin(s2);
    return { i: i, r1: r1, r2: r2, e: e, tir: tir, D: tir ? null : i + e - A };
  }
  function inter(px, py, dx, dy, qx, qy, ex, ey) { /* p + lam d = q + tau e */
    var det = -dx * ey + ex * dy; if (Math.abs(det) < 1e-12) return null; var bx = qx - px, by = qy - py;
    return { lam: (-bx * ey + by * ex) / det, tau: (dx * by - dy * bx) / det };
  }
  SIM.prism = {
    html: function () { return '<div class="oc-ctl"><label>Light</label>' + pills('pmode', [['one', 'One colour (CBSE)'], ['disp', 'Red and violet (enrichment, beyond CBSE 2025-26)']], S.pmode, 'or') + '<button type="button" class="oc-pill" data-pill="pmin" data-v="1">Set i for minimum deviation</button></div>' + slider('pA', 'prism angle A (°)', 30, 80, 1) + slider('pn', 'refractive index n', 1.3, 2, 0.01) + slider('pi', 'angle of incidence i (°)', 0, 89, 0.5) + canvas('cv-p', 430) + '<div class="oc-out" id="o-p"></div>'; },
    update: function () {
      var o = $('#o-p'), X = ctx2d('cv-p'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, A = S.pA * RAD, ha = A / 2, i = S.pi * RAD, HP = 270, disp = S.pmode === 'disp';
      var cols = disp ? [{ n: S.pn - 0.01, c: RED, nm: 'red' }, { n: S.pn + 0.01, c: '#7b2cbf', nm: 'violet' }] : [{ n: S.pn, c: BLUE, nm: '' }];
      var Hp = Math.min(175, 0.2 * W / Math.tan(ha)), cx = W * 0.5, yb = 34, ax = cx, ay = yb + Hp, Lf = Hp / Math.cos(ha), t = 0.4 * Lf, p1x = ax - t * Math.sin(ha), p1y = ay - t * Math.cos(ha), ex = Math.sin(ha), ey = -Math.cos(ha), thI = -ha + i, msgs = [], info = [];
      g.save(); g.translate(0, HP); g.scale(1, -1);
      g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax - Hp * Math.tan(ha), yb); g.lineTo(ax + Hp * Math.tan(ha), yb); g.closePath(); g.fillStyle = 'rgba(42,107,224,.14)'; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 2.5; g.stroke();
      var p2s = []; /* second-face points per colour */
      cols.forEach(function (K, ki) {
        var tr = trace(A, K.n, i), thIn = -ha + tr.r1, dx = Math.cos(thIn), dy = Math.sin(thIn), q = inter(p1x, p1y, dx, dy, ax, ay, ex, ey), ok = q && q.tau >= 0 && q.tau <= Lf && q.lam > 0, p2x, p2y;
        K.tr = tr; K.ok = ok;
        if (ki === 0 || disp) pseg(g, p1x - 140 * Math.cos(thI), p1y - 140 * Math.sin(thI), p1x, p1y, disp ? NAVY : K.c, 2.6);
        if (!ok) { pseg(g, p1x, p1y, p1x + 120 * dx, p1y + 120 * dy, K.c, 2.6); return; }
        p2x = ax + q.tau * ex; p2y = ay + q.tau * ey; K.p2 = [p2x, p2y]; pseg(g, p1x, p1y, p2x, p2y, K.c, 2.6);
        if (tr.tir) { var Nx = Math.cos(ha), Ny = Math.sin(ha), dn = dx * Nx + dy * Ny, rx = dx - 2 * dn * Nx, ry = dy - 2 * dn * Ny, L2 = ry < -1e-6 ? Math.min(150, (p2y - yb) / -ry) : 90; pseg(g, p2x, p2y, p2x + L2 * rx, p2y + L2 * ry, K.c, 2.6); }
        else { var thO = ha - tr.e; K.thO = thO; pseg(g, p2x, p2y, p2x + 190 * Math.cos(thO), p2y + 190 * Math.sin(thO), K.c, 2.6); }
      });
      /* normals at the two faces (drawn for the first colour) */
      var K0 = cols[0]; g.setLineDash([4, 4]); g.strokeStyle = '#5b6785'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(p1x + 46 * Math.cos(ha), p1y - 46 * Math.sin(ha)); g.lineTo(p1x - 46 * Math.cos(ha), p1y + 46 * Math.sin(ha)); g.stroke();
      if (K0.p2) { g.beginPath(); g.moveTo(K0.p2[0] - 46 * Math.cos(ha), K0.p2[1] - 46 * Math.sin(ha)); g.lineTo(K0.p2[0] + 46 * Math.cos(ha), K0.p2[1] + 46 * Math.sin(ha)); g.stroke(); }
      /* extensions that define the angle of deviation (one colour only) */
      var Q = null; if (!disp && K0.ok && !K0.tr.tir) { var qq = inter(p1x, p1y, Math.cos(thI), Math.sin(thI), K0.p2[0], K0.p2[1], Math.cos(K0.thO), Math.sin(K0.thO)); if (qq) { Q = [p1x + qq.lam * Math.cos(thI), p1y + qq.lam * Math.sin(thI)]; g.beginPath(); g.moveTo(p1x, p1y); g.lineTo(Q[0], Q[1]); g.lineTo(K0.p2[0], K0.p2[1]); g.strokeStyle = '#8a93ad'; g.stroke(); g.setLineDash([]); g.strokeStyle = ORG; g.lineWidth = 1.5; g.beginPath(); g.arc(Q[0], Q[1], 26, K0.thO, thI); g.stroke(); } }
      g.setLineDash([]); g.restore();
      var lab = function (x, y, s, c) { txt(g, s, x - 4, HP - y + 4, c || NAVY); };
      lab(p1x - 58 * Math.cos(thI) - 6, p1y - 58 * Math.sin(thI) + 12, 'i', BLUE);
      if (K0.ok) { lab(p1x + 40 * Math.cos(-ha + K0.tr.r1) + 2, p1y + 40 * Math.sin(-ha + K0.tr.r1) + 14, 'r₁', NAVY); lab(K0.p2[0] - 46 * Math.cos(-ha + K0.tr.r1) - 4, K0.p2[1] - 46 * Math.sin(-ha + K0.tr.r1) - 12, 'r₂', NAVY); if (!K0.tr.tir) lab(K0.p2[0] + 52 * Math.cos(K0.thO) + 2, K0.p2[1] + 52 * Math.sin(K0.thO) + 14, 'e', BLUE); }
      if (Q && Q[1] > 6 && Q[1] < HP - 6) lab(Q[0] + 22 * Math.cos((K0.thO + thI) / 2), Q[1] + 22 * Math.sin((K0.thO + thI) / 2) - 14, 'D', ORG);
      txt(g, 'A', cx + 6, HP - ay + 24, NAVY); txt(g, 'base', cx - 14, HP - yb + 16, '#5b6785', 'left', '11px sans-serif');
      txt(g, 'ray bends towards the base', W - 8, 16, '#5b6785', 'right', '11px sans-serif');
      /* graph of D against i */
      var gx0 = 50, gx1 = W - 16, gy1 = HP + 34, gy0 = H - 28, ii, pts = [], vals = [];
      cols.forEach(function (K) { var arr = []; for (ii = 0; ii <= 89; ii += 1) { var tt = trace(A, K.n, ii * RAD); arr.push(tt.tir ? null : tt.D / RAD); } K.arr = arr; arr.forEach(function (v) { if (v !== null) vals.push(v); }); });
      var lo = vals.length ? Math.min.apply(null, vals) : 0, hi = vals.length ? Math.max.apply(null, vals) : 90; if (hi - lo < 5) { hi += 3; lo -= 3; } lo = Math.floor(lo - 2); hi = Math.ceil(hi + 2);
      var GX = function (a) { return gx0 + (gx1 - gx0) * a / 90; }, GY = function (d) { return gy0 - (gy0 - gy1) * (d - lo) / (hi - lo); };
      g.strokeStyle = '#8a93ad'; g.lineWidth = 1; g.beginPath(); g.moveTo(gx0, gy1 - 6); g.lineTo(gx0, gy0); g.lineTo(gx1, gy0); g.stroke();
      [0, 30, 60, 90].forEach(function (a) { txt(g, String(a), GX(a), gy0 + 14, '#5b6785', 'center', '11px sans-serif'); g.beginPath(); g.moveTo(GX(a), gy0); g.lineTo(GX(a), gy0 + 3); g.stroke(); });
      [lo, hi].forEach(function (d) { txt(g, String(d), gx0 - 6, GY(d) + 4, '#5b6785', 'right', '11px sans-serif'); });
      txt(g, 'angle of incidence i (°)', (gx0 + gx1) / 2, H - 4, '#5b6785', 'center', '11px sans-serif'); txt(g, 'deviation D (°)', gx0 + 4, gy1 - 10, '#5b6785', 'left', '11px sans-serif');
      cols.forEach(function (K) { g.strokeStyle = K.c; g.lineWidth = 2; g.beginPath(); var started = false; K.arr.forEach(function (v, a) { if (v === null) { started = false; return; } if (!started) { g.moveTo(GX(a), GY(v)); started = true; } else g.lineTo(GX(a), GY(v)); }); g.stroke(); });
      var nmain = cols[0].n, sm = nmain * Math.sin(ha), Dm = sm < 1 ? 2 * Math.asin(sm) - A : null, im = Dm === null ? null : (A + Dm) / 2;
      if (Dm !== null && !disp) { g.fillStyle = GRN; g.beginPath(); g.arc(GX(im / RAD), GY(Dm / RAD), 5, 0, 7); g.fill(); txt(g, 'minimum D = ' + f2(Dm / RAD, 1) + '°', Math.min(GX(im / RAD) + 8, W - 130), GY(Dm / RAD) + 18, GRN, 'left', '11px sans-serif'); }
      cols.forEach(function (K) { if (K.tr && !K.tr.tir) { g.fillStyle = K.c; g.beginPath(); g.arc(GX(S.pi), GY(K.tr.D / RAD), 5, 0, 7); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.fill(); g.stroke(); } });
      cols.forEach(function (K) {
        var tr = K.tr; var s = (disp ? K.nm + ' (n = ' + f2(K.n, 2) + '): ' : '');
        info.push('<div class="oc-eq" style="margin-top:6px">' + s + 'sin r₁ = sin i / n = ' + f2(Math.sin(i) / K.n, 3) + ' → r₁ = ' + deg(tr.r1) + ' · r₂ = A − r₁ = ' + deg(tr.r2) + (tr.tir ? ' · n sin r₂ = ' + f2(K.n * Math.sin(tr.r2), 3) + ' &gt; 1: <b>total internal reflection at the second face, no emergent ray</b>' : ' · sin e = n sin r₂ = ' + f2(K.n * Math.sin(tr.r2), 3) + ' → e = ' + deg(tr.e) + ' → <b>D = i + e − A = ' + deg(tr.D) + '</b>') + '</div>');
      });
      if (disp && !cols[0].tr.tir && !cols[1].tr.tir) info.push('<div class="oc-good">Violet is deviated more than red: D<sub>v</sub> − D<sub>r</sub> = ' + deg(cols[1].tr.D - cols[0].tr.D) + '. This spread of colours is dispersion (enrichment, beyond CBSE 2025-26).</div>');
      if (!disp && K0.ok && !K0.tr.tir) info.push('<div class="oc-good">The ray bends towards the base at both faces. The dashed grey lines are the original direction and the emergent ray traced backwards; the angle between them is D.</div>');
      if (cols.some(function (K) { return !K.ok; })) info.push('<p class="oc-small">For these settings the ray does not meet the second face inside this drawing (it would reach the base), so only the first refraction is shown.</p>');
      o.innerHTML = '<div class="oc-eq">n sin(A/2) = ' + f2(nmain * Math.sin(ha), 3) + (Dm === null ? ' ≥ 1: no symmetric passage is possible for this prism' : ' → minimum deviation D<sub>m</sub> = 2 sin⁻¹(n sin(A/2)) − A = <b>' + deg(Dm) + '</b> at i = (A + D<sub>m</sub>)/2 = ' + deg(im) + ' · check: n = sin((A + D<sub>m</sub>)/2)/sin(A/2) = ' + f2(Math.sin((A + Dm) / 2) / Math.sin(ha), 3)) + '</div>' + info.join('') +
        '<p class="oc-why">Angles are measured from the normal to each face. Move i and watch D fall to a minimum at the symmetric position (i = e, r₁ = r₂ = A/2, inside ray parallel to the base) and rise again on either side. Lower i until the ray is totally reflected at the second face: that is why a prism of large A or large n lets no light out at small i.</p><p class="oc-small">Dispersion mode is enrichment, beyond CBSE 2025-26: the two indices differ by 0.02 here, larger than for ordinary glass, to make the colours visible.</p>';
    }
  };

  /* 8 · optical instruments */
  SIM.instr = {
    html: function () {
      var m = S.imode, ctl = '<div class="oc-ctl"><label>Instrument</label>' + pills('imode', [['micro', 'Compound microscope'], ['tele', 'Refracting telescope'], ['cass', 'Cassegrain (reflecting) telescope']], m, 'or') + '</div>';
      if (m !== 'cass') ctl += '<div class="oc-ctl"><label>Final image</label>' + pills('ifin', [['inf', 'At infinity (normal adjustment)'], ['near', 'At the near point, 25 cm']], S.ifin, 'or') + '</div>';
      if (m === 'micro') ctl += slider('mfo', 'objective focal length f_o (cm)', 0.5, 4, 0.25) + slider('mfe', 'eyepiece focal length f_e (cm)', 2, 10, 0.25) + slider('msep', 'distance between the lenses (cm)', 6, 30, 0.5);
      if (m === 'tele') ctl += slider('tfo', 'objective focal length f_o (cm)', 30, 200, 5) + slider('tfe', 'eyepiece focal length f_e (cm)', 1, 10, 0.5);
      if (m === 'cass') ctl += '<div class="oc-ctl"><label>Presets</label>' + pills('kpre', [['ex', '2024-25 numbers (R = 200 mm and 150 mm, 20 mm apart)'], ['ok', 'A design with a real final image']], '', 'or') + '</div>' + slider('kf1', 'primary mirror f₁ (mm)', 60, 150, 5) + slider('kd', 'distance between the mirrors d (mm)', 10, 140, 5) + slider('kf2', 'secondary mirror f₂ (mm)', 20, 100, 5);
      return ctl + canvas('cv-i', 330) + '<div class="oc-out" id="o-i"></div>';
    },
    update: function () {
      var o = $('#o-i'), X = ctx2d('cv-i'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, m = S.imode, near = S.ifin === 'near', html = '', T, y;
      if (m === 'micro') {
        var fo = S.mfo, fe = S.mfe, sep = S.msep, ue = near ? fe * DNP / (DNP + fe) : fe, vo = sep - ue, ok = vo > fo + 0.02;
        if (!ok) { txt(g, 'The first image would not be real: increase the lens separation', 12, H / 2, ORG); o.innerHTML = '<div class="oc-eq" style="color:#b42318">With f<sub>o</sub> = ' + f2(fo, 2) + ' cm and the eyepiece needing its object ' + f2(ue, 2) + ' cm from it, the objective image would have to lie at v<sub>o</sub> = ' + f2(vo, 2) + ' cm, which is not beyond f<sub>o</sub>. Increase the distance between the lenses.</div>'; return; }
        var uo = -1 / (1 / fo - 1 / vo), auo = -uo, ho = 0.3, mo = vo / uo, h1 = mo * ho, me = near ? 1 + DNP / fe : DNP / fe, M = Math.abs(mo) * me, xf = sep - DNP, hf = near ? h1 * (DNP / ue) : 0;
        var y1 = ho * (1 - sep / fo), y2 = -(ho / auo) * sep, ymax = Math.max(Math.abs(y1), Math.abs(y2), Math.abs(h1), near ? Math.abs(hf) : 0, ho, 1) * 1.25, xmin = Math.min(uo, near ? xf : 0) - 1.5, xmax = sep + 4, s = (W - 30) / (xmax - xmin), sy = (H / 2 - 26) / ymax;
        T = mkT(15 - xmin * s, H / 2, s, sy); axis(g, T, W); lensSym(g, T, 0, ymax, true, 0); lensSym(g, T, sep, ymax, true, 0); txt(g, 'objective', T.X(0), 14, NAVY, 'center', '11px sans-serif'); txt(g, 'eyepiece', T.X(sep), 14, NAVY, 'center', '11px sans-serif');
        mark(g, T, fo, 'Fₒ', NAVY); mark(g, T, sep - fe, 'Fₑ', NAVY, true);
        vArrow(g, T, uo, ho, NAVY, false, 'O'); seg(g, T, uo, ho, 0, ho, BLUE); seg(g, T, 0, ho, sep, y1, BLUE); seg(g, T, uo, ho, 0, 0, ORG); seg(g, T, 0, 0, sep, y2, ORG); vArrow(g, T, vo, h1, RED, false, 'I₁');
        [[y1, BLUE], [y2, ORG]].forEach(function (r) { var yA = r[0], sl = near ? (yA - hf) / DNP : -h1 / ue; seg(g, T, sep, yA, xmax, yA + sl * (xmax - sep), r[1]); if (near) seg(g, T, sep, yA, xf, hf, r[1], true); });
        if (near) vArrow(g, T, xf, hf, '#7b2cbf', true, 'I₂');
        txt(g, 'to the eye →', W - 8, H - 10, '#5b6785', 'right', '11px sans-serif'); txt(g, 'heights are drawn larger than distances', 8, H - 10, '#5b6785', 'left', '11px sans-serif');
        var Lt = sep - fo - fe;
        html = '<div class="oc-eq">Eyepiece: its object (the image I₁) must be |u<sub>e</sub>| = ' + (near ? 'f<sub>e</sub>D/(D + f<sub>e</sub>) = ' + f2(fe, 2) + ' × 25/(25 + ' + f2(fe, 2) + ') = ' : 'f<sub>e</sub> = ') + f2(ue, 2) + ' cm from it, so v<sub>o</sub> = ' + f2(sep, 2) + ' − ' + f2(ue, 2) + ' = <b>' + f2(vo, 2) + ' cm</b></div>' +
          '<div class="oc-eq" style="margin-top:6px">Objective: 1/u<sub>o</sub> = 1/v<sub>o</sub> − 1/f<sub>o</sub> = ' + f2(1 / vo, 4) + ' − ' + f2(1 / fo, 4) + ' → <b>u<sub>o</sub> = −' + f2(auo, 2) + ' cm</b> · m<sub>o</sub> = v<sub>o</sub>/u<sub>o</sub> = ' + f2(mo, 2) + '</div>' +
          '<div class="oc-eq" style="margin-top:6px">M = |m<sub>o</sub>| × ' + (near ? '(1 + D/f<sub>e</sub>) = ' + f2(Math.abs(mo), 2) + ' × ' + f2(me, 2) : '(D/f<sub>e</sub>) = ' + f2(Math.abs(mo), 2) + ' × ' + f2(me, 2)) + ' = <b>' + f2(M, 2) + '</b> · tube length approximation: (L/f<sub>o</sub>)(D/f<sub>e</sub>) with L = ' + f2(Lt, 2) + ' cm gives ' + f2((Lt / fo) * (DNP / fe), 2) + (near ? ', which is for the image at infinity; the near-point value is larger' : ' (equal here)') + '</div>' +
          '<div class="oc-good">Object distance for these settings: <b>' + f2(auo, 2) + ' cm</b> from the objective, just beyond f<sub>o</sub> = ' + f2(fo, 2) + ' cm. With f<sub>o</sub> = 2.0 cm, f<sub>e</sub> = 6.25 cm and a 15 cm separation this reproduces 2024-25 Q33 (or): u<sub>o</sub> = −2.5 cm and M = 20 for the near point; u<sub>o</sub> = −2.59 cm and M = 13.5 for infinity.</div>' +
          '<p class="oc-small">D = 25 cm. Blue and orange rays come from the top of the object; they cross at the real image I₁ made by the objective, then the eyepiece acts as a magnifier. For the near-point case the dashed lines meet at the virtual final image I₂, which is inverted compared with the object.</p>';
      } else if (m === 'tele') {
        var fo2 = S.tfo, fe2 = S.tfe, ue2 = near ? fe2 * DNP / (DNP + fe2) : fe2, xe = fo2 + ue2, ta = 0.04, h1t = -fo2 * ta, ao = 0.12 * fo2, M2 = fo2 / ue2, yfn = near ? h1t * (DNP / ue2) : 0, xfn = xe - DNP;
        var xmin2 = -0.1 * xe, xmax2 = xe * 1.12, s2 = (W - 30) / (xmax2 - xmin2), sy2 = (H / 2 - 24) / (ao * 1.1);
        T = mkT(15 - xmin2 * s2, H / 2, s2, sy2); axis(g, T, W); lensSym(g, T, 0, ao * 1.08, true, 0); lensSym(g, T, xe, Math.max(0.12 * ao, 1.3 * Math.abs(h1t)), true, 0); txt(g, 'objective', T.X(0) + 4, 14, NAVY, 'left', '11px sans-serif'); txt(g, 'eyepiece', T.X(xe), 14, NAVY, 'center', '11px sans-serif');
        [ao, 0, -ao].forEach(function (y0, k) {
          var col = k === 1 ? ORG : BLUE, yE = y0 + (h1t - y0) * (xe / fo2), sl = near ? (yE - yfn) / DNP : -h1t / ue2;
          seg(g, T, xmin2, y0 - ta * xmin2, 0, y0, col); seg(g, T, 0, y0, xe, yE, col); seg(g, T, xe, yE, xmax2, yE + sl * (xmax2 - xe), col); if (near) seg(g, T, xe, yE, xfn, yfn, col, true);
        });
        vArrow(g, T, fo2, h1t, RED, false, 'I₁'); if (near) vArrow(g, T, xfn, yfn, '#7b2cbf', true, 'I₂');
        txt(g, 'rays from a distant object at a small angle α above the axis', 8, H - 10, '#5b6785', 'left', '11px sans-serif'); txt(g, 'to the eye →', W - 8, H - 28, '#5b6785', 'right', '11px sans-serif');
        var tb = -h1t / ue2;
        html = '<div class="oc-eq">Objective image I₁ is in its focal plane, ' + f2(fo2, 1) + ' cm away, of height f<sub>o</sub> tan α = ' + f2(fo2, 1) + ' × ' + f2(ta, 2) + ' = ' + f2(-h1t, 2) + ' cm (inverted). The eyepiece object distance is |u<sub>e</sub>| = ' + (near ? 'f<sub>e</sub>D/(D + f<sub>e</sub>) = ' + f2(ue2, 2) : 'f<sub>e</sub> = ' + f2(ue2, 2)) + ' cm</div>' +
          '<div class="oc-eq" style="margin-top:6px">Tube length L = f<sub>o</sub> + |u<sub>e</sub>| = <b>' + f2(xe, 2) + ' cm</b> · M = tan β / tan α = ' + f2(tb, 3) + ' / ' + f2(ta, 2) + ' = <b>' + f2(M2, 2) + '</b> = ' + (near ? '(f<sub>o</sub>/f<sub>e</sub>)(1 + f<sub>e</sub>/D) = ' + f2(fo2 / fe2, 2) + ' × ' + f2(1 + fe2 / DNP, 2) : 'f<sub>o</sub>/f<sub>e</sub>') + '</div>' +
          '<div class="oc-good">' + (near ? 'Final image at the near point: M is larger than f<sub>o</sub>/f<sub>e</sub> = ' + f2(fo2 / fe2, 2) + ' by the factor (1 + f<sub>e</sub>/D), and the eye is strained.' : 'Normal adjustment: the rays leave the eyepiece parallel, the eye is relaxed, and M = f<sub>o</sub>/f<sub>e</sub> = ' + f2(M2, 2) + '. With f<sub>o</sub> = 15 m and f<sub>e</sub> = 1.0 cm this formula gives 1500 (2024-25 Q33).') + '</div>' +
          '<p class="oc-small">A distant object subtending angle θ makes an image of height f<sub>o</sub>θ: for the moon (3.48 × 10⁶ m across, 3.8 × 10⁸ m away) with f<sub>o</sub> = 15 m this is 13.7 cm (2024-25 Q33). The drawing uses tan α = 0.04 and larger vertical than horizontal scale.</p>';
      } else {
        var f1 = S.kf1, d = Math.min(S.kd, f1 - 5), f2m = S.kf2, u2 = f1 - d, iv = 1 / f2m - 1 / u2, v = Math.abs(iv) < INF ? Infinity : 1 / iv, xfin = isFinite(v) ? -d - v : Infinity, a = 0.3 * f1, R1 = 2 * f1, R2 = 2 * f2m;
        var xmin3 = -f1 * 1.25, xmax3 = (isFinite(xfin) && xfin > 0) ? xfin + 0.15 * f1 : 0.3 * f1, s3 = (W - 24) / (xmax3 - xmin3), sy3 = (H / 2 - 22) / (a * 1.2), Ys = Math.min(a * (1 - d / f1) * 1.12 + 1, 0.95 * R2);
        T = mkT(12 - xmin3 * s3, H / 2, s3, sy3); axis(g, T, W);
        var holeY = 0; [a, -a].forEach(function (y0) { var ys = y0 * (1 - d / f1); if (isFinite(xfin)) holeY = Math.max(holeY, Math.abs(ys * (0 - xfin) / (-d - xfin))); });
        holeY = isFinite(xfin) && xfin > 0 ? Math.min(holeY * 1.25 + 0.5, a * 0.5) : 0;
        g.save(); g.strokeStyle = NAVY; g.lineWidth = 3.5; [1, -1].forEach(function (sg) { g.beginPath(); var first = true; for (var yy = holeY; yy <= a * 1.15; yy += 0.5) { var xx = -(R1 - Math.sqrt(R1 * R1 - yy * yy)); if (first) { g.moveTo(T.X(xx), T.Y(sg * yy)); first = false; } else g.lineTo(T.X(xx), T.Y(sg * yy)); } g.stroke(); });
        g.beginPath(); for (y = -Ys; y <= Ys + 1e-9; y += 0.5) { var xs2 = -d - (R2 - Math.sqrt(R2 * R2 - y * y)); if (y === -Ys) g.moveTo(T.X(xs2), T.Y(y)); else g.lineTo(T.X(xs2), T.Y(y)); } g.stroke(); g.restore();
        txt(g, 'primary (concave)', T.X(0) - 4, 14, NAVY, 'right', '11px sans-serif'); txt(g, 'secondary (convex)', T.X(-d) - 6, H - 10, NAVY, 'right', '11px sans-serif'); mark(g, T, -f1, 'F₁', NAVY);
        [a, -a].forEach(function (y0) {
          var ys = y0 * (1 - d / f1); seg(g, T, xmin3, y0, 0, y0, BLUE); seg(g, T, 0, y0, -d, ys, BLUE);
          if (isFinite(xfin)) { if (xfin > -d) seg(g, T, -d, ys, xfin, 0, BLUE); else { seg(g, T, -d, ys, 0, ys * (0 - xfin) / (-d - xfin), BLUE); seg(g, T, -d, ys, xfin, 0, BLUE, true); } }
        });
        if (isFinite(xfin) && xfin > -d) { g.fillStyle = RED; g.beginPath(); g.arc(T.X(xfin), T.Y(0), 4.5, 0, 7); g.fill(); txt(g, 'final image', T.X(xfin) + 6, T.Y(0) - 8, RED, 'left', '11px sans-serif'); }
        txt(g, 'parallel rays from a distant star travel left to right', 8, H - 28, '#5b6785', 'left', '11px sans-serif');
        html = '<div class="oc-eq">Primary: f₁ = ' + f2(f1, 0) + ' mm, so on its own it would focus at ' + f2(f1, 0) + ' mm in front of it. The secondary is d = ' + f2(d, 0) + ' mm in front of the primary, so that image lies u₂ = f₁ − d = <b>' + f2(u2, 0) + ' mm</b> beyond the secondary: a virtual object for the secondary.</div>' +
          '<div class="oc-eq" style="margin-top:6px">Secondary (convex, f₂ = ' + f2(f2m, 0) + ' mm; distances positive in the direction of the light reaching it): 1/v = 1/f₂ − 1/u₂ = ' + f2(1 / f2m, 4) + ' − ' + f2(1 / u2, 4) + ' = ' + f2(iv, 4) + ' mm⁻¹ → <b>v = ' + (isFinite(v) ? f2(v, 1) + ' mm' : '∞') + '</b></div>' +
          (!isFinite(v) ? '<div class="oc-good">The final rays are parallel: the image is at infinity.</div>' : v < 0 ? '<div class="oc-good"><b>Real final image</b> ' + f2(-v, 1) + ' mm in front of the secondary, which is ' + f2(-v - d, 1) + ' mm ' + (-v - d >= 0 ? 'behind' : 'in front of') + ' the primary mirror: the light goes out through the hole in the primary to the eyepiece.</div>' : '<div class="oc-good"><b>Virtual final image</b> ' + f2(v, 1) + ' mm behind the secondary (the key to 2024-25 Q24 for the radii 200 mm and 150 mm, 20 mm apart gives v₂ = 1200 mm). For a telescope you would choose f₂ and d so that the image is real, behind the primary.</div>') +
          '<p class="oc-small">Two mirrors, no lens: no chromatic aberration. The drawing is for paraxial rays with vertical distances enlarged; the secondary blocks a small part of the incoming beam. The Cassegrain ray diagram is asked in 2024-25 Q24.</p>';
      }
      o.innerHTML = html;
    }
  };

  /* custom pills: presets and one-click settings */
  var CUSTOM = {
    rpre: function (v) { var p = { ag: [1, 1.5], ga: [1.5, 1], wa: [1.33, 1], da: [2.42, 1], gw: [1.5, 1.33] }[v]; if (p) { S.rn1 = p[0]; S.rn2 = p[1]; } return rerender(); },
    rcrit: function () { if (S.rn1 > S.rn2) S.ri = Math.min(89.5, Math.floor(Math.asin(S.rn2 / S.rn1) / RAD * 100) / 100); return rerender(); },
    spre: function (v) { var p = { gl: { sn1: 1, sn2: 1.5, sR: 'out', sRm: 10, su: 30 }, q9: { sn1: 1.5, sn2: 1, sR: 'in', sRm: 6, su: 6 } }[v]; if (p) Object.keys(p).forEach(function (k) { S[k] = p[k]; }); return rerender(); },
    lmpre: function (v) { var p = { std: { lmn: 1.5, lmm: 1, lmr1: 20, lmr2: -20 }, q22: { lmn: 1.25, lmm: 1.33, lmr1: 20, lmr2: -20 }, q31: { lmn: 1.6, lmm: 1.3, lmr1: 12, lmr2: -12 } }[v]; if (p) Object.keys(p).forEach(function (k) { S[k] = p[k]; }); return rerender(); },
    pmin: function () { var sm = S.pn * Math.sin(S.pA * RAD / 2); if (sm < 1) { var Dm = 2 * Math.asin(sm) - S.pA * RAD; S.pi = Math.round((S.pA * RAD + Dm) / 2 / RAD * 100) / 100; } return rerender(); },
    kpre: function (v) { var p = { ex: { kf1: 100, kd: 20, kf2: 75 }, ok: { kf1: 100, kd: 60, kf2: 50 } }[v]; if (p) Object.keys(p).forEach(function (k) { S[k] = p[k]; }); return rerender(); }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Ray Optics';
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY], pm = ANA ? ANA.papers.map(function (p) { return p.marks; }) : [], have = pm.some(function (x) { return x > 0; });
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Ray Optics and Optical Instruments is a drawing-and-sign chapter: most marks come from getting the sign convention right and from clean ray diagrams. ' + (have ? 'In the three CBSE sample papers it carried ' + pm.join(', ') + ' marks (2022-23, 2023-24, 2024-25), in every question format from one mark to five. ' : '') + 'Learn one sign convention and use it for mirrors, surfaces and lenses. The CBSE 2025-26 syllabus lists reflection, refraction, total internal reflection and optical fibres, refraction at a spherical surface, lenses, the prism, the microscope and the telescope. Dispersion, scattering of light and the human eye are not in that text and are labelled enrichment here.</p>' +
      '<ol class="oc-steps"><li><b>Mirrors.</b> The mirror formula, the sign convention and the six image positions of a concave mirror. Use the mirror lab.</li>' +
      '<li><b>Refraction and total internal reflection.</b> Snell’s law, the critical angle and how an optical fibre works. Use the Snell and fibre lab.</li>' +
      '<li><b>Spherical surface and thin lens.</b> n₂/v − n₁/u = (n₂ − n₁)/R leads to the lens maker’s formula; practise a lens in a liquid.</li>' +
      '<li><b>Lenses in contact and the prism.</b> Powers add; D = i + e − A and the minimum deviation. Use the combination and prism labs.</li>' +
      '<li><b>Instruments.</b> Microscope and telescope magnifying powers, and the Cassegrain telescope. Use the instrument lab with the 2024-25 numbers.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['1/v + 1/u = 1/f', 'mirror formula (signs: light direction positive)'], ['1/v − 1/u = 1/f', 'thin lens formula: only the sign before 1/u differs'], ['sin C = n₂/n₁', 'critical angle; TIR needs a denser to rarer path and i > C'], ['n = sin((A + D<sub>m</sub>)/2) / sin(A/2)', 'prism at minimum deviation'], ['P = P₁ + P₂', 'lenses in contact: powers add, in dioptre'], ['M = f<sub>o</sub>/f<sub>e</sub>', 'telescope in normal adjustment']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + x[1] + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Numericals and diagrams</h3><p>The sample papers asked for lens and lens maker’s formula questions, prism problems, total internal reflection, a case study on instruments and telescope or microscope numericals. Open the Papers tab for the question-by-question list, then use the labs to practise each type.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">A large chapter in the data</h3><p>' + (ce ? 'JEE Main 2026 had ' + ce.n + ' questions on this chapter, ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. Topics seen include ' + esc(ce.topics.join('; ')) + '. Practise the prism, the spherical surface and the lens maker’s formula with different media.' : 'Practise the prism, the spherical surface and the lens maker’s formula with different media.') + '</p></div></div>';
  }

  function renderFormulas() {
    var tbl = function (head, rows) { return '<div class="oc-scroll"><table class="oc-tbl"><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i === 0 ? ' style="font-weight:600"' : '') + '>' + tx(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; };
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Items marked enrichment are beyond the CBSE 2025-26 wording. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + tx(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">New Cartesian sign convention</h3><div class="oc-grid oc-g2">' + [['Distances', 'All measured from the pole (mirror) or optical centre (lens). Positive along the direction of the incident light, negative against it.'], ['Heights', 'Positive above the principal axis, negative below.'], ['Mirrors', 'Real object: u < 0. Concave mirror: f < 0. Convex mirror: f > 0. Real image: v < 0 (in front). Virtual image: v > 0 (behind).'], ['Lenses', 'Real object: u < 0. Convex lens: f > 0. Concave lens: f < 0. Real image: v > 0 (other side). Virtual image: v < 0.'], ['Radius of curvature', 'R is positive if the centre of curvature is on the side the light goes to (outgoing side); negative if on the incoming side. A biconvex lens has R₁ > 0 and R₂ < 0.'], ['Reading m', 'm < 0: inverted and real. m > 0: erect and virtual (for a single mirror or lens).']].map(function (c) { return '<div class="oc-card"><b>' + c[0] + '</b><p>' + tx(c[1]) + '</p></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">Image formation at a glance</h3>' +
      tbl(['Concave mirror, object', 'Image position', 'Nature', 'Size'], [['At infinity', 'At F', 'Real, inverted', 'Point-sized, very small'], ['Beyond C', 'Between F and C', 'Real, inverted', 'Diminished'], ['At C', 'At C', 'Real, inverted', 'Same size'], ['Between C and F', 'Beyond C', 'Real, inverted', 'Magnified'], ['At F', 'At infinity', 'Real, inverted', 'Very large'], ['Between F and P', 'Behind the mirror', 'Virtual, erect', 'Magnified']]) + '<div style="height:10px"></div>' +
      tbl(['Convex lens, object', 'Image position', 'Nature', 'Size'], [['At infinity', 'At F′', 'Real, inverted', 'Point-sized, very small'], ['Beyond 2F', 'Between F′ and 2F′', 'Real, inverted', 'Diminished'], ['At 2F', 'At 2F′', 'Real, inverted', 'Same size'], ['Between 2F and F', 'Beyond 2F′', 'Real, inverted', 'Magnified'], ['At F', 'At infinity', 'Real, inverted', 'Very large'], ['Between F and O', 'On the object side, farther than the object', 'Virtual, erect', 'Magnified']]) + '<div style="height:10px"></div>' +
      tbl(['Always the same', 'Image position', 'Nature', 'Size'], [['Convex mirror, any object', 'Behind the mirror, between P and F', 'Virtual, erect', 'Diminished'], ['Concave lens, any object', 'Between the lens and F, on the object side', 'Virtual, erect', 'Diminished']]) +
      '<h3 class="oc-sub">Constants and quick values</h3><div class="oc-grid oc-g4">' + [['c', '3 × 10⁸ m/s'], ['D (near point)', '25 cm'], ['1 dioptre', '1 m⁻¹ = 100/f(cm)'], ['Critical angles to air', 'water 48.8°, glass (1.5) 41.8°, diamond 24.4°']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], L = ANA.links, comp = ANA.papers.map(function (p) { return p.marks; }), lo = Math.min.apply(null, comp), hi = Math.max.apply(null, comp);
    var html = '<h2 class="oc-sec">Past papers: where Chapter 9 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Unit VI, Optics (Chapters 9 and 10 together); CBSE gives one figure</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + (lo === hi ? lo : lo + '–' + hi) + '</div><p>marks from Chapter 9 per paper (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Ray Optics questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 9 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + esc(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Questions on light as a wave (interference, diffraction, wavefronts) belong to Chapter 10 and are not tagged here; for example 2024-25 Q10 on the colours of a CD. Where one question mixes the two chapters, only the Chapter 9 part and its marks are counted. The 2021-22 Term 2 paper did contain questions on this chapter, but it is not tagged here: the tagging covers the three CBSE sample papers 2022-23 to 2024-25, and the 2025-26 paper continues the 2024-25 scheme.</p>';
    html += '<h3 class="oc-sub">🔁 What came up in these papers</h3><ul class="oc-list">' +
      [['Lens formula, lens maker’s formula and a lens in a liquid', '2022-23 Q22, 2023-24 Q30 (case study) and Q31.'], ['Total internal reflection, optical fibre and prism problems', '2022-23 Q33(b), 2023-24 Q16 and Q19, 2024-25 Q27.'], ['Microscope and telescope: diagrams, advantages and magnifying power', '2022-23 Q34, 2023-24 Q21, 2024-25 Q24 and Q33.'], ['Refraction at a spherical surface', '2024-25 Q9.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Ray Optics across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each physics chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign practice on this chapter.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Write the sign convention first, then the formula, then the numbers. Most lost marks in this chapter are sign errors and missing diagrams.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The mirror formula, the lens formula, f = R/2, m = −v/u for a mirror and m = v/u for a lens, with the sign convention.', 'Snell’s law, sin C = n₂/n₁, the two conditions for total internal reflection and how an optical fibre works.', 'n₂/v − n₁/u = (n₂ − n₁)/R, the lens maker’s formula, and how it changes for a lens in a liquid.', 'P = 1/f, and for lenses in contact 1/f = 1/f_1 + 1/f_2 and P = P_1 + P_2.', 'D = i + e − A, A = r_1 + r_2, and n = sin((A + D_m)/2)/sin(A/2).', 'M for the microscope (near point and infinity) and the telescope in normal adjustment, plus the advantages of a reflecting telescope.', 'Ray diagrams: image by a concave and a convex mirror, by a convex and a concave lens, a prism, a microscope, a refracting and a Cassegrain telescope.'].map(function (x) { return '<li>' + tx(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Draw the ray diagram with arrows on the rays and label F, C or 2F, the object and the image.', 'Write the sign convention, then substitute with signs: u = −25 cm, not 25 cm.', 'For a derivation (lens maker’s formula) draw the figure, state the assumptions (thin lens, paraxial rays) and show both surfaces.', 'For a prism question measure every angle from the normal and give D = i + e − A explicitly.', 'Give units (cm or m, dioptre) in the answer and say whether the image is real or virtual, erect or inverted.'].map(function (t) { return '<li>✅ ' + tx(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Find the image by tracing: refraction at a surface, then the next surface, with the image as the next object.', 'Lens in a liquid: replace (n − 1) by (n_l/n_m − 1) and check the sign of f.', 'Minimum deviation and thin prism: D = (n − 1)A for small A is the quick form.', 'TIR on a prism face: compare the angle of incidence at the face with the critical angle first.', 'Powers add for lenses in contact; the equivalent focal length keeps its sign.'].map(function (t) { return '<li>⚡ ' + tx(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A five-day plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Day 1', 'Mirrors and refraction: topics 1 and 2. Mirror and Snell labs. Six numericals on the mirror formula.'], ['Day 2', 'Total internal reflection, spherical surface: topics 3 and 4. Fibre and surface labs. Do 2024-25 Q9.'], ['Day 3', 'Thin lens and lens maker’s formula: topic 5. Lens and lens maker labs. Do 2022-23 Q22 and 2023-24 Q31.'], ['Day 4', 'Lenses in contact and the prism: topics 6 and 7. Combination and prism labs. Do 2023-24 Q19, Q30 and 2022-23 Q33.'], ['Day 5', 'Instruments: topic 8 and the instrument lab. Do 2022-23 Q34, 2024-25 Q24 and Q33. Skip topic 9 (enrichment) if short of time.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + tx(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sims = [t.sim, t.sim2].filter(Boolean).map(function (id) { return SIMS.filter(function (s) { return s.id === id; })[0]; });
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + tx(t.idea) + '</p>' + sims.map(function (sim) { return '<button type="button" class="oc-btn or" style="margin:12px 8px 0 0" data-opensim="' + sim.id + '">🧪 Open the ' + esc(sim.title) + '</button>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + tx(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + tx(r[0]) + '</b><span class="exc">' + tx(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + tx(h[0]) + '</b><span>' + tx(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + tx(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Board focus</span><p style="margin-top:8px;color:var(--ink)">' + tx(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + tx(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that appeared in the CBSE sample papers or the JEE data.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + tx(x[1]) + ' · ' + tx(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + tx(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + tx(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  /* ------------------------------------------------------------------ tabs and events */
  function show(tab, push) {
    state.tab = tab;
    $$('.oc-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); });
    $$('.oc-panel').forEach(function (p) { p.hidden = p.dataset.panel !== tab; });
    ({ topics: renderTopics, formulas: renderFormulas, sims: renderSims, papers: renderPapers, cards: renderCards, exam: renderExam }[tab] || function () {})();
    if (push !== false) { try { history.replaceState(null, '', '#' + tab + (tab === 'topics' ? '-' + state.topic : tab === 'sims' ? '-' + state.sim : '')); } catch (e) {} }
  }
  function toTabs() { var t = $('.oc-tabs'); if (t) t.scrollIntoView({ behavior: 'smooth' }); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-goto],[data-topic],[data-sim],[data-opensim],[data-pill],.oc-flip'); if (!t || !t.closest('#oc')) return; var d = t.dataset;
    if (d.tab) return show(d.tab);
    if (d.goto) { show(d.goto); return toTabs(); }
    if (d.topic) { state.topic = d.topic; show('topics'); return toTabs(); }
    if (d.opensim) { state.sim = d.opensim; show('sims'); return toTabs(); }
    if (d.sim) { state.sim = d.sim; show('sims'); var b = $('#simbox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) {
      if (CUSTOM[d.pill]) return CUSTOM[d.pill](d.v);
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      if (RERENDER.indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) {
    var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k];
    SIM[state.sim].update();
  });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
