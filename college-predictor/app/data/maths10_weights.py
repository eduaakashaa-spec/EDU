"""Exam weights for the Maths Studio (Class 10): CBSE Class X Mathematics, session 2026-27. One syllabus serves both papers,
Mathematics Standard (041) and Mathematics Basic (241): theory 80 marks (3 hours) and internal assessment 20 in each. CBSE gives
marks per unit, not per chapter, and the two papers differ in the mix of question types (Basic has more remembering and understanding questions).
Source: CBSE Curriculum 2026-27, Secondary School Part I, Mathematics
(https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Maths_SecP1X_2026-27.pdf), linked from
https://cbseacademic.nic.in/curriculum_2027.html. Past sample-paper questions are in app/data/maths10_papers.py."""
from app.data import maths10_papers

SESSION = '2026-27'
UNIT_MARKS = {1: 6, 2: 20, 3: 6, 4: 15, 5: 12, 6: 10, 7: 11}
UNIT_NAMES = {1: 'Number Systems', 2: 'Algebra', 3: 'Coordinate Geometry', 4: 'Geometry', 5: 'Trigonometry', 6: 'Mensuration',
              7: 'Statistics and Probability'}
ROMAN = {1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V', 6: 'VI', 7: 'VII'}
# share of the 80 theory marks by what the question tests, for each paper (CBSE question paper design 2026-27)
COMPETENCY = {
    'Standard (041)': [('Remembering and understanding', 43, 54), ('Applying', 19, 24), ('Analysing, evaluating and creating', 18, 22)],
    'Basic (241)': [('Remembering and understanding', 60, 75), ('Applying', 12, 15), ('Analysing, evaluating and creating', 8, 10)],
}
TYPOLOGY = ('38 questions in five sections: 20 one-mark questions (18 multiple choice and 2 assertion-reason), 5 two-mark, 6 three-mark '
            'and 4 five-mark questions, and 3 case-based questions of 4 marks each. Some questions have an internal choice. '
            'No calculators; take π as 22/7 unless the question says otherwise.')
IA = [('Pen-paper test and multiple assessment', 10), ('Portfolio', 5), ('Lab practical (lab activities from the prescribed books)', 5)]
BOOKS = ['NCERT Mathematics textbook for Class X', 'Guidelines for Mathematics Laboratory in Schools, Class X (CBSE)',
         'NCERT Laboratory Manual, Mathematics, Secondary Stage', 'NCERT Mathematics Exemplar Problems, Class X']
LEVELS = ('Standard and Basic share the same chapters and the same 80 + 20 marks. Choose Standard if you may take Mathematics in '
          'Class 11 (the PCM route to engineering, architecture, statistics or economics honours). Basic has easier questions and suits '
          'students who will not take Mathematics further. CBSE’s rule is that Basic students take Applied Mathematics, not Mathematics, '
          'in Class 11; CBSE has relaxed this for recent sessions with the school head’s approval, but the relaxation is temporary, so '
          'check the current CBSE circular with your school before you choose Basic.')
# what the 2026-27 syllabus keeps out, by chapter (so students do not study beyond it)
LIMITS = {
    'ch1': 'Proofs of irrationality are asked for numbers like √2, √3 and √5, and sums such as 3 + 2√5.',
    'ch2': 'Only the relation between zeros and coefficients of quadratic polynomials is in the syllabus (not cubic).',
    'ch4': 'Situational problems are based on quadratic equations of daily life, with factorisation and the quadratic formula.',
    'ch6': 'The Basic Proportionality Theorem is proved; its converse and the AA, SSS and SAS similarity criteria are stated without proof.',
    'ch7': 'Section formula is for internal division only.',
    'ch8': 'Only simple identities built on sin²A + cos²A = 1 are asked.',
    'ch9': 'Problems use at most two right triangles, and the angles of elevation or depression are only 30°, 45° and 60°.',
    'ch11': 'Areas of segments are asked only for central angles of 60°, 90° and 120°.',
    'ch12': 'Combinations of any two of: cube, cuboid, sphere, hemisphere and right circular cylinder or cone.',
    'ch13': 'Bimodal situations are avoided.',
}
BOARD = {'text': 'CBSE’s 2027 Class 10 board exams start on 16 February 2027. From 2026 CBSE also holds an optional second board exam later in '
                 'the year for students who want to improve their marks in up to three subjects. Check the Mathematics date on the date sheet your school shares.',
         'source': 'CBSE date sheet for the 2027 board exams, released 6 November 2026, as reported by All India Radio News'}


def build(chapters, chid):
    ch = next(c for c in chapters if c['id'] == chid)
    u = ch['unit_n']
    return {'chapter': chid, 'session': SESSION, 'unit_n': u, 'unit_name': 'Unit %s: %s' % (ROMAN[u], UNIT_NAMES[u]), 'unit_marks': UNIT_MARKS[u],
            'unit_chapters': [{'id': c['id'], 'n': c['n'], 'title': c['title']} for c in chapters if c['unit_n'] == u],
            'units': [{'n': k, 'roman': ROMAN[k], 'name': UNIT_NAMES[k], 'marks': v} for k, v in UNIT_MARKS.items()],
            'theory': 80, 'internal': 20,
            'competency': [{'paper': p, 'rows': [{'type': t, 'marks': m, 'pct': pc} for t, m, pc in rows]} for p, rows in COMPETENCY.items()],
            'typology': TYPOLOGY, 'ia': IA, 'levels': LEVELS, 'limit': LIMITS.get(chid, ''), 'board': BOARD,
            'papers': maths10_papers.for_chapter(chid)}
