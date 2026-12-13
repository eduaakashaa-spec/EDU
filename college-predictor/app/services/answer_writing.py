"""Answer writing pages (members): one page per learning studio, at /answer-writing/<studio>, on how to write answers that score well.

Each page shows the board's paper pattern and how step marks are given, then six questions of the kinds the paper asks, each answered four ways
(Poor, Medium, Good, Excellent) on a handwritten-style ruled answer sheet with the examiner's marks in the margin, what separates the four answers
in understanding the concept and in reading the question, exam tips, common mistakes, careless mistakes, and a printable infographic sheet.

The answers are written by EduAakashaA to teach, in a handwriting typeface: they are not scans of real students' scripts, and the marking schemes
on the sheets are illustrative, written in the style of the board's own schemes (the paper pattern itself is the board's, with its source named).

One data file per studio, static/js/aw/<studio>.js, sets window.AW (shape and checks in tools/answer_writing/check.js, run by
tests/test_answer_writing.py). It is drawn by static/js/answer_writing.js with the styles in static/css/answer_writing.css, on
templates/answer_writing.html. A studio's page exists only once its data file does, so studios can be added one at a time. The studio keys are
the ones of services/studio_extras.py, and every chapter page with the add-on tabs links to its studio's page (templates/_sx_tabs.html)."""
import os

_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'js', 'aw')

# studio key: (hub endpoint, studio name, eyebrow line, board)
STUDIOS = {
    'physics': ('main.physics_studio', 'Physics Studio (Class 12)', 'CBSE Class 12 · Physics', 'CBSE'),
    'chemistry': ('main.chemistry_studio', 'Chemistry Studio (Class 12)', 'CBSE Class 12 · Chemistry', 'CBSE'),
    'maths12': ('main.maths12_studio', 'Maths Studio (Class 12)', 'CBSE Class 12 · Mathematics', 'CBSE'),
    'tnphysics12': ('main.tnphysics12_studio', 'Physics Studio (TN Class 12)', 'Tamil Nadu +2 · Physics', 'TN'),
    'tnchemistry12': ('main.tnchemistry12_studio', 'Chemistry Studio (TN Class 12)', 'Tamil Nadu +2 · Chemistry', 'TN'),
    'maths10': ('main.maths10_studio', 'Maths Studio (CBSE Class 10)', 'CBSE Class 10 · Mathematics', 'CBSE'),
    'science10': ('main.science10_studio', 'Science Studio (CBSE Class 10)', 'CBSE Class 10 · Science', 'CBSE'),
    'tnmaths10': ('main.tnmaths10_studio', 'Maths Studio (TN Class 10)', 'Tamil Nadu SSLC · Mathematics', 'TN'),
    'tnscience10': ('main.tnscience10_studio', 'Science Studio (TN Class 10)', 'Tamil Nadu SSLC · Science', 'TN'),
    'physics11': ('main.physics11_studio', 'Physics Studio (Class 11)', 'CBSE Class 11 · Physics', 'CBSE'),
    'chemistry11': ('main.chemistry11_studio', 'Chemistry Studio (Class 11)', 'CBSE Class 11 · Chemistry', 'CBSE'),
    'maths11': ('main.maths11_studio', 'Maths Studio (Class 11)', 'CBSE Class 11 · Mathematics', 'CBSE'),
    'accountancy11': ('main.accountancy11_studio', 'Accountancy Studio (Class 11)', 'CBSE Class 11 · Accountancy', 'CBSE'),
    'maths7': ('main.maths_studio', 'Maths Studio (Class 7)', 'Class 7 · Mathematics', 'CBSE'),
    'science7': ('main.science_studio', 'Science Studio (Class 7)', 'Class 7 · Science', 'CBSE'),
}
ORDER = list(STUDIOS)


def path(studio):
    return os.path.join(_JS, '%s.js' % studio)


def ready(studio):
    return studio in STUDIOS and os.path.exists(path(studio))


def page(studio):
    """What templates/answer_writing.html needs, or None when the studio has no page yet."""
    if not ready(studio):
        return None
    hub, name, eye, board = STUDIOS[studio]
    return {'studio': studio, 'hub': hub, 'name': name, 'eye': eye, 'board': board, 'file': 'js/aw/%s.js' % studio,
            'others': [(k, STUDIOS[k][1]) for k in ORDER if k != studio and ready(k)]}
