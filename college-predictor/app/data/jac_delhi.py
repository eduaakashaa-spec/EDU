"""JAC Delhi (Joint Admission Counselling for DTU, NSUT, IGDTUW, IIIT-Delhi and DSEU): facts behind /jac-delhi-analytics, checked 29 Nov 2026.

Closing ranks are in app/data/jac/cutoffs.json, built by tools/jac/build_cutoffs.py from the official OR-CR PDFs on jacdelhi.admissions.nic.in
(2026 Rounds 1-4, 2025 Rounds 1 and 5, 2024 Round 5). Rules, fees and dates below are from the JAC Delhi 2026 admission brochure and the
official 2026 counselling schedule. Update this file when JAC Delhi publishes the 2027 brochure and schedule.
"""

VERIFIED = '29 Nov 2026'
O, R, E = 'Official', 'Reported', 'Expected'

SRC = {
    'jac': 'https://jacdelhi.admissions.nic.in/',
    'orcr': 'https://jacdelhi.admissions.nic.in/or-cr/',
    'brochure': 'https://cdnbbsr.s3waas.gov.in/s3e45823afe1e5120cec11fc4c379a0c67/uploads/2026/05/202605261990309362.pdf',
    'schedule': 'https://cdnbbsr.s3waas.gov.in/s3e45823afe1e5120cec11fc4c379a0c67/uploads/2026/05/202606101248642407.pdf',
}

# (id, title, start, end, status, detail). JAC rows follow the official 2026 schedule until JAC Delhi publishes 2027.
DATES = [
    ('jee1', 'JEE Main 2027 Session 1', '2027-01-20', '2027-01-28', O, 'NTA JEE Main 2027 bulletin. JAC Delhi admits on your JEE Main Common Rank List (CRL) rank.'),
    ('cbse', 'CBSE Class 12 board exams', '2027-02-16', '2027-04-09', R, 'Reported dates (6 Nov 2026); confirm on cbse.gov.in. You need 60% in Physics, Chemistry and Mathematics (70% for IIIT-Delhi).'),
    ('jee2', 'JEE Main 2027 Session 2', '2027-04-02', '2027-04-07', O, 'NTA JEE Main 2027 bulletin. The better of your two scores counts for the rank.'),
    ('reg', 'JAC Delhi 2027 registration and choice filling', '2027-05-28', '2027-06-09', E, 'In 2026: 28 May to 9 Jun, fee ₹1,500, with a second three-day window (26-28 Jun) before Round 2. Choices can be edited only while registration is open.'),
    ('verify', 'Verification for IIIT-D bonus points, Defence (CW) and Kashmiri Migrant claims', '2027-06-10', '2027-06-10', E, '10 Jun in 2026, at NSUT Dwarka.'),
    ('r1', 'Round 1 seat allotment', '2027-06-15', '2027-06-25', E, 'Result on 15 Jun in 2026; pay the ₹95,000 seat acceptance fee and report at the university for document verification by category and rank.'),
    ('r2', 'Round 2 seat allotment', '2027-07-01', '2027-07-03', E, 'Result on 1 Jul in 2026.'),
    ('r3', 'Round 3 seat allotment', '2027-07-07', '2027-07-09', E, 'Result on 7 Jul in 2026. Last date to withdraw with refund rules: 12 Jul in 2026.'),
    ('r4', 'Round 4 seat allotment', '2027-07-14', '2027-07-16', E, 'Result on 14 Jul in 2026.'),
    ('spot', 'Spot round and special spot rounds', '2027-07-23', '2027-08-25', E, 'Vacancies are listed university by university; in 2026 the spot round ran from 23 Jul and special spot rounds into late August.'),
]

PATTERN = [
    ('One form, five universities', 'JAC Delhi fills B.Tech seats of DTU, NSUT (three campuses), IGDTUW (women only), IIIT-Delhi and DSEU through one registration and one list of choices.'),
    ('Rank used', 'Your JEE Main Paper 1 Common Rank List (CRL) rank. IIIT-Delhi ranks on JEE Main percentile plus up to 2 bonus points for olympiads, contests and similar.'),
    ('85% and 15%', '85% of seats are for candidates who passed Class 12 from a school in the NCT of Delhi (Delhi region); 15% are for everyone else (outside Delhi region).'),
    ('Rounds', 'Four regular rounds, then spot rounds. After an allotment you pay the seat acceptance fee and report; you can freeze the seat or stay in for an upgrade.'),
    ('Ties', 'Equal CRL ranks are broken by date of birth (older first), then by a random draw.'),
    ('Categories', 'General, EWS, OBC-NCL, SC and ST, each with Defence (CW) and PwD sub-categories; Girl (GL) supernumerary seats at DTU and NSUT; Single Girl Child seats at DTU and IGDTUW.'),
]

