"""Exam information for the Maths Studio (TN Class 10): the Tamil Nadu SSLC (Class 10) Mathematics paper, session 2026-27.

The Directorate of Government Examinations (DGE) sets one 100-mark, 3-hour written paper in four parts. It publishes no marks per unit or
chapter, so the studio shows the paper design and how each unit is usually asked instead of unit marks.
Sources (checked 12 December 2026): the paper pattern as reported by alfasmart.in and testbook.com (both secondary; the pattern is the one
used in recent SSLC papers and the DGE model papers); the Class 10 Mathematics textbook (Samacheer Kalvi, English medium, Units 1 to 8),
which tnkalvi.in lists as the current book for 2026-27 (new books for 2026-27 are for Classes 1 to 9 and 11 only); the 2027 exam
timetable announced by the Tamil Nadu School Education Minister on 14 October 2026, as reported by the Times of India and Aakash."""

SESSION = '2026-27'
PAPER = {
    'total': 100, 'time': '3 hours', 'pass': 35,
    'intro': 'The SSLC Mathematics paper is one written paper of 100 marks in 3 hours, in four parts. Every unit can appear in any part, '
             'and the graph and construction questions in Part IV always come from two fixed units.',
    'parts': [
        {'part': 'I', 'q': 'Q1 to Q14', 'attempt': 'All 14', 'each': 1, 'marks': 14, 'kind': 'multiple choice'},
        {'part': 'II', 'q': 'Q15 to Q28', 'attempt': 'Any 10 (Q28 is compulsory)', 'each': 2, 'marks': 20, 'kind': 'short answers'},
        {'part': 'III', 'q': 'Q29 to Q42', 'attempt': 'Any 10 (Q42 is compulsory)', 'each': 5, 'marks': 50, 'kind': 'long answers'},
        {'part': 'IV', 'q': 'Q43 and Q44', 'attempt': 'Both, each with an either-or choice: Q43 a construction, Q44 a graph', 'each': 8, 'marks': 16, 'kind': 'construction and graph'},
    ],
    'no_weight': 'The Tamil Nadu board publishes no marks for each unit, and the number of questions from a unit changes from year to year. '
                 'Plan to answer from every unit, and use the Part IV pattern below, which is the one fixed part of the paper.',
}
# how each unit is asked: (summary for the Start tab, most-asked-as, why, [(part, what)], Part IV note or '')
HOW = {
    'u1': ('Unit 1 gives quick one-mark and two-mark questions on counting pairs and relations, and five-mark questions on composition and types of functions.',
           'Parts I and II', 'counting and checking questions that take a minute or two',
           [('Part I', 'n(A × B), the number of relations, the type of a function from an arrow diagram, and f ∘ g at one value.'),
            ('Part II', 'Find A × B, check whether a relation is a function, and find the range.'),
            ('Part III', 'Show that a function is one-one and onto, verify (f ∘ g) ∘ h = f ∘ (g ∘ h), and work with piecewise functions.')],
           ''),
    'u2': ('Unit 2 mixes number theory (Euclid, modular arithmetic) with progressions, and its AP and GP sums are steady five-mark questions.',
           'Parts II and III', 'the sums of an AP or a GP and the special series take several lines of working',
           [('Part I', 'Remainders by Euclid’s lemma, congruences mod n, and a term of an AP or GP.'),
            ('Part II', 'HCF by Euclid’s algorithm, solving a congruence, and finding the nth term.'),
            ('Part III', 'Sums of APs and GPs in word problems, the sum to n terms of 5 + 55 + 555 + …, and sums of squares and cubes.')],
           ''),
    'u3': ('Unit 3 is the largest unit in the textbook and gives the Part IV graph question, so it carries more marks than any other unit in most papers.',
           'Every part', 'it is long, and Q44 in Part IV is drawn from it',
           [('Part I', 'Nature of roots, the sum and product of roots, the order of a matrix, and simplifying a rational expression.'),
            ('Part II', 'GCD or LCM of polynomials, a matrix product, and forming a quadratic from its roots.'),
            ('Part III', 'Three equations in three unknowns, the square root of a polynomial, quadratic word problems, and matrix equations.')],
           'Q44 is a graph from this unit: a quadratic graph used to solve an equation, or a graph of direct or inverse variation read off to find a value.'),
    'u4': ('Unit 4 gives five-mark theorem proofs and the Part IV construction question, so practise the constructions until they are routine.',
           'Parts III and IV', 'theorem proofs and the 8-mark construction',
           [('Part I', 'Ratios in similar triangles, a tangent length, and the angle in a semicircle.'),
            ('Part II', 'Using the Basic Proportionality or Angle Bisector Theorem to find a length, and Pythagoras.'),
            ('Part III', 'Prove the Basic Proportionality Theorem, the Angle Bisector Theorem or Pythagoras theorem, and Ceva or Menelaus problems.')],
           'Q43 is a construction from this unit: a triangle similar to a given one with a given scale factor, a triangle from given parts, or a pair of tangents to a circle.'),
    'u5': ('Unit 5 asks for areas from coordinates and the equation of a line, usually in two-mark and five-mark questions.',
           'Parts II and III', 'short formula questions and line equations',
           [('Part I', 'The slope from an angle of inclination, and the condition for parallel or perpendicular lines.'),
            ('Part II', 'The area of a triangle from its vertices, collinearity, and the equation of a line through two points.'),
            ('Part III', 'The area of a quadrilateral, showing a figure is a parallelogram or a rectangle, and the equation of a line meeting given conditions.')],
           ''),
    'u6': ('Unit 6 gives identity proofs and heights-and-distances problems; both reward a neat figure and clear steps.',
           'Parts II and III', 'identities to prove and height problems',
           [('Part I', 'Values of simple expressions such as sin²θ + cos²θ, and the angle of elevation from a height and a distance.'),
            ('Part II', 'Prove a short identity and find a height from one triangle.'),
            ('Part III', 'Longer identities, and problems with angles of elevation and depression that use two triangles.')],
           ''),
    'u7': ('Unit 7 gives formula-based questions on solids, and the combined-solid and melting problems are favourite five-mark questions.',
           'Parts II and III', 'calculation-heavy questions on solids',
           [('Part I', 'The ratio of volumes or surface areas, and the formula for a frustum or hemisphere.'),
            ('Part II', 'Curved surface area or volume of one solid.'),
            ('Part III', 'Combined solids, melting one solid into others, and the frustum.')],
           ''),
    'u8': ('Unit 8 gives the standard deviation and the coefficient of variation as five-mark questions, and probability in every part.',
           'Parts II and III', 'a long table for the standard deviation and probability problems',
           [('Part I', 'Range, the variance from the standard deviation, and simple probability.'),
            ('Part II', 'The coefficient of variation, and probability with coins, dice or cards.'),
            ('Part III', 'Standard deviation of grouped or ungrouped data, comparing consistency, and the addition theorem.')],
           ''),
}
PART4 = {'u3': 'Gives the Part IV graph question.', 'u4': 'Gives the Part IV construction question.'}
SYLLABUS = {
    'text': 'The Class 10 Mathematics textbook (Samacheer Kalvi) is unchanged for 2026-27, and all eight units are in the syllabus. '
            'We found no notice of a reduced syllabus for 2026-27; the lists of deleted portions found online refer to the Covid years '
            '2020-21 and 2021-22. Check with your school if you hear of any change.',
    'source': 'tnkalvi.in list of 2026-27 textbooks; nammakalvi.com reduced-syllabus lists for 2020-21 and 2021-22. The state’s own pages were not reachable to confirm.',
}
BOARD = {
    'text': 'The 2027 SSLC exams run from 17 March to 12 April 2027, and the Mathematics paper is on 31 March 2027. Results are expected around 20 May 2027.',
    'source': 'Tamil Nadu School Education Minister’s announcement of 14 October 2026, as reported by the Times of India and Aakash. Check the final timetable on your hall ticket.',
}
PRACTICE_NOTE = ('EduPulse TN10 has 120 original EduAakashaA multiple-choice questions, 15 for each unit. They are our practice questions written for '
                 'this syllabus, not the board’s own questions.')


def build(chapters, chid):
    ch = next(c for c in chapters if c['id'] == chid)
    s, most, why, parts, p4 = HOW[chid]
    return {'chapter': chid, 'session': SESSION, 'unit_n': ch['unit_n'], 'unit_name': ch['title'], 'paper': PAPER,
            'how': {'summary': s, 'most': most, 'most_why': why, 'parts': parts, 'part4': p4},
            'units': [{'id': c['id'], 'n': c['n'], 'title': c['title'], 'part4': PART4.get(c['id'], '')} for c in chapters],
            'syllabus': SYLLABUS, 'board': BOARD, 'practice_note': PRACTICE_NOTE,
            'unit_test': 'M-U%d' % ch['unit_n']}
