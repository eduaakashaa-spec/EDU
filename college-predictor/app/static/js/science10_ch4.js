/* Science Studio (Class 10), Chapter 4: Carbon and its Compounds. Data for static/js/science10_core.js (contract at the top of that file).
   NCERT Science Class 10 (rationalised), Chapter 4; CBSE 2026-27 Unit I, Chemical Substances: Nature and Behaviour. */
(function () {
  'use strict';
  var NAVY = '#0E3A8A', OR = '#FF6B0A', GR = '#1a7f4b', GREY = '#5b6785';
  var SUB = '₀₁₂₃₄₅₆₇₈₉';
  var sub = function (n) { return String(n).replace(/\d/g, function (d) { return SUB[+d]; }); };
  var rd = function (v) { return Math.round(v * 10) / 10; };
  var at = function (x, y, s, c) { return '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-weight="700" fill="' + (c || NAVY) + '">' + s + '</text>'; };
  var bond = function (x1, y1, x2, y2, n) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, px = -uy, py = ux, s = '', i, o;
    for (i = 0; i < n; i++) { o = (i - (n - 1) / 2) * 5; s += '<line x1="' + rd(x1 + ux * 12 + px * o) + '" y1="' + rd(y1 + uy * 12 + py * o) + '" x2="' + rd(x2 - ux * 12 + px * o) + '" y2="' + rd(y2 - uy * 12 + py * o) + '" stroke="' + GREY + '" stroke-width="2"/>'; }
    return s;
  };
  /* an alkane with n carbons starting at x0: H above and below each C, one H at each end */
  var alkane = function (x0, y, n) {
    var s = '', i, x;
    for (i = 0; i < n; i++) {
      x = x0 + i * 60; s += at(x, y, 'C') + at(x, y - 48, 'H', OR) + at(x, y + 48, 'H', OR) + bond(x, y, x, y - 48, 1) + bond(x, y, x, y + 48, 1);
      if (i) s += bond(x - 60, y, x, y, 1);
    }
    x = x0 + (n - 1) * 60;
    return s + at(x0 - 45, y, 'H', OR) + bond(x0 - 45, y, x0, y, 1) + at(x + 45, y, 'H', OR) + bond(x, y, x + 45, y, 1);
  };
  var tx = function (x, y, s, c, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle"' + (c ? ' fill="' + c + '"' : '') + (w ? ' font-weight="700"' : '') + '>' + s + '</text>'; };
  var HEAD = '<svg viewBox="0 0 VB" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="14">';

  var FIG_HOMO = HEAD.replace('VB', '660 250') + alkane(70, 110, 1) + alkane(230, 110, 2) + alkane(450, 110, 3) +
    tx(150, 40, '+ CH₂', GR, 1) + tx(150, 58, '+14 u', GR) + tx(370, 40, '+ CH₂', GR, 1) + tx(370, 58, '+14 u', GR) +
    tx(70, 200, 'CH₄', NAVY, 1) + tx(70, 220, 'methane, 16 u') + tx(260, 200, 'C₂H₆', NAVY, 1) + tx(260, 220, 'ethane, 30 u') + tx(510, 200, 'C₃H₈', NAVY, 1) + tx(510, 220, 'propane, 44 u') +
    tx(330, 244, 'Alkanes, CₙH₂ₙ₊₂: each member has one more CH₂ unit than the one before', GREY) + '</svg>';

  var FIG_SAT = HEAD.replace('VB', '640 230') +
    alkane(70, 100, 2) +
    at(300, 100, 'C') + at(360, 100, 'C') + bond(300, 100, 360, 100, 2) + at(300, 52, 'H', OR) + at(300, 148, 'H', OR) + at(360, 52, 'H', OR) + at(360, 148, 'H', OR) +
    bond(300, 100, 300, 52, 1) + bond(300, 100, 300, 148, 1) + bond(360, 100, 360, 52, 1) + bond(360, 100, 360, 148, 1) +
    at(480, 100, 'H', OR) + at(530, 100, 'C') + at(590, 100, 'C') + at(635 - 5, 100, 'H', OR) + bond(480, 100, 530, 100, 1) + bond(530, 100, 590, 100, 3) + bond(590, 100, 630, 100, 1) +
    tx(100, 190, 'Ethane C₂H₆', NAVY, 1) + tx(100, 210, 'single bond: saturated') + tx(330, 190, 'Ethene C₂H₄', OR, 1) + tx(330, 210, 'double bond: unsaturated') + tx(555, 190, 'Ethyne C₂H₂', OR, 1) + tx(555, 210, 'triple bond: unsaturated') + '</svg>';

  var mic = '', k, a, c, s;
  for (k = 0; k < 12; k++) {
    a = k * Math.PI / 6; c = Math.cos(a); s = Math.sin(a);
    mic += '<polyline points="' + [30, 45, 60, 75, 90].map(function (r, j) { var w = (j % 2 ? 5 : -5); return rd(150 + r * c - w * s) + ',' + rd(130 + r * s + w * c); }).join(' ') + '" fill="none" stroke="' + GREY + '" stroke-width="2"/>' +
      '<circle cx="' + rd(150 + 100 * c) + '" cy="' + rd(130 + 100 * s) + '" r="9" fill="#fff" stroke="' + NAVY + '" stroke-width="2.5"/>' + tx(rd(150 + 100 * c), rd(130 + 100 * s) + 4, '–', NAVY, 1);
  }
  var FIG_MIC = HEAD.replace('VB', '560 270').replace('font-size="14"', 'font-size="13"') + '<circle cx="150" cy="130" r="40" fill="#FFE6D6" stroke="' + OR + '" stroke-width="2"/>' + tx(150, 128, 'oily', OR, 1) + tx(150, 144, 'dirt', OR, 1) + mic +
    '<text x="290" y="60" fill="' + NAVY + '" font-weight="700">Ionic head (–COO⁻ Na⁺)</text><text x="290" y="78">hydrophilic: faces the water</text>' +
    '<text x="290" y="125" fill="' + GREY + '" font-weight="700">Hydrocarbon tail</text><text x="290" y="143">hydrophobic: dips into the oil</text>' +
    '<text x="290" y="190" fill="' + OR + '" font-weight="700">Oily dirt</text><text x="290" y="208">trapped in the centre and rinsed away</text>' +
    '<text x="20" y="262" fill="' + GREY + '">Water all around the micelle</text></svg>';

  window.SC10 = {
    id: 'ch4', name: 'Chapter 4 · Carbon and its Compounds',
    lead: 'Carbon and its Compounds is the organic chemistry chapter of Class 10. Everything grows from one idea: carbon has four valence electrons, so it shares them and forms covalent bonds, and it can join to other carbon atoms in chains, branches and rings. Learn the bonding first, then the functional groups and naming rules, then the four reactions (combustion, oxidation, addition, substitution) and the chemistry of ethanol, ethanoic acid and soap. Write every equation until it is automatic.',
    path: [
      ['Bonding and versatility', 'Read the first two topics. Draw electron dot structures of H₂, O₂, N₂ and CH₄, and say aloud why carbon shares electrons instead of forming ions.'],
      ['Families and names', 'Learn the five functional groups, the general formulas CₙH₂ₙ₊₂, CₙH₂ₙ and CₙH₂ₙ₋₂, and the naming steps. Use the functional group sorter and the homologous series calculator until each answer is instant.'],
      ['Reactions', 'Write the four types of reaction with one example each, then balance every equation in the balancing lab.'],
      ['Ethanol, ethanoic acid and soap', 'Learn the reactions of ethanol and ethanoic acid, then the micelle picture. Do both practical labs: properties of ethanoic acid and soap in soft and hard water.'],
      ['Practise and revise', 'Do all the practice questions, flip the memory cards and read the Exam tab traps once more before a test.']
    ],
    cold: [
      ['Carbon: 2, 4', 'Four valence electrons. Carbon neither gains nor loses four electrons; it shares them in covalent bonds.'],
      ['Catenation and tetravalency', 'Carbon links to other carbon atoms in long chains, branches and rings, and each carbon forms four bonds.'],
      ['CₙH₂ₙ₊₂ · CₙH₂ₙ · CₙH₂ₙ₋₂', 'Alkanes (saturated), alkenes (one double bond) and alkynes (one triple bond).'],
      ['Homologous series', 'Same functional group; successive members differ by CH₂, which is 14 u.'],
      ['Esterification', 'CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O, with an acid catalyst. Esters smell sweet.'],
      ['Soap and hard water', 'Soap is a sodium or potassium salt of a long-chain carboxylic acid. Calcium and magnesium ions in hard water form scum with it.']
    ],
    topics: [
      {
        id: 'bonding', icon: '🔗', name: 'Covalent bonding in carbon',
        idea: '<p>Carbon has atomic number 6, so its electronic configuration is <b>2, 4</b>: it has four valence electrons. To reach a noble gas configuration it would have to <b>gain</b> four electrons to form C⁴⁻ or <b>lose</b> four electrons to form C⁴⁺. Neither is easy. A nucleus with only six protons cannot easily hold ten electrons, and removing four electrons needs a large amount of energy. So carbon <b>shares</b> its valence electrons with other atoms.</p><p>A bond formed by <b>sharing a pair of electrons</b> between two atoms is a <b>covalent bond</b>. One shared pair makes a single bond (H–H in H₂), two pairs a double bond (O=O in O₂) and three pairs a triple bond (N≡N in N₂). In methane, CH₄, carbon shares one pair with each of four hydrogen atoms. Covalent compounds have no ions, so they are generally <b>poor conductors</b> of electricity, and the forces between their molecules are weak, so they have <b>low melting and boiling points</b>.</p>',
        f: [['Electronic configuration of C', '2, 4: four valence electrons, valency 4'], ['Covalent bond', 'a bond formed by sharing a pair of electrons between two atoms'], ['Single, double, triple bond', 'one, two and three shared pairs: H–H, O=O, N≡N'], ['CH₄, methane', 'four C–H single bonds; used as a fuel, and the major part of biogas and CNG'], ['Covalent compounds', 'poor conductors of electricity, low melting and boiling points']],
        ex: [['Why does carbon not form C⁴⁺ or C⁴⁻ ions?', 'To form C⁴⁻ the nucleus, with six protons, would have to hold ten electrons, which is difficult. To form C⁴⁺ a large amount of energy is needed to remove four electrons. So carbon <b>shares</b> its four valence electrons and forms <b>covalent bonds</b>.'], ['Show the bonding in a nitrogen molecule and name the type of bond.', 'Nitrogen is 2, 5 and needs three more electrons. Each N atom shares three of its electrons, so the two atoms share <b>three pairs</b>: N≡N, a <b>triple bond</b>. Each N atom also keeps one pair that is not shared, so each has eight electrons around it.']],
        rules: [['Count the shared pairs to name the bond: 1 single, 2 double, 3 triple.', 'In a dot structure, each atom in the bond should end up with eight electrons around it (hydrogen with two).'], ['Covalent compounds do not conduct electricity.', 'Some covalent substances dissolve in water to give ions; pure carbon compounds like methane and ethanol are poor conductors.']],
        hooks: [['“Carbon shares, it does not swap”', 'Carbon neither gives away nor takes four electrons: it shares them.'], ['H, O, N: 1, 2, 3', 'H₂ single bond, O₂ double bond, N₂ triple bond, in the order H, O, N.']],
        mist: ['Drawing an ionic bond (with charges) for carbon compounds.', 'Giving oxygen in O₂ only one shared pair; it shares two pairs, a double bond.', 'Saying carbon compounds have high melting points like salt; most have low ones.'],
        board: 'Electron dot structures of H₂, O₂, N₂, CH₄, H₂O, NH₃ or CO₂ are asked as 1 or 2 mark questions, often with “why does carbon form covalent bonds?”. Also why carbon compounds are poor conductors and have low melting points.',
        ask: ['Why carbon shares electrons', 'Dot structure of N₂ or CH₄', 'Poor conductors, why', 'Type of bond in O₂']
      },
      {
        id: 'versatile', icon: '🧬', name: 'Versatile carbon: saturated, unsaturated, chains and rings',
        idea: '<p>Carbon forms millions of compounds because of two properties. <b>Catenation</b>: carbon can link with other carbon atoms to form long chains, branched chains and rings. <b>Tetravalency</b>: each carbon forms four bonds, with carbon or with atoms such as hydrogen, oxygen, nitrogen, sulphur and chlorine. Carbon atoms are small, so the nucleus holds the shared pairs strongly and the bonds are strong and stable. Compounds of carbon and hydrogen only are <b>hydrocarbons</b>.</p><p>Compounds in which carbon atoms are joined only by <b>single bonds</b> are <b>saturated</b> (alkanes, such as ethane C₂H₆). Compounds with a <b>double</b> or <b>triple</b> bond between carbon atoms are <b>unsaturated</b> (alkenes such as ethene C₂H₄, alkynes such as ethyne C₂H₂); they are more reactive. Carbon chains can be straight, <b>branched</b> or closed in <b>rings</b>. Butane and isobutane are both C₄H₁₀ but have different structures: such compounds are <b>structural isomers</b>. Cyclohexane, C₆H₁₂, is a saturated ring, and benzene, C₆H₆, is a ring with alternate single and double bonds.</p>',
        fig: FIG_SAT,
        cap: 'Ethane has only single bonds (saturated). Ethene has a C=C double bond and ethyne a C≡C triple bond (unsaturated). Every carbon still forms four bonds.',
        f: [['Catenation', 'carbon’s ability to bond with other carbon atoms in chains, branches and rings'], ['Tetravalency', 'each carbon atom forms four covalent bonds'], ['Saturated', 'only single C–C bonds; alkanes, CₙH₂ₙ₊₂'], ['Unsaturated', 'at least one C=C or C≡C bond; alkenes CₙH₂ₙ, alkynes CₙH₂ₙ₋₂'], ['Structural isomers', 'same molecular formula, different structures: butane and isobutane, C₄H₁₀'], ['Rings', 'cyclohexane C₆H₁₂ (saturated), benzene C₆H₆ (alternate double bonds)']],
        ex: [['What are the two reasons for the large number of carbon compounds?', '<b>Catenation</b>: carbon forms bonds with other carbon atoms, giving long chains, branches and rings. <b>Tetravalency</b>: each carbon forms four bonds with carbon or with other atoms like H, O, N, S and Cl. Also, C–C bonds are strong, so these compounds are stable.'], ['Draw two structures for C₄H₁₀ and name the relationship between them.', 'Straight chain: CH₃–CH₂–CH₂–CH₃ (butane). Branched chain: a three-carbon chain with a CH₃ group on the middle carbon, CH₃–CH(CH₃)–CH₃ (isobutane). Same formula, different structures: they are <b>structural isomers</b>.']],
        rules: [['Saturated: only single bonds. Unsaturated: a double or triple bond between carbon atoms.', 'A ring can be saturated (cyclohexane) or unsaturated (benzene).'], ['Isomers need the same molecular formula.', 'CH₄, C₂H₆ and C₃H₈ are not isomers; they are members of a homologous series.']],
        hooks: [['Saturated = full of hydrogen', 'Every carbon holds as many hydrogen atoms as it can, so no double bonds are left.'], ['ane, ene, yne: 1, 2, 3', 'single, double, triple bond, in alphabetical order a, e, y.']],
        mist: ['Calling benzene saturated because it is a ring; it has double bonds.', 'Drawing a carbon with five bonds in a structure; count four for each carbon.', 'Calling CH₄ and C₂H₆ isomers.'],
        board: 'Define catenation and tetravalency, give reasons for the large number of carbon compounds, draw structures of saturated and unsaturated hydrocarbons, and draw isomers of butane. Structures of cyclohexane and benzene are asked as diagrams.',
        ask: ['Catenation', 'Saturated vs unsaturated', 'Isomers of butane', 'Structure of benzene'], lab: 'satur'
      },
      {
        id: 'fg', icon: '🧷', name: 'Functional groups',
        idea: '<p>In a hydrocarbon chain, one or more hydrogen atoms can be replaced by other atoms or groups. An atom other than carbon and hydrogen in a carbon compound is called a <b>heteroatom</b> (for example Cl, Br, O). An atom or group of atoms that gives a compound its characteristic chemical properties is a <b>functional group</b>.</p><p>The five functional groups in the syllabus are: <b>halo</b> (–Cl, –Br), <b>alcohol</b> (–OH), <b>aldehyde</b> (–CHO), <b>ketone</b> (>C=O, with the carbonyl carbon joined to two carbon atoms) and <b>carboxylic acid</b> (–COOH). The chemical properties of a compound depend on its functional group, whatever the length of the carbon chain, so ethanol and propanol react in similar ways.</p>',
        f: [['Halo: –Cl, –Br', 'chloromethane CH₃Cl, bromoethane CH₃CH₂Br'], ['Alcohol: –OH', 'ethanol CH₃CH₂OH'], ['Aldehyde: –CHO', 'methanal HCHO, ethanal CH₃CHO (always at the end of a chain)'], ['Ketone: >C=O', 'propanone CH₃COCH₃ (carbonyl inside the chain)'], ['Carboxylic acid: –COOH', 'ethanoic acid CH₃COOH']],
        ex: [['Identify the functional group in CH₃CH₂CHO and in CH₃COCH₃.', 'CH₃CH₂CHO has –CHO at the end of the chain: <b>aldehyde</b>. CH₃COCH₃ has a C=O group between two carbon atoms: <b>ketone</b>. Both have the formula C₃H₆O but different functional groups.'], ['What is a heteroatom? Give two examples.', 'An atom other than carbon and hydrogen in a carbon compound, such as <b>oxygen</b> in ethanol or <b>chlorine</b> in chloromethane. Heteroatoms and the groups containing them give the compound its properties.']],
        rules: [['–CHO sits at the end of the chain; >C=O of a ketone sits inside it.', 'So the smallest ketone has three carbon atoms (propanone), but the smallest aldehyde has one (methanal).'], ['The functional group decides the chemical properties.', 'Chain length changes the physical properties, such as boiling point.']],
        hooks: [['“Hello, All Aldehydes Keep Calm”', 'Halo, Alcohol, Aldehyde, Ketone, Carboxylic acid: the five groups.'], ['“-al” ends, “-one” is in the middle', 'Aldehyde group at the end of the chain, ketone group within it.']],
        mist: ['Mixing up –CHO (aldehyde) and –COOH (carboxylic acid).', 'Writing a ketone with only one or two carbons.', 'Thinking a heteroatom changes only the physical properties.'],
        board: 'Identify the functional group from a formula or name, and draw the structure of a compound with a given group (one or two marks). Often combined with naming.',
        ask: ['Identify the group', 'What is a heteroatom', 'Aldehyde vs ketone'], lab: 'fg'
      },
      {
        id: 'homo', icon: '🪜', name: 'Homologous series',
        idea: '<p>A <b>homologous series</b> is a series of carbon compounds with the <b>same functional group</b> in which successive members differ by a <b>–CH₂–</b> unit. So the molecular mass of each member is <b>14 u</b> more than the one before (C = 12 u, H = 1 u). For example: CH₃OH, C₂H₅OH, C₃H₇OH, C₄H₉OH are alcohols; CH₄, C₂H₆, C₃H₈, C₄H₁₀ are alkanes.</p><p>Members of a series have similar <b>chemical</b> properties, because these depend on the functional group. Their <b>physical</b> properties, such as melting point, boiling point and solubility, change gradually as the molecular mass increases. The general formulas are <b>CₙH₂ₙ₊₂</b> for alkanes (first member methane), <b>CₙH₂ₙ</b> for alkenes (first member ethene, n = 2) and <b>CₙH₂ₙ₋₂</b> for alkynes (first member ethyne, n = 2).</p>',
        fig: FIG_HOMO,
        cap: 'The first three alkanes. Each has one more CH₂ unit, so the molecular mass goes up by 14 u: 16, 30, 44.',
        f: [['Alkanes CₙH₂ₙ₊₂', 'CH₄, C₂H₆, C₃H₈, C₄H₁₀ … (saturated)'], ['Alkenes CₙH₂ₙ', 'C₂H₄, C₃H₆, C₄H₈ … (one double bond)'], ['Alkynes CₙH₂ₙ₋₂', 'C₂H₂, C₃H₄, C₄H₆ … (one triple bond)'], ['Difference between members', '–CH₂–, which is 12 + 2 = 14 u'], ['Molecular mass', '12 × (number of C) + 1 × (number of H)']],
        ex: [['Find the molecular mass of the alkane with five carbon atoms. Name it.', 'n = 5, formula C₅H₁₂ (2 × 5 + 2 = 12). Mass = 12 × 5 + 1 × 12 = 60 + 12 = <b>72 u</b>. Name: <b>pentane</b>.'], ['Which of these belong to the same series: CH₄, C₂H₂, C₂H₆, C₃H₄, C₃H₈, C₄H₆?', 'Alkanes (CₙH₂ₙ₊₂): <b>CH₄, C₂H₆, C₃H₈</b>. Alkynes (CₙH₂ₙ₋₂): <b>C₂H₂, C₃H₄, C₄H₆</b>. Check: C₃H₄ has 2 × 3 − 2 = 4 hydrogen atoms.']],
        rules: [['Successive members always differ by CH₂ and 14 u.', 'Members two places apart differ by C₂H₄ and 28 u.'], ['Chemical properties stay similar down a series.', 'Physical properties (boiling point, solubility) change gradually with mass.']],
        hooks: [['Plus two, zero, minus two', 'H in alkane, alkene, alkyne: 2n + 2, 2n, 2n − 2.'], ['“CH₂ is the step, 14 is the step size”', 'Climbing the ladder adds one CH₂ and 14 u each time.']],
        mist: ['Taking methene or methyne as first members; alkenes and alkynes start at n = 2.', 'Saying chemical properties change gradually; it is the physical properties that change.', 'Using 12 u as the difference; CH₂ is 14 u.'],
        board: 'Define a homologous series and give two of its characteristics, write the next member of a given series, pick members of one series from a list, and calculate the mass difference. A favourite 2 or 3 mark question.',
        ask: ['Define homologous series', 'Next member', 'Mass difference 14 u', 'General formula'], lab: 'homo'
      },
      {
        id: 'names', icon: '🏷️', name: 'Nomenclature of carbon compounds',
        idea: '<p>Carbon compounds are named in three steps. (1) Count the carbon atoms in the chain, <b>including</b> the carbon of the functional group, and choose the stem: <b>meth</b> (1), <b>eth</b> (2), <b>prop</b> (3), <b>but</b> (4), <b>pent</b> (5), <b>hex</b> (6). (2) Show the functional group as a <b>prefix</b> or a <b>suffix</b>: chloro- or bromo- before the name; -ol, -al, -one or -oic acid at the end. (3) If the suffix begins with a vowel (a, e, i, o, u), drop the final “e” of the stem name: propane becomes <b>propanone</b>, not propaneone.</p><p>For hydrocarbons, the ending shows the bond: <b>-ane</b> for single bonds only, <b>-ene</b> for a double bond and <b>-yne</b> for a triple bond. So C₃H₆ is propene and C₃H₄ is propyne. CH₃CH₂CH₂Cl is chloropropane, CH₃CH₂CH₂OH is propanol, CH₃CH₂CHO is propanal and CH₃CH₂COOH is propanoic acid.</p>',
        f: [['meth, eth, prop, but, pent, hex', '1, 2, 3, 4, 5, 6 carbon atoms'], ['Prefix: chloro-, bromo-', 'halogens: CH₃Cl chloromethane, C₂H₅Br bromoethane'], ['Suffix: -ol, -al, -one, -oic acid', 'alcohol, aldehyde, ketone, carboxylic acid'], ['-ane, -ene, -yne', 'single bonds, one double bond, one triple bond'], ['Drop the final “e”', 'before a suffix starting with a vowel: propane + one → propanone']],
        ex: [['Name: (a) CH₃–CH₂–Br (b) HCHO (c) CH₃COCH₃ (d) CH₃CH₂CH₂CH₂COOH.', '(a) <b>bromoethane</b> (2 C, halo prefix). (b) <b>methanal</b> (1 C, aldehyde). (c) <b>propanone</b> (3 C, ketone). (d) <b>pentanoic acid</b> (5 C, counting the carbon of –COOH).'], ['Draw the structure of butanone and of ethanal.', 'Butanone: 4 carbons with a C=O inside the chain: <b>CH₃–CO–CH₂–CH₃</b>. Ethanal: 2 carbons with –CHO at the end: <b>CH₃–CHO</b>.']],
        rules: [['Count the carbon in –CHO and –COOH as part of the chain.', 'CH₃COOH has two carbons: ethanoic acid, not methanoic acid.'], ['Halogens always go as a prefix.', 'The other groups in the syllabus go as suffixes.']],
        hooks: [['“Monkeys Eat Peeled Bananas”', 'Meth, Eth, Prop, But: 1, 2, 3, 4 carbons.'], ['-ol, -al, -one', 'alcohOL, aLdehyde (AL), ketONE.']],
        mist: ['Naming CH₃COOH as methanoic acid by forgetting the carbon in –COOH.', 'Writing propaneone instead of propanone.', 'Writing “chloro” as a suffix (propanechloro).'],
        board: 'Naming compounds from formulas, and drawing structures from names (propanone, butanal, hexyne, chloropropane, pentanoic acid). Often 1 mark each or part of a 3 mark question.',
        ask: ['Name from formula', 'Structure from name', 'Prefix or suffix'], lab: 'fg'
      },
      {
        id: 'react', icon: '🔥', name: 'Chemical properties: combustion, oxidation, addition, substitution',
        idea: '<p><b>Combustion</b>: carbon and its compounds burn in oxygen to give carbon dioxide, heat and light, for example CH₄ + 2O₂ → CO₂ + 2H₂O + heat and light. Saturated hydrocarbons usually burn with a clean <b>blue flame</b>; unsaturated ones give a <b>yellow flame with lots of black smoke</b> (soot). Saturated fuels also give a sooty flame if the air supply is limited, which is why a blackened vessel means the air holes of the stove are blocked. <b>Oxidation</b>: alkaline potassium permanganate (KMnO₄) or acidified potassium dichromate (K₂Cr₂O₇) are <b>oxidising agents</b> that convert alcohols to carboxylic acids, for example ethanol to ethanoic acid.</p><p><b>Addition</b>: unsaturated hydrocarbons add hydrogen in the presence of a <b>catalyst</b> such as <b>nickel or palladium</b> to give saturated ones. This <b>hydrogenation</b> turns vegetable oils (unsaturated) into vanaspati ghee. <b>Substitution</b>: saturated hydrocarbons are fairly unreactive, but in <b>sunlight</b> chlorine replaces their hydrogen atoms one by one: CH₄ + Cl₂ → CH₃Cl + HCl.</p>',
        f: [['CH₄ + 2O₂ → CO₂ + 2H₂O', 'combustion of methane, with heat and light'], ['CH₃CH₂OH → CH₃COOH', 'oxidation by alkaline KMnO₄ or acidified K₂Cr₂O₇ (heat)'], ['R₂C=CR₂ + H₂ → R₂CH–CHR₂', 'addition of hydrogen, nickel or palladium catalyst'], ['CH₄ + Cl₂ → CH₃Cl + HCl', 'substitution, in the presence of sunlight'], ['Catalyst', 'a substance that changes the rate of a reaction without itself being changed']],
        ex: [['A gas stove gives a yellow flame and blackens the vessels. What is wrong and how is it fixed?', 'The fuel is not burning completely because too little air is mixing with it. The <b>air holes are blocked</b>. Cleaning the air holes lets in enough oxygen, and the flame becomes a clean blue one.'], ['Why are vegetable oils hydrogenated, and why do doctors advise against too much of the product?', 'Hydrogenation, the <b>addition</b> of hydrogen with a nickel catalyst, turns liquid unsaturated oils into solid ghee. Animal fats and such hydrogenated fats are <b>saturated</b> and are not good for health; oils with unsaturated fatty acids are the healthier choice.']],
        rules: [['Addition needs a double or triple bond.', 'Saturated compounds cannot take part in addition; they take part in substitution.'], ['Saturated fuels burn with a blue flame.', 'Even they give a sooty flame when the air supply is limited.']],
        hooks: [['“Add to unsaturated, swap in saturated”', 'Addition for alkenes and alkynes, substitution for alkanes.'], ['Purple goes to colourless', 'Alkaline KMnO₄ loses its colour while it oxidises the alcohol, until all the ethanol is used up.']],
        mist: ['Writing substitution for hydrogenation of oils; it is addition.', 'Forgetting “sunlight” as the condition for the chlorination of methane.', 'Thinking a catalyst is used up in the reaction.'],
        board: 'Name the type of reaction from an equation, write one example of each, explain sooty and blue flames, and the role of nickel in hydrogenation. Very often a 3 or 5 mark question combined with ethanol.',
        ask: ['Type of reaction', 'Blue vs sooty flame', 'Hydrogenation of oil', 'Chlorination of methane'], lab: 'eqs'
      },
      {
        id: 'ethanol', icon: '🍶', name: 'Ethanol',
        idea: '<p><b>Ethanol</b>, C₂H₅OH, commonly called alcohol, is a liquid at room temperature and is <b>soluble in water in all proportions</b>. It is a good solvent and is used in medicines such as tincture of iodine, cough syrups and tonics. It burns with a clean flame: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O, so it is used as a fuel. Molasses from sugarcane is fermented to make ethanol, and mixed with petrol it is a cleaner fuel. Even a small amount of pure ethanol (absolute alcohol) can be lethal, and drinking alcohol harms health. Industrial ethanol is made unfit to drink by adding poisonous methanol and a blue dye: this is <b>denatured alcohol</b>. Methanol is oxidised to methanal in the liver and can cause blindness and death.</p><p>Reactions of ethanol: with <b>sodium</b> it gives sodium ethoxide and <b>hydrogen</b> gas: 2Na + 2CH₃CH₂OH → 2CH₃CH₂O⁻Na⁺ + H₂. Heated at <b>443 K with excess concentrated sulphuric acid</b>, it loses water and gives <b>ethene</b>: CH₃CH₂OH → CH₂=CH₂ + H₂O. Here concentrated sulphuric acid is a dehydrating agent. Oxidation turns ethanol into ethanoic acid.</p>',
        f: [['C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O', 'combustion of ethanol'], ['2Na + 2C₂H₅OH → 2C₂H₅ONa + H₂', 'sodium ethoxide and hydrogen gas'], ['C₂H₅OH → C₂H₄ + H₂O', 'dehydration by hot conc. H₂SO₄ at 443 K'], ['Denatured alcohol', 'ethanol with methanol and blue dye added, unfit to drink'], ['Uses', 'solvent, medicines (tincture of iodine, cough syrups), fuel mixed with petrol']],
        ex: [['How would you show that ethanol reacts with sodium? Name the gas.', 'Drop a small piece of sodium into ethanol: bubbles form. Bring a burning splinter to the gas: it burns with a <b>pop</b>. The gas is <b>hydrogen</b>; sodium ethoxide is left: 2Na + 2C₂H₅OH → 2C₂H₅ONa + H₂.'], ['What happens when ethanol is heated with excess concentrated H₂SO₄ at 443 K? Write the equation.', 'Ethanol is <b>dehydrated</b> to <b>ethene</b>: CH₃CH₂OH → CH₂=CH₂ + H₂O. Concentrated sulphuric acid removes water, so it is a dehydrating agent.']],
        rules: [['Ethanol + sodium gives hydrogen.', 'Ethanoic acid + sodium hydrogencarbonate gives carbon dioxide: a quick way to tell them apart.'], ['Hot conc. H₂SO₄ at 443 K dehydrates ethanol to ethene.', 'With ethanoic acid and a few drops of acid, ethanol forms an ester instead.']],
        hooks: [['Ethanol loses water, ethene appears', '443 K and conc. H₂SO₄: “take away H₂O”.'], ['Blue dye = do not drink', 'Denatured alcohol is coloured blue so people recognise it.']],
        mist: ['Writing oxygen or CO₂ as the gas from sodium and ethanol; it is hydrogen.', 'Calling the product of dehydration ethane; it is ethene.', 'Saying methanol is safe in small amounts; it is poisonous.'],
        board: 'Properties and uses of ethanol, its reaction with sodium and with hot concentrated sulphuric acid, harmful effects of alcohol and denatured alcohol. Commonly a 3 mark question or part of a 5 mark one.',
        ask: ['Ethanol + sodium', 'Dehydration at 443 K', 'Denatured alcohol', 'Ethanol as fuel'], lab: 'eqs'
      },
      {
        id: 'acid', icon: '🧪', name: 'Ethanoic acid',
        idea: '<p><b>Ethanoic acid</b>, CH₃COOH, commonly called <b>acetic acid</b>, is a carboxylic acid. A <b>5 to 8 percent</b> solution of it in water is <b>vinegar</b>, used as a preservative in pickles. The melting point of pure ethanoic acid is <b>290 K</b>, so it often freezes in cold weather; pure ethanoic acid is called <b>glacial acetic acid</b>. Carboxylic acids are <b>weak acids</b>: dilute ethanoic acid turns blue litmus red but has a higher pH than dilute hydrochloric acid of the same concentration.</p><p>Reactions: (1) <b>Esterification</b>: with ethanol and a few drops of concentrated sulphuric acid on warming, it forms the sweet-smelling ester <b>ethyl ethanoate</b>: CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O. Esters are used in perfumes and flavourings. Heating an ester with sodium hydroxide gives back the alcohol and the sodium salt of the acid: this is <b>saponification</b>, the reaction used to make soap. (2) With a base: NaOH + CH₃COOH → CH₃COONa + H₂O. (3) With carbonates and hydrogencarbonates it gives a salt, water and <b>carbon dioxide</b>, which turns lime water milky.</p>',
        f: [['Vinegar', '5 to 8 percent ethanoic acid in water'], ['Glacial acetic acid', 'pure ethanoic acid; melting point 290 K'], ['CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O', 'esterification, with an acid catalyst; ethyl ethanoate'], ['CH₃COOC₂H₅ + NaOH → C₂H₅OH + CH₃COONa', 'saponification'], ['CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂', 'brisk effervescence; the gas turns lime water milky'], ['2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂', 'reaction with sodium carbonate']],
        ex: [['How would you show, in the lab, that ethanoic acid is an acid and that it contains a carboxylic acid group? (CBSE practical 8)', 'Put a drop on <b>blue litmus</b>: it turns red. Add it to <b>sodium hydrogencarbonate</b>: brisk effervescence; the gas turns <b>lime water milky</b>, so it is CO₂. Also note its <b>vinegar-like smell</b> and that it <b>mixes completely with water</b>.'], ['A compound C₂H₄O₂ turns blue litmus red and gives a sweet-smelling product with ethanol. Identify it and the product.', 'C₂H₄O₂ is <b>ethanoic acid</b>, CH₃COOH (acidic, two carbons). With ethanol and an acid catalyst it forms the ester <b>ethyl ethanoate</b>, CH₃COOC₂H₅, which smells sweet.']],
        rules: [['Ethanoic acid is weak: it ionises only partly.', 'It still turns blue litmus red and reacts with carbonates.'], ['Esterification needs an acid catalyst.', 'Saponification needs a base (NaOH) and gives back the alcohol.']],
        hooks: [['“Vinegar is five to eight”', '5 to 8 percent acetic acid in water.'], ['Acid + alcohol = ester + water', 'Like acid + base = salt + water, but slow and needing a catalyst.']],
        mist: ['Calling ethanoic acid a strong acid.', 'Forgetting water as a product of esterification.', 'Writing hydrogen as the gas from ethanoic acid and sodium hydrogencarbonate; it is CO₂.'],
        board: 'The properties of ethanoic acid (CBSE practical 8: odour, solubility, litmus, reaction with sodium hydrogencarbonate), esterification and saponification with equations, glacial acetic acid, and how to tell ethanol from ethanoic acid. Practical-based MCQs appear every year.',
        ask: ['Practical 8 observations', 'Esterification', 'Saponification', 'Ethanol vs ethanoic acid'], lab: 'acetic', pr: [8]
      },
      {
        id: 'soap', icon: '🧼', name: 'Soaps and detergents',
        idea: '<p>A <b>soap</b> is the sodium or potassium salt of a long-chain carboxylic acid. Each soap molecule has two ends with different properties: an <b>ionic end</b> that is <b>hydrophilic</b> (attracted to water) and a long <b>hydrocarbon chain</b> that is <b>hydrophobic</b> (attracted to oil). In water, soap molecules arrange themselves in clusters called <b>micelles</b>: the hydrocarbon tails point inward and trap the oily dirt in the centre, while the ionic ends face the water outside. The micelles stay apart because their charged surfaces repel each other, and rinsing washes the dirt away.</p><p><b>Hard water</b> contains calcium and magnesium salts. These react with soap to form an insoluble, curdy white precipitate called <b>scum</b>, so a lot of soap is wasted and little lather forms. <b>Detergents</b> are generally sodium salts of sulphonic acids or ammonium salts with chloride or bromide ions; they also have a long hydrocarbon chain, but their charged ends <b>do not form insoluble precipitates</b> with calcium and magnesium ions. So detergents work well in hard water and are used in shampoos and washing powders.</p>',
        fig: FIG_MIC,
        cap: 'A soap micelle: the hydrocarbon tails dip into the oily dirt and the ionic heads face the water, so the dirt can be rinsed away.',
        f: [['Soap', 'sodium or potassium salt of a long-chain carboxylic acid'], ['Hydrophilic end', 'the ionic (charged) end, which faces water'], ['Hydrophobic end', 'the long hydrocarbon chain, which dissolves in oil'], ['Micelle', 'cluster of soap molecules with tails inside around the oil and ionic ends outside'], ['Scum', 'insoluble precipitate of soap with calcium and magnesium ions of hard water'], ['Detergent', 'works in hard water because its charged ends form no insoluble precipitate']],
        ex: [['Describe how you would compare the cleaning capacity of a soap in soft and hard water. (CBSE practical 9)', 'Take <b>equal volumes</b> (say 10 mL) of distilled water and of hard water in two test tubes. Add the <b>same number of drops</b> of the same soap solution to each and shake both for the <b>same time</b>. Measure the height of the foam. Distilled (soft) water gives a <b>tall lather</b>; hard water gives <b>little lather and a white scum</b>. So soap cleans better in soft water.'], ['Why does a micelle form? Why do micelles not come together to form a precipitate?', 'The hydrocarbon tail avoids water and the ionic end is attracted to it, so the molecules arrange with tails inward and ionic ends outward: a <b>micelle</b>. The ionic surfaces of different micelles <b>repel</b> each other, so they stay spread out in the water.']],
        rules: [['Tails in, heads out.', 'In a micelle the hydrocarbon tails face the oil, never the water.'], ['Soap fails in hard water; detergent does not.', 'Both have a long hydrocarbon chain and clean by forming micelles; only their charged ends differ.']],
        hooks: [['Hydro-PHILIC loves water', 'Philic means loving; phobic means fearing.'], ['Hard water, hard to lather', 'Calcium and magnesium salts eat up the soap as scum.']],
        mist: ['Drawing a micelle with the tails pointing outward into water.', 'Saying hard water contains sodium salts; it contains calcium and magnesium salts.', 'Using unequal amounts of water or soap in the practical; only the type of water should change.'],
        board: 'The cleaning action of soap with a micelle diagram (a 3 or 5 mark favourite), why soap does not work well in hard water, the difference between soaps and detergents, and observation-based questions on CBSE practical 9.',
        ask: ['Micelle diagram', 'Soap and hard water', 'Soap vs detergent', 'Practical 9 observations'], lab: 'soap', pr: [9]
      }
    ],
    sheet: [
      { h: 'Homologous series: the first members', head: ['n', 'Alkane CₙH₂ₙ₊₂', 'Alkene CₙH₂ₙ', 'Alkyne CₙH₂ₙ₋₂'], rows: [['1', 'methane CH₄, 16 u', 'none', 'none'], ['2', 'ethane C₂H₆, 30 u', 'ethene C₂H₄, 28 u', 'ethyne C₂H₂, 26 u'], ['3', 'propane C₃H₈, 44 u', 'propene C₃H₆, 42 u', 'propyne C₃H₄, 40 u'], ['4', 'butane C₄H₁₀, 58 u', 'butene C₄H₈, 56 u', 'butyne C₄H₆, 54 u'], ['5', 'pentane C₅H₁₂, 72 u', 'pentene C₅H₁₀, 70 u', 'pentyne C₅H₈, 68 u'], ['6', 'hexane C₆H₁₄, 86 u', 'hexene C₆H₁₂, 84 u', 'hexyne C₆H₁₀, 82 u']], note: 'Masses use C = 12 u and H = 1 u. Each step down a column adds CH₂ = 14 u.' },
      { h: 'Functional groups and names', head: ['Group', 'Formula', 'Prefix or suffix', 'Example'], rows: [['Halo', '–Cl, –Br', 'chloro-, bromo-', 'CH₃CH₂CH₂Cl chloropropane'], ['Alcohol', '–OH', '-ol', 'CH₃CH₂CH₂OH propanol'], ['Aldehyde', '–CHO', '-al', 'CH₃CH₂CHO propanal'], ['Ketone', '>C=O', '-one', 'CH₃COCH₃ propanone'], ['Carboxylic acid', '–COOH', '-oic acid', 'CH₃CH₂COOH propanoic acid'], ['Double bond', 'C=C', '-ene', 'CH₃CH=CH₂ propene'], ['Triple bond', 'C≡C', '-yne', 'CH₃C≡CH propyne']] },
      { h: 'Reactions to write', head: ['Reaction', 'Equation', 'Condition'], rows: [['Combustion', 'CH₄ + 2O₂ → CO₂ + 2H₂O', 'heat and light given out'], ['Oxidation', 'CH₃CH₂OH → CH₃COOH', 'alkaline KMnO₄ or acidified K₂Cr₂O₇, heat'], ['Addition', 'C₂H₄ + H₂ → C₂H₆', 'nickel or palladium catalyst'], ['Substitution', 'CH₄ + Cl₂ → CH₃Cl + HCl', 'sunlight'], ['Ethanol + sodium', '2Na + 2C₂H₅OH → 2C₂H₅ONa + H₂', 'room temperature'], ['Dehydration', 'C₂H₅OH → C₂H₄ + H₂O', 'excess conc. H₂SO₄, 443 K'], ['Esterification', 'CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O', 'few drops conc. H₂SO₄, warm'], ['Saponification', 'CH₃COOC₂H₅ + NaOH → C₂H₅OH + CH₃COONa', 'heat with base'], ['With NaHCO₃', 'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂', 'room temperature']] },
      { h: 'Ethanol and ethanoic acid compared', head: ['Test', 'Ethanol', 'Ethanoic acid'], rows: [['Smell', 'pleasant, spirit-like', 'sharp, vinegar-like'], ['Blue litmus', 'no change', 'turns red'], ['Sodium hydrogencarbonate', 'no reaction', 'brisk effervescence of CO₂'], ['Sodium metal', 'hydrogen gas', 'hydrogen gas'], ['In cold weather', 'stays liquid', 'pure acid may freeze (melting point 290 K)']], note: 'The NaHCO₃ test is the quickest way to tell them apart.' }
    ],
    labs: [
      {
        id: 'homo', icon: '🧮', title: 'Homologous series calculator', desc: 'Formulas, hydrogen counts, molecular masses and bond counts for alkanes, alkenes and alkynes, with new numbers every time.', type: 'calc',
        gens: [
          { name: 'Molecular mass', gen: function (R) {
            var fam = R.pick(['alkane', 'alkene', 'alkyne']), n = R.int(fam === 'alkane' ? 1 : 2, 8), h = fam === 'alkane' ? 2 * n + 2 : fam === 'alkene' ? 2 * n : 2 * n - 2,
              stem = ['meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct'][n - 1], nm = stem + (fam === 'alkane' ? 'ane' : fam === 'alkene' ? 'ene' : 'yne'),
              gf = fam === 'alkane' ? 'CₙH₂ₙ₊₂' : fam === 'alkene' ? 'CₙH₂ₙ' : 'CₙH₂ₙ₋₂', fm = 'C' + (n > 1 ? sub(n) : '') + 'H' + sub(h), m = 12 * n + h;
            return { q: 'Find the molecular mass of <b>' + nm + '</b>, the ' + fam + ' with <b>' + n + '</b> carbon atom' + (n > 1 ? 's' : '') + ' (C = 12 u, H = 1 u).', ans: m, unit: 'u', steps: 'General formula ' + gf + ', so the formula is ' + fm + '. Mass = 12 × ' + n + ' + 1 × ' + h + ' = ' + 12 * n + ' + ' + h + ' = <b>' + m + ' u</b>.' }; } },
          { name: 'Hydrogen atoms', gen: function (R) {
            var fam = R.pick(['alkane', 'alkene', 'alkyne']), n = R.int(2, 10), h = fam === 'alkane' ? 2 * n + 2 : fam === 'alkene' ? 2 * n : 2 * n - 2,
              rule = fam === 'alkane' ? '2n + 2 = 2 × ' + n + ' + 2' : fam === 'alkene' ? '2n = 2 × ' + n : '2n − 2 = 2 × ' + n + ' − 2';
            return { q: 'How many hydrogen atoms are there in an <b>' + fam + '</b> with <b>' + n + '</b> carbon atoms?', ans: h, unit: 'H atoms', steps: 'For an ' + fam + ', H = ' + rule + ' = <b>' + h + '</b>. Formula: C' + sub(n) + 'H' + sub(h) + '.' }; } },
          { name: 'Next members', gen: function (R) {
            var n = R.int(1, 5), k = R.int(1, 3), nm = ['methane', 'ethane', 'propane', 'butane', 'pentane'][n - 1], m = 14 * n + 2;
            return { q: 'The molecular mass of <b>' + nm + '</b> is ' + m + ' u. What is the molecular mass of the alkane with <b>' + k + '</b> more carbon atom' + (k > 1 ? 's' : '') + '?', ans: m + 14 * k, unit: 'u', steps: 'Each extra carbon adds one CH₂ unit = 14 u. Mass = ' + m + ' + ' + k + ' × 14 = ' + m + ' + ' + 14 * k + ' = <b>' + (m + 14 * k) + ' u</b>.' }; } },
          { name: 'Carbon atoms from mass', gen: function (R) {
            var n = R.int(1, 10), m = 14 * n + 2;
            return { q: 'An alkane has a molecular mass of <b>' + m + ' u</b>. How many carbon atoms does it have?', ans: n, unit: 'C atoms', steps: 'For CₙH₂ₙ₊₂ the mass is 12n + 2n + 2 = 14n + 2. So 14n + 2 = ' + m + ', 14n = ' + (m - 2) + ', n = <b>' + n + '</b>. Formula: C' + (n > 1 ? sub(n) : '') + 'H' + sub(2 * n + 2) + '.' }; } },
          { name: 'Covalent bonds in an alkane', gen: function (R) {
            var n = R.int(1, 8), nm = ['methane', 'ethane', 'propane', 'butane', 'pentane', 'hexane', 'heptane', 'octane'][n - 1];
            return { q: 'How many covalent bonds are there in a molecule of <b>' + nm + '</b>, C' + (n > 1 ? sub(n) : '') + 'H' + sub(2 * n + 2) + '?', ans: 3 * n + 1, unit: 'bonds', steps: 'C–C bonds: n − 1 = ' + (n - 1) + '. C–H bonds: 2n + 2 = ' + (2 * n + 2) + '. Total = ' + (n - 1) + ' + ' + (2 * n + 2) + ' = <b>' + (3 * n + 1) + '</b> (always 3n + 1).' }; } }
        ]
      },
      {
        id: 'fg', icon: '🧷', title: 'Functional group sorter', desc: 'Put each compound in its functional group family. The reason appears at once.', type: 'sort',
        cats: ['Halo (–Cl, –Br)', 'Alcohol (–OH)', 'Aldehyde (–CHO)', 'Ketone (>C=O)', 'Carboxylic acid (–COOH)'],
        items: [
          ['CH₃Cl, chloromethane', 0, 'One hydrogen of methane is replaced by chlorine: a halo compound, named with the prefix chloro-.'],
          ['CH₃CH₂Br, bromoethane', 0, 'A bromine atom on a two-carbon chain: halo group, prefix bromo-.'],
          ['CH₃CH₂OH, ethanol', 1, 'The –OH group makes it an alcohol; suffix -ol.'],
          ['CH₃CH₂CH₂OH, propanol', 1, 'Three carbons and an –OH group: propanol, an alcohol.'],
          ['HCHO, methanal', 2, 'The –CHO group on a single carbon: the simplest aldehyde (formaldehyde).'],
          ['CH₃CH₂CHO, propanal', 2, '–CHO at the end of a three-carbon chain: an aldehyde, suffix -al.'],
          ['CH₃COCH₃, propanone', 3, 'The C=O is between two carbon atoms: a ketone (acetone), suffix -one.'],
          ['CH₃COCH₂CH₃, butanone', 3, 'Four carbons with the C=O inside the chain: a ketone.'],
          ['CH₃COOH, ethanoic acid', 4, 'The –COOH group: a carboxylic acid; it is the acid in vinegar.'],
          ['HCOOH, methanoic acid', 4, 'One carbon with a –COOH group: the simplest carboxylic acid.']
        ]
      },
      {
        id: 'satur', icon: '⛓️', title: 'Saturated or unsaturated?', desc: 'Sort hydrocarbons and fats by their bonds. Use the general formulas to decide.', type: 'sort',
        cats: ['Saturated (single bonds only)', 'Unsaturated (double or triple bond)'],
        items: [
          ['CH₄, methane', 0, 'CₙH₂ₙ₊₂ with n = 1: an alkane with only C–H single bonds.'],
          ['C₃H₈, propane', 0, 'CₙH₂ₙ₊₂ with n = 3: an alkane, so only single bonds.'],
          ['C₂H₄, ethene', 1, 'CₙH₂ₙ with n = 2: an alkene with a C=C double bond.'],
          ['C₂H₂, ethyne', 1, 'CₙH₂ₙ₋₂ with n = 2: an alkyne with a C≡C triple bond.'],
          ['C₃H₆, propene', 1, 'CₙH₂ₙ with n = 3: has one double bond.'],
          ['C₆H₁₂, cyclohexane', 0, 'A ring of six carbons joined by single bonds: saturated even though it is not a chain.'],
          ['C₆H₆, benzene', 1, 'A ring with alternate single and double bonds: unsaturated.'],
          ['Animal fats and ghee', 0, 'They contain saturated fatty acids, which are said to be harmful for health.'],
          ['Vegetable oils', 1, 'They have long unsaturated carbon chains; hydrogenation with a nickel catalyst saturates them.']
        ]
      },
      {
        id: 'eqs', icon: '⚖️', title: 'Balance the carbon reactions', desc: 'Combustion, ethanol and ethanoic acid reactions. Find the smallest whole-number coefficients.', type: 'balance',
        eqs: [
          { s: [['CH₄', { C: 1, H: 4 }], ['O₂', { O: 2 }]], p: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 2, 1, 2], note: 'Combustion of methane, the main gas in CNG and biogas.' },
          { s: [['C₂H₆', { C: 2, H: 6 }], ['O₂', { O: 2 }]], p: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [2, 7, 4, 6], note: 'Combustion of ethane: double everything to avoid 3½ O₂.' },
          { s: [['C₂H₅OH', { C: 2, H: 6, O: 1 }], ['O₂', { O: 2 }]], p: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 3, 2, 3], note: 'Ethanol burns with a clean flame, so it is used as a fuel.' },
          { s: [['C₂H₄', { C: 2, H: 4 }], ['O₂', { O: 2 }]], p: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 3, 2, 2], note: 'Combustion of ethene; in air an unsaturated hydrocarbon gives a sooty flame.' },
          { s: [['C₂H₂', { C: 2, H: 2 }], ['O₂', { O: 2 }]], p: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [2, 5, 4, 2], note: 'Ethyne burnt in oxygen gives a very hot flame, used for welding.' },
          { s: [['Na', { Na: 1 }], ['C₂H₅OH', { C: 2, H: 6, O: 1 }]], p: [['C₂H₅ONa', { C: 2, H: 5, O: 1, Na: 1 }], ['H₂', { H: 2 }]], ans: [2, 2, 2, 1], note: 'Sodium ethoxide and hydrogen gas.' },
          { s: [['CH₃COOH', { C: 2, H: 4, O: 2 }], ['Na₂CO₃', { Na: 2, C: 1, O: 3 }]], p: [['CH₃COONa', { C: 2, H: 3, O: 2, Na: 1 }], ['H₂O', { H: 2, O: 1 }], ['CO₂', { C: 1, O: 2 }]], ans: [2, 1, 2, 1, 1], note: 'Ethanoic acid with sodium carbonate: sodium ethanoate, water and carbon dioxide.' },
          { s: [['CH₄', { C: 1, H: 4 }], ['Cl₂', { Cl: 2 }]], p: [['CH₃Cl', { C: 1, H: 3, Cl: 1 }], ['HCl', { H: 1, Cl: 1 }]], ans: [1, 1, 1, 1], note: 'Substitution in sunlight: one hydrogen is replaced by chlorine.' }
        ]
      },
      {
        id: 'acetic', icon: '🧪', title: 'Practical 8: properties of ethanoic acid', desc: 'The CBSE practical on odour, solubility, litmus and the reaction with sodium hydrogencarbonate. Tap the steps in order.', type: 'order',
        items: [
          'Take about 2 mL of dilute ethanoic acid in a clean test tube.',
          'Waft the vapour gently towards your nose with your hand: it smells sharp, like vinegar.',
          'Add about 2 mL of water and shake: the acid mixes completely, giving a clear solution, so it is soluble in water.',
          'Put a drop on blue litmus paper: it turns red. Red litmus stays red, so the solution is acidic.',
          'Add a pinch of sodium hydrogencarbonate to fresh ethanoic acid in another test tube: brisk effervescence is seen.',
          'Pass the gas through lime water: it turns milky, so the gas is carbon dioxide.',
          'Write the result: CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂.'
        ],
        done: 'That is CBSE practical 8. For the viva: never smell an acid directly, it is a weak acid, and the effervescence with NaHCO₃ is the test for a carboxylic acid.'
      },
      {
        id: 'soap', icon: '🫧', title: 'Practical 9: soap in soft and hard water', desc: 'Compare the cleaning capacity of a soap in soft and hard water. Tap the steps in order.', type: 'order',
        items: [
          'Label two test tubes A and B and keep a soap solution and a ruler ready.',
          'Pour 10 mL of distilled (soft) water into A and 10 mL of hard water (water with a calcium or magnesium salt dissolved in it) into B.',
          'Add the same number of drops of the same soap solution to each test tube.',
          'Close each tube with your thumb and shake both the same number of times.',
          'Measure the height of the foam (lather) in each tube with the ruler.',
          'Observe: A has a tall lather; B has very little lather and a white, curdy scum.',
          'Conclude: soap cleans better in soft water, because calcium and magnesium ions in hard water form insoluble scum with soap.'
        ],
        done: 'That is CBSE practical 9. The key to a fair test: same volume of water, same soap, same number of drops and same shaking. Only the type of water changes.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'The electronic configuration of carbon is', o: ['2, 6', '2, 4', '2, 8, 4', '2, 2'], a: 1, why: 'Carbon has atomic number 6: two electrons in the first shell and four in the second, 2, 4. So it has four valence electrons.', topic: 'bonding' },
      { t: 'MCQ', q: 'Which molecule contains a triple bond?', o: ['O₂', 'H₂', 'CH₄', 'N₂'], a: 3, why: 'Each nitrogen atom (2, 5) shares three electrons, so N₂ has three shared pairs: N≡N. O₂ has a double bond; H₂ and CH₄ have single bonds.', topic: 'bonding' },
      { t: 'MCQ', q: 'Carbon compounds are generally poor conductors of electricity because', o: ['they are held together by covalent bonds and have no ions', 'they have very high melting points', 'they contain metal atoms', 'they are always gases'], a: 0, why: 'Electricity needs charged particles that can move. Covalent compounds are made of neutral molecules with no ions, so they are poor conductors.', topic: 'bonding' },
      { t: 'MCQ', q: 'The property of carbon atoms to link with other carbon atoms to form long chains is called', o: ['tetravalency', 'isomerism', 'catenation', 'hydrogenation'], a: 2, why: 'Catenation is self-linking of carbon into chains, branches and rings. Tetravalency means forming four bonds.', topic: 'versatile' },
      { t: 'MCQ', q: 'Which of these is an unsaturated hydrocarbon?', o: ['C₃H₈', 'C₂H₆', 'CH₄', 'C₃H₆'], a: 3, why: 'C₃H₆ fits CₙH₂ₙ (propene), which has a double bond. The others fit CₙH₂ₙ₊₂ and are alkanes with single bonds only.', topic: 'versatile' },
      { t: 'MCQ', q: 'Butane and isobutane both have the formula C₄H₁₀ but different structures. They are', o: ['structural isomers', 'members of different homologous series', 'isotopes', 'unsaturated compounds'], a: 0, why: 'Compounds with the same molecular formula but different structures are structural isomers. Both are saturated alkanes.', topic: 'versatile' },
      { t: 'MCQ', q: 'The molecular formula of benzene is', o: ['C₆H₁₂', 'C₆H₆', 'C₆H₁₄', 'C₆H₁₀'], a: 1, why: 'Benzene is a six-carbon ring with alternate single and double bonds and one hydrogen on each carbon: C₆H₆. C₆H₁₂ is cyclohexane.', topic: 'versatile' },
      { t: 'MCQ', q: 'The functional group present in propanal is', o: ['–OH', '>C=O inside the chain', '–COOH', '–CHO'], a: 3, why: 'The suffix -al stands for an aldehyde, –CHO, at the end of the chain. Propanal is CH₃CH₂CHO.', topic: 'fg' },
      { t: 'MCQ', q: 'Which of these compounds is a ketone?', o: ['CH₃CHO', 'CH₃COCH₃', 'CH₃COOH', 'CH₃CH₂OH'], a: 1, why: 'In CH₃COCH₃ (propanone) the C=O group is joined to two carbon atoms: a ketone. CH₃CHO is an aldehyde, CH₃COOH an acid and CH₃CH₂OH an alcohol.', topic: 'fg' },
      { t: 'MCQ', q: 'Which pair belongs to the same homologous series?', o: ['CH₄ and C₂H₄', 'C₂H₄ and C₂H₂', 'C₂H₆ and C₃H₈', 'CH₃OH and CH₃COOH'], a: 2, why: 'C₂H₆ and C₃H₈ are both alkanes (CₙH₂ₙ₊₂) and differ by CH₂. The other pairs have different general formulas or different functional groups.', topic: 'homo' },
      { t: 'MCQ', q: 'Two successive members of a homologous series differ in molecular mass by', o: ['12 u', '16 u', '14 u', '28 u'], a: 2, why: 'They differ by one CH₂ unit: 12 + 2 × 1 = 14 u.', topic: 'homo' },
      { t: 'MCQ', q: 'The molecular formula of the alkyne with four carbon atoms is', o: ['C₄H₁₀', 'C₄H₈', 'C₄H₄', 'C₄H₆'], a: 3, why: 'Alkynes follow CₙH₂ₙ₋₂. For n = 4: 2 × 4 − 2 = 6 hydrogen atoms, so C₄H₆ (butyne).', topic: 'homo' },
      { t: 'MCQ', q: 'The IUPAC name of CH₃CH₂CH₂OH is', o: ['propanol', 'propanal', 'propanone', 'propanoic acid'], a: 0, why: 'Three carbons give the stem prop-, and the –OH group gives the suffix -ol: propanol.', topic: 'names' },
      { t: 'MCQ', q: 'The IUPAC name of HCHO is', o: ['methanol', 'ethanal', 'methanal', 'methanoic acid'], a: 2, why: 'HCHO has one carbon (meth-) and is an aldehyde (-al): methanal, also called formaldehyde.', topic: 'names' },
      { t: 'MCQ', q: 'The correct name of CH₃–CH₂–Br is', o: ['bromomethane', 'bromoethane', 'ethanebromo', 'bromoethene'], a: 1, why: 'There are two carbons joined by a single bond (ethane), and halogens are written as a prefix: bromoethane.', topic: 'names' },
      { t: 'MCQ', q: 'Conversion of vegetable oil into vanaspati ghee using hydrogen and a nickel catalyst is', o: ['a substitution reaction', 'an oxidation reaction', 'an addition reaction', 'a combustion reaction'], a: 2, why: 'Hydrogen adds across the C=C double bonds of the unsaturated oil, making it saturated. This is addition (hydrogenation).', topic: 'react' },
      { t: 'MCQ', q: 'Methane reacts with chlorine in sunlight to give chloromethane and hydrogen chloride. This is', o: ['an addition reaction', 'a substitution reaction', 'an oxidation reaction', 'a neutralisation reaction'], a: 1, why: 'A chlorine atom takes the place of a hydrogen atom in methane: CH₄ + Cl₂ → CH₃Cl + HCl. That is substitution.', topic: 'react' },
      { t: 'MCQ', q: 'Alkaline potassium permanganate converts ethanol into ethanoic acid. Here potassium permanganate acts as', o: ['a catalyst', 'a dehydrating agent', 'a reducing agent', 'an oxidising agent'], a: 3, why: 'It adds oxygen to ethanol, turning it into ethanoic acid. A substance that does this is an oxidising agent.', topic: 'react' },
      { t: 'MCQ', q: 'When a small piece of sodium is dropped into ethanol, the gas given off is', o: ['hydrogen', 'oxygen', 'carbon dioxide', 'ethene'], a: 0, why: '2Na + 2C₂H₅OH → 2C₂H₅ONa + H₂. The gas burns with a pop, the test for hydrogen.', topic: 'ethanol' },
      { t: 'MCQ', q: 'Ethanol heated with excess concentrated sulphuric acid at 443 K gives', o: ['ethane', 'ethene', 'ethyl ethanoate', 'ethanoic acid'], a: 1, why: 'Hot concentrated H₂SO₄ removes water from ethanol: CH₃CH₂OH → CH₂=CH₂ + H₂O. The product is ethene.', topic: 'ethanol' },
      { t: 'MCQ', q: 'Vinegar is a solution of ethanoic acid in water of about', o: ['50 to 60 percent', '0.5 to 0.8 percent', '5 to 8 percent', '95 percent'], a: 2, why: 'NCERT gives vinegar as a 5 to 8 percent solution of acetic (ethanoic) acid in water.', topic: 'acid' },
      { t: 'MCQ', q: 'In a soap micelle, the hydrocarbon tails of the soap molecules', o: ['point outward into the water', 'react with calcium ions', 'dissolve in water', 'point inward, towards the oily dirt'], a: 3, why: 'The hydrocarbon tail is hydrophobic and dissolves in oil, so the tails point into the centre where the oily dirt is; the ionic heads face the water.', topic: 'soap' },
      { t: 'MCQ', q: 'Soap forms scum with hard water because hard water contains', o: ['sodium and potassium salts', 'calcium and magnesium salts', 'dissolved oxygen', 'only chloride ions'], a: 1, why: 'Calcium and magnesium ions react with soap to form an insoluble precipitate called scum, so less lather forms.', topic: 'soap' },
      { t: 'AR', as: 'Carbon forms covalent compounds.', re: 'Carbon can neither easily gain four electrons nor easily lose four electrons.', a: 0, why: 'Both are true and R explains A: gaining or losing four electrons is too difficult, so carbon shares its electrons, forming covalent bonds.', topic: 'bonding' },
      { t: 'AR', as: 'Vegetable oils are hydrogenated using a nickel catalyst.', re: 'Vegetable oils are saturated compounds.', a: 2, why: 'A is true, but R is false: vegetable oils have unsaturated carbon chains. That is why hydrogen can be added to them.', topic: 'react' },
      { t: 'AR', as: 'Esters are used in perfumes and as flavouring agents.', re: 'Esters are formed by the reaction of a carboxylic acid with an alcohol.', a: 1, why: 'Both statements are true, but R only tells how esters are made. They are used in perfumes because they have a sweet smell.', topic: 'acid' },
      { t: 'AR', as: 'Ethanoic acid is a strong acid like hydrochloric acid.', re: 'Dilute ethanoic acid turns blue litmus red.', a: 3, why: 'A is false: ethanoic acid is a weak acid and has a higher pH than dilute HCl of the same concentration. R is true: it is still acidic and turns blue litmus red.', topic: 'acid' },
      { t: 'AR', as: 'Detergents can be used for washing even in hard water.', re: 'The charged ends of detergent molecules do not form insoluble precipitates with calcium and magnesium ions.', a: 0, why: 'Both are true and R explains A: since no scum forms, detergents keep working in hard water.', topic: 'soap' },
      { t: 'AR', as: 'Ethanol and propanol show similar chemical properties.', re: 'Ethanol and propanol have the same molecular mass.', a: 2, why: 'A is true because both have the –OH functional group. R is false: propanol is 14 u heavier, since it has one more CH₂ unit.', topic: 'homo' },
      { t: 'CASE', passage: 'A student was given a colourless liquid X with the formula C₂H₄O₂. It smelled like vinegar and mixed completely with water. When a pinch of sodium hydrogencarbonate was added, there was brisk effervescence.', q: 'What is X, and what does the gas do to lime water?', o: ['Ethanol; turns lime water milky', 'Ethanoic acid; turns lime water milky', 'Ethanoic acid; no change in lime water', 'Methanoic acid; burns with a pop'], a: 1, why: 'A vinegar smell and effervescence with NaHCO₃ show a carboxylic acid with two carbons: ethanoic acid. The gas is CO₂, which turns lime water milky.', topic: 'acid' },
      { t: 'CASE', passage: 'A student took 10 mL of distilled water in test tube A and 10 mL of water from a hand pump in test tube B. Five drops of the same soap solution were added to each, and both were shaken ten times. Tube A had 4 cm of lather. Tube B had less than 1 cm of lather and a white curdy solid.', q: 'What can the student conclude?', o: ['The hand pump water is hard: its calcium and magnesium salts formed scum with the soap', 'The hand pump water is soft and needs less soap', 'The soap is a detergent', 'Distilled water contains calcium salts'], a: 0, why: 'Little lather and a curdy white scum are the signs of hard water. Calcium and magnesium ions react with soap to form insoluble scum, so soap cleans better in soft water.', topic: 'soap' },
      { t: 'CASE', passage: 'Asha noticed that the bottom of the cooking vessels on her gas stove was turning black and the flame had become yellow. After the air holes of the burner were cleaned, the flame turned blue and the vessels stayed clean.', q: 'Why was the flame yellow and sooty before cleaning?', o: ['The gas had turned into an unsaturated compound', 'Too much oxygen was reaching the flame', 'Too little air was mixing with the gas, so the fuel burnt incompletely', 'The vessel was made of a different metal'], a: 2, why: 'With the air holes blocked, the fuel does not get enough oxygen and burns incompletely, giving unburnt carbon (soot) and a yellow flame. With enough air, a saturated fuel burns with a clean blue flame.', topic: 'react' },
      { t: 'CASE', passage: 'The first three members of a homologous series are CH₃OH, C₂H₅OH and C₃H₇OH.', q: 'What is the formula and name of the fourth member, and its molecular mass? (C = 12 u, H = 1 u, O = 16 u)', o: ['C₄H₁₀OH, butanol, 75 u', 'C₄H₉OH, butanol, 74 u', 'C₄H₉OH, butanal, 72 u', 'C₄H₈OH, butanol, 73 u'], a: 1, why: 'Add one CH₂ to C₃H₇OH: C₄H₉OH. Four carbons and –OH: butanol. Mass = 4 × 12 + 10 × 1 + 16 = 74 u, which is 14 u more than propanol (60 u).', topic: 'homo' }
    ],
    cards: [
      ['Electronic configuration of carbon', '2, 4: four valence electrons'], ['Covalent bond', 'a bond formed by sharing a pair of electrons'], ['Catenation', 'carbon bonding with carbon to form chains, branches and rings'],
      ['General formulas', 'alkane CₙH₂ₙ₊₂, alkene CₙH₂ₙ, alkyne CₙH₂ₙ₋₂'], ['Homologous series', 'same functional group, successive members differ by CH₂ (14 u)'], ['Structural isomers of C₄H₁₀', 'butane and isobutane'],
      ['Five functional groups', 'halo –Cl/–Br, alcohol –OH, aldehyde –CHO, ketone >C=O, carboxylic acid –COOH'], ['Name of CH₃COCH₃', 'propanone'], ['Blue flame vs sooty flame', 'saturated burns clean and blue; unsaturated gives a yellow sooty flame'],
      ['Hydrogenation catalyst', 'nickel or palladium'], ['Condition for CH₄ + Cl₂', 'sunlight (substitution)'], ['Ethanol + sodium', 'sodium ethoxide and hydrogen gas'],
      ['Ethanol → ethene', 'excess conc. H₂SO₄ at 443 K (dehydration)'], ['Glacial acetic acid', 'pure ethanoic acid; melting point 290 K'], ['Esterification product of ethanol and ethanoic acid', 'ethyl ethanoate, CH₃COOC₂H₅'], ['Why soap fails in hard water', 'calcium and magnesium ions form insoluble scum']
    ],
    exam: {
      intro: 'This chapter is in Unit I, Chemical Substances: Nature and Behaviour, which carries 25 of the 80 theory marks and is shared by Chapters 1 to 4. Carbon compounds usually bring a long answer (often the micelle or the reactions of ethanol and ethanoic acid), naming and structure questions, and MCQs or assertion-reason questions based on practicals 8 and 9.',
      steps: ['For every reaction, write the balanced equation with the condition above the arrow (sunlight, Ni catalyst, 443 K, conc. H₂SO₄).', 'For naming, count the carbons first, including the carbon of –CHO or –COOH, then add the prefix or suffix.', 'Draw structures with every carbon showing four bonds; count them before you move on.', 'In “difference” questions (soap vs detergent, ethanol vs ethanoic acid, saturated vs unsaturated) write at least three points in a table.', 'For a practical question, give the observation and the inference: “brisk effervescence; CO₂ evolved; turns lime water milky”.', 'Draw the micelle clearly with labels: hydrocarbon tail, ionic head, oily dirt, water.'],
      present: ['Write formulas with clear subscripts (C₂H₅OH), and draw the full structure when the question asks for a structure.', 'Use a pencil and labels for micelle and structure diagrams.', 'Box the name or the final equation.', 'Write conditions over the arrow, not after the equation.'],
      traps: ['CH₃COOH is ethanoic acid (two carbons), not methanoic acid.', 'Propanone, not propaneone: drop the “e” before a vowel suffix.', 'Hydrogenation of oils is addition, not substitution.', 'Ethanoic acid is a weak acid.', 'In a micelle the tails point inward, towards the oil.', 'Alkenes and alkynes start at two carbons.'],
      plan: [['Day 1', 'Covalent bonding, dot structures, versatility, saturated and unsaturated compounds; the saturated or unsaturated sorter.'], ['Day 2', 'Functional groups, homologous series and naming; the functional group sorter and all five homologous series generators.'], ['Day 3', 'The four types of reaction, ethanol and ethanoic acid with equations; the balancing lab and practical 8.'], ['Day 4', 'Soaps and detergents with the micelle diagram and practical 9, then all practice questions and the memory cards.']]
    }
  };
})();
