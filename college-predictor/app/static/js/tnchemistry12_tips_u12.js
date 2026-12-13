/* Chemistry Studio (TN Class 12), Unit 12 Carbonyl Compounds and Carboxylic Acids: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.2, r: r == null ? 5 : r }); }
  function tick(x, y) { return F.path('M' + (x - 5) + ' ' + y + ' l4 4 l7 -9', { c: C.ok, w: 2.2 }); }
  function cross(x, y) { return F.path('M' + (x - 4) + ' ' + (y - 4) + ' l8 8 M' + (x + 4) + ' ' + (y - 4) + ' l-8 8', { c: C.bad, w: 2.2 }); }
  // an acyl group: C=O up, groups L and R below; returns a fragment
  function acyl(cx, cy, L, R, o) {
    o = o || {};
    var d = o.d || 20, h = o.h || 16, s = '';
    s += F.bond(cx, cy, cx, cy - 28, 2, { g1: 7, g2: 7 }) + F.bond(cx, cy, cx - d, cy + h, 1, { g1: 7, g2: 8 }) + F.bond(cx, cy, cx + d, cy + h, 1, { g1: 7, g2: 8 });
    s += T(cx, cy, 'C', { s: 12, b: 1, c: C.navy }) + T(cx, cy - 30, 'O', { s: 12.5, b: 1, c: C.bad });
    s += T(cx - d - 2, cy + h + 5, L, { s: 11, b: 1, c: C.ink }) + T(cx + d + 2, cy + h + 5, R, { s: 11, b: 1, c: o.rc || C.or });
    return s;
  }

  // about: aldehyde, ketone, acid
  var family = (function () {
    var s = acyl(27, 50, 'R', 'H', { d: 12, h: 22 }) + acyl(80, 50, 'R', 'R′', { d: 12, h: 22 }) + acyl(132, 50, 'R', 'OH', { d: 12, h: 22 });
    s += T(27, 98, 'aldehyde', { s: 10.5, b: 1, c: C.navy }) + T(80, 98, 'ketone', { s: 10.5, b: 1, c: C.navy }) + T(132, 98, 'acid', { s: 10.5, b: 1, c: C.navy });
    s += T(27, 112, '-al', { s: 10, c: C.mut }) + T(80, 112, '-one', { s: 10, c: C.mut }) + T(132, 112, '-oic acid', { s: 10, c: C.mut });
    s += F.line(53, 24, 53, 116, { c: C.f2, w: 1, dash: 1 }) + F.line(107, 24, 107, 116, { c: C.f2, w: 1, dash: 1 });
    return F.svg(160, 120, s, 'the carbonyl family: aldehyde RCHO, ketone RCOR prime and carboxylic acid RCOOH');
  })();

  // example: Tollens test, ethanal against propanone
  var tollens = (function () {
    var id = F.uid(), s = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8c96a8"/><stop offset=".45" stop-color="#f4f6fa"/><stop offset="1" stop-color="#7d8799"/></linearGradient></defs>';
    function tube(cx, fill) {
      var x0 = cx - 13, x1 = cx + 13;
      return '<path d="M' + x0 + ' 40 L' + x0 + ' 78 A13 13 0 0 0 ' + x1 + ' 78 L' + x1 + ' 40 Z" fill="' + fill + '"/>' +
        F.path('M' + (x0 - 2) + ' 10 L' + x0 + ' 12 L' + x0 + ' 78 A13 13 0 0 0 ' + x1 + ' 78 L' + x1 + ' 12 L' + (x1 + 2) + ' 10', { c: C.navy, w: 1.6 });
    }
    s += tube(38, 'url(#' + id + ')') + tube(122, '#eef3fd');
    s += T(38, 108, 'ethanal', { s: 10.5, b: 1, c: C.navy }) + T(122, 108, 'propanone', { s: 10.5, b: 1, c: C.navy });
    s += T(38, 122, 'silver mirror', { s: 10, b: 1, c: C.ok }) + T(122, 122, 'no change', { s: 10, c: C.mut });
    s += T(80, 26, 'warm', { s: 10, c: C.mut }) + T(80, 40, 'Tollens’', { s: 10, b: 1, c: C.or });
    return F.svg(160, 128, s, 'Tollens test: ethanal gives a silver mirror on the tube wall, propanone gives no change');
  })();

  // tip 1: count alpha hydrogens
  var alphaT = (function () {
    var R = [['CH₃CHO', '3', 'aldol', C.ok], ['CH₃COCH₃', '6', 'aldol', C.ok], ['HCHO', '0', 'Cannizzaro', C.or], ['C₆H₅CHO', '0', 'Cannizzaro', C.or], ['(CH₃)₃CCHO', '0', 'Cannizzaro', C.or]], s = '';
    s += T(4, 12, 'compound', { s: 10, c: C.mut, a: 'start' }) + T(88, 12, 'α-H', { s: 10, c: C.mut }) + T(126, 12, 'reaction', { s: 10, c: C.mut });
    s += F.line(4, 21, 156, 21, { c: C.f3, w: 1 });
    R.forEach(function (r, i) {
      var y = 34 + i * 19;
      s += T(4, y, r[0], { s: 10.5, b: 1, c: C.navy, a: 'start' }) + T(88, y, r[1], { s: 11, b: 1, c: r[3] }) + T(126, y, r[2], { s: 10, b: 1, c: r[3] });
    });
    return F.svg(160, 120, s, 'count alpha hydrogens: ethanal and propanone have them and give aldol; methanal, benzaldehyde and 2,2-dimethylpropanal have none and give the Cannizzaro reaction');
  })();

  // tip 2: building the aldol of propanal
  var aldolF = (function () {
    var s = '';
    s += T(40, 14, 'CH₃CH₂CHO', { s: 10.5, b: 1, c: C.navy }) + T(80, 14, '+', { s: 12, b: 1, c: C.ink }) + T(120, 14, 'CH₃CH₂CHO', { s: 10.5, b: 1, c: C.navy });
    s += T(40, 30, 'C=O carbon', { s: 10, b: 1, c: C.or }) + T(120, 30, 'α-carbon', { s: 10, b: 1, c: C.ok });
    s += F.curly(112, 40, 50, 40, { bow: -12, c: C.ok });
    s += F.arrow(80, 58, 80, 74, { c: C.or, h: 5, w: 1.4 }) + T(86, 66, 'dil. NaOH', { s: 10, c: C.mut, a: 'start' });
    s += box(2, 78, 156, 22, C.ok2, C.ok, 6) + T(80, 89, 'CH₃CH₂CH(OH)CH(CH₃)CHO', { s: 10, b: 1, c: C.ok });
    s += T(80, 112, '3-hydroxy-2-methylpentanal', { s: 10, c: C.mut });
    s += T(80, 126, 'OH on the β-carbon', { s: 10, b: 1, c: C.navy });
    return F.svg(160, 132, s, 'aldol of propanal: the alpha carbon of one molecule bonds to the carbonyl carbon of the other, giving 3-hydroxy-2-methylpentanal');
  })();

  // tip 3: carbon count
  var countF = (function () {
    var s = T(80, 12, 'count the carbons first', { s: 10.5, b: 1, c: C.navy });
    [['+1 C', 'HCN, RMgX + CO₂', C.ok, C.ok2], ['−1 C', 'Br₂/NaOH, soda lime', C.bad, '#f8dede'], ['× 2', 'aldol; Kolbe: R–R', C.vio, '#e7e1fa'], ['same', 'oxidise, reduce', C.navy, C.f1]].forEach(function (r, i) {
      var y = 34 + i * 24;
      s += box(4, y - 10, 38, 20, r[3], r[2], 10) + T(23, y, r[0], { s: 10.5, b: 1, c: r[2] }) + T(48, y, r[1], { s: 10, c: C.ink, a: 'start' });
    });
    return F.svg(160, 122, s, 'carbon count: hydrogen cyanide and Grignard with carbon dioxide add one carbon; Hoffmann and soda lime remove one; aldol doubles the chain and Kolbe joins two alkyl groups; oxidation and reduction keep it');
  })();

  // tip 4: iodoform needs CH3CO- or CH3CH(OH)-
  var iodo = (function () {
    var s = box(4, 6, 62, 22, C.or2, C.or, 6) + T(35, 17, 'CH₃CO–', { s: 11, b: 1, c: C.or }) + box(72, 6, 84, 22, C.or2, C.or, 6) + T(114, 17, 'CH₃CH(OH)–', { s: 10, b: 1, c: C.or });
    [['CH₃COCH₂CH₂CH₃', 1], ['CH₃CH₂COCH₂CH₃', 0], ['CH₃CH(OH)CH₃', 1], ['CH₃CH₂CH₂OH', 0], ['C₆H₅COCH₃', 1]].forEach(function (r, i) {
      var y = 44 + i * 17;
      s += T(10, y, r[0], { s: 10.5, b: 1, c: C.navy, a: 'start' }) + (r[1] ? tick(140, y) : cross(140, y));
    });
    s += T(80, 128, 'tick: yellow CHI₃', { s: 10, c: C.mut });
    return F.svg(160, 134, s, 'iodoform test: pentan-2-one, propan-2-ol and acetophenone give it; pentan-3-one and propan-1-ol do not');
  })();

  // tip 5: pKa of the chloroethanoic acids
  var pka = (function () {
    var R = [['CH₃COOH', 4.76], ['ClCH₂COOH', 2.86], ['Cl₂CHCOOH', 1.3], ['Cl₃CCOOH', 0.64]], s = '', k = 13;
    R.forEach(function (r, i) {
      var y = 14 + i * 20, w = r[1] * k;
      s += T(66, y, r[0], { s: 10, b: 1, c: C.navy, a: 'end' }) + F.rect(70, y - 6, w, 12, { fill: i === 3 ? C.or : C.or2, c: C.or, w: 1, r: 2 });
      s += T(74 + w, y, (i === 2 ? 'about ' : '') + r[1].toFixed(i === 2 ? 1 : 2), { s: 10, c: C.ink, a: 'start' });
    });
    s += T(80, 98, 'pKa: smaller means stronger', { s: 10, c: C.mut }) + T(80, 114, 'each Cl adds pull (−I)', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 120, s, 'pKa falls from ethanoic acid 4.76 to chloroethanoic 2.86, dichloroethanoic about 1.3 and trichloroethanoic 0.64');
  })();

  // tip 6: which test for which compound
  var grid = (function () {
    var s = '', cx = [74, 114, 146], ry = [36, 56, 76, 96], H = ['Tollens', 'Fehling', 'CHI₃'], R = ['ethanal', 'C₆H₅CHO', 'propanone', 'HCOOH'], M = [[1, 1, 1], [1, 0, 0], [0, 0, 1], [1, 1, 0]];
    H.forEach(function (h, j) { s += T(cx[j], 12, h, { s: 10, c: C.navy }); });
    s += F.line(4, 22, 156, 22, { c: C.f3, w: 1 });
    R.forEach(function (r, i) {
      s += T(4, ry[i], r, { s: 10.5, b: 1, a: 'start', c: C.ink });
      M[i].forEach(function (m, j) { s += m ? tick(cx[j], ry[i]) : cross(cx[j], ry[i]); });
    });
    s += T(80, 116, 'find the column that differs', { s: 10, c: C.mut });
    return F.svg(160, 122, s, 'test grid: ethanal is positive to Tollens, Fehling and iodoform; benzaldehyde only to Tollens; propanone only to iodoform; methanoic acid to Tollens and Fehling');
  })();

  // tip 7: the 18O label stays in the ester
  var label = (function () {
    var s = '';
    s += T(48, 20, 'CH₃CO', { s: 11, b: 1, c: C.navy, a: 'end' }) + T(50, 20, 'OH', { s: 11, b: 1, c: C.bad, a: 'start' });
    s += T(80, 20, '+', { s: 12, b: 1, c: C.ink });
    s += T(96, 20, 'H', { s: 11, b: 1, c: C.bad }) + T(107, 20, '¹⁸OC₂H₅', { s: 11, b: 1, c: C.ok, a: 'start' });
    s += F.rect(47, 9, 22, 22, { c: C.bad, w: 1.2, r: 5, dash: 1 }) + F.rect(89, 9, 14, 22, { c: C.bad, w: 1.2, r: 5, dash: 1 });
    s += F.path('M58 31 Q58 44 76 46 Q96 44 96 31', { c: C.bad, w: 1.3 }) + T(80, 56, 'H₂O', { s: 11, b: 1, c: C.bad });
    s += F.arrow(80, 66, 80, 80, { c: C.or, h: 5, w: 1.4 }) + T(86, 73, 'H⁺', { s: 10, c: C.mut, a: 'start' });
    s += box(10, 84, 140, 22, C.ok2, C.ok, 6) + T(80, 95, 'CH₃CO–¹⁸O–C₂H₅', { s: 11, b: 1, c: C.ok });
    s += T(80, 118, 'the label stays in the ester', { s: 10, c: C.mut });
    return F.svg(160, 124, s, 'esterification with oxygen-18 ethanol: the acid loses OH and the alcohol loses H, so the label ends up in the ester');
  })();

  // types strip
  function typ(L, R, label, rc) { return F.svg(120, 86, acyl(60, 44, L, R, { d: 22, rc: rc }), label); }
  var tAld = typ('R', 'H', 'aldehyde group');
  var tKet = typ('R', 'R′', 'ketone group');
  var tAcid = typ('R', 'OH', 'carboxyl group');
  var tCl = typ('R', 'Cl', 'acid chloride group', C.ok);
  var tEst = typ('R', 'OR′', 'ester group', C.ok);

  window.TC12_TIPS = {
    id: 'u12',
    title: 'Carbonyl Compounds and Carboxylic Acids',
    tagline: 'Count the α-hydrogens, count the carbons, read the tests',
    about: { text: 'One group, C=O, runs through this unit. Its carbon is δ+, so nucleophiles add to it: HCN, NaHSO₃, RMgX, alcohols and the ammonia derivatives. The hydrogens on the next carbon (α-H) are slightly acidic, which gives the aldol reaction. Put OH on the carbonyl carbon and you have a carboxylic acid; replace that OH by Cl, OCOR, OR′ or NH₂ and you have its derivatives.', fig: family },
    example: { text: 'Ethanal and propanone both give an orange-yellow precipitate with 2,4-DNP, so both are carbonyl compounds. Warm each with Tollens’ reagent: only ethanal gives a silver mirror, as it is oxidised to the ethanoate ion. Do not use iodoform here: both have CH₃CO–, so both give yellow CHI₃.', fig: tollens },
    remember: ['α-H present: aldol with dilute alkali. No α-H: Cannizzaro with conc. alkali', 'Iodoform needs CH₃CO– or CH₃CH(OH)–', '−I groups lower the pKa; the effect fades with distance', 'Count the carbons before you choose a reagent'],
    tips: [
      { icon: 'search', col: 'navy', title: 'Count α-H: aldol or Cannizzaro', fig: alphaT,
        how: 'Find the carbon next to the C=O and count its hydrogens. Any α-H: the compound gives an aldol with dilute alkali. None: an aldehyde gives the Cannizzaro reaction with conc. alkali instead.',
        ex: ['CH₃CHO: 3 α-H, so aldol: 2CH₃CHO ⇌ CH₃CH(OH)CH₂CHO', '(CH₃)₃C–CHO: the α-carbon carries three CH₃ groups and no H, so Cannizzaro, like HCHO and C₆H₅CHO', 'CH₃COCH₃ has 6 α-H: with Ba(OH)₂ it gives (CH₃)₂C(OH)CH₂COCH₃, diacetone alcohol'] },
      { icon: 'plus', col: 'ok', title: 'Aldol: join α-carbon to C=O carbon', fig: aldolF,
        how: 'Write the molecule twice. Bond the α-carbon of one to the carbonyl carbon of the other, and turn that C=O into CH–OH. The OH ends up on the β-carbon; heating removes H₂O to give the α,β-unsaturated compound.',
        ex: ['Propanal: the CH₂ of one joins the CHO carbon of the other', 'CH₃CH₂CH(OH)CH(CH₃)CHO, 3-hydroxy-2-methylpentanal', 'Heat: − H₂O → CH₃CH₂CH=C(CH₃)CHO, 2-methylpent-2-enal', 'Check: 3 + 3 = 6 carbons, with a CH₃ branch at C-2'] },
      { icon: 'layers', col: 'vio', title: 'Conversions: count the carbons', fig: countF,
        how: 'Before choosing reagents, compare the number of carbons in the start and the target. One more: HCN, or Grignard with CO₂. One fewer: Hoffmann bromamide or soda lime. Double: aldol, or Kolbe electrolysis, which joins two R groups as R–R. Same: oxidise or reduce.',
        ex: ['Ethanoic acid to methanamine: 2 C to 1 C, so Hoffmann', 'CH₃COOH →(NH₃, heat) CH₃CONH₂ →(Br₂, NaOH) CH₃NH₂', 'Ethanal to lactic acid: 2 C to 3 C, so HCN', 'CH₃CHO + HCN → CH₃CH(OH)CN →(H₃O⁺) CH₃CH(OH)COOH'] },
      { icon: 'eye', col: 'amber', title: 'Iodoform: look for CH₃CO– or CH₃CH(OH)–', fig: iodo,
        how: 'Warm with I₂ and NaOH. A yellow precipitate of CHI₃ means a CH₃CO– group, or a CH₃CH(OH)– group that the reagent first oxidises to CH₃CO–. Anything else gives nothing, so the test tells position isomers apart.',
        ex: ['Pentan-2-one, CH₃COCH₂CH₂CH₃: yellow CHI₃', 'Pentan-3-one, CH₃CH₂COCH₂CH₃: no precipitate', 'Ethanol gives iodoform, methanol does not', 'Propan-2-ol gives it, propan-1-ol does not'] },
      { icon: 'scale', col: 'or', title: 'Acid strength: pull, count, distance', fig: pka,
        how: 'An electron-withdrawing group (−I) spreads the charge of RCOO⁻ and strengthens the acid. More such groups, a more electronegative one, or one nearer the COOH means a stronger acid. Alkyl groups (+I) weaken it.',
        ex: ['Cl₃CCOOH (pKa 0.64) is about 13 000 times stronger than CH₃COOH (4.76)', 'FCH₂COOH > ClCH₂COOH > BrCH₂COOH > ICH₂COOH', '2-chlorobutanoic acid is much stronger than 4-chlorobutanoic acid', 'HCOOH (3.75) is stronger than CH₃COOH: no CH₃ pushing electrons'] },
      { icon: 'flask', col: 'teal', title: 'Tell them apart with one test', fig: grid,
        how: 'Pick the test that one compound passes and the other fails, and say what each shows. Tollens works for every aldehyde, Fehling only for aliphatic aldehydes, iodoform for CH₃CO– compounds.',
        ex: ['Ethanal and benzaldehyde: Fehling, red Cu₂O with ethanal only', 'Propanal and propanone: Tollens, a silver mirror with propanal only', 'Methanoic and ethanoic acid: Tollens, a mirror with HCOOH only', 'Benzaldehyde and acetophenone: iodoform, yellow CHI₃ with acetophenone only'] },
      { icon: 'swap', col: 'navy', title: 'Esterification: the acid loses OH', fig: label,
        how: 'When the alcohol oxygen is labelled with ¹⁸O, the label turns up in the ester, not in the water. So the acid gives up its –OH and the alcohol only its H. In acid hydrolysis of the ester the same bond breaks, so the ¹⁸O goes back into the alcohol.',
        ex: ['CH₃COOH + H–¹⁸O–C₂H₅ ⇌ CH₃CO¹⁸OC₂H₅ + H₂O (conc. H₂SO₄)', 'The water formed holds no ¹⁸O', 'CH₃CO¹⁸OC₂H₅ + H₂O ⇌ CH₃COOH + C₂H₅¹⁸OH (H⁺)'] }
    ],
    types: { title: 'The C=O family', items: [
      { name: 'Aldehyde', note: 'RCHO, -al; reduces Tollens’ reagent', fig: tAld },
      { name: 'Ketone', note: 'RCOR′, -one; no Tollens mirror', fig: tKet },
      { name: 'Carboxylic acid', note: 'RCOOH, -oic acid; fizzes with NaHCO₃', fig: tAcid },
      { name: 'Acid chloride', note: 'RCOCl, -oyl chloride; the most reactive derivative', fig: tCl },
      { name: 'Ester', note: 'RCOOR′, -oate; fruity smell', fig: tEst }
    ] },
    checklist: ['Learn reagent and condition for every named reaction: Rosenmund, Stephen, Etard, Gattermann-Koch, Clemmensen, Wolff-Kishner', 'Count α-H before you write aldol or Cannizzaro', 'Practise the mechanisms: nucleophilic addition, aldol, Cannizzaro, esterification', 'Know which compound gives which test: 2,4-DNP, Tollens, Fehling, Schiff, iodoform, NaHCO₃', 'Rank acids by pKa and give the −I or +I reason', 'Count the carbons in every conversion before you pick a reagent'],
    motto: 'Count the <b>α-hydrogens</b> first, and the reaction picks itself'
  };
})();
