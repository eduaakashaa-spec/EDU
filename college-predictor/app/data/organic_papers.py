"""Organic chemistry in the official CBSE Class 12 Chemistry (043) sample question papers, tagged question by question by EduAakashaA.
Source: cbseacademic.nic.in sample papers (SQP) and marking schemes, saved under Documents/CBSE12_Official_Extraction.
2021-22 is the Term 2 paper (35 marks; haloalkanes, alcohols and biomolecules were in Term 1). The 2025-26 SQP was only available in
Hindi locally and CBSE says the 2024-25 scheme continues, so it is not tagged here.
Each row: (paper, question, chapter, marks, format, what it asked). A question that mixes chapters is split by its marks.
Chapters: halo, alc, carb, ami, bio. Formats: MCQ, AR (assertion-reason), SA (short answer), CASE, LA (long answer).
JEE Main figures are not here: they are read from app/data/jee_syllabus_2026.json (19 shifts of JEE Main 2026)."""

PAPERS = [
    {'id': '2021-22', 'label': '2021-22 (Term 2)', 'max': 35, 'full': False,
     'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2021_22/Chemistry-SQP_Term2.pdf'},
    {'id': '2022-23', 'label': '2022-23', 'max': 70, 'full': True, 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2022_23/Chemistry-SQP.pdf'},
    {'id': '2023-24', 'label': '2023-24', 'max': 70, 'full': True, 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2023_24/Chemistry-SQP.pdf'},
    {'id': '2024-25', 'label': '2024-25', 'max': 70, 'full': True, 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2024_25/Chemistry-SQP.pdf'},
]

CHAPTERS = [  # id, name, CBSE unit weightage
    ('halo', 'Haloalkanes & Haloarenes', 6), ('alc', 'Alcohols, Phenols & Ethers', 6), ('carb', 'Aldehydes, Ketones & Carboxylic Acids', 8),
    ('ami', 'Amines', 6), ('bio', 'Biomolecules', 7),
]

Q = [
    # ---- 2021-22 Term 2 (35 marks)
    ('2021-22', 1, 'carb', 2, 'SA', 'Order of pKa, reactivity towards NH₂OH and boiling points (any two)'),
    ('2021-22', 3, 'carb', 2, 'SA', 'Why an α-hydrogen is needed for aldol; why an α-hydroxy ketone gives Tollens'),
    ('2021-22', 4, 'ami', 3, 'SA', 'Ammonolysis of chlorobenzene, boiling points of isomeric amines, acylation with pyridine (or three conversions)'),
    ('2021-22', 7, 'carb', 3, 'SA', 'C₅H₁₀ ozonolysis products identified with Fehling’s and iodoform tests'),
    ('2021-22', 9, 'ami', 3, 'SA', 'Hinsberg, methylation of benzylamine, carbylamine (or a nitrobenzene → diazonium → fluoro sequence)'),
    # ---- 2022-23 (70 marks)
    ('2022-23', 1, 'alc', 1, 'MCQ', 'Major product of dehydrating 1-methylcyclohexanol'),
    ('2022-23', 2, 'halo', 1, 'MCQ', 'Most reactive halide towards SN1 (benzylic and diphenylmethyl)'),
    ('2022-23', 7, 'ami', 1, 'MCQ', 'Boiling points of isomeric amines'),
    ('2022-23', 9, 'alc', 1, 'MCQ', 'Products of benzyl phenyl ether with HBr'),
    ('2022-23', 10, 'ami', 1, 'MCQ', 'Incorrect statement on amines (basicity, nitrous acid, Hinsberg)'),
    ('2022-23', 11, 'carb', 1, 'MCQ', 'Test given by both aldehydes and ketones (2,4-DNP)'),
    ('2022-23', 14, 'carb', 1, 'MCQ', 'Etard reaction'),
    ('2022-23', 15, 'alc', 1, 'AR', 'Ethers are more volatile than alcohols of similar mass'),
    ('2022-23', 16, 'bio', 1, 'AR', 'Protein secondary structure and hydrogen bonding'),
    ('2022-23', 18, 'ami', 1, 'AR', 'Gas-phase basicity of tertiary amines'),
    ('2022-23', 20, 'bio', 2, 'SA', 'Glucose: five OH groups and reducing nature (or Br₂ water and HNO₃)'),
    ('2022-23', 21, 'halo', 2, 'SA', 'Para product in haloarenes; racemisation in SN1 (or preparation and dipole moment)'),
    ('2022-23', 25, 'carb', 2, 'SA', 'Grignard reagent with 2-methylpropanal: reaction and IUPAC name'),
    ('2022-23', 26, 'alc', 2, 'SA', 'Acetylation of salicylic acid; Reimer–Tiemann reaction'),
    ('2022-23', 26, 'halo', 1, 'SA', 'tert-Butyl chloride with sodium ethoxide (elimination)'),
    ('2022-23', 29, 'ami', 3, 'SA', 'Acetylation before nitration, pKb of anilines, Hinsberg, no Friedel–Crafts (any three)'),
    ('2022-23', 30, 'halo', 3, 'SA', 'Dehydrohalogenation product; why haloalkanes beat haloarenes in substitution'),
    ('2022-23', 31, 'bio', 4, 'CASE', 'Chargaff’s rule and DNA base pairing'),
    ('2022-23', 34, 'carb', 5, 'LA', 'C₅H₁₀ ozonolysis with Tollens, iodoform and aldol (or HVZ and acid strength)'),
    # ---- 2023-24 (70 marks)
    ('2023-24', 2, 'carb', 1, 'MCQ', 'Identify two carbonyl compounds from a reaction scheme'),
    ('2023-24', 3, 'bio', 1, 'MCQ', 'Vitamins stored in the body (A, D, E, K)'),
    ('2023-24', 4, 'carb', 1, 'MCQ', 'Ketone named from its iodoform product'),
    ('2023-24', 5, 'halo', 1, 'MCQ', 'Incorrect statement on haloarenes, Grignard reagents and SN1'),
    ('2023-24', 8, 'ami', 1, 'MCQ', 'Solvent for an alkylammonium salt'),
    ('2023-24', 9, 'alc', 1, 'MCQ', 'Lucas test on 2-phenylethanol'),
    ('2023-24', 11, 'alc', 1, 'MCQ', 'Bromination of anisole without a catalyst'),
    ('2023-24', 13, 'alc', 1, 'AR', 'Alcohols as nucleophiles and electrophiles'),
    ('2023-24', 14, 'carb', 1, 'AR', 'Oxidation of toluene: acid or aldehyde stage'),
    ('2023-24', 15, 'bio', 1, 'AR', 'Specificity of enzymes'),
    ('2023-24', 19, 'halo', 2, 'SA', 'Boiling and melting points of dichlorobenzenes; slow electrophilic substitution'),
    ('2023-24', 20, 'carb', 2, 'SA', 'p-Tolualdehyde versus p-nitrobenzaldehyde; 2,4-DNP product (or two conversions)'),
    ('2023-24', 21, 'bio', 2, 'SA', 'DNA fingerprinting; effect of pH on proteins'),
    ('2023-24', 24, 'alc', 2, 'SA', 'Reimer–Tiemann and Williamson synthesis (any two with Stephen)'),
    ('2023-24', 24, 'carb', 1, 'SA', 'Stephen reaction of propanenitrile'),
    ('2023-24', 25, 'carb', 3, 'SA', 'Identify four compounds from DNP, Tollens, iodoform and NaHCO₃ tests'),
    ('2023-24', 26, 'bio', 3, 'SA', 'Inversion of sucrose; glucose oxime'),
    ('2023-24', 27, 'halo', 3, 'SA', 'Optically active C₄H₉Br hydrolysis: structure and mechanism'),
    ('2023-24', 33, 'ami', 5, 'LA', 'C₇H₇NO₂ → amine → diazonium → toluene → Etard (or pKb, solubility and boiling orders)'),
    # ---- 2024-25 (70 marks)
    ('2024-25', 1, 'ami', 1, 'MCQ', 'Amine from ammonolysis and methylation: Hinsberg behaviour'),
    ('2024-25', 2, 'halo', 1, 'MCQ', 'Highest dipole moment among methyl halides'),
    ('2024-25', 4, 'halo', 1, 'MCQ', 'Boiling points of bromoalkanes from a graph'),
    ('2024-25', 6, 'carb', 1, 'MCQ', 'Hydrolysis of a mixed anhydride'),
    ('2024-25', 8, 'bio', 1, 'MCQ', 'Polysaccharide made only of β-D-glucose'),
    ('2024-25', 11, 'ami', 1, 'MCQ', 'Compound reduced to aniline'),
    ('2024-25', 12, 'carb', 1, 'MCQ', 'Which compound forms an oxime'),
    ('2024-25', 15, 'bio', 1, 'AR', 'Glucose gives no NaHSO₃ adduct: pyranose structure'),
    ('2024-25', 20, 'halo', 2, 'SA', 'Products with KCN, HBr (Markovnikov) and alcoholic KOH (Zaitsev), any two'),
    ('2024-25', 21, 'bio', 2, 'SA', 'Carbonyl group in glucose from the hydroxylamine reaction'),
    ('2024-25', 24, 'carb', 3, 'SA', 'Etard on p-nitrotoluene, benzoic acid dimer, no Friedel–Crafts (or Claisen–Schmidt)'),
    ('2024-25', 25, 'bio', 3, 'SA', 'Dipeptides of alanine and glycine; fibrous versus globular proteins'),
    ('2024-25', 26, 'alc', 3, 'SA', 'Dehydration of propanol at 140 °C and 180 °C: products and mechanism'),
    ('2024-25', 27, 'halo', 3, 'SA', 'Most SN1-reactive C₄H₉Cl and its mechanism'),
    ('2024-25', 30, 'ami', 4, 'CASE', 'Substituent electronegativity and amine pKb (data analysis)'),
    ('2024-25', 32, 'alc', 3, 'LA', 'Ethanol with acetyl chloride, cresol acidity, Williamson synthesis'),
    ('2024-25', 32, 'carb', 2, 'LA', 'Conversions from toluene and benzene (or HVZ and a Grignard route)'),
]

# themes that came back in more than one paper, with where they appeared
THEMES = [
    ('Identify unknown compounds from tests (iodoform, Tollens, Fehling, 2,4-DNP)', 'carb', ['2021-22 Q7', '2022-23 Q34', '2023-24 Q25', '2024-25 Q24 (or)']),
    ('SN1 reactivity and the SN1 mechanism', 'halo', ['2022-23 Q2, Q21', '2023-24 Q5, Q27', '2024-25 Q27']),
    ('Hinsberg test and telling 1°, 2°, 3° amines apart', 'ami', ['2021-22 Q9', '2022-23 Q10, Q29', '2023-24 Q33 (or)', '2024-25 Q1']),
    ('Basicity of amines and pKb order', 'ami', ['2022-23 Q18, Q29', '2023-24 Q33 (or)', '2024-25 Q30']),
    ('Glucose structure: what each reaction proves', 'bio', ['2022-23 Q20', '2023-24 Q26', '2024-25 Q15, Q21']),
    ('Etard reaction and oxidation of toluene', 'carb', ['2022-23 Q14', '2023-24 Q14, Q33', '2024-25 Q24']),
    ('Reimer–Tiemann and Williamson synthesis', 'alc', ['2022-23 Q26', '2023-24 Q24', '2024-25 Q32']),
    ('Dehydration of alcohols (temperature decides the product)', 'alc', ['2022-23 Q1', '2024-25 Q26']),
    ('Diazonium salt sequences', 'ami', ['2021-22 Q9 (or)', '2023-24 Q33']),
]

JEE_ORGANIC = [  # chapter names in jee_syllabus_2026.json, and the guide chapter they belong to
    ('General Organic Chemistry (GOC)', 'goc'), ('Hydrocarbons', 'goc'), ('Purification & Practical Organic (incl. salt analysis)', 'goc'),
    ('Haloalkanes & Haloarenes', 'halo'), ('Alcohols, Phenols & Ethers', 'alc'), ('Aldehydes, Ketones & Carboxylic Acids', 'carb'),
    ('Amines', 'ami'), ('Biomolecules', 'bio'),
]


def build(jee):
    """Everything the Past papers tab needs, from the CBSE rows above and the JEE Main 2026 chapter file."""
    names = dict((c[0], c[1]) for c in CHAPTERS)
    by = {}
    for p, qn, ch, m, f, t in Q:
        by.setdefault(p, {}).setdefault(ch, 0)
        by[p][ch] += m
    papers = []
    for p in PAPERS:
        rows = [{'q': qn, 'ch': ch, 'm': m, 'f': f, 't': t} for pp, qn, ch, m, f, t in Q if pp == p['id']]
        papers.append(dict(p, marks=by.get(p['id'], {}), organic=sum(by.get(p['id'], {}).values()), rows=rows))
    full = [p for p in papers if p['full']]
    avg = {c: round(sum(p['marks'].get(c, 0) for p in full) / len(full), 1) for c, _, _ in CHAPTERS}
    fmt = {}
    for p in full:
        for r in p['rows']:
            fmt[r['f']] = fmt.get(r['f'], 0) + r['m']
    jchs = {c['ch']: c for c in jee['chs']}
    jrows = []
    for name, gid in JEE_ORGANIC:
        c = jchs.get(name)
        if not c:
            continue
        jrows.append({'ch': name, 'g': gid, 'cls': c['cls'], 'n': c['n'], 'jan': c['jan'], 'apr': c['apr'], 'e': c['e'], 'm': c['m'], 'h': c['h'],
                      'tier': c['tier'], 'shifts': sum(1 for x in c.get('pp', []) if x), 'topics': c.get('topics', [])[:8]})
    chem_total = jee['stats']['subtot'][2]
    c12 = sum(r['n'] for r in jrows if r['cls'] == 12)
    c11 = sum(r['n'] for r in jrows if r['ch'] in ('General Organic Chemistry (GOC)', 'Hydrocarbons'))
    return {'papers': papers, 'chapters': [{'id': c, 'name': n, 'w': w, 'avg': avg[c]} for c, n, w in CHAPTERS], 'themes': THEMES, 'fmt': fmt,
            'jee': {'rows': jrows, 'chem': chem_total, 'shifts': jee['stats']['NS'], 'c12': c12, 'c11': c11, 'papers': jee['papers']},
            'names': names}
