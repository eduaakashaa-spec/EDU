/* Chemistry Studio (TN Class 12), Unit 12 Carbonyl Compounds and Carboxylic Acids: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.2, r: r == null ? 5 : r }); }
  // a test tube: centre x, top y, height h, liquid colour; extra drawn by the caller
  function tube(x, y, h, liq) {
    var w = 18, ly = y + h * 0.4;
    return '<path d="M' + n(x - w / 2) + ' ' + n(ly) + ' L' + n(x - w / 2) + ' ' + n(y + h - w / 2) + ' A' + w / 2 + ' ' + w / 2 + ' 0 0 0 ' + n(x + w / 2) + ' ' + n(y + h - w / 2) + ' L' + n(x + w / 2) + ' ' + n(ly) + ' Z" fill="' + liq + '"/>';
  }
  function glass(x, y, h) {
    var w = 18;
    return F.path('M' + n(x - w / 2 - 2) + ' ' + y + ' L' + n(x - w / 2) + ' ' + (y + 2) + ' L' + n(x - w / 2) + ' ' + n(y + h - w / 2) + ' A' + w / 2 + ' ' + w / 2 + ' 0 0 0 ' + n(x + w / 2) + ' ' + n(y + h - w / 2) + ' L' + n(x + w / 2) + ' ' + (y + 2) + ' L' + n(x + w / 2 + 2) + ' ' + y, { c: C.navy, w: 1.5 });
  }

  // 1. the carbonyl group
  var carbonyl = (function () {
    var c = [64, 62], o = [64, 22], s = '';
    s += F.bond(c[0], c[1], o[0], o[1], 2, { g1: 8, g2: 8 }) + F.bond(c[0], c[1], 36, 78, 1, { g1: 8, g2: 7 }) + F.bond(c[0], c[1], 92, 78, 1, { g1: 8, g2: 7 });
    s += T(o[0], o[1], 'O', { s: 13, b: 1, c: C.bad }) + T(c[0], c[1], 'C', { s: 13, b: 1, c: C.navy }) + T(30, 82, 'R', { s: 12, b: 1, c: C.ink }) + T(98, 82, 'R′', { s: 12, b: 1, c: C.ink });
    s += F.dot(54, 16, C.bad, 1.6) + F.dot(54, 23, C.bad, 1.6) + F.dot(74, 16, C.bad, 1.6) + F.dot(74, 23, C.bad, 1.6);
    s += T(84, 16, 'δ−', { s: 11, b: 1, c: C.bad, a: 'start' }) + T(78, 56, 'δ+', { s: 11, b: 1, c: C.navy, a: 'start' });
    s += T(64, 92, '120°', { s: 10, c: C.mut });
    s += F.arrow(128, 70, 80, 64, { c: C.or, h: 6 }) + T(138, 76, 'Nu⁻', { s: 12, b: 1, c: C.or });
    s += T(80, 116, 'sp² carbon, planar', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 124, s, 'the carbonyl group: planar sp2 carbon, partial positive carbon attacked by a nucleophile, partial negative oxygen');
  })();

  // 2. hydration of ethyne through the enol
  var enol = (function () {
    var s = '';
    s += T(44, 14, 'HC≡CH', { s: 12, b: 1, c: C.navy });
    s += F.arrow(44, 24, 44, 46, { c: C.or }) + T(52, 30, 'H₂O, HgSO₄', { s: 10, a: 'start', c: C.or, b: 1 }) + T(52, 42, '40% H₂SO₄', { s: 10, a: 'start', c: C.or });
    s += box(4, 50, 80, 22, C.f1, C.f3) + T(44, 61.5, 'CH₂=CH–OH', { s: 11, b: 1, c: C.navy }) + T(90, 61, 'enol', { s: 10, a: 'start', c: C.mut });
    s += F.arrow(44, 74, 44, 96, { c: C.or }) + T(52, 85, 'H moves O to C', { s: 10, a: 'start', c: C.or });
    s += box(4, 100, 80, 22, C.ok2, C.ok) + T(44, 111.5, 'CH₃–CHO', { s: 11, b: 1, c: C.ok }) + T(90, 111, 'ethanal', { s: 10, a: 'start', c: C.ok, b: 1 });
    return F.svg(160, 128, s, 'ethyne adds water to give the unstable enol vinyl alcohol, which tautomerises to ethanal');
  })();

  // 3. Etard reaction: toluene to benzaldehyde
  var etard = (function () {
    var s = F.ring(32, 70, 19, { arom: 1, len: 10, s: 11.5, subs: { 0: 'CH₃' } }) + F.ring(126, 70, 19, { arom: 1, len: 10, s: 11.5, subs: { 0: 'CHO' } });
    s += F.arrow(58, 70, 100, 70, { c: C.or }) + T(79, 60, 'CrO₂Cl₂', { s: 10, b: 1, c: C.or }) + T(79, 82, 'then H₂O', { s: 10, c: C.or });
    s += T(32, 104, 'toluene', { s: 10.5, c: C.mut }) + T(122, 104, 'benzaldehyde', { s: 10.5, b: 1, c: C.navy });
    s += T(80, 122, 'Etard: stops at CHO', { s: 10.5, b: 1, c: C.ink });
    return F.svg(160, 128, s, 'Etard reaction: toluene and chromyl chloride, then water, give benzaldehyde');
  })();

  // 4. nucleophilic addition, curly arrows
  var nucadd = (function () {
    var c = [46, 64], o = [46, 26], s = '';
    s += F.bond(c[0], c[1], o[0], o[1], 2, { g1: 8, g2: 8 }) + F.bond(c[0], c[1], 22, 80, 1, { g1: 8, g2: 7 }) + F.bond(c[0], c[1], 70, 80, 1, { g1: 8, g2: 7 });
    s += T(o[0], o[1], 'O', { s: 13, b: 1, c: C.bad }) + T(c[0], c[1], 'C', { s: 13, b: 1, c: C.navy }) + T(17, 85, 'R', { s: 11.5, b: 1 }) + T(75, 85, 'R', { s: 11.5, b: 1 });
    s += T(12, 44, 'Nu⁻', { s: 11.5, b: 1, c: C.or });
    s += F.curly(16, 52, 36, 62, { bow: 10, c: C.or }) + F.curly(51, 46, 56, 28, { bow: -9, c: C.or });
    s += F.arrow(86, 52, 102, 52, { c: C.navy, h: 5 });
    s += T(136, 22, 'sp³', { s: 10, c: C.mut }) + T(136, 40, 'R₂C(Nu)–O⁻', { s: 10.5, b: 1, c: C.navy });
    s += F.arrow(136, 50, 136, 70, { c: C.or, h: 5 }) + T(142, 60, 'H⁺', { s: 10, a: 'start', c: C.or, b: 1 });
    s += T(136, 82, 'R₂C(OH)Nu', { s: 10.5, b: 1, c: C.ok });
    s += T(85, 116, 'Nu to C, H to O', { s: 10.5, b: 1, c: C.ink });
    return F.svg(170, 124, s, 'nucleophilic addition: the nucleophile bonds to the carbonyl carbon, the pi electrons move to oxygen, then oxygen takes a proton');
  })();

  // 5. ammonia derivatives
  var nderiv = (function () {
    var s = T(80, 12, 'C=O + H₂N–G → C=N–G', { s: 11, b: 1, c: C.navy }), R = [['NH₂OH', 'oxime'], ['NH₂NH₂', 'hydrazone'], ['C₆H₅NHNH₂', 'phenylhydrazone'], ['NH₂NHCONH₂', 'semicarbazone']];
    s += F.line(4, 24, 156, 24, { c: C.f3, w: 1 });
    R.forEach(function (r, i) { var y = 38 + i * 19; s += T(4, y, r[0], { s: 10, b: 1, a: 'start', c: C.ink }) + T(156, y, r[1], { s: 10.5, b: 1, a: 'end', c: C.or }); });
    s += T(80, 118, 'one H₂O is lost each time', { s: 10, c: C.mut });
    return F.svg(160, 124, s, 'ammonia derivatives and the products they give: oxime, hydrazone, phenylhydrazone, semicarbazone');
  })();

  // 6. C=O to CH2: Clemmensen and Wolff-Kishner
  var redu = (function () {
    var s = T(85, 12, 'R₂C=O', { s: 12, b: 1, c: C.navy }) + T(85, 106, 'R₂CH₂', { s: 12, b: 1, c: C.ok });
    s += F.arrow(72, 22, 72, 94, { c: C.or }) + F.arrow(98, 22, 98, 94, { c: C.blue });
    s += T(64, 40, 'Zn-Hg', { s: 10, a: 'end', c: C.or }) + T(64, 54, 'conc. HCl', { s: 10, a: 'end', c: C.or }) + T(64, 72, 'Clemmensen', { s: 10, b: 1, a: 'end', c: C.or });
    s += T(106, 40, 'NH₂NH₂, then', { s: 10, a: 'start', c: C.blue }) + T(106, 54, 'KOH, heat', { s: 10, a: 'start', c: C.blue }) + T(106, 72, 'Wolff-Kishner', { s: 10, b: 1, a: 'start', c: C.blue });
    s += T(34, 90, 'acid', { s: 10, c: C.mut }) + T(136, 90, 'base', { s: 10, c: C.mut });
    s += T(85, 122, 'C=O becomes CH₂', { s: 10.5, c: C.ink });
    return F.svg(184, 128, '<g transform="translate(7 0)">' + s + '</g>', 'Clemmensen reduction in acid and Wolff-Kishner reduction in base both turn C=O into CH2');
  })();

  // 7. aldol or Cannizzaro: count the alpha hydrogens
  var alpha = (function () {
    var s = box(40, 4, 80, 22, C.f1, C.navy) + T(80, 15.5, 'α-H present?', { s: 10.5, b: 1, c: C.navy });
    s += F.line(80, 26, 80, 32, { c: C.mut, w: 1.3 }) + F.line(40, 32, 120, 32, { c: C.mut, w: 1.3 });
    s += F.arrow(40, 32, 40, 48, { c: C.ok, h: 5 }) + F.arrow(120, 32, 120, 48, { c: C.bad, h: 5 }) + T(48, 40, 'yes', { s: 10, a: 'start', c: C.ok, b: 1 }) + T(112, 40, 'no', { s: 10, a: 'end', c: C.bad, b: 1 });
    s += box(4, 50, 72, 40, C.ok2, C.ok) + T(40, 62, 'dil. NaOH', { s: 10, c: C.ok }) + T(40, 78, 'aldol', { s: 11.5, b: 1, c: C.ok });
    s += box(84, 50, 72, 40, '#fbe6e6', C.bad) + T(120, 62, 'conc. NaOH', { s: 10, c: C.bad }) + T(120, 78, 'Cannizzaro', { s: 11, b: 1, c: C.bad });
    s += T(40, 104, 'CH₃CHO', { s: 10.5, b: 1, c: C.ink }) + T(120, 104, 'C₆H₅CHO', { s: 10.5, b: 1, c: C.ink }) + T(120, 118, 'HCHO', { s: 10.5, b: 1, c: C.ink });
    return F.svg(160, 126, s, 'aldehydes with alpha hydrogen give aldol in dilute alkali; aldehydes without give the Cannizzaro reaction in concentrated alkali');
  })();

  // 8. tests: Tollens, Fehling, 2,4-DNP
  var tests = (function () {
    var s = '', y = 8, h = 70;
    s += tube(28, y, h, '#eef1f6') + tube(80, y, h, '#5d8fe0') + tube(132, y, h, '#f7eec2');
    s += F.path('M' + 20.5 + ' ' + (y + 30) + ' L20.5 ' + (y + h - 9) + ' M35.5 ' + (y + 30) + ' L35.5 ' + (y + h - 9), { c: '#8b93a3', w: 3 });
    s += '<path d="M71 ' + (y + h - 12) + ' L71 ' + (y + h - 9) + ' A9 9 0 0 0 89 ' + (y + h - 9) + ' L89 ' + (y + h - 12) + ' Z" fill="#c0392b"/>';
    s += '<path d="M123 ' + (y + h - 12) + ' L123 ' + (y + h - 9) + ' A9 9 0 0 0 141 ' + (y + h - 9) + ' L141 ' + (y + h - 12) + ' Z" fill="#e8730c"/>';
    s += glass(28, y, h) + glass(80, y, h) + glass(132, y, h);
    s += T(28, 92, 'Tollens', { s: 10.5, b: 1, c: C.navy }) + T(80, 92, 'Fehling', { s: 10.5, b: 1, c: C.navy }) + T(132, 92, '2,4-DNP', { s: 10.5, b: 1, c: C.navy });
    s += T(28, 106, 'Ag mirror', { s: 10, c: C.mut }) + T(80, 106, 'red Cu₂O', { s: 10, c: C.bad }) + T(132, 106, 'orange ppt', { s: 10, c: C.or });
    s += T(28, 120, 'aldehydes', { s: 10, c: C.ink }) + T(80, 120, 'aliphatic', { s: 10, c: C.ink }) + T(132, 120, 'any C=O', { s: 10, c: C.ink });
    return F.svg(160, 126, s, 'Tollens reagent gives a silver mirror, Fehling solution a red precipitate of copper(I) oxide, 2,4-DNP an orange precipitate');
  })();

  // 9. carboxylic acid dimer
  var dimer = (function () {
    var s = '', L = [46, 60], R = [114, 60];
    s += F.bond(L[0], L[1], 16, 60, 1, { g1: 7, g2: 8 }) + F.bond(R[0], R[1], 144, 60, 1, { g1: 7, g2: 8 });
    s += F.bond(L[0], L[1], 62, 34, 2, { g1: 7, g2: 7 }) + F.bond(L[0], L[1], 62, 86, 1, { g1: 7, g2: 7 });
    s += F.bond(R[0], R[1], 98, 86, 2, { g1: 7, g2: 7 }) + F.bond(R[0], R[1], 98, 34, 1, { g1: 7, g2: 7 });
    s += F.bond(62, 86, 76, 86, 1, { g1: 7, g2: 5 }) + F.bond(98, 34, 84, 34, 1, { g1: 7, g2: 5 });
    s += F.line(66, 34, 80, 34, { c: C.or, w: 2, dash: 1 }) + F.line(80, 86, 94, 86, { c: C.or, w: 2, dash: 1 });
    s += T(10, 60, 'R', { s: 12, b: 1 }) + T(150, 60, 'R', { s: 12, b: 1 }) + T(L[0], L[1], 'C', { s: 12, b: 1, c: C.navy }) + T(R[0], R[1], 'C', { s: 12, b: 1, c: C.navy });
    s += T(62, 34, 'O', { s: 12.5, b: 1, c: C.bad }) + T(62, 86, 'O', { s: 12.5, b: 1, c: C.bad }) + T(98, 86, 'O', { s: 12.5, b: 1, c: C.bad }) + T(98, 34, 'O', { s: 12.5, b: 1, c: C.bad });
    s += T(80, 86, 'H', { s: 12, b: 1, c: C.navy }) + T(80, 34, 'H', { s: 12, b: 1, c: C.navy });
    s += T(80, 112, 'two H-bonds: a dimer', { s: 10.5, b: 1, c: C.or });
    return F.svg(160, 120, s, 'two carboxylic acid molecules held together by two hydrogen bonds as a dimer');
  })();

  // 10. pKa of the chloroethanoic acids
  var pka = (function () {
    var s = '', R = [['CH₃COOH', 4.76], ['ClCH₂COOH', 2.87], ['Cl₂CHCOOH', 1.26], ['Cl₃CCOOH', 0.64]], k = 12;
    R.forEach(function (r, i) {
      var y = 18 + i * 22;
      s += T(66, y, r[0], { s: 10, b: 1, a: 'end', c: C.ink }) + F.rect(70, y - 7, r[1] * k, 14, { fill: i ? C.or2 : C.f2, c: i ? C.or : C.navy, w: 1.1, r: 2 }) + T(73 + r[1] * k, y, r[1].toFixed(2), { s: 10, b: 1, a: 'start', c: i ? C.or : C.navy });
    });
    s += T(80, 106, 'pKa', { s: 10.5, b: 1, c: C.mut }) + T(80, 120, 'smaller pKa: stronger acid', { s: 10, c: C.mut });
    return F.svg(160, 126, s, 'pKa of ethanoic acid 4.76, chloroethanoic 2.87, dichloroethanoic 1.26, trichloroethanoic 0.64');
  })();

  // 11. esterification: the acid loses OH, the alcohol loses H
  var ester = (function () {
    var y = 22, s = '';
    s += T(48, y, 'CH₃CO', { s: 11, b: 1, a: 'end', c: C.navy }) + box(50, y - 9, 20, 18, C.or2, C.or, 3) + T(60, y, 'OH', { s: 10.5, b: 1, c: C.bad });
    s += T(79, y, '+', { s: 12, b: 1, c: C.ink }) + box(88, y - 9, 14, 18, C.or2, C.or, 3) + T(95, y, 'H', { s: 10.5, b: 1, c: C.bad }) + T(104, y, '¹⁸OC₂H₅', { s: 11, b: 1, a: 'start', c: C.navy });
    s += F.line(60, y + 10, 76, 46, { c: C.or, w: 1.4 }) + F.line(95, y + 10, 84, 46, { c: C.or, w: 1.4 }) + T(80, 54, 'H₂O', { s: 11, b: 1, c: C.or });
    s += F.arrow(30, 34, 30, 76, { c: C.navy, h: 5 }) + T(36, 66, 'H⁺', { s: 10, a: 'start', c: C.navy, b: 1 });
    s += box(6, 80, 112, 22, C.ok2, C.ok) + T(62, 91.5, 'CH₃CO–¹⁸OC₂H₅', { s: 11, b: 1, c: C.ok }) + T(124, 91, 'ester', { s: 10, a: 'start', c: C.ok, b: 1 });
    s += T(80, 118, 'label stays in the ester', { s: 10, c: C.mut });
    return F.svg(160, 124, s, 'esterification: the acid loses OH and the alcohol loses H; the oxygen-18 of the alcohol ends up in the ester');
  })();

  // 12. reactivity of acid derivatives as steps
  var stairs = (function () {
    var s = '', N = ['RCOCl', '(RCO)₂O', 'RCOOR′', 'RCONH₂'], L = ['Cl⁻', 'RCOO⁻', 'R′O⁻', 'NH₂⁻'], i, x, top;
    for (i = 0; i < 4; i++) {
      x = 6 + i * 37; top = 32 + i * 18;
      s += F.rect(x, top, 37, 104 - top, { fill: [C.or2, '#ffeedd', C.f1, C.f2][i], c: i ? C.navy : C.or, w: 1.1, r: 0 });
      s += T(x + 18.5, top - 9, N[i], { s: 10, b: 1, c: i ? C.navy : C.or });
      s += T(x + 18.5, 94, L[i], { s: 10, c: C.ink });
    }
    s += T(80, 118, 'most reactive → least', { s: 10.5, b: 1, c: C.mut });
    return F.svg(160, 124, s, 'reactivity of acid derivatives falls from acid chloride to anhydride to ester to amide, as the leaving group becomes a stronger base');
  })();

  window.TC12_SHEET = {
    id: 'u12',
    title: 'Carbonyl Compounds and Carboxylic Acids',
    sub: 'Aldehydes, ketones, carboxylic acids and their derivatives on one page: preparations, the named reactions, the tests, acidity and reactivity orders.',
    parts: [
      { name: 'Aldehydes and ketones', panels: [
        { name: 'The carbonyl group', fig: carbonyl,
          f: ['C=O ↔ C⁺–O⁻: carbon is the electrophile', 'b.p.: pentane 309 K < butanal 349 K < butan-2-one 353 K < butan-1-ol 391 K < propanoic acid 414 K', 'Aldehyde: -al, CHO carbon is C-1. Ketone: -one, lowest number'],
          pts: ['One σ and one π bond; bond angles about 120°', 'No O–H: dipole attractions only, no H-bonds between molecules', 'HCHO, CH₃CHO and CH₃COCH₃ mix with water'] },
        { name: 'Making aldehydes and ketones', fig: enol,
          f: ['CH₃COCl + H₂ → CH₃CHO + HCl (Pd/BaSO₄: Rosenmund)', 'CH₃C≡N + 2[H] → CH₃CH=NH (SnCl₂/HCl); + H₂O → CH₃CHO + NH₃ (Stephen)', 'CH₃CH=CH₂: O₃, then Zn/H₂O → CH₃CHO + HCHO', '2CH₃COCl + (CH₃)₂Cd → 2CH₃COCH₃ + CdCl₂'],
          pts: ['Only ethyne gives an aldehyde on hydration; propyne gives propanone', '1° alcohol + PCC → aldehyde; 2° alcohol → ketone', 'Cu at 573 K dehydrogenates 1° and 2° alcohols'] },
        { name: 'Benzaldehyde and aromatic ketones', fig: etard,
          f: ['C₆H₅CH₃ + CrO₂Cl₂ (CS₂), then H₃O⁺ → C₆H₅CHO (Etard)', 'C₆H₅CH₃ + 2Cl₂ → C₆H₅CHCl₂ + 2HCl (sunlight, boiling)', 'C₆H₅CHCl₂ + H₂O → C₆H₅CHO + 2HCl (373 K)', 'C₆H₆ + CO → C₆H₅CHO (HCl, anhydrous AlCl₃, CuCl: Gattermann-Koch)', 'C₆H₆ + CH₃COCl → C₆H₅COCH₃ + HCl (anhydrous AlCl₃)'],
          pts: ['Strong KMnO₄ takes toluene to benzoic acid', 'Friedel-Crafts fails on deactivated rings such as nitrobenzene'] },
        { name: 'Nucleophilic addition', fig: nucadd,
          f: ['CH₃CHO + HCN → CH₃CH(OH)CN (trace of base)', 'CH₃COCH₃ + NaHSO₃ → (CH₃)₂C(OH)SO₃Na', 'RMgX + HCHO, RCHO, R₂CO, then H₃O⁺ → 1°, 2°, 3° alcohol', 'CH₃CHO + 2CH₃OH ⇌ CH₃CH(OCH₃)₂ + H₂O (dry HCl: acetal)'],
          pts: ['HCHO > CH₃CHO > CH₃COCH₃ > C₆H₅COCH₃ > C₆H₅COC₆H₅', 'Aldehydes react faster than ketones (less crowded, more δ+)', 'A cyanohydrin has one carbon more'] },
        { name: 'Ammonia derivatives', fig: nderiv,
          f: ['R₂C=O + H₂N–G → R₂C=N–G + H₂O (weakly acidic)', 'CH₃COCH₃ + NH₂OH → (CH₃)₂C=NOH + H₂O', '6HCHO + 4NH₃ → (CH₂)₆N₄ + 6H₂O (urotropine)', 'C₆H₅CHO + C₆H₅NH₂ → C₆H₅CH=NC₆H₅ + H₂O (Schiff base)'],
          pts: ['Addition, then loss of water: the product has C=N', 'Best near pH 4 to 5', '2,4-DNP: orange-yellow precipitate with any aldehyde or ketone'] },
        { name: 'Reduction, oxidation and haloform', fig: redu,
          f: ['CH₃COCH₃ + 4[H] → CH₃CH₂CH₃ + H₂O (Zn-Hg, conc. HCl)', 'CH₃COCH₃ + 2[H] → CH₃CH(OH)CH₃ (LiAlH₄ or NaBH₄)', 'CH₃CHO + [O] → CH₃COOH (K₂Cr₂O₇/H⁺)', 'CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃ + CH₃COONa + 3NaI + 3H₂O'],
          pts: ['Wolff-Kishner: the N leaves as N₂', 'Iodoform needs CH₃CO– or CH₃CH(OH)–', 'Ketones oxidise only when forced, losing carbon (Popoff’s rule)'] },
        { name: 'Aldol and Cannizzaro', fig: alpha,
          f: ['2CH₃CHO ⇌ CH₃CH(OH)CH₂CHO (dil. NaOH); heat → CH₃CH=CHCHO + H₂O', '2C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa (50% NaOH)', 'C₆H₅CHO + HCHO + NaOH → C₆H₅CH₂OH + HCOONa', 'C₆H₅CHO + CH₃CHO → C₆H₅CH=CHCHO + H₂O (Claisen-Schmidt)'],
          pts: ['The aldol OH sits on the β-carbon', 'Crossed Cannizzaro: HCHO is the one oxidised', 'Benzoin (ethanolic KCN), Perkin ((CH₃CO)₂O, CH₃COONa), Knoevenagel (malonic acid, pyridine)'] },
        { name: 'Tests for aldehydes', fig: tests,
          f: ['RCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → RCOO⁻ + 2Ag + 4NH₃ + 2H₂O', 'RCHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O + 3H₂O'],
          pts: ['Tollens: every aldehyde. Fehling, Benedict: aliphatic aldehydes only', 'Schiff’s reagent: pink colour comes back with aldehydes', 'Simple ketones give none of these three'] }
      ] },
      { name: 'Carboxylic acids and derivatives', panels: [
        { name: 'Making carboxylic acids', fig: dimer,
          f: ['CH₃CN + 2H₂O + HCl → CH₃COOH + NH₄Cl', 'C₆H₅MgBr + CO₂ → C₆H₅COOMgBr; + H₂O → C₆H₅COOH + Mg(OH)Br', 'C₆H₅CH₃ + 3[O] → C₆H₅COOH + H₂O (alkaline KMnO₄, then acid)', 'CH₃CH₂CH₂OH + 2[O] → CH₃CH₂COOH + H₂O'],
          pts: ['Nitrile and Grignard routes add one carbon', 'Hydrogen-bonded dimers: high boiling points', 'Glacial acetic acid freezes at 289.5 K'] },
        { name: 'Acidity', fig: pka,
          f: ['RCOOH + H₂O ⇌ RCOO⁻ + H₃O⁺', '$pK_a = -\\log K_a$', 'HCOOH 3.75 < C₆H₅COOH 4.20 < CH₃COOH 4.76 < CH₃CH₂COOH 4.88 (pKa)', 'RCOOH > ArOH > H₂O > ROH > RC≡CH'],
          pts: ['The carboxylate charge is shared equally by two O atoms', '−I groups raise acidity: more, nearer and more electronegative', 'Alkyl groups (+I) lower acidity'] },
        { name: 'Reactions of acids', fig: ester,
          f: ['CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂', 'CH₃COOH + SOCl₂ → CH₃COCl + SO₂ + HCl', 'CH₃COONa + NaOH → CH₄ + Na₂CO₃ (soda lime, heat)', '2CH₃COONa + 2H₂O → C₂H₆ + 2CO₂ + 2NaOH + H₂ (Kolbe electrolysis)', 'CH₃COOH + Cl₂ → ClCH₂COOH + HCl (red P: HVZ)'],
          pts: ['Esterification breaks the C–OH bond of the acid', 'LiAlH₄ reduces RCOOH to RCH₂OH; NaBH₄ does not', 'HCOOH reduces Tollens’ and Fehling’s reagents'] },
        { name: 'Acid derivatives', fig: stairs,
          f: ['CH₃COCl + C₂H₅OH → CH₃COOC₂H₅ + HCl', 'CH₃COCl + 2NH₃ → CH₃CONH₂ + NH₄Cl', 'CH₃CONH₂ + Br₂ + 4NaOH → CH₃NH₂ + Na₂CO₃ + 2NaBr + 2H₂O (Hoffmann)', '2CH₃COOC₂H₅ → CH₃COCH₂COOC₂H₅ + C₂H₅OH (C₂H₅ONa: Claisen)'],
          pts: ['A weaker base as leaving group means a more reactive derivative', 'Hoffmann degradation: an amine with one carbon fewer', 'NaOH hydrolysis of an ester gives the salt (saponification)'] }
      ] }
    ],
    boxes: [
      { kind: 'key', title: 'Facts to know cold', items: ['Tollens: all aldehydes; Fehling: aliphatic aldehydes only', 'Iodoform: compounds with CH₃CO– or CH₃CH(OH)–', 'pKa: Cl₃CCOOH 0.64, HCOOH 3.75, C₆H₅COOH 4.20, CH₃COOH 4.76', 'Reactivity: RCOCl > (RCO)₂O > RCOOR′ > RCONH₂', 'NaHCO₃ fizzes with carboxylic acids, not with phenol'] },
      { kind: 'trick', title: 'Memory tricks', items: ['Count α-H first: present → aldol (dilute alkali); none → Cannizzaro (conc. alkali)', 'Clemmensen: Clean acid. Wolff-Kishner: Kind base', 'Rosenmund: Reduce RCOCl over poisoned Pd', 'Stephen uses Stannous chloride', 'Clever Ants Eat Ants: Chloride, Anhydride, Ester, Amide'] },
      { kind: 'tip', title: 'Exam tips', items: ['For each named reaction give reagent, condition and the full equation', 'Mechanisms asked: nucleophilic addition, aldol, Cannizzaro, esterification', 'In conversions count carbons first: up one, down one or doubled', 'To distinguish, name one test and what each compound shows'] },
      { kind: 'mistake', title: 'Common mistakes', items: ['Aldol with OH on the α-carbon: it is on the β-carbon', 'Cannizzaro for ethanal: it has α-H, so it gives aldol', 'Benzaldehyde with Fehling’s solution: no red precipitate', 'Iodoform written as CH₃I: it is CHI₃', 'Soda lime on sodium ethanoate giving ethane: it gives methane', 'NH₃ from Wolff-Kishner: the nitrogen leaves as N₂'] }
    ]
  };
})();