ELIGIBILITY = [
    ('Qualifying exam', 'Class 12 (CBSE, CISCE or an equivalent board) passed in the admission year or before; a compartment in the current year makes you ineligible that year.'),
    ('NSUT, DTU, IGDTUW, DSEU', 'At least 60% in Physics, Chemistry and Mathematics together, a pass in English, a pass in every other subject, and a JEE Main Paper 1 rank. OBC-NCL and Defence 55%; SC, ST and PwD 50%.'),
    ('IIIT-Delhi', 'At least 70% in the best five subjects including Physics, Chemistry and Mathematics, and 70% in Mathematics, plus a JEE Main rank. OBC-NCL, Defence and PwD 65%; SC and ST 60%.'),
    ('EWS', 'No relaxation of marks for EWS candidates at any university.'),
    ('Region', 'Your region is where your Class 12 school is: inside the NCT of Delhi makes you Delhi region; anywhere else, outside Delhi. NIOS and Patrachar candidates go by their exam centre.'),
    ('Age', 'No minimum or maximum age.'),
]

# reservation shares from the brochure (chapter 3)
RESERVATION = [('SC', '15%'), ('ST', '7.5%'), ('OBC-NCL', '27%'), ('EWS', '10%'), ('General', 'the rest'), ('Defence (CW)', '5% within each category'), ('PwD', '5% within each category')]
CAT_NAMES = {'GN': 'General', 'EW': 'EWS', 'OB': 'OBC-NCL', 'SC': 'SC', 'ST': 'ST'}
CAT_NOTE = ('Category codes as printed by JAC Delhi: two letters for the category (GN, EW, OB, SC, ST), GN for gender-neutral seats or GL for the '
            'supernumerary girl seats, then D for Delhi region or O for outside Delhi. GNGND is General, gender-neutral, Delhi region.')

# first-year fees (brochure chapter 6)
FEES = [
    ('DTU', 269700, 'Year 2 ₹2,86,700, year 3 ₹3,06,700, year 4 ₹3,22,000'),
    ('NSUT', 270000, 'Year 2 ₹2,90,000, year 3 ₹3,19,000, year 4 ₹3,33,000'),
    ('IIITD', 450000, 'Year 2 ₹4,75,000, year 3 ₹5,00,000, year 4 ₹5,30,000; scholarships for JEE ranks under 2,000 and more'),
    ('IGDTUW', 168000, 'Year 2 ₹1,84,500, year 3 ₹2,02,500, year 4 ₹2,22,500, plus one-time ₹7,000'),
    ('DSEU', 185300, '₹80,900 in the first year for SC, ST and PwD candidates'),
]
SEAT_FEE = 95000

UNIV = {
    'DTU': {'name': 'Delhi Technological University', 'short': 'DTU', 'nirf': '30', 'site': 'https://dtu.ac.in/', 'kind': 'State university (Govt of NCT of Delhi)',
            'note': 'Formerly Delhi College of Engineering. 18 B.Tech programmes on one campus at Bawana Road.'},
    'NSUT': {'name': 'Netaji Subhas University of Technology', 'short': 'NSUT', 'nirf': '70', 'site': 'https://nsut.ac.in/', 'kind': 'State university (Govt of NCT of Delhi)',
             'note': 'Main campus at Dwarka (12 B.Tech), East campus at Geeta Colony (3) and West campus at Jaffarpur (3).'},
    'IIITD': {'name': 'Indraprastha Institute of Information Technology Delhi', 'short': 'IIIT-Delhi', 'nirf': '63', 'site': 'https://www.iiitd.ac.in/',
              'kind': 'State university (Govt of NCT of Delhi)', 'note': 'Nine computing-centred B.Tech programmes at Okhla; admits on JEE percentile plus bonus points.'},
    'IGDTUW': {'name': 'Indira Gandhi Delhi Technical University for Women', 'short': 'IGDTUW', 'nirf': '201–300', 'site': 'https://www.igdtuw.ac.in/',
               'kind': 'State university for women', 'note': 'Women only. Kashmere Gate; B.Tech, a B.Tech + MBA dual degree and B.Arch.'},
    'DSEU': {'name': 'Delhi Skill and Entrepreneurship University', 'short': 'DSEU', 'nirf': None, 'site': 'https://dseu.ac.in/',
             'kind': 'State university (Govt of NCT of Delhi)', 'note': 'B.Tech at nine campuses across Delhi, lowest fees in JAC; the course code ends with the campus.'},
}
NIRF_NOT_JAC = ['IIT Delhi (2, JEE Advanced)', 'Jamia Millia Islamia (24, own admission)', 'NIT Delhi (65, JoSAA)',
                'GGSIPU (101–150, its own IPU counselling)', 'Jamia Hamdard (201–300, own admission)']

