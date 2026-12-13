"""EduPulse-CAET: mock tests for CAET, the entrance test of IIT Delhi – Abu Dhabi: mocks written by EduAakashaA in the CAET 2027 pattern, and the official
previous-year papers (2024 to 2026) with their official answer keys, credited to IIT Delhi – Abu Dhabi.

Student (Premium member):  /caet-mock/                 centre: the mock test app (same engine as the JEE Main centre), history, confidence picture
                           /caet-mock/app              the app: full 60-question mocks and one-hour subject parts, timed or practice, Guess / Low / Medium / High
                                                       confidence on every answer, negative-marking tracker and review (app/data/caet_mock/app.html)
                           /caet-mock/data/<name>      the paper list (index.json) and each paper for the app
                           /caet-mock/test/<id>        the centre with one paper already open in the app (links from Member Home and the Mock tests page)
                           /caet-mock/img/<paper>/<nn>.webp  one question of an official previous-year paper, as printed
                           /caet-mock/submit/<id>      POST: a finished attempt, marked on the server with its paper's marking
                           /caet-mock/result/<id>      report with the key and worked solutions: the student, their mentor, or an admin
"""
import json
import os

from flask import Blueprint, Response, abort, jsonify, render_template, request, send_from_directory, url_for
from flask_login import current_user, login_required

from app.decorators import premium_required
from app.extensions import db
from app.models_pulse import PulseCaetResult, PulseProfile
from app.routes.pulse import _ensure_profile
from app.services import caet

caet_bp = Blueprint('caet_mock', __name__, url_prefix='/caet-mock')
_APP = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'caet_mock', 'app.html')
_html = {}


def _can_see(r):
    if r.user_id == current_user.id or current_user.is_admin:
        return True
    prof = db.session.get(PulseProfile, r.user_id)
    return bool(current_user.is_staff and prof and prof.mentor_id == current_user.id)


@caet_bp.route('/')
@premium_required
def home():
    y = request.args.get('y')
    return _centre(y if caet.test(y or '') else None, request.args.get('mode'))


def _centre(start_y, mode):
    sm = caet.summary(current_user.id)
    done = {}
    for r in caet.for_user(current_user.id):
        done.setdefault(r.mock, r)                                        # newest attempt of each test
    return render_template('pulse/caet.html', sm=sm, tests=caet.tests(), done=done, CONF=caet.CONF, SUBJECTS=caet.SUBJECTS, C=caet,
                           start_y=start_y, start_mode='practice' if start_y and mode == 'practice' else None)


@caet_bp.route('/app')
@premium_required
def app_page():
    if 'html' not in _html:
        with open(_APP, encoding='utf-8') as f:
            _html['html'] = f.read()
    y = request.args.get('y')
    cfg = {'memberName': current_user.name or '', 'memberId': 'EA%d' % current_user.id, 'dataPath': url_for('caet_mock.data', name='x.json').rsplit('/', 1)[0] + '/',
           'submitBase': url_for('caet_mock.submit', tid='F1')[:-2],
           'start': {'y': y, 'mode': 'practice' if request.args.get('mode') == 'practice' else 'mock'} if caet.test(y or '') else None}
    tag = '<script>window.EA_CONFIG = window.EA_CONFIG || {};</script>'
    html = _html['html'].replace(tag, '<script>window.EA_CONFIG = ' + json.dumps(cfg).replace('</', '<\\/') + ';</script>', 1)
    resp = Response(html, mimetype='text/html')
    resp.headers['Cache-Control'] = 'private, no-store'
    return resp


@caet_bp.route('/data/<name>')
@premium_required
def data(name):
    stem = name[:-5] if name.endswith('.json') else ''
    if stem == 'index':
        body = caet.app_index()
    else:
        t = caet.test(stem) or abort(404)
        body = caet.app_paper(t)
    resp = jsonify(body)
    resp.headers['Cache-Control'] = 'private, max-age=600'
    return resp


@caet_bp.route('/img/<pid>/<nn>.webp')
@premium_required
def img(pid, nn):
    f = caet.img_path(pid, nn) or abort(404)
    resp = send_from_directory(f[0], f[1], mimetype='image/webp', max_age=86400)
    resp.headers['Cache-Control'] = 'private, max-age=86400'
    return resp


@caet_bp.route('/test/<tid>')
@premium_required
def take(tid):
    caet.test(tid) or abort(404)
    return _centre(tid, request.args.get('mode'))                     # the centre page, with this paper already open in the app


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
