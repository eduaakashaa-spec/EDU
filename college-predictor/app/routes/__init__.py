import json
import os
from functools import lru_cache

from flask import Blueprint, redirect, render_template, request, url_for, Response, jsonify

from app.decorators import admin_required, premium_required, public_sample
from app.extensions import db

main_bp = Blueprint('main', __name__)


# Lightweight keep-alive endpoint — no DB, no templates, no data load.
# An external scheduler pings this so the Render free instance doesn't sleep.
@main_bp.route('/ping')
def ping():
    return Response('ok', mimetype='text/plain')


@main_bp.route('/robots.txt')
def robots_txt():
    lines = [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin/',
        'Disallow: /dashboard',
        f'Sitemap: {url_for("main.sitemap_xml", _external=True)}',
    ]
    return Response('\n'.join(lines) + '\n', mimetype='text/plain')


@main_bp.route('/sitemap.xml')
def sitemap_xml():
    from flask import current_app
    urls = []
    for rule in current_app.url_map.iter_rules():
        if (rule.endpoint.startswith('main.')
                and 'GET' in rule.methods
                and not rule.arguments
                and not rule.endpoint.endswith('_alias')
                and rule.endpoint not in ('main.ping', 'main.robots_txt', 'main.sitemap_xml')):
            urls.append(url_for(rule.endpoint, _external=True))
    body = ['<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u in sorted(set(urls)):
        body.append(f'  <url><loc>{u}</loc></url>')
    body.append('</urlset>')
    return Response('\n'.join(body), mimetype='application/xml')


def render_reference_page(filename: str, fallback_template: str, **context):
    # Every page is now a proper, styled Jinja template (clean HTML, no Hostinger
    # iframes), so we render the template directly. `filename` is kept only as a
    # label of the original live-site page this template was migrated from.
    return render_template(fallback_template, **context)


# =============================================================
# Core pages
# =============================================================
def _home_context():
    # Chapter 01 of the homepage: the free Organic Chemistry Studio and the premium studios
    from app.services.home_studios import FEATURED, STUDIOS, FILTERS
    return {'home_featured': FEATURED, 'home_studios': STUDIOS, 'home_studio_filters': FILTERS}


@main_bp.route('/')
def home():
    return render_reference_page('homepage.html', 'home.html', **_home_context())


# URL parity with the legacy Hostinger site
@main_bp.route('/homepage')
def homepage_alias():
    return render_reference_page('homepage.html', 'home.html', **_home_context())


@main_bp.route('/nri-admissions-guide')
def nri_guide():
    # one maintained guide: same page as /nri-admission (the old copy had drifted)
    return render_reference_page('nri-admission.html', 'nri_admission.html')


@main_bp.route('/josaa')
def josaa():
    return render_reference_page('josaa.html', 'josaa.html')


@main_bp.route('/iiits')
def iiits():
    return render_reference_page('iiits.html', 'iiits.html')


@main_bp.route('/annanri')
def annanri():
    return render_reference_page('annanri.html', 'annanri.html')


@main_bp.route('/dasa-seat-matrix')
def dasa_seat_matrix():
    return render_reference_page('dasa-seat-matrix.html', 'dasa_seat_matrix.html')


@main_bp.route('/dasa-admissions-guide')
def dasa_guide():
    return render_reference_page('dasa-admissions-guide.html', 'dasa_guide.html')


@main_bp.route('/nirf-ranking')
def nirf_ranking():
    return render_reference_page('nirf-ranking.html', 'nirf_ranking.html')


@main_bp.route('/neet-trends-2023-2025')
def neet_trends():
    # public page: NEET UG 2023-2025 scores, MBBS seats and MCC allotment compared (data: tools/neet_trends/data.py -> build.py writes static/js/neet_trends_data.js and the Excel file)
    return render_template('neet_trends.html')


@main_bp.route('/nirf-medical-ranking')
def nirf_medical():
    return render_template('nirf_medical.html')


@main_bp.route('/nirf-pharmacy-ranking')
def nirf_pharmacy():
    # public page: NIRF (India Rankings 2025) top 100 pharmacy institutes; data in static/js/nirf_pharmacy_data.js
    return render_template('nirf_pharmacy.html')


@main_bp.route('/nirf-management-ranking')
def nirf_management():
    # public page: NIRF (India Rankings 2025) top 100 management institutes; data in static/js/nirf_management_data.js
    return render_template('nirf_management.html')


@main_bp.route('/nirf-law-ranking')
def nirf_law():
    # public page: NIRF (India Rankings 2025) law institutes (40 ranked); data in static/js/nirf_law_data.js
    return render_template('nirf_law.html')


@main_bp.route('/nirf-architecture-ranking')
def nirf_architecture():
    # public page: NIRF (India Rankings 2025) architecture and planning institutes (40 ranked); data in static/js/nirf_arch_data.js
    return render_template('nirf_arch.html')


@main_bp.route('/jac-delhi-analytics')
def jac_delhi_analytics():
    # public page: JAC Delhi 2027 (DTU, NSUT, IIIT-D, IGDTUW, DSEU): dates, eligibility, categories, fees, campus map, top courses, branches, official closing ranks, predictor
    from app.services import jac_delhi
    return render_template('jac_delhi.html', data=jac_delhi.payload())


@main_bp.route('/jac-delhi-analytics/cutoffs.json')
def jac_delhi_cutoffs_json():
    # official JAC Delhi closing ranks (2024 R5, 2025 R1 and R5, 2026 R1-R4) for the predictor and analytics tabs
    from flask import send_file
    from app.services import jac_delhi
    return send_file(jac_delhi.CUTOFFS, mimetype='application/json', max_age=86400)


@main_bp.route('/tnea-analytics')
def tnea_analytics():
    # public page: TNEA 2027 (Tamil Nadu B.E./B.Tech): dates, cut-off formula, eligibility, communities, colleges map, top 20, branches, official 2026 closing marks, predictor
    from app.services import tnea_analytics as tnea
    return render_template('tnea_analytics.html', data=tnea.payload())


@main_bp.route('/tnea-analytics/cutoffs.json')
def tnea_cutoffs_json():
    # official TNEA 2026 closing marks per round (from the allotment lists), plus the 2025 portal sheet, for the predictor and analytics tabs
    from flask import send_file
    from app.services import tnea_analytics as tnea
    return send_file(tnea.CUTOFFS, mimetype='application/json', max_age=86400)


@main_bp.route('/keam-analytics')
def keam_analytics():
    # public page: KEAM 2027 (Kerala engineering): dates, eligibility, allotment categories, colleges map, top 20, branches, last-rank analytics, predictor
    from app.services import keam
    return render_template('keam.html', data=keam.payload())


@main_bp.route('/keam-analytics/lastranks.json')
def keam_lastranks_json():
    # official CEE Kerala last ranks, 2025 and 2026, Phase 1 and Phase 2 (compact), for the predictor and analytics tabs
    from flask import send_file
    from app.services import keam
    return send_file(keam.LASTRANKS, mimetype='application/json', max_age=86400)


@main_bp.route('/mht-cet-analytics')
def mhtcet_analytics():
    # public page: MHT CET 2027 and Maharashtra B.E./B.Tech CAP: dates, eligibility, top colleges with NIRF, branch analytics, cut-off calculator, predictor
    from app.services import mhtcet
    return render_template('mhtcet.html', data=mhtcet.payload())


@main_bp.route('/mht-cet-analytics/cutoffs.json')
def mhtcet_cutoffs_json():
    # official CAP Round I cut-offs 2023-2025 (compact), loaded by the predictor and analytics tabs
    from flask import send_file
    from app.services import mhtcet
    resp = send_file(mhtcet.CUTOFFS, mimetype='application/json', max_age=86400)
    return resp


@main_bp.route('/tn-board-12-analytics')
def tn_board_analytics():
    # public page: TN State Board (Matriculation) Class 12 PCM/PCB syllabus against JEE Main 2026 and NEET 2026; data in services/tn_board.py
    from app.services import tn_board
    return render_template('tn_board.html', data=tn_board.payload())


# =============================================================
# TNEA cluster
# =============================================================
@main_bp.route('/tnea2026')
def tnea2026():
    return render_reference_page('tnea2026.html', 'tnea2026.html')


# /tnea on the legacy site mirrors /tnea2026 content
@main_bp.route('/tnea')
def tnea_alias():
    return render_reference_page('tnea.html', 'tnea2026.html')


@main_bp.route('/tneamatrix')
def tneamatrix():
    return render_reference_page('tneamatrix.html', 'tneamatrix.html')


@main_bp.route('/tneapc')
def tneapc():
    return render_reference_page('tneapc.html', 'tneapc.html')


@main_bp.route('/tnea-cutoff')
def tnea_cutoff():
    return render_reference_page('tnea-cutoff.html', 'tnea_cutoff.html')


@main_bp.route('/tnea-simulator')
def tnea_simulator():
    return render_reference_page('tnea-simulator.html', 'tnea_simulator.html')


# =============================================================
# Professional & content pages
# =============================================================
@main_bp.route('/professional-exam')
def professional_exam():
    return render_reference_page('professional-exam.html', 'professional_exam.html')


@main_bp.route('/contact')
def contact():
    return render_reference_page('contact-us.html', 'contact.html')


# Legacy URL used on Hostinger
@main_bp.route('/contact-us')
def contact_alias():
    return render_reference_page('contact-us.html', 'contact.html')


@main_bp.route('/mbamca-program')
def mbamca():
    return render_reference_page('mbamca-program.html', 'mbamca.html')


@main_bp.route('/tancet')
def tancet():
    return render_reference_page('tancet.html', 'tancet.html')


@main_bp.route('/ea-library')
def ea_library():
    return render_reference_page('ea-library.html', 'ea_library.html')


@main_bp.route('/tancet-pulse')
def tancet_pulse():
    return render_reference_page('tancet-pulse.html', 'tancet_pulse.html')


@main_bp.route('/viteee-for-nri')
def viteee_nri():
    return render_reference_page('viteee-for-nri.html', 'viteee_nri.html')


# =============================================================
# Newly implemented pages (parity with Hostinger legacy)
# =============================================================
@main_bp.route('/amrita-aeee')
def amrita_aeee():
    return render_reference_page('amrita-aeee.html', 'amrita_aeee.html')


@main_bp.route('/nata')
def nata():
    return render_reference_page('nata.html', 'nata.html')


@main_bp.route('/nid')
def nid():
    return render_reference_page('nid.html', 'nid.html')


@main_bp.route('/cat')
def cat():
    return render_reference_page('cat.html', 'cat.html')


@main_bp.route('/josaa-assessment')
def josaa_assessment():
    return render_reference_page('josaa-assessment.html', 'josaa_assessment.html')


@main_bp.route('/student-assessment')
def student_assessment():
    return render_reference_page('student-assessment.html', 'student_assessment.html')


@main_bp.route('/conflict-assessment')
def conflict_assessment():
    return render_reference_page('conflict-assessment.html', 'conflict_assessment.html')


@main_bp.route('/stream-selection')
@premium_required
def stream_selection():
    return render_reference_page('stream-selection.html', 'stream_selection.html')


@main_bp.route('/exam-schedule')
def exam_schedule():
    from app.services import exam_page
    return render_template('exam_schedule.html', cats=exam_page.CATEGORIES, stats=exam_page.counts(),
                           milestones=exam_page.MILESTONES, filters=exam_page.FILTERS, verified=exam_page.VERIFIED,
                           tdata=exam_page.timeline_data(), dl={r[0]: exam_page.deadlines_for(r[0]) for _c, r in exam_page.all_exams()})


@main_bp.route('/exam-schedule.ics')
def exam_schedule_ics():
    from flask import Response
    from app.services import exam_page
    return Response(exam_page.all_ics(), mimetype='text/calendar', headers={
        'Content-Disposition': 'attachment; filename="India-Entrance-Exams-2026-27-EduAakashaa.ics"'})


@main_bp.route('/exam-schedule/deadlines.ics')
def exam_schedule_deadlines_ics():
    from flask import Response
    from app.services import exam_page
    return Response(exam_page.deadlines_ics(), mimetype='text/calendar', headers={
        'Content-Disposition': 'attachment; filename="Entrance-Exam-Deadlines-2026-27-EduAakashaa.ics"'})


@main_bp.route('/exam-schedule/<exam_id>.ics')
def exam_schedule_one_ics(exam_id):
    from flask import Response, abort
    from app.services import exam_calendar, exam_page
    ev = exam_page.as_event(exam_page.find(exam_id)) if exam_page.find(exam_id) else None
    if not ev:
        abort(404)
    return Response(exam_calendar.make_ics([ev] + exam_page.milestone_events(exam_id), ev.name), mimetype='text/calendar', headers={
        'Content-Disposition': f'attachment; filename="{exam_id}-eduaakashaa.ics"'})


@main_bp.route('/join-our-team')
def join_our_team():
    return render_reference_page('join-our-team.html', 'join_our_team.html', sent=request.args.get('sent') == '1', error=None, form={})


@main_bp.route('/teach-with-us')
def teach_with_us():
    """Tutor invitation landing page: Grade 6 to 12, JEE, UCEED and other exams, 1-to-1 NRI coaching, online only.
    Its buttons open the Register your interest form on /join-our-team (ref=tutor-page)."""
    return render_template('teach_with_us.html')


@main_bp.route('/join-our-team/interest', methods=['POST'])
def join_interest():
    """Public form on /join-our-team: a tutor or mentor registers their interest. Saved as a lead (source 'join-team') for the admin Leads inbox and forwarded to info@; nothing is sent to the person."""
    import json as _json
    import re as _re
    from app.models import PageLead
    f = request.form
    if (f.get('website') or '').strip():                                   # honeypot: bots fill every field
        return redirect(url_for('main.join_our_team', sent=1) + '#register')
    pick = lambda k, n=200: (f.get(k) or '').strip()[:n]
    name, email, phone = pick('name', 150), pick('email').lower(), _re.sub(r'[\s\-().]', '', pick('phone', 40))
    role = pick('role', 40) if pick('role', 40) in ('Tutor', 'Career counsellor / mentor', 'Both') else ''
    err = None
    if not name:
        err = 'Please tell us your name.'
    elif not _re.match(r'^[^@\s]+@[^@\s]+\.[^@\s]+$', email):
        err = 'Please enter a valid email address.'
    elif not _re.fullmatch(r'\+?\d{8,15}', phone):
        err = 'Please enter a valid phone number (8 to 15 digits, with country code if outside India).'
    elif not role:
        err = 'Please choose Tutor, Career counsellor / mentor, or Both.'
    if err:
        return render_template('join_our_team.html', sent=False, error=err, form={k: pick(k, 400) for k in ('name', 'email', 'phone', 'role', 'city', 'qualification', 'experience', 'focus', 'availability', 'linkedin', 'message')}), 400
    payload = {k: pick(k, 1000 if k == 'message' else 300) for k in ('role', 'city', 'qualification', 'experience', 'focus', 'availability', 'linkedin', 'message')}
    payload['ref'] = pick('ref', 40)
    db.session.add(PageLead(source='join-team', name=name, email=email, phone=phone, payload_json=_json.dumps(payload, ensure_ascii=False)))
    db.session.commit()
    try:
        _forward_join_request(name, email, phone, payload)
    except Exception:                                                      # the lead is saved; never fail the form over email
        import logging
        logging.getLogger(__name__).exception('Join our Team: forward to info@ failed for %s', email)
    return redirect(url_for('main.join_our_team', sent=1) + '#register')


JOIN_FORWARD_TO = 'info@eduaakashaa.com'


def _forward_join_request(name, email, phone, payload):
    """Forward each Register your interest request to the team inbox (info@). One email per request, best effort:
    the lead is already saved in Leads, so a mail failure (for example the daily email limit) never loses it.
    Reply-To is the person, so the team can answer straight from the inbox."""
    from flask import current_app
    from app.services.mailer import send_async
    to = (current_app.config.get('JOIN_FORWARD_EMAIL') or JOIN_FORWARD_TO).strip()
    labels = (('role', 'Role'), ('focus', 'Subjects / exams'), ('qualification', 'Qualification'), ('experience', 'Experience'),
              ('availability', 'Availability (IST)'), ('city', 'City'), ('linkedin', 'LinkedIn'), ('ref', 'Came from'), ('message', 'About them'))
    lines = [f'{name} registered interest in teaching with EduAakashaA.', '', f'  Email : {email}', f'  Phone : {phone}']
    lines += [f'  {lab:<17}: {payload.get(k) or "-"}' for k, lab in labels]
    lines += ['', 'Saved in Admin > Leads (source join-team). Reply to this email to write to them.']
    role = payload.get('role') or 'Tutor'
    send_async(to, f'New {role.lower()} request: {name}', '\n'.join(lines), reply_to=email)


# Gated portals – require login to view content
@main_bp.route('/stream-selectionea')
def stream_selection_ea():
    return render_reference_page('stream-selectionea.html', 'stream_selection_ea.html')


@main_bp.route('/josaaea-members')
@premium_required
def josaa_ea_members():
    return render_reference_page('josaaea-members.html', 'josaa_ea_members.html')


# =============================================================
# New pages (from eduaakashaa.in navigation)
# =============================================================
@main_bp.route('/dasa-predictor')
def dasa_predictor_alias():
    # Live site uses /dasa-predictor for the same predictor experience
    return render_reference_page('dasa-predictor.html', 'dasa_guide.html')


@main_bp.route('/mbamca')
def mbamca_alias():
    # Live site uses /mbamca in navigation
    return render_reference_page('mbamca-program.html', 'mbamca.html')


@main_bp.route('/per-assessment')
def per_assessment():
    return render_reference_page('per-assessment.html', 'per_assessment.html')


@main_bp.route('/career-path')
def career_path():
    return render_reference_page('career-path.html', 'career_path.html')


@main_bp.route('/members-report')
@premium_required
def members_report():
    return render_reference_page('members-report.html', 'members_report.html')


@main_bp.route('/tnea-expert-guidance')
def tnea_expert_guidance():
    return render_reference_page('tnea-expert-guidance.html', 'tnea_expert_guidance.html')


@main_bp.route('/videos-library')
def videos_library():
    return render_reference_page('videos-library.html', 'videos_library.html')


@main_bp.route('/nri-admission')
def nri_admission():
    return render_reference_page('nri-admission.html', 'nri_admission.html')


# =============================================================
# New public content pages (eduaakashaa.in nav parity) — built from live captures
# =============================================================
@main_bp.route('/dasa-2026')
@main_bp.route('/dasa-2027')
def dasa_2026():
    return render_reference_page('dasa-2026.html', 'dasa_2026.html')


@main_bp.route('/dasa-2025-vs-2026')
def dasa_2025_vs_2026():
    return render_reference_page('dasa-2025-vs-2026.html', 'dasa_2025_vs_2026.html')


@main_bp.route('/dasa-strategic-approach')
def dasa_strategic_approach():
    return render_reference_page('dasa-strategic-approach.html', 'dasa_strategic_approach.html')


@main_bp.route('/dasa2025-ranks')
def dasa2025_ranks():
    return render_reference_page('dasa2025-ranks.html', 'dasa2025_ranks.html')


@main_bp.route('/dasa2026-schedule')
def dasa2026_schedule():
    return render_reference_page('dasa2026-schedule.html', 'dasa2026_schedule.html')


@main_bp.route('/enggcolleges-india')
def enggcolleges_india():
    return render_reference_page('enggcolleges-india.html', 'enggcolleges_india.html')


@main_bp.route('/nirf-analytic')
def nirf_analytic():
    return render_reference_page('nirf-analytic.html', 'nirf_analytic.html')


@main_bp.route('/tnea-colleges')
def tnea_colleges():
    return render_reference_page('tnea-colleges.html', 'tnea_colleges.html')


@main_bp.route('/free-report')
def free_report():
    return render_reference_page('free-report.html', 'free_report.html')


@main_bp.route('/branch-fitness-assessment')
def branch_fitness_assessment():
    return render_reference_page('branch-fitness-assessment.html', 'branch_fitness_assessment.html')


@main_bp.route('/about')
def about():
    return render_reference_page('about.html', 'about.html')


# =============================================================
# Membership / member-facing pages (wired to auth + membership system)
# =============================================================
@main_bp.route('/members-registration')
def members_registration():
    # Public premium-membership page with the application form (posts to membership.apply)
    return render_template('members_registration.html')


# Legacy alias used in live nav
@main_bp.route('/premium-membership')
def premium_membership():
    return redirect(url_for('main.members_registration'))


@main_bp.route('/members-login')
def members_login():
    return redirect(url_for('auth.login'))


# =============================================================
# EA Team / Counsellor Portal — internal staff tools (admin only).
#
# The interactive tools still run on the existing Google Apps Script /
# Sheets backend. We gate ENTRY with our own RBAC (admin tier) and hand
# off to the live tool; each body is swapped for an in-app version as it
# is migrated (Choice Builder PRO code pending from the team).
# =============================================================


def _portal_tool(title, desc, live_url, features):
    return render_template('portal_tool.html', tool_title=title,
                           tool_desc=desc, live_url=live_url, features=features)


@main_bp.route('/ea-admin-portal')
@admin_required
def ea_admin_portal():
    # The in-app EA Admin Control Panel replaces the legacy Apps Script portal.
    return redirect(url_for('admin_portal.home'))


@main_bp.route('/choice-builder')
def choice_builder_alias():
    # short URL for the Choice Builder PRO tool (which itself requires Premium access)
    return redirect(url_for('main.choice_builder_pro'), code=301)


@main_bp.route('/choice-builder-pro')
@premium_required        # included in Premium Portal Access (admins pass too)
def choice_builder_pro():
    # The full DASA 2026 Choice Builder PRO + Allotment Analyzer tool, migrated
    # in-app from the team's build (client-side D3 / Chart.js, no backend).
    return render_template('choice_builder_pro.html')


@main_bp.route('/dasa2026-expert-report')
@admin_required
def dasa2026_expert_report():
    return _portal_tool(
        'DASA 2026 Expert Report',
        'Generate the personalised DASA/CIWG decision-matrix report for a student.',
        url_for('main.dasa_prediction_report'),     # the DASA expert portal page was removed; the prediction report is the nearest tool
        [{'icon': '\U0001F3AF', 'title': 'College predictor', 'text': 'NITs & IIITs decision-matrix tuned to the JEE rank.'},
         {'icon': '\U0001F9ED', 'title': 'Choice strategy', 'text': 'CIWG vs Non-CIWG option analysis and ordering.'},
         {'icon': '\U0001F468‍\U0001F3EB', 'title': 'Expert guidance', 'text': 'Counsellor support through choice filling.'}])


# =============================================================
# Premium member tools / analyses (premium tier required)
# =============================================================
def _premium(title, desc, features):
    return render_template('premium_tool.html', tool_title=title,
                           tool_desc=desc, features=features)


@main_bp.route('/dasa-prediction-report')
@premium_required
def dasa_prediction_report():
    return _premium('DASA Prediction Report', 'Your personalised DASA/CIWG college-prediction report, member edition.',
                    [{'icon': '\U0001F3AF', 'title': 'Personalised choice-filling report', 'text': 'Colleges and branches matched to your DASA rank and quota, in the order to fill them.'},
                     {'icon': '\U0001F4CA', 'title': 'Chance analysis', 'text': 'Safe / moderate / reach classification for every option.'},
                     {'icon': '\U0001F4DD', 'title': 'Counsellor notes', 'text': 'Expert commentary added to your report before delivery.'}])


# The pages below are full ports of the live-site premium content
# (migrated from the Hostinger embeds; see migration/ notes).
@main_bp.route('/mentorship-templates')
@admin_required
def mentorship_templates():
    from app.data.mentorship_templates import GROUPS, GUIDELINES
    from app.services.company import fill_bank_details
    return render_template('mentorship_templates.html', groups=fill_bank_details(GROUPS), guidelines=GUIDELINES)


# Legacy eduaakashaa.in paths (printed QR codes, old links) that now live elsewhere
@main_bp.route('/tnea-2026')
def tnea_2026_legacy():
    return redirect(url_for('main.tnea2026'), code=301)


@main_bp.route('/services')
def services_legacy():
    return redirect(url_for('main.premium_membership'), code=301)


@main_bp.route('/internship-programs')
def internship_programs_legacy():
    return redirect(url_for('main.contact'), code=301)


@main_bp.route('/josaa-2026-analytics')
@premium_required
def josaa_2026_analytics():
    # premium page: JoSAA 2026 seats and Round 1 to 5 ranks (data: app/static/data/josaa_2026.json, built by tools/josaa2026/build.py)
    return render_template('josaa_2026_analytics.html')


@main_bp.route('/neet-mbbs-seats-2025-analytics')
@premium_required
def neet_seats_2025():
    # premium page: NMC MBBS seat matrix 2025-26 (data: app/static/data/neet_seats_2025.json, built by tools/neet_seats/build.py)
    return render_template('neet_seats_2025.html')


@main_bp.route('/dasa-2026-analytics')
@premium_required
def dasa_2026_analytics():
    return render_template('dasa_2026_analytics.html')


@main_bp.route('/medicine')
def medicine():
    # overview of every medicine entrance-exam page (the list lives in services/medicine_hub.py)
    from app.services import medicine_hub
    return render_template('medicine_hub.html', pages=medicine_hub.PAGES)


@main_bp.route('/neet-2027')
@main_bp.route('/neet-ug-2027')
def neet_2027():
    # public page: what is and is not announced for NEET UG 2027, pattern, eligibility, counselling and a preparation plan (keep dates in step with the NTA notice)
    return render_template('neet_2027.html')


@main_bp.route('/jee-main-2027-registration')
def jee_registration():
    # public page for members and visitors: JEE Main 2027 registration, from the EduAakashaA NRI registration guide (31 Oct 2026); keep dates in step with the NTA notice
    from app.data import jee_registration as d
    return render_template('jee_registration.html', d=d)


@main_bp.route('/jee-registration')
@main_bp.route('/jee-main-registration')
def jee_registration_alias():
    return redirect(url_for('main.jee_registration'), code=301)


@main_bp.route('/jee-main-2027-paper-2-barch-bplanning')
def jee_paper2():
    # public page: JEE Main 2027 Paper 2A (B.Arch) and 2B (B.Planning): deadlines, pattern, syllabus, interest check; from NTA's 2027 bulletin and syllabus, keep in step with NTA notices
    from app.data import jee_paper2 as d
    return render_template('jee_paper2.html', d=d)


@main_bp.route('/neikkarapatti-palani')
def nkp_landing():
    # public promotion page: complimentary membership for Grade 12 students of Neikkarapatti and Palani (code NKP), English and Tamil; the form posts to nkp_register
    return render_template('nkp_landing.html')


@main_bp.route('/nkp')
@main_bp.route('/palani')
@main_bp.route('/neikkarapatti')
def nkp_alias():
    return redirect(url_for('main.nkp_landing'), code=301)


@main_bp.route('/members-registration/nri-week', methods=['POST'])
def nri_week_register():
    """Public: one week of complimentary Premium for NRI students (form on /members-registration#apply). With auto-enrolment on
    (Admin > Campaign registrations) a valid registration is activated at once and the login is emailed (services/campaign.py)."""
    from app.services import campaign as cp
    xff = request.headers.get('X-Forwarded-For', '')
    ip = (xff.split(',')[0].strip() if xff else request.remote_addr) or 'unknown'
    if not cp.rate_ok(ip):
        return jsonify(ok=False, error='Too many attempts from this connection. Please try again in an hour or WhatsApp us.'), 429
    status, payload = cp.nri_signup(request.get_json(silent=True), ip)
    return jsonify(payload), status


@main_bp.route('/neikkarapatti-palani/register', methods=['POST'])
def nkp_register():
    """Public registration for the complimentary membership. Stores a registration (status New): an admin verifies and activates it."""
    from app.services import campaign as cp
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(ok=False, error='Please fill in the form and try again.', error_ta='படிவத்தை நிரப்பி மீண்டும் முயற்சிக்கவும்.'), 400
    xff = request.headers.get('X-Forwarded-For', '')
    ip = (xff.split(',')[0].strip() if xff else request.remote_addr) or 'unknown'
    if not cp.rate_ok(ip):
        return jsonify(ok=False, error='Too many attempts from this connection. Please try again in an hour or call us.',
                       error_ta='அதிக முயற்சிகள். ஒரு மணி நேரம் கழித்து முயற்சிக்கவும் அல்லது எங்களை அழைக்கவும்.'), 429
    clean, en, ta = cp.validate(data)
    if clean is None:
        return jsonify(ok=False, error=en, error_ta=ta), 400
    reg, created = cp.register(clean, ip)
    if created:
        cp.send_received(reg)
        cp.notify_team(reg)
    return jsonify(ok=True, reference=reg.reference, existing=not created)


@main_bp.route('/bplanning-planner-2027')
def bplanning_planner():
    # public page for members and visitors: interactive JEE Main Paper 2B (B.Planning) planner, built from two complete Paper 2B papers (2025, 2023); progress stays in the browser
    return render_template('bplanning_planner.html')


@main_bp.route('/bplanning-planner')
@main_bp.route('/jee-paper-2b-planner')
def bplanning_planner_alias():
    return redirect(url_for('main.bplanning_planner'), code=301)


@main_bp.route('/jee-paper-2')
@main_bp.route('/jee-main-paper-2')
@main_bp.route('/jee-barch-bplanning')
def jee_paper2_alias():
    return redirect(url_for('main.jee_paper2'), code=301)


@main_bp.route('/nid-papers-analysis')
def nid_papers():
    # public page: NID DAT past papers analysed (format by year, topic mix, open-task themes), free sample questions, links to the mock centre and the NID add-on; data in app/data/nid_papers.py and app/data/nid/analysis.json
    from app.data import nid_papers as d
    return render_template('nid_papers.html', d=d, **d.context())


@main_bp.route('/nid-previous-papers')
@main_bp.route('/nid-mock-test')
@main_bp.route('/nid-dat-papers')
def nid_papers_alias():
    return redirect(url_for('main.nid_papers'), code=301)


@main_bp.route('/nift-papers-analysis')
def nift_exam():
    # public page: NIFT GAT / CAT past papers analysed (format by year, section mix, CAT themes), free sample questions, links to the mock centre; data in app/data/nift_exam.py and app/data/nift/analysis.json
    from app.data import nift_exam as d
    return render_template('nift_exam.html', **d.context())


@main_bp.route('/nift-previous-papers')
@main_bp.route('/nift-mock-test')
@main_bp.route('/nift-gat-papers')
def nift_exam_alias():
    return redirect(url_for('main.nift_exam'), code=301)


@main_bp.route('/neet-papers-analysis')
def neet_exam():
    # public page: NEET (UG) 2018 to 2026 papers analysed (questions by year and subject, topics, marking), free sample questions, links to the mock centre; data in app/data/neet_exam.py and app/data/neet/analysis.json
    from app.data import neet_exam as d
    return render_template('neet_exam.html', **d.context())


@main_bp.route('/school-class-8-12')
@main_bp.route('/school')
def school():
    # public page: tools for Class 8 to 12 students and parents by class and stream (Explorer, TN Class 10, PCM and PCB analytics, Olympiads, boards, free mocks); data in app/data/school.py
    from app.data import school as d
    return render_template('school.html', **d.context())


@main_bp.route('/elite-mentorship-grade-11-12')
@main_bp.route('/elite-mentorship')
def elite_mentorship():
    # public programme page (School menu): Elite Mentorship for Grade 11 and 12: scope, benefits, roadmap, tracks, brochure and poster
    return render_template('elite_mentorship.html')


@main_bp.route('/cbse-class-12-boards-2027')
def cbse12_boards():
    # public page (School menu): CBSE Class 12 2027 date sheet, road map, calendar, syllabus gap finder, study planner and PDF reports
    return render_template('cbse12_boards.html')


_CBSE12_ASSETS = {'jspdf.umd.min.js': 'text/javascript'}


@main_bp.route('/cbse-class-12-boards-2027/tool/')
@main_bp.route('/cbse-class-12-boards-2027/tool/<path:filename>')
def cbse12_boards_tool(filename='index.html'):
    """The self-contained planner (app/data/cbse12, the owner's published page) and its fonts and PDF library. The page is sandboxed: it runs in
    its own opaque origin, so its scripts cannot read this site's cookies or pages. Fonts and the library are public files, so they allow any origin."""
    import os
    import re
    from flask import abort, current_app, send_file
    base = os.path.join(current_app.root_path, 'data', 'cbse12')
    if filename == 'index.html':
        resp = send_file(os.path.join(base, 'index.html'), mimetype='text/html', max_age=0)
        resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
        resp.headers['Cache-Control'] = 'public, no-cache'
    elif filename in _CBSE12_ASSETS or re.fullmatch(r'fonts/[A-Za-z0-9-]+\.ttf', filename):
        path = os.path.join(base, *filename.split('/'))
        if not os.path.isfile(path):
            abort(404)
        resp = send_file(path, mimetype=_CBSE12_ASSETS.get(filename, 'font/ttf'), max_age=86400)
        resp.headers['Access-Control-Allow-Origin'] = '*'
    else:
        abort(404)
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    return resp


# ---- Career Explorers: Premium only. Everyone else lands on the one public promotion page (/career-explorers), which leads to membership.
_EXPLORER_SLUGS = {'main.career_explorer': 'engineering', 'main.career_explorer_tool': 'engineering', 'main.commerce_explorer': 'commerce',
                   'main.commerce_explorer_tool': 'commerce', 'main.medicine_explorer': 'medicine', 'main.medicine_explorer_tool': 'medicine',
                   'main.law_explorer': 'law', 'main.law_explorer_tool': 'law', 'main.design_explorer': 'design', 'main.design_explorer_tool': 'design'}


def _explorer_premium(f):
    """Premium members (and admins) open the explorer; anyone else is sent to the public promotion page at that explorer's card."""
    from functools import wraps
    from flask_login import current_user

    @wraps(f)
    def wrapped(*args, **kwargs):
        from app.services import tool_access
        ok = False
        if current_user.is_authenticated:
            mode = tool_access.request_mode(current_user)
            if mode == 'deny':
                return render_template('tool_blocked.html'), 403
            ok = current_user.is_premium or mode == 'allow'
        if not ok:
            return redirect(url_for('main.career_explorers', locked=_EXPLORER_SLUGS.get(request.endpoint, '')) + '#' + _EXPLORER_SLUGS.get(request.endpoint, 'explorers'))
        return f(*args, **kwargs)
    return wrapped


@main_bp.route('/career-explorers')
def career_explorers():
    # public promotion page for the five Premium career explorers (engineering, commerce, medicine and health, law, architecture and design)
    from flask_login import current_user
    from app.data.career_explorers import EXPLORERS
    member = current_user.is_authenticated and current_user.is_premium
    return render_template('career_explorers.html', explorers=EXPLORERS, member=member, locked=request.args.get('locked', ''))


@main_bp.route('/career-explorer')
@main_bp.route('/career-explorers-premium')
def career_explorers_alias():
    return redirect(url_for('main.career_explorers'), code=301)


@main_bp.route('/engineering-career-explorer')
@_explorer_premium
def career_explorer():
    # Premium page (School and DASA / NRI menus; others go to /career-explorers): engineering branches, careers, skills, AI impact, pathways, a fit quiz and ROI for Class 12 and NRI families
    return render_template('career_explorer.html')


@main_bp.route('/engineering-career-explorer/tool')
@_explorer_premium
def career_explorer_tool():
    """The self-contained explorer (app/data/career_explorer/index.html, the owner's page). Sandboxed: it runs in its own opaque origin,
    so its scripts cannot read this site's cookies or pages."""
    import os
    from flask import current_app, send_file
    resp = send_file(os.path.join(current_app.root_path, 'data', 'career_explorer', 'index.html'), mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'public, no-cache'
    return resp


@main_bp.route('/commerce-career-explorer')
@_explorer_premium
def commerce_explorer():
    # Premium page (School menu; others go to /career-explorers): commerce courses (B.Com, CA, CS, CMA, ACCA, economics, BBA, IPM, finance, law, actuarial, analytics), careers, AI impact, pathways, a fit quiz and ROI for Class 11-12 and NRI families
    return render_template('commerce_explorer.html')


@main_bp.route('/commerce-career-explorer/tool')
@_explorer_premium
def commerce_explorer_tool():
    """The self-contained explorer (app/data/commerce_explorer/index.html). Sandboxed like the engineering one: it runs in its own opaque origin,
    so its scripts cannot read this site's cookies or pages."""
    import os
    from flask import current_app, send_file
    resp = send_file(os.path.join(current_app.root_path, 'data', 'commerce_explorer', 'index.html'), mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'public, no-cache'
    return resp


@main_bp.route('/medicine-career-explorer')
@_explorer_premium
def medicine_explorer():
    # Premium page (Medicine menu, School page; others go to /career-explorers): medicine and health courses (MBBS, BDS, AYUSH, nursing, pharmacy, physiotherapy, allied health, veterinary, biotech, public health, psychology, biomedical engineering), careers, AI impact, a fit quiz and ROI for Class 11-12 and NRI families
    return render_template('medicine_explorer.html')


@main_bp.route('/medicine-career-explorer/tool')
@_explorer_premium
def medicine_explorer_tool():
    """The self-contained explorer (app/data/medicine_explorer/index.html). Sandboxed like the engineering and commerce ones: it runs in its own
    opaque origin, so its scripts cannot read this site's cookies or pages."""
    import os
    from flask import current_app, send_file
    resp = send_file(os.path.join(current_app.root_path, 'data', 'medicine_explorer', 'index.html'), mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'public, no-cache'
    return resp


@main_bp.route('/law-career-explorer')
@_explorer_premium
def law_explorer():
    # Premium page (School menu, School page; others go to /career-explorers): law courses and routes (five-year LLB, three-year LLB, judiciary, litigation, law firms, in-house, study abroad), careers, pay, AI outlook, an ROI view and a fit quiz
    return render_template('law_explorer.html')


@main_bp.route('/law-career-explorer/tool')
@_explorer_premium
def law_explorer_tool():
    """The self-contained explorer (app/data/law_explorer/index.html). Sandboxed like the other explorers: it runs in its own
    opaque origin, so its scripts cannot read this site's cookies or pages."""
    import os
    from flask import current_app, send_file
    resp = send_file(os.path.join(current_app.root_path, 'data', 'law_explorer', 'index.html'), mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'public, no-cache'
    return resp


@main_bp.route('/design-career-explorer')
@_explorer_premium
def design_explorer():
    # Premium page (School menu, Architecture menu, School page; others go to /career-explorers): architecture and design courses (B.Arch, B.Planning, interiors, product, communication, UX, fashion, animation, fine arts), careers, pay, AI outlook, an ROI view and a fit quiz
    return render_template('design_explorer.html')


@main_bp.route('/design-career-explorer/tool')
@_explorer_premium
def design_explorer_tool():
    """The self-contained explorer (app/data/design_explorer/index.html). Sandboxed like the other explorers: it runs in its own
    opaque origin, so its scripts cannot read this site's cookies or pages."""
    import os
    from flask import current_app, send_file
    resp = send_file(os.path.join(current_app.root_path, 'data', 'design_explorer', 'index.html'), mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'public, no-cache'
    return resp


@main_bp.route('/olympiad-exam-guide')
def olympiad_exam():
    # public page: Indian Olympiads (IOQM, RMO, INMO, NSE, INO) stages, 2026-27 dates, eligibility, format, selection, practice, free sample questions, read from official pages; data in app/data/olympiad_exam.py
    from app.data import olympiad_exam as d
    return render_template('olympiad_exam.html', **d.context())


@main_bp.route('/olympiad-exams')
@main_bp.route('/olympiads')
@main_bp.route('/olympiad-mock-test')
def olympiad_exam_alias():
    return redirect(url_for('main.olympiad_exam'), code=301)


@main_bp.route('/sat-exam-guidelines')
def sat_exam():
    # public page: Digital SAT guidelines (dates, fees, registration, ID, test day, format, content, scoring, preparation) from College Board pages, free sample questions, links to EduPulse-SAT; data in app/data/sat_exam.py
    from app.data import sat_exam as d
    return render_template('sat_exam.html', **d.context())


@main_bp.route('/sat-exam')
@main_bp.route('/sat-guidelines')
@main_bp.route('/sat-mock-test')
def sat_exam_alias():
    return redirect(url_for('main.sat_exam'), code=301)


@main_bp.route('/neet-previous-papers')
@main_bp.route('/neet-mock-test')
@main_bp.route('/neet-question-papers')
def neet_exam_alias():
    return redirect(url_for('main.neet_exam'), code=301)


@main_bp.route('/explorer-test')
def explorer_landing():
    # public page: EduPulse-Explorer for Grades 7 to 10 (what it is, exam families, spaced review, six free questions); data in app/data/explorer_landing.py
    from app.data import explorer_landing as d
    return render_template('explorer_landing.html', **d.context())


@main_bp.route('/grade-7-10-mock-test')
@main_bp.route('/discovery-test-grade-7-10')
def explorer_alias():
    return redirect(url_for('main.explorer_landing'), code=301)


@main_bp.route('/engineering-colleges-by-city')
def engineering_cities():
    # public page: top NIRF-ranked engineering colleges per city region and state with fee, eligibility and NRI quota; data in app/data/eng_cities.py, eng_cities.json, eng_colleges.json
    from app.data import eng_cities as d
    ctx = d.context()
    eng = dict(cities=ctx['cities'], states=ctx['states'], colleges=ctx['colleges'], tile=url_for('static', filename='img/colleges/'), types=d.TYPE_LABEL)
    return render_template('engineering_cities.html', d=d, cities=ctx['cities'], states=ctx['states'], colleges=ctx['colleges'], eng=eng)


@main_bp.route('/top-engineering-colleges')
@main_bp.route('/engineering-colleges-by-state')
@main_bp.route('/engineering-colleges-city')
def engineering_cities_alias():
    return redirect(url_for('main.engineering_cities'), code=301)


@main_bp.route('/architecture-planning-india')
def architecture_planning():
    # public page: B.Arch and B.Planning colleges state by state, admission routes, fees, placements, NRI quota, NIRF 2025, JoSAA 2026; data in app/data/arch_planning.py and arch_colleges.json
    from app.data import arch_planning as d
    return render_template('architecture_planning.html', d=d, **d.guide_context())


@main_bp.route('/architecture-planning-analytics')
def architecture_analytics():
    # public page: charts and a rank finder from the JoSAA 2026 rounds, NIRF 2025 Architecture list, DASA 2025/2026 and the NIT+ seat matrix
    from app.data import arch_planning as d
    return render_template('architecture_analytics.html', d=d, **d.analytics_context())


@main_bp.route('/architecture-colleges')
@main_bp.route('/barch-colleges')
@main_bp.route('/architecture-planning')
def architecture_planning_alias():
    return redirect(url_for('main.architecture_planning'), code=301)


@main_bp.route('/barch-bplanning-mentorship')
@premium_required
def barch_mentorship():
    # members: B.Arch and B.Planning mentorship programme (sessions live in app/data/mentorship_addons.py, keys barch and bplan)
    from app.data import barch_programme as p
    from app.data.mentorship_addons import ADDONS
    by = {x['key']: x for x in ADDONS}
    return render_template('barch_mentorship.html', p=p, barch=by['barch'], bplan=by['bplan'])


@main_bp.route('/bitsat')
def bitsat():
    # public page: BITSAT (BITS Pilani, Goa, Hyderabad): pattern, dates, eligibility, campuses, fees, syllabus, preparation, and the previous-year paper mock tests for members; data in app/data/bitsat.py
    from app.data import bitsat as d
    try:
        from app.services import bitsat as svc
        papers = svc.papers()
    except ImportError:
        papers = []
    return render_template('bitsat_exam.html', d=d, papers=[p for p in papers if p['usable']])


@main_bp.route('/bitsat-exam')
@main_bp.route('/bitsat-guide')
@main_bp.route('/bits-pilani-admission')
def bitsat_alias():
    return redirect(url_for('main.bitsat'), code=301)


@main_bp.route('/iiser-aptitude-test')
def iat():
    # public page: IISER Aptitude Test (IAT): pattern, dates, eligibility, institutes, syllabus, past papers; from the IAT 2026 brochure and iiseradmission.in; keep in step with that site
    from app.data import iat as d
    from app.data.mentorship_addons import ADDONS
    addon = next(x for x in ADDONS if x['key'] == 'iiser')
    return render_template('iat.html', d=d, addon=addon, mock=_iat_mock_ready())


def _iat_mock_ready():
    try:
        from app.services import iat as svc
        return bool(svc.papers())
    except ImportError:
        return False


@main_bp.route('/iat')
@main_bp.route('/iiser')
@main_bp.route('/iiser-admission')
def iat_alias():
    return redirect(url_for('main.iat'), code=301)


@main_bp.route('/jee-2027-roadmap')
@premium_required
def jee_2027_roadmap():
    return render_template('jee_2027_roadmap.html')


@lru_cache(maxsize=1)
def _jee_syllabus_data():
    # chapter weightage from the 19 JEE Main 2026 shifts (app/data/jee_syllabus_2026.json) joined to the formula sheet (app/data/jee_formulas.py)
    from app.data.jee_formulas import FORMULAS
    with open(os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'jee_syllabus_2026.json'), encoding='utf-8') as f:
        data = json.load(f)
    for c in data['chs']:
        c['tier_n'] = int(c['tier'][-1]) if c['tier'].startswith('Tier') else 0
        c['formulas'] = FORMULAS.get(c['ch'], [])
        c['search'] = ' '.join([c['nat'], c.get('pre', ''), c.get('feed', '')] + c.get('topics', []) + [lbl for lbl, _ in c['formulas']]).lower()
    return data


@main_bp.route('/jee-main-2026-syllabus-map')
@premium_required
def jee_syllabus_map():
    data = _jee_syllabus_data()
    class11 = sum(c['n'] for c in data['chs'] if c['cls'] == 11)
    return render_template('jee_syllabus_map.html', chapters=sorted(data['chs'], key=lambda c: -c['n']), stats=data['stats'], papers=data['papers'], nj=data['nj'],
                           subjects=('Mathematics', 'Physics', 'Chemistry'), class11_pct=round(100 * class11 / data['stats']['NQ']))


# Institutes listed on the official UCEED 2027 site (uceed.iitb.ac.in/2027, checked 17 Oct 2026)
UCEED_INSTITUTES = [
    ('IIT Bombay', 'Mumbai', 'https://www.iitb.ac.in'), ('IIT Delhi', 'New Delhi', 'https://home.iitd.ac.in'),
    ('IIT Guwahati', 'Guwahati', 'https://www.iitg.ac.in'), ('IIT Hyderabad', 'Hyderabad', 'https://iith.ac.in'),
    ('IIT Indore', 'Indore', 'https://www.iiti.ac.in'), ('IIT Roorkee', 'Roorkee', 'https://www.iitr.ac.in'),
    ('IIITDM Jabalpur', 'Jabalpur', 'https://www.iiitdmj.ac.in'),
]


# The 26 National Law Universities listed as Consortium members on consortiumofnlus.ac.in (checked 17 Oct 2026)
CLAT_NLUS = [
    ('NLSIU', 'Bengaluru'), ('NALSAR', 'Hyderabad'), ('NLIU', 'Bhopal'), ('WBNUJS', 'Kolkata'), ('NLU Jodhpur', 'Jodhpur'),
    ('HNLU', 'Raipur'), ('GNLU', 'Gandhinagar'), ('RMLNLU', 'Lucknow'), ('RGNUL', 'Patiala'), ('CNLU', 'Patna'),
    ('NUALS', 'Kochi'), ('NLUO', 'Cuttack'), ('NUSRL', 'Ranchi'), ('NLUJA', 'Guwahati'), ('DSNLU', 'Visakhapatnam'),
    ('TNNLU', 'Tiruchirappalli'), ('MNLU Mumbai', 'Mumbai'), ('MNLU Nagpur', 'Nagpur'), ('MNLU Aurangabad', 'Chhatrapati Sambhajinagar'),
    ('HPNLU', 'Shimla'), ('DNLU', 'Jabalpur'), ('DBRANLU', 'Sonipat'), ('NLU Tripura', 'Agartala'), ('RPNLU', 'Prayagraj'),
    ('IIULER', 'Goa'), ('NLU Meghalaya', 'Shillong'),
]


@main_bp.route('/law-2027-roadmap')
@premium_required
def law_2027_roadmap():
    from app.services import roadmap_cfg
    return render_template('law_roadmap.html', cfg=roadmap_cfg.LAW, nlus=CLAT_NLUS)


# IIMs reported to run a five-year IPM (sources conflict on the full list; routes are reported, not confirmed — checked 18 Oct 2026)
IPM_IIMS = [
    ('IIM Indore', 'Indore', 'IPMAT Indore'), ('IIM Rohtak', 'Rohtak', 'IPMAT Rohtak'),
    ('IIM Ranchi', 'Ranchi', 'IPMAT Indore score (reported)'), ('IIM Bodh Gaya', 'Bodh Gaya', 'JIPMAT'), ('IIM Jammu', 'Jammu', 'JIPMAT'),
]


@main_bp.route('/ipm-2027-roadmap')
@premium_required
def ipm_2027_roadmap():
    from app.services import roadmap_cfg
    return render_template('ipm_roadmap.html', cfg=roadmap_cfg.IPM, iims=IPM_IIMS)


@main_bp.route('/engineering-in-gulf/caet-iit-delhi-abu-dhabi')
@premium_required
def gulf_caet_guide():
    return render_template('gulf_caet.html')


@main_bp.route('/engineering-in-gulf/caet-iit-delhi-abu-dhabi/guide')
@premium_required
def gulf_caet_guide_file():
    """The self-contained CAET guide (bundled page). Served from a members-only route and sandboxed: it runs in its own opaque origin,
    so its scripts can never read this site's cookies or pages."""
    import os
    from flask import current_app, send_file
    path = os.path.join(current_app.root_path, 'data', 'gulf', 'caet-iitd-abu-dhabi.html')
    resp = send_file(path, mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'private, no-cache'
    return resp


@main_bp.route('/iiit-atlas')
@premium_required
def iiit_atlas():
    return render_template('iiit_atlas.html')


@main_bp.route('/iiit-atlas/report')
@premium_required
def iiit_atlas_report():
    # self-contained report built by tools/iiit_atlas/build.py; sandboxed like the NIT Atlas
    import os
    from flask import current_app, send_file
    path = os.path.join(current_app.root_path, 'data', 'iiits', 'atlas.html')
    resp = send_file(path, mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'private, no-cache'
    return resp


@main_bp.route('/nits')
@premium_required
def nit_atlas():
    return render_template('nit_atlas.html')


@main_bp.route('/nits/report')
@premium_required
def nit_atlas_report():
    # self-contained report built by tools/nit_atlas/build.py; sandboxed like the other atlases
    import os
    from flask import current_app, send_file
    path = os.path.join(current_app.root_path, 'data', 'nits', 'atlas.html')
    resp = send_file(path, mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'private, no-cache'
    return resp


@main_bp.route('/nit-decision-matrix')
@premium_required
def nit_matrix():
    # members page: SWOT, Centres of Excellence, future jobs, a weighted decision matrix and a family worksheet for all 31 NITs (built by tools/nit_matrix/build.py)
    return render_template('nit_matrix.html')


@main_bp.route('/nit-decision-matrix/tool')
@premium_required
def nit_matrix_tool():
    # self-contained tool, sandboxed like the explorers: it runs in its own opaque origin, so its scripts cannot read this site's cookies or pages
    import os
    from flask import current_app, send_file
    resp = send_file(os.path.join(current_app.root_path, 'data', 'nit_matrix', 'index.html'), mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'private, no-cache'
    return resp


@main_bp.route('/nit-decision-matrix/report.pdf')
@premium_required
def nit_matrix_pdf():
    # the same content as a print-ready PDF for members (built by tools/nit_matrix/build_pdf.py)
    import os
    from flask import current_app, send_file
    resp = send_file(os.path.join(current_app.root_path, 'data', 'nit_matrix', 'NIT-Decision-Matrix.pdf'), mimetype='application/pdf', max_age=0,
                     download_name='EduAakashaA-NIT-Decision-Matrix.pdf')
    resp.headers['Cache-Control'] = 'private, no-cache'
    return resp


@main_bp.route('/europe-admissions-atlas')
@premium_required
def europe_atlas():
    return render_template('europe_atlas.html')


@main_bp.route('/europe-admissions-atlas/report')
@premium_required
def europe_atlas_report():
    """The self-contained Europe report (built by tools/europe_atlas/build.py). Members only and sandboxed, like the CAET guide."""
    import os
    from flask import current_app, send_file
    path = os.path.join(current_app.root_path, 'data', 'europe', 'atlas.html')
    resp = send_file(path, mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'private, no-cache'
    return resp


@main_bp.route('/asia-admissions-atlas')
@premium_required
def asia_atlas():
    return render_template('asia_atlas.html')


@main_bp.route('/asia-admissions-atlas/report')
@premium_required
def asia_atlas_report():
    """The self-contained Asia report (built by tools/asia_atlas/build.py). Members only and sandboxed, like the Europe atlas."""
    import os
    from flask import current_app, send_file
    path = os.path.join(current_app.root_path, 'data', 'asia', 'atlas.html')
    resp = send_file(path, mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'private, no-cache'
    return resp


@main_bp.route('/australia-new-zealand-admissions-atlas')
@premium_required
def anz_atlas():
    return render_template('anz_atlas.html')


@main_bp.route('/australia-new-zealand-admissions-atlas/report')
@premium_required
def anz_atlas_report():
    """The self-contained Australia and New Zealand report (built by tools/anz_atlas/build.py). Members only and sandboxed, like the other atlases."""
    import os
    from flask import current_app, send_file
    path = os.path.join(current_app.root_path, 'data', 'anz', 'atlas.html')
    resp = send_file(path, mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'private, no-cache'
    return resp


@main_bp.route('/architecture-planning-atlas')
@premium_required
def arch_atlas():
    return render_template('arch_atlas.html')


@main_bp.route('/architecture-planning-atlas/report')
@premium_required
def arch_atlas_report():
    """The self-contained Architecture and Planning Atlas (app/data/arch/atlas.html). Members only and sandboxed, like the admissions atlases."""
    import os
    from flask import current_app, send_file
    path = os.path.join(current_app.root_path, 'data', 'arch', 'atlas.html')
    resp = send_file(path, mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'private, no-cache'
    return resp


def _jee_link(studio_key, chid):
    # studio chapter pages: count of and link to this chapter's past JEE Main questions in the JEE Main Studio
    from app.services import jee_studio
    return jee_studio.link(studio_key, chid, url_for)


@main_bp.route('/jee-main-studio')
@premium_required
def jee_studio():
    # members hub: past JEE Main questions (NTA final-key answers) filed under the Class 11 and 12 Physics, Chemistry and Maths Studio chapters
    from app.services import jee_studio as js
    return render_template('jee_studio.html', subjects=js.hub(url_for), tot=js.totals())


@main_bp.route('/jee-main-studio/<key>')
@premium_required
def jee_studio_chapter(key):
    # members page: one chapter's JEE Main questions to try, check against the NTA answer and revise in the studio chapter
    from flask import abort
    from app.services import jee_studio as js
    ch = js.chapter(key, url_for) or abort(404)
    return render_template('jee_studio_chapter.html', ch=ch, subjects=js.hub(url_for))


@main_bp.route('/jee-main-studio/q/<paper>/<int:n>.webp')
@premium_required
def jee_studio_img(paper, n):
    # members only: a question as printed in the NTA paper (the paper files are never under /static)
    from flask import abort
    from app.services import jee_studio as js
    data = js.image(paper, n) or abort(404)
    resp = Response(data, mimetype='image/webp')
    resp.headers['Cache-Control'] = 'private, max-age=86400'
    return resp


@main_bp.route('/organic-chemistry-studio')
@public_sample
def organic_studio():
    # public sample studio (open to everyone; every other studio is Premium): the Study Guide (tips, memory hooks, thumb rules, simulations) and the six Organic Chemistry Studio tools (services/organic_studio.py)
    from app.services import organic_studio as os_
    from app.services import jee_studio
    return render_template('organic_studio.html', tools=os_.TOOLS, jee=jee_studio.organic_links(url_for), course=os_.course(url_for))


@main_bp.route('/organic-chemistry-studio/guide')
@public_sample
def organic_guide():
    # public sample page: the whole organic course (Class 11 GOC and Hydrocarbons, then the five Class 12 units) with chapter thumb rules, memory hooks, tips and ten simulations (static/js/organic_guide.js)
    # plus past-paper analytics: CBSE sample papers tagged in data/organic_papers.py and the JEE Main 2026 chapter file
    from app.data import organic_papers
    from app.services import organic_studio as os_
    from app.services import pulse_jee as pj
    ana = organic_papers.build(_jee_syllabus_data())
    ana['links'] = {'mock': url_for('pulse_jee.home'), 'mock_n': len(pj.papers()), 'analysis': url_for('pulse_jee.analysis'),
                    'map': url_for('main.jee_syllabus_map'), 'reinforce': url_for('reinforce.home'), 'boards': url_for('main.cbse12_boards'),
                    'free': url_for('free_mock.home'), 'qbank': url_for('main.organic_tool_raw', slug='studio') + '#prac-qbank'}
    links = {'c11': {c['id']: c['page'] for c in os_.course(url_for) if c['page']}}
    return render_template('organic_guide.html', tools=os_.TOOLS, ana=ana, links=links)


@main_bp.route('/answer-writing/<studio>')
@premium_required
def answer_writing(studio):
    # members page: how to write answers that score well in one studio's board paper: pattern and step marks, the same question answered four ways
    # on handwritten-style sheets with the examiner's marks, tips, common and careless mistakes, and an infographic (services/answer_writing.py)
    from flask import abort
    from app.services import answer_writing as aw
    pg = aw.page(studio) or abort(404)
    return render_template('answer_writing.html', aw=pg, links=aw.links(studio, url_for))


@main_bp.route('/physics-studio')
@premium_required
def physics_studio():
    # members hub: CBSE Class 12 Physics, chapter by chapter, in the Organic Chemistry Studio style (services/physics_studio.py)
    from app.services import physics_studio as ps
    return render_template('physics_studio.html', chapters=ps.CHAPTERS)


@main_bp.route('/physics-studio/content-map')
@premium_required
def physics_map():
    # members page: content map of this studio: rows, chapters, topics, activities, earlier-class roots and how the chapters connect (services/studio_map.py)
    from app.services import studio_map
    return render_template('studio_map.html', m=studio_map.BUILDERS['physics'](_jee_syllabus_data(), url_for))


@main_bp.route('/physics-studio/<slug>')
@premium_required
def physics_chapter(slug):
    # members page: one physics chapter with topics, formulas, thumb rules, simulations, past papers (data/physics_papers.py) and practice links
    from flask import abort
    from app.data import physics_papers
    from app.services import physics_studio as ps
    ch = ps.BY_SLUG.get(slug) or abort(404)
    ana = physics_papers.build(_jee_syllabus_data(), ch['id'])
    ana['links'] = {'mock': url_for('pulse_jee.home'), 'reinforce': url_for('reinforce.home'), 'map': url_for('main.jee_syllabus_map'),
                    'boards': url_for('main.cbse12_boards'), 'pcm': url_for('pcm12.hub'), 'hub': url_for('main.physics_studio')}
    from app.services import studio_xref
    return render_template('physics_chapter.html', ch=ch, ana=ana, chapters=ps.CHAPTERS,
                           xref=studio_xref.connected('p12', ch['id'], url_for), jee=_jee_link('p12', ch['id']))


@main_bp.route('/physics-studio-11')
@premium_required
def physics11_studio():
    # members hub: CBSE Class 11 Physics, chapter by chapter, in the Class 12 Physics Studio style (services/physics11_studio.py)
    from app.services import physics11_studio as ps
    return render_template('physics11_studio.html', chapters=ps.CHAPTERS)


@main_bp.route('/physics-studio-11/<slug>')
@premium_required
def physics11_chapter(slug):
    # members page: one Class 11 physics chapter with topics, formulas, thumb rules, simulations, exam weight (data/physics11_weights.py) and practice links
    from flask import abort
    from app.data import physics11_weights
    from app.services import physics11_studio as ps
    ch = ps.BY_SLUG.get(slug) or abort(404)
    ana = physics11_weights.build(_jee_syllabus_data(), ch['id'])
    ana['links'] = {'mock': url_for('pulse_jee.home'), 'reinforce': url_for('reinforce.home'), 'map': url_for('main.jee_syllabus_map'),
                    'boards': url_for('main.cbse12_boards'), 'pcm': url_for('pcm12.hub'), 'hub': url_for('main.physics11_studio')}
    from app.services import studio_xref
    return render_template('physics11_chapter.html', ch=ch, ana=ana, chapters=ps.CHAPTERS,
                           xref=studio_xref.connected('p11', ch['id'], url_for), jee=_jee_link('p11', ch['id']))


@main_bp.route('/maths-studio-11')
@premium_required
def maths11_studio():
    # members hub: CBSE Class 11 Mathematics, chapter by chapter, in the Class 12 Maths Studio style (services/maths11_studio.py)
    from app.services import maths11_studio as ms
    return render_template('maths11_studio.html', chapters=ms.current(), units=ms.UNITS)


@main_bp.route('/maths-studio-11/<slug>')
@premium_required
def maths11_chapter(slug):
    # members page: one Class 11 maths chapter with topics, worked examples, formula sheet, interactive labs, exam weight (data/maths11_weights.py) and practice links
    from flask import abort
    from app.data import maths11_weights
    from app.services import maths11_studio as ms
    ch = next((c for c in ms.current() if c['slug'] == slug and c['live']), None) or abort(404)
    ana = maths11_weights.build(_jee_syllabus_data(), ch['id'])
    ana['links'] = {'mock': url_for('pulse_jee.home'), 'reinforce': url_for('reinforce.home'), 'map': url_for('main.jee_syllabus_map'),
                    'next': url_for('main.maths12_studio'), 'hub': url_for('main.maths11_studio')}
    from app.services import studio_xref
    return render_template('maths11_chapter.html', ch=ch, ana=ana, chapters=ms.current(),
                           xref=studio_xref.connected('m11', ch['id'], url_for), jee=_jee_link('m11', ch['id']))


@main_bp.route('/maths-studio-12')
@premium_required
def maths12_studio():
    # members hub: CBSE Class 12 Mathematics, chapter by chapter, in the Physics Studio style (services/maths12_studio.py)
    from app.services import maths12_studio as ms
    return render_template('maths12_studio.html', chapters=ms.CHAPTERS, units=ms.UNITS)


@main_bp.route('/maths-studio-12/content-map')
@premium_required
def maths12_map():
    # members page: content map of Class 12 mathematics: units, chapters, topics, labs, Class 11 roots and how the chapters connect (services/maths12_studio.content_map)
    from app.services import maths12_studio as ms
    return render_template('maths12_map.html', m=ms.content_map(_jee_syllabus_data()))


@main_bp.route('/maths-studio-12/<slug>')
@premium_required
def maths12_chapter(slug):
    # members page: one Class 12 maths chapter with topics, worked examples, formula sheet, interactive labs, past papers (data/maths_papers.py) and practice links
    from flask import abort
    from app.data import maths_papers
    from app.services import maths12_studio as ms
    ch = ms.BY_SLUG.get(slug) or abort(404)
    ana = maths_papers.build(_jee_syllabus_data(), ch['id'])
    ana['links'] = {'mock': url_for('pulse_jee.home'), 'reinforce': url_for('reinforce.home'), 'map': url_for('main.jee_syllabus_map'),
                    'boards': url_for('main.cbse12_boards'), 'pcm': url_for('pcm12.hub'), 'hub': url_for('main.maths12_studio'), 'cmap': url_for('main.maths12_map')}
    from app.services import studio_xref
    return render_template('maths12_chapter.html', ch=ch, ana=ana, chapters=ms.CHAPTERS,
                           xref=studio_xref.connected('m12', ch['id'], url_for), jee=_jee_link('m12', ch['id']))


def _studio_mock(mod, key, name, subject, book, hub, chapter):
    # shared by the Maths Studio and Science Studio mock test pages: chapter list for the picker and the question bank (static/data/<key>_bank.json, built by tools/studio7/build_bank.js)
    import json
    import os
    from flask import current_app
    live = [c for c in mod.CHAPTERS if c['live']]
    path = os.path.join(current_app.static_folder, 'data', key + '_bank.json')
    with open(path, encoding='utf-8') as f:
        total = len(json.load(f)['q'])
    cfg = {'key': key, 'name': name, 'home': url_for(hub), 'bank': url_for('static', filename='data/%s_bank.json' % key, v=int(os.path.getmtime(path))), 'areas': [a for a in mod.AREAS if any(c['area'] == a for c in live)],
           'chapters': [{'id': c['id'], 'n': c['n'], 'title': c['title'], 'icon': c['icon'], 'area': c['area'], 'url': url_for(chapter, slug=c['slug'])} for c in live]}
    return render_template('studio_mock.html', name=name, subject=subject, book=book, chapters=live, total=total, cfg=cfg)


@main_bp.route('/maths-studio/mock-test')
@premium_required
def maths_mock():
    # members page: build a Class 7 maths mock test by chapter and level (static/js/studio_mock.js)
    from app.services import maths_studio as ms
    return _studio_mock(ms, 'maths7', 'Maths Studio', 'Mathematics', 'Ganita Prakash', 'main.maths_studio', 'main.maths_chapter')


@main_bp.route('/science-studio/mock-test')
@premium_required
def science_mock():
    # members page: build a Class 7 science mock test by chapter and level (static/js/studio_mock.js)
    from app.services import science_studio as ss
    return _studio_mock(ss, 'science7', 'Science Studio', 'Science', 'Curiosity', 'main.science_studio', 'main.science_chapter')


@main_bp.route('/maths-studio')
@premium_required
def maths_studio():
    # members hub: CBSE Class 7 Mathematics (NCERT Ganita Prakash), chapter by chapter, with pictures, worked examples, on-screen activities and quizzes (services/maths_studio.py)
    from app.services import maths_studio as ms
    return render_template('maths_studio.html', chapters=ms.CHAPTERS, areas=ms.AREAS)


@main_bp.route('/maths-studio/content-map')
@premium_required
def maths_map():
    # members page: content map of this studio: rows, chapters, topics, activities, earlier-class roots and how the chapters connect (services/studio_map.py)
    from app.services import studio_map
    return render_template('studio_map.html', m=studio_map.BUILDERS['maths7'](_jee_syllabus_data(), url_for))


@main_bp.route('/maths-studio/<slug>')
@premium_required
def maths_chapter(slug):
    # members page: one Class 7 maths chapter drawn by static/js/science7_core.js from static/js/maths7_<id>.js
    from flask import abort
    from app.services import maths_studio as ms
    ch = ms.BY_SLUG.get(slug) or abort(404)
    live = [c for c in ms.CHAPTERS if c['live']]
    i = live.index(ch)
    return render_template('maths_chapter.html', ch=ch, prev=live[i - 1] if i else None, nxt=live[i + 1] if i + 1 < len(live) else None)


@main_bp.route('/science-studio')
@premium_required
def science_studio():
    # members hub: CBSE Class 7 Science (NCERT Curiosity), chapter by chapter, with pictures, on-screen activities and quizzes (services/science_studio.py)
    from app.services import science_studio as ss
    return render_template('science_studio.html', chapters=ss.CHAPTERS, areas=ss.AREAS)


@main_bp.route('/science-studio/content-map')
@premium_required
def science_map():
    # members page: content map of this studio: rows, chapters, topics, activities, earlier-class roots and how the chapters connect (services/studio_map.py)
    from app.services import studio_map
    return render_template('studio_map.html', m=studio_map.BUILDERS['science7'](_jee_syllabus_data(), url_for))


@main_bp.route('/science-studio/<slug>')
@premium_required
def science_chapter(slug):
    # members page: one Class 7 science chapter drawn by static/js/science7_core.js from static/js/science7_<id>.js
    from flask import abort
    from app.services import science_studio as ss
    ch = ss.BY_SLUG.get(slug) or abort(404)
    live = [c for c in ss.CHAPTERS if c['live']]
    i = live.index(ch)
    return render_template('science_chapter.html', ch=ch, prev=live[i - 1] if i else None, nxt=live[i + 1] if i + 1 < len(live) else None)


@main_bp.route('/accountancy-studio-11')
@premium_required
def accountancy11_studio():
    # members hub: CBSE Class 11 Accountancy, chapter by chapter, in the science studio style (services/accountancy11_studio.py)
    from app.services import accountancy11_studio as acs
    return render_template('accountancy11_studio.html', chapters=acs.current())


@main_bp.route('/accountancy-studio-11/<slug>')
@premium_required
def accountancy11_chapter(slug):
    # members page: one Class 11 accountancy chapter with topics, formats and rules, labs, exam weight (data/accountancy11_weights.py) and links
    from flask import abort
    from app.data import accountancy11_weights
    from app.services import accountancy11_studio as acs, studio_xref
    chapters = acs.current()
    ch = next((c for c in chapters if c['slug'] == slug and c['live']), None) or abort(404)
    ana = accountancy11_weights.build(chapters, ch['id'])
    ana['links'] = {'hub': url_for('main.accountancy11_studio'), 'commerce': url_for('main.commerce_explorer'),
                    'chapters': {c['id']: url_for('main.accountancy11_chapter', slug=c['slug']) for c in chapters if c['live']}}
    return render_template('accountancy11_chapter.html', ch=ch, ana=ana, chapters=chapters,
                           xref=studio_xref.connected('a11', ch['id'], url_for))


@main_bp.route('/science-studio-10')
@premium_required
def science10_studio():
    # members hub: CBSE Class 10 Science, all 13 NCERT chapters, in the studio style (services/science10_studio.py)
    from app.data import science10_weights
    from app.services import science10_studio as s10
    return render_template('science10_studio.html', chapters=s10.current(), marks=science10_weights.UNIT_MARKS)


@main_bp.route('/science-studio-10/<slug>')
@premium_required
def science10_chapter(slug):
    # members page: one Class 10 science chapter drawn by static/js/science10_core.js from static/js/science10_<id>.js,
    # with exam weight from data/science10_weights.py and links to the Class 11 and 12 studios
    from flask import abort
    from app.data import science10_weights
    from app.services import science10_studio as s10, studio_xref
    chapters = s10.current()
    ch = next((c for c in chapters if c['slug'] == slug and c['live']), None) or abort(404)
    live = [c for c in chapters if c['live']]
    i = live.index(ch)
    nxt = live[i + 1] if i + 1 < len(live) else None
    ana = science10_weights.build(chapters, ch['id'])
    ana['links'] = {'hub': url_for('main.science10_studio'),
                    'chapters': {c['id']: url_for('main.science10_chapter', slug=c['slug']) for c in live},
                    'next': {'title': 'Chapter %d: %s' % (nxt['n'], nxt['title']), 'why': nxt['desc'],
                             'url': url_for('main.science10_chapter', slug=nxt['slug'])} if nxt else None}
    return render_template('science10_chapter.html', ch=ch, ana=ana, chapters=chapters, prev=live[i - 1] if i else None, nxt=nxt,
                           xref=studio_xref.connected('s10', ch['id'], url_for))


@main_bp.route('/maths-studio-10')
@premium_required
def maths10_studio():
    # members hub: CBSE Class 10 Mathematics (Standard 041 and Basic 241 share one syllabus), all 14 NCERT chapters (services/maths10_studio.py)
    from app.data import maths10_weights
    from app.services import maths10_studio as m10
    return render_template('maths10_studio.html', chapters=m10.current(), marks=maths10_weights.UNIT_MARKS, levels=maths10_weights.LEVELS)


@main_bp.route('/maths-studio-10/<slug>')
@premium_required
def maths10_chapter(slug):
    # members page: one Class 10 maths chapter drawn by static/js/maths10_core.js from static/js/maths10_<id>.js,
    # with exam weight and sample-paper questions from data/maths10_weights.py and links to the Class 11 and 12 studios
    from flask import abort
    from app.data import maths10_weights
    from app.services import maths10_studio as m10, studio_xref
    chapters = m10.current()
    ch = next((c for c in chapters if c['slug'] == slug and c['live']), None) or abort(404)
    live = [c for c in chapters if c['live']]
    i = live.index(ch)
    nxt = live[i + 1] if i + 1 < len(live) else None
    ana = maths10_weights.build(chapters, ch['id'])
    ana['links'] = {'hub': url_for('main.maths10_studio'),
                    'chapters': {c['id']: url_for('main.maths10_chapter', slug=c['slug']) for c in live},
                    'next': {'title': 'Chapter %d: %s' % (nxt['n'], nxt['title']), 'why': nxt['desc'],
                             'url': url_for('main.maths10_chapter', slug=nxt['slug'])} if nxt else None}
    return render_template('maths10_chapter.html', ch=ch, ana=ana, chapters=chapters, prev=live[i - 1] if i else None, nxt=nxt,
                           xref=studio_xref.connected('m10', ch['id'], url_for))


@main_bp.route('/tn-maths-studio-10')
@premium_required
def tnmaths10_studio():
    # members hub: Tamil Nadu State Board Class 10 (SSLC) Mathematics, also followed by TN matriculation schools; the eight textbook units
    # (services/tnmaths10_studio.py). Separate from the CBSE Class 10 studio above.
    from app.data import tnmaths10_weights
    from app.services import tnmaths10_studio as tm10
    return render_template('tnmaths10_studio.html', chapters=tm10.current(), paper=tnmaths10_weights.PAPER, board=tnmaths10_weights.BOARD,
                           part4=tnmaths10_weights.PART4)


@main_bp.route('/tn-maths-studio-10/<slug>')
@premium_required
def tnmaths10_chapter(slug):
    # members page: one TN Class 10 maths unit drawn by static/js/tnmaths10_core.js from static/js/tnmaths10_<id>.js, with the SSLC paper
    # design and how the unit is asked from data/tnmaths10_weights.py, and links to the EduPulse TN10 unit test
    from flask import abort
    from app.data import tnmaths10_weights
    from app.services import tnmaths10_studio as tm10, studio_xref
    chapters = tm10.current()
    ch = next((c for c in chapters if c['slug'] == slug and c['live']), None) or abort(404)
    live = [c for c in chapters if c['live']]
    i = live.index(ch)
    nxt = live[i + 1] if i + 1 < len(live) else None
    ana = tnmaths10_weights.build(chapters, ch['id'])
    ana['links'] = {'hub': url_for('main.tnmaths10_studio'),
                    'chapters': {c['id']: url_for('main.tnmaths10_chapter', slug=c['slug']) for c in live},
                    'practice': {'unit': url_for('pulse_tn10.take', mid=ana['unit_test']), 'home': url_for('pulse_tn10.home')},
                    'next': {'title': 'Unit %d: %s' % (nxt['n'], nxt['title']), 'why': nxt['desc'],
                             'url': url_for('main.tnmaths10_chapter', slug=nxt['slug'])} if nxt else None}
    return render_template('tnmaths10_chapter.html', ch=ch, ana=ana, chapters=chapters, prev=live[i - 1] if i else None, nxt=nxt,
                           xref=studio_xref.connected('tm10', ch['id'], url_for))


@main_bp.route('/tn-science-studio-10')
@premium_required
def tnscience10_studio():
    # members hub: Tamil Nadu State Board Class 10 (SSLC) Science, also followed by TN matriculation schools; the 23 textbook units in
    # Physics, Chemistry, Biology and Computer science (services/tnscience10_studio.py). Separate from the CBSE Class 10 Science Studio.
    from app.data import tnscience10_weights as tw
    from app.services import tnscience10_studio as ts10
    return render_template('tnscience10_studio.html', chapters=ts10.current(), paper=tw.PAPER, board=tw.BOARD, syllabus=tw.SYLLABUS)


@main_bp.route('/tn-science-studio-10/<slug>')
@premium_required
def tnscience10_chapter(slug):
    # members page: one TN Class 10 science unit drawn by static/js/tnscience10_core.js from static/js/tnscience10_<id>.js, with the SSLC
    # paper design and how the unit is asked from data/tnscience10_weights.py, and a link to the EduPulse TN10 unit test where one exists
    from flask import abort
    from app.data import tnscience10_weights as tw
    from app.services import tnscience10_studio as ts10, studio_xref
    chapters = ts10.current()
    ch = next((c for c in chapters if c['slug'] == slug and c['live']), None) or abort(404)
    live = [c for c in chapters if c['live']]
    i = live.index(ch)
    nxt = live[i + 1] if i + 1 < len(live) else None
    ana = tw.build(chapters, ch['id'])
    practice = {'home': url_for('pulse_tn10.home')}
    if ana['unit_test']:
        practice.update(unit=url_for('pulse_tn10.take', mid=ana['unit_test']), n=ana['unit_test_n'])
    ana['links'] = {'hub': url_for('main.tnscience10_studio'),
                    'chapters': {c['id']: url_for('main.tnscience10_chapter', slug=c['slug']) for c in live},
                    'practice': practice,
                    'next': {'title': 'Unit %d: %s' % (nxt['n'], nxt['title']), 'why': nxt['desc'],
                             'url': url_for('main.tnscience10_chapter', slug=nxt['slug'])} if nxt else None}
    return render_template('tnscience10_chapter.html', ch=ch, ana=ana, chapters=chapters, prev=live[i - 1] if i else None, nxt=nxt,
                           xref=studio_xref.connected('ts10', ch['id'], url_for))


@main_bp.route('/tn-science-studio-10/<slug>/sheet')
@premium_required
def tnscience10_sheet(slug):
    # members page: one TN Class 10 science unit as a one-page quick-reference infographic sheet (figures, boxed formulas, tricks, scoring
    # shortcuts and common mistakes) drawn by static/js/tnscience10_sheet.js from static/js/tnscience10_sheet_<id>.js; prints on A4
    from flask import abort
    from app.services import tnscience10_studio as ts10
    chapters = ts10.current()
    ch = next((c for c in chapters if c['slug'] == slug and c['live'] and c['sheet']), None) or abort(404)
    ready = [c for c in chapters if c['live'] and c['sheet']]
    i = ready.index(ch)
    return render_template('tnscience10_sheet.html', ch=ch, prev=ready[i - 1] if i else None, nxt=ready[i + 1] if i + 1 < len(ready) else None)


@main_bp.route('/tn-physics-studio-12')
@premium_required
def tnphysics12_studio():
    # members hub: Tamil Nadu State Board Class 12 (+2) Physics, also followed by TN matriculation schools; the 11 textbook units in two
    # volumes (services/tnphysics12_studio.py). Separate from the Class 12 Physics Studio, which follows the CBSE book.
    # ?lang=ta gives the Tamil version (templates/tnphysics12_studio_ta.html, text from data/tnphysics12_ta.py)
    from flask import request
    from app.data import tnphysics12_weights as tw
    from app.services import tnphysics12_studio as tp12
    if request.args.get('lang') == 'ta' and tp12.tamil_ready():
        from app.data import tnphysics12_ta as ta
        return render_template('tnphysics12_studio_ta.html', chapters=ta.localize(tp12.current(lang='ta')), paper=ta.PAPER, board=ta.BOARD,
                               syllabus=ta.SYLLABUS)
    return render_template('tnphysics12_studio.html', chapters=tp12.current(), paper=tw.PAPER, board=tw.BOARD, syllabus=tw.SYLLABUS,
                           tamil=tp12.tamil_ready())


@main_bp.route('/tn-physics-studio-12/<slug>')
@premium_required
def tnphysics12_chapter(slug):
    # members page: one TN Class 12 physics unit drawn by static/js/tnphysics12_core.js from static/js/tnphysics12_<id>.js, with the +2
    # paper design and how the unit is asked from data/tnphysics12_weights.py, and the matching CBSE Physics Studio chapters with their
    # past JEE Main question counts
    # ?lang=ta gives the unit in Tamil: static/js/tnphysics12_<id>_ta.js drawn by tnphysics12_core_ta.js on tnphysics12_chapter_ta.html, with
    # the exam text from data/tnphysics12_ta.py. A unit without its Tamil file falls back to English.
    from flask import abort, request
    from app.data import tnphysics12_weights as tw
    from app.services import physics_studio, tnphysics12_studio as tp12, studio_xref
    chapters = tp12.current()
    ch = next((c for c in chapters if c['slug'] == slug and c['live']), None) or abort(404)
    ta = None
    if request.args.get('lang') == 'ta' and tp12.tamil_ready(ch['id']):
        from app.data import tnphysics12_ta as ta
        chapters = ta.localize(tp12.current(lang='ta'))
        ch = next(c for c in chapters if c['slug'] == slug)
    q = {'lang': 'ta'} if ta else {}
    live = [c for c in chapters if c['live']]
    i = live.index(ch)
    nxt = live[i + 1] if i + 1 < len(live) else None
    ana = ta.build(chapters, ch['id']) if ta else tw.build(chapters, ch['id'])
    by_id = {c['id']: c for c in physics_studio.CHAPTERS}
    whys = ta.MATCH_WHY.get(ch['id'], []) if ta else []
    match = [{'n': by_id[cid]['n'], 'title': by_id[cid]['title'], 'why': whys[k] if k < len(whys) else why,
              'url': url_for('main.physics_chapter', slug=by_id[cid]['slug']), 'jee': _jee_link('p12', cid)}
             for k, (cid, why) in enumerate(tw.MATCH.get(ch['id'], [])) if cid in by_id]
    ana['links'] = {'hub': url_for('main.tnphysics12_studio', **q),
                    'chapters': {c['id']: url_for('main.tnphysics12_chapter', slug=c['slug'], **q) for c in live},
                    'match': match,
                    'next': {'title': (ta.UNIT if ta else 'Unit %d: %s') % (nxt['n'], nxt['title']), 'why': nxt['desc'],
                             'url': url_for('main.tnphysics12_chapter', slug=nxt['slug'], **q)} if nxt else None}
    return render_template('tnphysics12_chapter_ta.html' if ta else 'tnphysics12_chapter.html', ch=ch, ana=ana, chapters=chapters,
                           prev=live[i - 1] if i else None, nxt=nxt, xref=studio_xref.connected('tp12', ch['id'], url_for),
                           tamil=tp12.tamil_ready(ch['id']))



@main_bp.route('/tn-chemistry-studio-12')
@premium_required
def tnchemistry12_studio():
    # members hub: Tamil Nadu State Board Class 12 (+2) Chemistry, also followed by TN matriculation schools; the 15 textbook units in two
    # volumes (services/tnchemistry12_studio.py). Separate from the Class 12 Chemistry Studio, which follows the CBSE book.
    from app.data import tnchemistry12_weights as tw
    from app.services import tnchemistry12_studio as tc12
    return render_template('tnchemistry12_studio.html', chapters=tc12.current(), paper=tw.PAPER, board=tw.BOARD, syllabus=tw.SYLLABUS)


@main_bp.route('/tn-chemistry-studio-12/<slug>')
@premium_required
def tnchemistry12_chapter(slug):
    # members page: one TN Class 12 chemistry unit drawn by static/js/tnchemistry12_core.js from static/js/tnchemistry12_<id>.js, with the
    # +2 paper design and how the unit is asked from data/tnchemistry12_weights.py, and the matching chapters of the CBSE Chemistry Studios
    # (Class 11 and 12) and topics of the Organic Chemistry Studio, with their past JEE Main question counts
    from flask import abort
    from app.data import tnchemistry12_weights as tw
    from app.data.studio_xref import ORGANIC
    from app.services import chemistry_studio, chemistry11_studio, tnchemistry12_studio as tc12, studio_xref
    chapters = tc12.current()
    ch = next((c for c in chapters if c['slug'] == slug and c['live']), None) or abort(404)
    live = [c for c in chapters if c['live']]
    i = live.index(ch)
    nxt = live[i + 1] if i + 1 < len(live) else None
    ana = tw.build(chapters, ch['id'])
    cbse = {'c12': ('Chemistry Studio (Class 12)', 'main.chemistry_chapter', {c['id']: c for c in chemistry_studio.CHAPTERS}),
            'c11': ('Chemistry Studio (Class 11)', 'main.chemistry11_chapter', {c['id']: c for c in chemistry11_studio.current()})}
    match = []
    for key, cid, why in tw.MATCH.get(ch['id'], []):
        if key == 'org' and cid in ORGANIC:
            n, title = ORGANIC[cid]
            match.append({'where': 'Organic Chemistry Studio', 'lab': 'Ch', 'n': n, 'title': title, 'why': why,
                          'url': url_for('main.organic_studio'), 'jee': _jee_link('org', cid)})
        elif key in cbse and cid in cbse[key][2]:
            where, ep, by_id = cbse[key]
            c = by_id[cid]
            match.append({'where': where, 'lab': 'Ch', 'n': c['n'], 'title': c['title'], 'why': why,
                          'url': url_for(ep, slug=c['slug']), 'jee': _jee_link(key, cid)})
    ana['links'] = {'hub': url_for('main.tnchemistry12_studio'),
                    'chapters': {c['id']: url_for('main.tnchemistry12_chapter', slug=c['slug']) for c in live},
                    'match': match,
                    'next': {'title': 'Unit %d: %s' % (nxt['n'], nxt['title']), 'why': nxt['desc'],
                             'url': url_for('main.tnchemistry12_chapter', slug=nxt['slug'])} if nxt else None}
    return render_template('tnchemistry12_chapter.html', ch=ch, ana=ana, chapters=chapters, prev=live[i - 1] if i else None, nxt=nxt,
                           xref=studio_xref.connected('tc12', ch['id'], url_for))

@main_bp.route('/chemistry-studio-11')
@premium_required
def chemistry11_studio():
    # members hub: CBSE Class 11 Chemistry, chapter by chapter, in the Class 12 Chemistry Studio style (services/chemistry11_studio.py)
    from app.services import chemistry11_studio as cs
    return render_template('chemistry11_studio.html', chapters=cs.current())


@main_bp.route('/chemistry-studio-11/<slug>')
@premium_required
def chemistry11_chapter(slug):
    # members page: one Class 11 chemistry chapter with topics, formulas, thumb rules, simulations, exam weight (data/chemistry11_weights.py) and practice links
    from flask import abort
    from app.data import chemistry11_weights
    from app.services import chemistry11_studio as cs
    chapters = cs.current()
    ch = next((c for c in chapters if c['slug'] == slug and c['live']), None) or abort(404)
    ana = chemistry11_weights.build(_jee_syllabus_data(), ch['id'])
    ana['links'] = {'mock': url_for('pulse_jee.home'), 'reinforce': url_for('reinforce.home'), 'map': url_for('main.jee_syllabus_map'),
                    'pcm': url_for('pcm12.hub'), 'hub': url_for('main.chemistry11_studio'), 'next': url_for('main.chemistry_studio'),
                    'organic': url_for('main.organic_studio')}
    from app.services import studio_xref
    return render_template('chemistry11_chapter.html', ch=ch, ana=ana, chapters=chapters,
                           xref=studio_xref.connected('c11', ch['id'], url_for), jee=_jee_link('c11', ch['id']))


@main_bp.route('/chemistry-studio')
@premium_required
def chemistry_studio():
    # members hub: CBSE Class 12 Chemistry: five physical and inorganic chapters here, five organic chapters in the Organic Chemistry Studio (services/chemistry_studio.py)
    from app.services import chemistry_studio as cs
    return render_template('chemistry_studio.html', chapters=cs.CHAPTERS, organic=cs.ORGANIC)


@main_bp.route('/chemistry-studio/content-map')
@premium_required
def chemistry_map():
    # members page: content map of this studio: rows, chapters, topics, activities, earlier-class roots and how the chapters connect (services/studio_map.py)
    from app.services import studio_map
    return render_template('studio_map.html', m=studio_map.BUILDERS['chemistry'](_jee_syllabus_data(), url_for))


@main_bp.route('/chemistry-studio/<slug>')
@premium_required
def chemistry_chapter(slug):
    # members page: one chemistry chapter with topics, formulas, thumb rules, simulations, past papers (data/chemistry_papers.py) and practice links
    from flask import abort
    from app.data import chemistry_papers
    from app.services import chemistry_studio as cs
    ch = cs.BY_SLUG.get(slug) or abort(404)
    ana = chemistry_papers.build(_jee_syllabus_data(), ch['id'])
    ana['links'] = {'mock': url_for('pulse_jee.home'), 'reinforce': url_for('reinforce.home'), 'map': url_for('main.jee_syllabus_map'),
                    'boards': url_for('main.cbse12_boards'), 'pcm': url_for('pcm12.hub'), 'hub': url_for('main.chemistry_studio'),
                    'organic': url_for('main.organic_studio')}
    from app.services import studio_xref
    return render_template('chemistry_chapter.html', ch=ch, ana=ana, chapters=cs.CHAPTERS,
                           xref=studio_xref.connected('c12', ch['id'], url_for), jee=_jee_link('c12', ch['id']))


@main_bp.route('/organic-chemistry-studio/<slug>')
@public_sample
def organic_tool(slug):
    from flask import abort
    from app.services import organic_studio as os_
    tool = os_.BY_SLUG.get(slug) or abort(404)
    return render_template('organic_tool.html', tool=tool, tools=os_.TOOLS)


@main_bp.route('/organic-chemistry-studio/<slug>/raw')
@public_sample
def organic_tool_raw(slug):
    """One self-contained Organic Chemistry Studio tool (app/data/organic/). Sandboxed in its own opaque origin, like the atlases,
    so its scripts cannot read this site's cookies or pages; its flags and progress then last for the visit only."""
    import os
    from flask import abort, current_app, send_file
    from app.services import organic_studio as os_
    tool = os_.BY_SLUG.get(slug) or abort(404)
    resp = send_file(os.path.join(current_app.root_path, 'data', 'organic', tool['file']), mimetype='text/html', max_age=0)
    resp.headers['Content-Security-Policy'] = 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms'
    resp.headers['X-Content-Type-Options'] = 'nosniff'
    resp.headers['Cache-Control'] = 'private, no-cache'
    return resp


@main_bp.route('/uceed-2027-roadmap')
@premium_required
def uceed_2027_roadmap():
    from app.services import roadmap_cfg
    return render_template('uceed_roadmap.html', institutes=UCEED_INSTITUTES, cfg=roadmap_cfg.UCEED)


@main_bp.route('/why-cse')
@premium_required
def why_cse():
    return render_template('why_cse.html')


@main_bp.route('/reports')
@main_bp.route('/reports-library')
def reports_library():
    # public: every report, analytics page, guide and practice centre grouped by field, with its access level (services/reports_catalog.py)
    import os
    from flask import current_app
    from flask_login import current_user
    from app.services import reports_catalog
    folder = os.path.join(current_app.root_path, 'static', 'img', 'reports')

    def img(key):
        return url_for('static', filename='img/reports/%s.jpg' % key) if os.path.exists(os.path.join(folder, key + '.jpg')) else None
    groups = reports_catalog.build(current_app, img)
    items = [i for g in groups for i in g['items']]
    stats = {'total': len(items), 'free': sum(i['access'] != 'premium' for i in items),
             'premium': sum(i['access'] == 'premium' for i in items), 'groups': len(groups)}
    unlocked = current_user.is_authenticated and current_user.is_premium
    return render_template('reports_library.html', groups=groups, stats=stats, unlocked=unlocked,
                           access=reports_catalog.ACCESS, banner=img('banner'))


@main_bp.route('/hybrid-engineering-courses')
@premium_required
def hybrid_courses():
    # members page: 18 hybrid and specialised B.Tech branches against their parent branch; data in app/data/hybrid_courses.json (tools/hybrid_courses/build_data.py)
    import json
    import os
    from flask import current_app
    data = json.load(open(os.path.join(current_app.root_path, 'data', 'hybrid_courses.json'), encoding='utf-8'))
    tiles = os.path.join(current_app.root_path, 'static', 'img', 'hybrid')            # Canva illustrations, one per branch id
    data['img'] = {b['id']: url_for('static', filename='img/hybrid/%s.jpg' % b['id']) for b in data['branches'] if os.path.exists(os.path.join(tiles, b['id'] + '.jpg'))}
    return render_template('hybrid_courses.html', data=data, updated=data.get('updated') or '')


@main_bp.route('/computer-science-stream')
@premium_required
def computer_science_stream():
    # members page: CSE, IT, AI and Data Science, Cyber, CSBS, Mathematics and Computing compared; college data from the JoSAA 2026, NIRF and TNEA 2026 files (services/cs_stream.py)
    from app.services import cs_stream
    return render_template('computer_stream.html', cs=cs_stream.payload())


@main_bp.route('/best-location')
@premium_required
def best_location():
    return render_template('best_location.html')


@main_bp.route('/engineering-insights')
@premium_required
def engineering_insights():
    return render_template('engineering_insights.html')


@main_bp.route('/hostel-and-culture-analytics')
@premium_required
def hostel_culture_analytics():
    return render_template('hostel_culture_analytics.html')


@main_bp.route('/tnea-expert')
@premium_required
def tnea_expert():
    return render_template('tnea_expert.html')


@main_bp.route('/engineering-branch-selection-guide')
@premium_required
def engineering_branch_selection_guide():
    return render_reference_page('engineering-branch-selection-guide.html', 'engineering_branch_selection_guide.html')


# =============================================================
# Legacy / duplicate slug aliases (eduaakashaa.in URL parity)
# =============================================================
@main_bp.route('/ea-home')
@main_bp.route('/eahome')
@main_bp.route('/eahomepage')
def home_alias():
    return redirect(url_for('main.home'))


@main_bp.route('/josaa-2026')
@main_bp.route('/josaa-predictor')
def josaa_alias():
    return redirect(url_for('main.josaa'))


@main_bp.route('/contactus')
def contactus_alias():
    return redirect(url_for('main.contact'))


@main_bp.route('/dasaseatmatrix')
def dasaseatmatrix_alias():
    return redirect(url_for('main.dasa_seat_matrix'))
