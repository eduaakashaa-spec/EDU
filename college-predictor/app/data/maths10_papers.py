"""CBSE Class 10 Mathematics sample question papers, tagged question by question to the 14 NCERT chapters for the Maths Studio
(Class 10). Each row: (paper key, question number, marks, format, 'or' if it is the internal-choice alternative, what it asks
(in our own words, no answers), chapter id). Formats: MCQ, AR (assertion-reason), SA (short answer), LA (long answer), CASE.
Tagging check: for each paper the marks per CBSE unit add up to the unit marks in the curriculum (6, 20, 6, 15, 12, 10, 11),
counting each question once (main question, not its 'or' alternative); tests/test_maths10_studio.py checks this.
Sources: CBSE sample question papers and marking schemes on cbseacademic.nic.in."""

PAPERS = {
    'std27': {'name': 'Sample paper 2026-27, Mathematics Standard (041)',
              'qp': 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsStandard-SQP.pdf',
              'ms': 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsStandard-MS.pdf'},
    'bas27': {'name': 'Sample paper 2026-27, Mathematics Basic (241)',
              'qp': 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsBasic-SQP.pdf',
              'ms': 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsBasic-MS.pdf'},
    'std26': {'name': 'Sample paper 2025-26, Mathematics Standard (041)',
              'qp': 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2025_26/MathsStandard-SQP.pdf',
              'ms': 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2025_26/MathsStandard-MS.pdf'},
}


def _fmt(q):
    return 'MCQ' if q <= 18 else 'AR' if q <= 20 else 'SA' if q <= 31 else 'LA' if q <= 35 else 'CASE'


def _mk(q):
    return 1 if q <= 20 else 2 if q <= 25 else 3 if q <= 31 else 5 if q <= 35 else 4


_R = {
    'std27': [
        (1, '', 'Greatest number that divides two numbers leaving given remainders', 'ch1'),
        (2, '', 'Spot a zero of a quadratic from a relation between its coefficients', 'ch2'),
        (3, '', 'Second line through a given point so that a pair of lines meets there', 'ch3'),
        (4, '', 'Find a coefficient when an expression in it is a root of a quadratic', 'ch4'),
        (5, '', 'Middle term of a finite decreasing AP', 'ch5'),
        (6, '', 'Side of a similar triangle from the two perimeters', 'ch6'),
        (7, '', 'Perpendicular bisector of a segment through the origin', 'ch7'),
        (8, '', 'Find A and B from tan(A + B) and tan(A − B)', 'ch8'),
        (9, '', 'Probability that a numbered ticket is a perfect square or cube', 'ch14'),
        (10, '', 'Revolutions of a wheel over a given distance', 'ch11'),
        (11, '', 'Surface area of the cuboid formed by joining two equal cubes', 'ch12'),
        (12, '', 'Share of a group from combined and separate means', 'ch13'),
        (13, '', 'Two dice, both numbers below a value', 'ch14'),
        (14, '', 'Length of a median of a triangle from its vertices', 'ch7'),
        (15, '', 'Radius from the arc length and area of a sector', 'ch11'),
        (16, '', 'Mode from mean and median by the empirical relation', 'ch13'),
        (17, '', 'Height of a kite from string length and tan of the angle', 'ch9'),
        (18, '', 'Probability of a card after some cards are removed', 'ch14'),
        (19, '', 'Fourth vertex of a parallelogram (assertion-reason)', 'ch7'),
        (20, '', 'Value of k when the zeros of a quadratic are reciprocals (assertion-reason)', 'ch2'),
        (21, '', 'Longest rod that measures three room dimensions exactly (HCF)', 'ch1'),
        (21, 'or', 'Bells ringing at different intervals: how often they ring together (LCM)', 'ch1'),
        (22, '', 'Prove a ratio of diagonal parts in a trapezium', 'ch6'),
        (22, 'or', 'Find a side using similar triangles from equal angles', 'ch6'),
        (23, '', 'Evaluate an expression in trigonometric ratios from tan θ', 'ch8'),
        (24, '', 'Area of a sector from the arc length and diameter', 'ch11'),
        (25, '', 'Two dice, probability that the product is prime', 'ch14'),
        (26, '', 'Prove that a number of the form a + b√3 is irrational', 'ch1'),
        (27, '', 'Value of an expression in the zeros of a quadratic', 'ch2'),
        (28, '', 'Number of sides of a polygon whose exterior angles form an AP', 'ch5'),
        (28, 'or', 'Sum of numbers between limits that are multiples of 4 or 5', 'ch5'),
        (29, '', 'Prove that a parallelogram circumscribing a circle is a rhombus', 'ch10'),
        (30, '', 'Ratio in which the x-axis divides a segment, and the point', 'ch7'),
        (31, '', 'Find and correct the error in a trigonometric simplification', 'ch8'),
        (31, 'or', 'Prove a trigonometric identity', 'ch8'),
        (32, '', 'Width of a grass strip around a park from its area (quadratic)', 'ch4'),
        (33, '', 'Prove the Basic Proportionality Theorem and apply it in a trapezium', 'ch6'),
        (34, '', 'Canvas needed and cost for a tent made of a cylinder and a cone', 'ch12'),
        (34, 'or', 'Toy made of a hemisphere and a cone: height from the volume', 'ch12'),
        (35, '', 'Heights and distances with a kite seen from the ground and from a roof', 'ch9'),
        (35, 'or', 'Distance between two ships seen from a lighthouse', 'ch9'),
        (36, '', 'Case: prices of two products from two months of sales', 'ch3'),
        (37, '', 'Case: tangents to a circular garden from an outside point', 'ch10'),
        (38, '', 'Case: modal class, median class and mean of test scores', 'ch13'),
    ],
    'bas27': [
        (1, '', 'LCM from the HCF and the two numbers', 'ch1'),
        (2, '', 'Value of (α − β)² for the zeros of a quadratic', 'ch2'),
        (3, '', 'Value of p for a unique solution of a pair of equations', 'ch3'),
        (4, '', 'Pair of equations for a fraction word problem', 'ch3'),
        (5, '', 'Condition for the roots of a quadratic to be reciprocals', 'ch4'),
        (6, '', 'nth term of an AP written with letters', 'ch5'),
        (7, '', 'Which term of an AP is a given number', 'ch5'),
        (8, '', 'Missing coordinate from a point dividing a segment in a ratio', 'ch7'),
        (9, '', 'Probability of the most frequent vowel in a word', 'ch14'),
        (10, '', 'Lower limit of the median class', 'ch13'),
        (11, '', 'Radius from the tangent length and the distance to the centre', 'ch10'),
        (12, '', 'Mode from mean and median by the empirical relation', 'ch13'),
        (13, '', 'Ladder reaching a window: height or distance', 'ch9'),
        (14, '', 'Evaluate an expression of standard trigonometric values', 'ch8'),
        (15, '', 'Side of a similar triangle from the two perimeters', 'ch6'),
        (16, '', 'Similar but not congruent triangles with a side ratio', 'ch6'),
        (17, '', 'Angle at the centre from the angle between two tangents', 'ch10'),
        (18, '', 'Surface area of the cuboid formed by joining two equal cubes', 'ch12'),
        (19, '', 'An impossible event on a die (assertion-reason)', 'ch14'),
        (20, '', 'Line through the midpoint parallel to a side (assertion-reason)', 'ch6'),
        (21, '', 'Smallest number which, increased by a value, is divisible by two numbers', 'ch1'),
        (21, 'or', 'Show that a power of a number can never end in zero', 'ch1'),
        (22, '', 'Trigonometric ratios from a relation between sin θ and cos θ', 'ch8'),
        (23, '', 'Value of p when a given number is a zero', 'ch2'),
        (24, '', 'Length of a common tangent segment from tangent lengths', 'ch10'),
        (25, '', 'Fourth vertex of a parallelogram', 'ch7'),
        (25, 'or', 'Relation between x and y for a point equidistant from two points', 'ch7'),
        (26, '', 'Prove that a number of the form a + b√5 is irrational', 'ch1'),
        (27, '', 'Prove a tangent-length relation for a circle inside a triangle', 'ch10'),
        (27, 'or', 'Prove an angle relation for two tangents from a point', 'ch10'),
        (28, '', 'Find y and the ratio for a point dividing a segment', 'ch7'),
        (29, '', 'Trigonometric expressions in a right triangle from two sides', 'ch8'),
        (30, '', 'Missing frequencies from the mean and total', 'ch13'),
        (30, 'or', 'Modal value of grouped data', 'ch13'),
        (31, '', 'Two-digit number from its digit sum and a relation with its reverse', 'ch3'),
        (32, '', 'Prove the Basic Proportionality Theorem', 'ch6'),
        (33, '', 'Speed of a train from the time saved (quadratic)', 'ch4'),
        (33, 'or', 'Numbers of marbles from a product condition (quadratic)', 'ch4'),
        (34, '', 'Largest hemisphere cut from a cube: surface area or volume', 'ch12'),
        (35, '', 'Speed of a vehicle seen from a height at two angles', 'ch9'),
        (35, 'or', 'Height of a pedestal from angles to a statue and its base', 'ch9'),
        (36, '', 'Case: sectors of a fan-shaped design and arc lengths', 'ch11'),
        (37, '', 'Case: trees planted by class sections form an AP', 'ch5'),
        (38, '', 'Case: probability of good and defective items', 'ch14'),
    ],
    'std26': [
        (1, '', 'Power of a prime in an LCM from the numbers', 'ch1'),
        (2, '', 'Distance of a point from the y-axis', 'ch7'),
        (3, '', 'Value of k so that two lines are not parallel', 'ch3'),
        (4, '', 'Side of a quadrilateral circumscribing a circle', 'ch10'),
        (5, '', 'Value of sec θ − tan θ from sec θ + tan θ', 'ch8'),
        (6, '', 'Which equation is not quadratic', 'ch4'),
        (7, '', 'Area of a region in a design of rings', 'ch11'),
        (8, '', 'Two dice, sum not equal to a value', 'ch14'),
        (9, '', 'Solve an equation in sin of a multiple angle', 'ch8'),
        (10, '', 'Number of pairs from the sum and HCF', 'ch1'),
        (11, '', 'Height of a cone from its base area and volume', 'ch12'),
        (12, '', 'Signs of coefficients when the zeros are equal', 'ch2'),
        (13, '', 'Area of a sector from radius and arc length', 'ch11'),
        (14, '', 'Perimeter of a triangle in a figure with similar triangles', 'ch6'),
        (15, '', 'Probability of choosing a vowel from a word, written as a fraction', 'ch14'),
        (16, '', 'Type of quadrilateral from its vertices', 'ch7'),
        (17, '', 'Effect on the median of adding a constant', 'ch13'),
        (18, '', 'Radius from the tangent length and the distance to the centre', 'ch10'),
        (19, '', 'A power of 5 can never end in zero (assertion-reason)', 'ch1'),
        (20, '', 'A trigonometric relation (assertion-reason)', 'ch8'),
        (21, '', 'Sum of the last ten terms of an AP', 'ch5'),
        (21, 'or', 'Middle term of a finite AP', 'ch5'),
        (22, '', 'Find A and B from sin(A + B) and cos(A − B)', 'ch8'),
        (23, '', 'Ratio of medians of similar triangles', 'ch6'),
        (24, '', 'Area grazed by animals tied at the corners of a triangle', 'ch11'),
        (24, 'or', 'Area of a major segment', 'ch11'),
        (25, '', 'Sides of a triangle circumscribing a circle from its area', 'ch10'),
        (26, '', 'Prove that the angle subtended by a segment of parallel tangents is 90°', 'ch10'),
        (27, '', 'Fewest rooms for teachers of three subjects in equal groups (HCF)', 'ch1'),
        (28, '', 'Zeros of a quadratic with surd coefficients, and checking the relations', 'ch2'),
        (29, '', 'Value of tan θ + cot θ from sin θ + cos θ', 'ch8'),
        (29, 'or', 'Prove a trigonometric identity', 'ch8'),
        (30, '', 'Probability in a coin-tossing game between two players', 'ch14'),
        (31, '', 'Monthly incomes from ratios of income and spending', 'ch3'),
        (31, 'or', 'Solve a pair of equations by graph and find a triangle’s area', 'ch3'),
        (32, '', 'Speed of a train from two journeys and a total time (quadratic)', 'ch4'),
        (33, '', 'Prove the Basic Proportionality Theorem and use it', 'ch6'),
        (34, '', 'Surface area of a cone with a cylindrical hole', 'ch12'),
        (34, 'or', 'Volume of an ice-cream cone filled and topped with a hemisphere', 'ch12'),
        (35, '', 'Missing frequency from the mode, then the mean', 'ch13'),
        (35, 'or', 'Median height from grouped data, then the mean by the empirical relation', 'ch13'),
        (36, '', 'Case: terms and sums of two APs', 'ch5'),
        (37, '', 'Case: distances and section points for picnic spots', 'ch7'),
        (38, '', 'Case: height of a monument from angles of elevation', 'ch9'),
    ],
}
ROWS = [{'paper': k, 'q': q, 'marks': _mk(q), 'format': _fmt(q), 'or': o == 'or', 'what': w, 'chapter': c}
        for k, rows in _R.items() for q, o, w, c in rows]


def for_chapter(chid):
    """The sample-paper questions from one chapter, grouped by paper, with links to the paper and its marking scheme."""
    out = []
    for k, p in PAPERS.items():
        rows = [r for r in ROWS if r['paper'] == k and r['chapter'] == chid]
        if rows:
            main = sum(r['marks'] for r in rows if not r['or'])
            out.append({'key': k, 'name': p['name'], 'qp': p['qp'], 'ms': p['ms'], 'marks': main,
                        'rows': [{'q': r['q'], 'marks': r['marks'], 'format': r['format'], 'or': r['or'], 'what': r['what']} for r in rows]})
    return out
