"""Which studio chapter each JEE Main question belongs to.

The question papers carry a coarse JEE code (app/services/reinforce.py JEE_TAXONOMY). A code that covers one studio chapter maps straight to it (ONE);
a code that spans several chapters is split by the question's own chapter label (official papers) or its text (retyped papers), using RULES in order.
Targets are '<studio>.<chapter id>': p11/p12 Physics, c11/c12 Chemistry, m11/m12 Maths (Class 11 and 12 studios), org.<id> an organic chapter of
the Organic Chemistry Studio, x.<id> a JEE Main topic no studio chapter covers (see app/services/jee_studio.py EXTRA). OVERRIDE fixes single questions
by '<paper>-<n>' after review."""
import re

ONE = {
    'UNM': 'p11.ch1', 'LOM': 'p11.ch4', 'WEP': 'p11.ch5', 'ROT': 'p11.ch6', 'GRA': 'p11.ch7', 'CUR': 'p12.ch3',
    'MOL': 'c11.ch1', 'ATS': 'c11.ch2', 'BON': 'c11.ch4', 'THE': 'c11.ch5', 'EQU': 'c11.ch6', 'HYD': 'c11.ch9',
    'SOL': 'c12.ch1', 'CKN': 'c12.ch3', 'COO': 'c12.ch5', 'HAL': 'org.halo', 'BIO': 'org.bio',
    'CNQ': 'm11.ch4', 'SEQ': 'm11.ch8', 'DEQ': 'm12.ch9',
}
R = lambda p: re.compile(p, re.I)  # noqa: E731
RULES = {
    'KIN': ([(R(r'centre of mass'), 'p11.ch6'),
             (R(r'projectile|vector|river|circular|resultant|triple product|velocity field|helicopter|plane|two dimension|\bangle\b|inclined to the horizontal|swims?|rain'), 'p11.ch3')], 'p11.ch2'),
    'PMB': ([(R(r'calorimetr|latent|conduct|thermal expansion|expansion|radiat|cooling'), 'p11.ch10'),
             (R(r"young|modulus|stress|strain|elastic|poisson|breaking|rigidity|shear|elongat|stretch"), 'p11.ch8')], 'p11.ch9'),
    'THM': ([(R(r'calorimetr|latent|conduct|thermal expansion|expan|radiat|cooling|falling water|black ?body|stefan|wien'), 'p11.ch10'),
             (R(r'first law|adiabatic|isothermal|isobaric|isochoric|cycl|process|laws of thermodynamics|carnot|engine|refrigerat|efficiency'), 'p11.ch11'),
             (R(r'kinetic|rms|r\.m\.s|freedom|mean free|mixture|mixing|specific heat|ideal gas|gas law|gas pressure|molecul|vessel|real gas|equipartition|monatomic|diatomic'), 'p11.ch12')], 'p11.ch11'),
    'OSW': ([(R(r'wave|beats?\b|pipe|string|sound|doppler|air column|sonometer|tuning fork|organ'), 'p11.ch14')], 'p11.ch13'),
    'ELS': ([(R(r'potential|capacit|dielectric|energy stored|equipotential'), 'p12.ch2')], 'p12.ch1'),
    'MAG': ([(R(r'electromagnetic wave|em wave|displacement current|radiation pressure|spectrum|units of em'), 'p12.ch8'),
             (R(r'transient|time constant|growth of current|decay of current'), 'p12.ch6'),
             (R(r'\bac\b|a\.c\.|lcr|rms|r\.m\.s|resonan|power factor|transformer|alternating|reactance|impedance|phase|peak current|wattless'), 'p12.ch7'),
             (R(r'induc|emf|e\.m\.f|faraday|lenz|flux|eddy|motional'), 'p12.ch6'),
             (R(r'susceptib|paramagnet|diamagnet|ferromagnet|magneti[sz]ation|coercivity|hysteresis|bar magnet|earth|monopole|permeab|dipole energy|magnetic dipole|magnetic intensity|retentivity'), 'p12.ch5')], 'p12.ch4'),
    'OPT': ([(R(r'radiation pressure'), 'p12.ch8'),
             (R(r'interfer|diffract|young|ydse|polari|brewster|malus|wavefront|huygens|resolv|coherent|superposition of light|wave nature|slit|mica|fringe|wavelength in medium'), 'p12.ch10')], 'p12.ch9'),
    'DUA': ([(R(r'semiconductor|diode|zener|\bled\b|logic|gate|transistor|p-n|n-type|p-type|rectif|acceptor|donor|junction'), 'p12.ch14'),
             (R(r'scatter|rutherford|bohr|hydrogen|spectr|franck|balmer|lyman|paschen|orbit|energy level|excit'), 'p12.ch12'),
             (R(r'nucle|decay|fission|fusion|binding|mass defect|radioactiv|half.?life|activity'), 'p12.ch13')], 'p12.ch11'),
    'RDX': ([(R(r'cell|electro|conduct|nernst|emf|e\.m\.f|electrode|galvanic|fuel|faraday|quinhydrone|deposit|battery|corrosion'), 'c12.ch2')], 'c11.ch7'),
    'PER': ([(R(r'd-block|d block|f-block|f block|transition|lanthan|actin|chrom(ium|ate)|dichromate|manganate|permanganate|magnetic moment|unpaired|interstitial|catalys|coloured|atomi[sz]ation|cfse|group 6|spin.only|manganese'), 'c12.ch4'),
             (R(r'qualitative|salt analysis|\bcations?\b|\btests?\b|bead|brown ring|chromyl|ferrocyanide|precipitat|flame'), 'x.prac'),
             (R(r'group 1[3-8]|group i|p-block|p block|nitrogen family|halogen|xenon|oleum|inert pair|gallium|alumin|oxygen group|hydrides|boron|silicon|phosph|sulph|noble gas|alkali|alkaline|semiconductor'), 'x.pblock'),
             (R(r'periodic|ioni[sz]ation|affinity|electronegativ|radi(us|i)|electron gain|family elements|oxides|metallic character|valency|\btrends?\b'), 'c11.ch3'),
             ], 'c11.ch3'),
    'ORG': ([(R(r'dumas|kjeldahl|carius|purification|chromatograph|distillation|sublimation'), 'c11.ch8'),
             (R(r'amine|anilin|diazo|azo |azo$|hinsberg|carbylamine|hof+mann|gabriel|amide|nitrogen estimation'), 'org.ami'),
             (R(r'aldehyd|ketone|carbonyl|aldol|cannizzaro|carboxyl|acid deriv|ester|hvz|tollens|fehling|iodoform|acetal|grignard|nitrile|vanillin|nucleophilic addition|gattermann|rosenmund|clemmensen|wolff'), 'org.carb'),
             (R(r'alcohol|phenol|ether|anisole|pcc|lucas|williamson'), 'org.alc'),
             (R(r'halo|sn1|sn2|elimination'), 'org.halo'),
             (R(r'aromatic|arene|benzene|friedel|alkene|alkyne|ozonolysis|electrophilic substitution'), 'c11.ch9'),
             (R(r'functional group tests|tests for (functional )?groups|distinguishing tests|qualitative organic tests|organic tests'), 'x.prac')], 'c11.ch8'),
    'PNC': ([(R(r'binom|independent of x|middle term|general term|remainder|last two digits|multinomial|coefficient'), 'm11.ch7')], 'm11.ch6'),
    'MAT': ([(R(r'determinant|adjoint|adj|system|linear|homogeneous|consisten|cramer|inverse|singular|eigen|solutions'), 'm12.ch4')], 'm12.ch3'),
    'LCD': ([(R(r'leibniz'), 'm12.ch7'),
             (R(r'maxim|minim|extrem|monoton|increasing|decreasing|tangent|normal|rate of change|critical|max area|rolle|mean value|greatest value|least value'), 'm12.ch6'),
             (R(r'continu|differentiab|discontinu|derivative|differentiat|chain rule|second derivative|f\'\'|dy/dx'), 'm12.ch5'),
             (R(r'limit|lim'), 'm11.ch12')], 'm11.ch12'),
    'INT': ([(R(r'\barea\b|bounded|region'), 'm12.ch8')], 'm12.ch7'),
    'COG': ([(R(r'\bcircles?\b|parabola|ellipse|hyperbola|conic|eccentric|focal|latus|foci|focus|directrix'), 'm11.ch10')], 'm11.ch9'),
    'VEC': ([(R(r'vector|dot|cross|projection|parallelogram|unit vector|magnitude|section formula|centroid'), 'm12.ch10')], 'm12.ch11'),
    'STP': ([(R(r'bayes|conditional|total probability|random variable|distribution|binomial probability|expectation|expected'), 'm12.ch13'),
             (R(r'mean|median|variance|deviation|standard|data'), 'm11.ch13')], 'm11.ch14'),
    'TRG': ([(R(r'inverse|(sin|cos|tan|cot|sec|cosec)\s*\^?\s*[−-]\s*1|tan\s*\^?-1|sin\s*\^?-1|cos\s*\^?-1|cot\s*\^?-1|<sup>-1|<sup>&minus;1|⁻¹'), 'm12.ch2')], 'm11.ch3'),
    'SRF': ([(R(r'inverse trig'), 'm12.ch2'),
             (R(r'relation|one-one|one one|onto|bijec|inverse function|equivalence|transitiv|symmetric|reflexive'), 'm12.ch1'),
             (R(r'\bsets?\b|subset|venn'), 'm11.ch1')], 'm11.ch2'),
}
RULES['THM_CHEM'] = ([], 'c11.ch5')
# Hand-checked fixes where the label or stem misleads the rules above.
OVERRIDE = {
    # Physics
    'J0121S1-27': 'p11.ch3', 'J0124S1-44': 'p11.ch3', 'J0123S2-35': 'p11.ch2',
    'J0121S2-43': 'p11.ch11', 'J0123S2-32': 'p11.ch11', 'J0123S2-38': 'p11.ch12',
    'J0121S1-29': 'p11.ch10', 'J0124S1-27': 'p11.ch11', 'J0124S2-36': 'p11.ch14',
    'J0123S1-34': 'p11.ch13', 'J0124S1-36': 'p11.ch10',
    'J0121S1-31': 'p12.ch2', 'J0128S1-35': 'p12.ch2',
    'J0121S1-38': 'p12.ch6', 'J0121S1-39': 'p12.ch6', 'J0122S1-39': 'p12.ch6',
    'J0123S2-28': 'p12.ch6', 'J0122S2-30': 'p12.ch8', 'J0124S1-45': 'p12.ch8',
    'J0128S2-37': 'p12.ch8', 'J0123S1-36': 'p12.ch8', 'J0121S2-27': 'p12.ch7',
    'J0121S1-35': 'p12.ch14', 'J0124S2-25': 'p12.ch4',
    # Chemistry
    'J0121S1-51': 'org.ami', 'J0121S1-71': 'org.ami', 'J0121S2-56': 'org.ami',
    'J0122S1-52': 'org.ami', 'J0123S1-50': 'org.ami', 'J0123S2-57': 'org.ami',
    'J0124S2-52': 'org.ami', 'J0121S2-48': 'c11.ch8', 'J0121S2-59': 'org.halo',
    'J0122S1-64': 'c11.ch8', 'J0124S1-63': 'org.alc', 'J0128S1-48': 'org.alc',
    'J0128S2-52': 'org.carb',
    'J0121S1-63': 'x.pblock', 'J0121S2-51': 'x.pblock', 'J0122S1-50': 'x.pblock',
    'J0122S1-54': 'x.pblock', 'J0122S2-45': 'x.pblock', 'J0123S1-57': 'x.pblock',
    'J0123S2-49': 'x.pblock', 'J0123S2-53': 'x.pblock', 'J0128S2-51': 'x.pblock',
    'J0124S2-53': 'x.pblock', 'J0121S1-70': 'x.prac', 'J0124S1-62': 'x.prac',
    'J0121S1-64': 'c12.ch4', 'J0121S2-61': 'c12.ch4', 'J0122S2-55': 'c12.ch4',
    'J0122S2-62': 'c12.ch4', 'J0124S2-54': 'c12.ch4', 'J0122S2-59': 'c12.ch2',
    # Maths
    'J0123S1-8': 'm11.ch2', 'J0121S1-15': 'm12.ch11', 'J0121S2-10': 'm12.ch11',
    'J0124S1-22': 'm12.ch11', 'J0123S1-3': 'm12.ch10', 'J0121S2-3': 'm11.ch1',
    'J0123S2-9': 'm11.ch1', 'J0121S2-20': 'm11.ch7', 'J0123S1-7': 'm11.ch7',
    'J0124S1-3': 'm11.ch7', 'J0128S2-15': 'm11.ch7', 'J0123S1-13': 'm12.ch4',
}


def target(paper, q, label):
    key = '%s-%s' % (paper, q['n'])
    if key in OVERRIDE:
        return OVERRIDE[key]
    code = q['cat']
    if q['subj'] == 'CHEM' and code == 'THM':
        return 'c11.ch5'
    if code in ONE:
        return ONE[code]
    rules, default = RULES[code]
    for rx, t in rules:
        if rx.search(label):
            return t
    return default