# campuses with approximate locations (latitude, longitude) for the map pins; the district is worked out from the map file
CAMPUSES = [
    ('DTU', 'DTU, Bawana Road', 28.7499, 77.1165),
    ('NSUT', 'NSUT Main Campus, Dwarka', 28.6096, 77.0380),
    ('NSUT', 'NSUT East Campus, Geeta Colony', 28.6546, 77.2735),
    ('NSUT', 'NSUT West Campus, Jaffarpur', 28.5947, 76.9124),
    ('IIITD', 'IIIT-Delhi, Okhla Phase III', 28.5450, 77.2732),
    ('IGDTUW', 'IGDTUW, Kashmere Gate', 28.6650, 77.2320),
    ('DSEU', 'Ambedkar DSEU Shakarpur-1', 28.6290, 77.2840),
    ('DSEU', 'Aryabhatt DSEU Ashok Vihar', 28.6940, 77.1700),
    ('DSEU', 'Bhai Parmanand DSEU, Shakarpur', 28.6275, 77.2815),
    ('DSEU', 'DSEU Dwarka', 28.5730, 77.0710),
    ('DSEU', 'DSEU Okhla', 28.5380, 77.2720),
    ('DSEU', 'DSEU Pusa', 28.6390, 77.1640),
    ('DSEU', 'DSEU Ranhola', 28.6620, 77.0380),
    ('DSEU', 'G B Pant DSEU Okhla', 28.5470, 77.2760),
    ('DSEU', 'Guru Nanak Dev DSEU, Rohini', 28.7350, 77.1350),
]
# which campus each course is taught at (default: the university's first campus)
COURSE_CAMPUS = {
    ('NSUT', 'CSDA'): 'NSUT East Campus, Geeta Colony', ('NSUT', 'CIOT'): 'NSUT East Campus, Geeta Colony', ('NSUT', 'ECAM'): 'NSUT East Campus, Geeta Colony',
    ('NSUT', 'MEEV'): 'NSUT West Campus, Jaffarpur', ('NSUT', 'CE'): 'NSUT West Campus, Jaffarpur', ('NSUT', 'GI'): 'NSUT West Campus, Jaffarpur',
    ('DSEU', 'ECE01'): 'Ambedkar DSEU Shakarpur-1', ('DSEU', 'MEN01'): 'Aryabhatt DSEU Ashok Vihar', ('DSEU', 'CEN01'): 'Aryabhatt DSEU Ashok Vihar',
    ('DSEU', 'AIE02'): 'Bhai Parmanand DSEU, Shakarpur', ('DSEU', 'DSE02'): 'Bhai Parmanand DSEU, Shakarpur', ('DSEU', 'DAE02'): 'Bhai Parmanand DSEU, Shakarpur',
    ('DSEU', 'NSW02'): 'DSEU Dwarka', ('DSEU', 'DSS03'): 'DSEU Okhla', ('DSEU', 'PAMS03'): 'DSEU Okhla', ('DSEU', 'RAIS03'): 'DSEU Okhla', ('DSEU', 'DAS03'): 'DSEU Okhla',
    ('DSEU', 'NSS03'): 'DSEU Okhla', ('DSEU', 'MEES03'): 'DSEU Okhla', ('DSEU', 'CSC02'): 'DSEU Pusa', ('DSEU', 'EEC02'): 'DSEU Pusa', ('DSEU', 'PTC02'): 'DSEU Pusa',
    ('DSEU', 'AIW03'): 'DSEU Ranhola', ('DSEU', 'CSS02'): 'G B Pant DSEU Okhla', ('DSEU', 'ECS02'): 'G B Pant DSEU Okhla', ('DSEU', 'MES02'): 'G B Pant DSEU Okhla',
    ('DSEU', 'CSN03'): 'Guru Nanak Dev DSEU, Rohini', ('DSEU', 'TEN05'): 'DSEU Okhla',
}

FAMILY_NAMES = {'CSE': 'Computer / CSE', 'AI': 'AI, ML & Data Science', 'IT': 'IT & Cyber Security', 'MATH': 'Maths & Computing', 'ENTC': 'Electronics & VLSI',
                'ELEC': 'Electrical & Instrumentation', 'MECH': 'Mechanical & allied', 'CIVIL': 'Civil & Environment', 'CHEM': 'Chemical, bio & physics', 'OTHER': 'Other'}

BRANCH_GUIDE = [
    ('CSE', 'Computer Science is the hardest seat everywhere: in 2026 Round 4, DTU CSE closed at Delhi General rank 14,806 and NSUT CSE at 15,825. CSAI at NSUT and IIIT-D closes even earlier.'),
    ('AI', 'CSE specialisations (AI, Data Science, Big Data) at NSUT and DTU close within a few thousand ranks of CSE; at DSEU they open to ranks well past 1 lakh.'),
    ('ENTC', 'Electronics and VLSI at DTU and NSUT is the next step down: in 2026 DTU ECE closed at 30,467 (Delhi General, Round 4).'),
    ('MECH', 'Mechanical, Automotive and Production at DTU close around 55,000 to 75,000 for Delhi General: the way into DTU for ranks that miss CSE by far.'),
    ('CIVIL', 'Civil, Environmental and Bio-Technology have the latest closing ranks at DTU and NSUT, often past 80,000 for Delhi candidates.'),
    ('IGDTUW', 'Women can use IGDTUW as well as the girl (GL) seats at DTU and NSUT, which close later than the gender-neutral seats.'),
]
