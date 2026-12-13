"""EduPulse-CAET: mock tests for CAET, the entrance test of IIT Delhi – Abu Dhabi, written by EduAakashaA in the CAET 2027 pattern.

Student (Premium member):  /caet-mock/                 centre: full 60-question mocks, one-hour subject parts, history, confidence picture
                           /caet-mock/test/<id>        the test page (questions without answers)
                           /caet-mock/submit/<id>      POST: a finished attempt, marked on the server (+4; -1 in Section 1 only; 0)
                           /caet-mock/result/<id>      report with the key and worked solutions: the student, their mentor, or an admin
"""
from flask import Blueprint, abort, jsonify, render_template, request, url_for
from flask_login import current_user, login_required

from app.decorators import premium_required
from app.extensions import db
from app.models_pulse import PulseCaetResult, PulseProfile
from app.routes.pulse import _ensure_profile
from app.services import caet

caet_bp = Blueprint('caet_mock', __name__, url_prefix='/caet-mock')


def _can_see(r):
    if r.user_id == current_user.id or current_user.is_admin:
        return True
    prof = db.session.get(PulseProfile, r.user_id)
    return bool(current_user.is_staff and prof and prof.mentor_id == current_user.id)


@caet_bp.route('/')
@premium_required
def home():
    sm = caet.summary(current_user.id)
    done = {}
    for r in caet.for_user(current_user.id):
        done.setdefault(r.mock, r)                                        # newest attempt of each test
    return render_template('pulse/caet.html', sm=sm, tests=caet.tests(), done=done, CONF=caet.CONF, SUBJECTS=caet.SUBJECTS, C=caet)


@caet_bp.route('/test/<tid>')
@premium_required
def take(tid):
    t = caet.test(tid) or abort(404)
    return render_template('pulse/caet_take.html', t=t, paper=caet.paper_for_browser(t), CONF=caet.CONF, timed=request.args.get('mode') != 'practice')


@caet_bp.route('/submit/<tid>', methods=['POST'])
@premium_required
def submit(tid):
    t = caet.test(tid) or abort(404)
    if (request.content_length or 0) > caet.MAX_BODY:
        return jsonify(ok=False, error='too large'), 413
    _ensure_profile()
    r, err = caet.save_result(current_user.id, t, request.get_json(silent=True))
    if err:
        return jsonify(ok=False, error=err), 400
    return jsonify(ok=True, id=r.id, url=url_for('caet_mock.report', rid=r.id))


@caet_bp.route('/result/<int:rid>')
@login_required
def report(rid):
    r = db.session.get(PulseCaetResult, rid) or abort(404)
    if not _can_see(r):
        abort(404)
    return render_template('pulse/caet_report.html', r=r, an=caet.analyse([r]), review=caet.review(r), CONF_LABEL=caet.CONF_LABEL, LETTERS=caet.LETTERS, C=caet, own=r.user_id == current_user.id)
