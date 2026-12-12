"""EA Admin Control Panel — ports (and extends) the legacy Apps Script
admin portal that lived at eduaakashaa.in/ea-admin-portal.

Legacy tabs → in-app equivalents:
    Members        → /admin/users  (list in membership.py; the mutating
                     actions — add / tier & validity / password / delete —
                     live here)
    Announcements  → /admin/announcements (CRUD; shown on member dashboards)
    Schedule       → /admin/schedule      (CRUD; shown on member dashboards)
    Messages       → /admin/messages      (template library; per-member
                     WhatsApp / email drafts with placeholders resolved)
    DASA Review    → dropped (Jul 2026): /counsellor-dashboard read a Google
                     Sheet nothing on this site writes to. DASA leads live in
                     the DB (/admin/leads).
    Documents      → needs member file uploads; on the roadmap

Every route requires the admin tier (same RBAC as the rest of /admin).
"""
import re
import time
from datetime import datetime, timedelta, timezone

from flask import (Blueprint, flash, jsonify, redirect, render_template,
                   request, url_for)
from flask_login import current_user

from app.decorators import admin_required, safe_next
from app.extensions import db, bcrypt
from app.models import (AlumniProfile, Announcement, CollegeSurvey,
                        ContactInquiry, DasaLead, MentorMeeting, PageLead,
                        Payment, Prediction, ScheduleEvent, User)
from markupsafe import escape

from app.services import mailer
from app.services.mailer import is_configured as mail_configured
from app.services.mailer import send_async, send_bulk
from app.models_membership import (APP_STATUSES, MembershipApplication,
                                   MembershipInvoice)
from app.services.email_templates import (ANNOUNCEMENT_TEMPLATES, EMAIL_TEMPLATES,
                                          FOOTER_EMAIL, LOGO_URL, SENDER_EMAIL, SITE,
                                          WHATSAPP_NUMBER, branded_shell)
from app.services.queries import count_if as _n, sum_if as _sum_if

admin_portal_bp = Blueprint('admin_portal', __name__)

TIERS = ('free', 'premium', 'elite', 'ea_mentor', 'hr_admin', 'admin')
AUDIENCES = ('all', 'students', 'parents')
EVENT_TYPES = ('Exam', 'Counselling', 'Deadline', 'Webinar', 'Other')


IST = timezone(timedelta(hours=5, minutes=30))


def _utcnow_naive():
    """Stored datetimes are timezone-naive UTC (the columns carry no tz)."""
    return datetime.now(timezone.utc).replace(tzinfo=None)


def _now_ist_naive():
    """Schedule events are entered (and shown) as IST wall-clock times, so
    upcoming/past checks must compare against IST 'now', not UTC."""
    return datetime.now(IST).replace(tzinfo=None)


def _parse_date(value):
    """'YYYY-MM-DD' or 'YYYY-MM-DDTHH:MM' → naive datetime, else None."""
    value = (value or '').strip()
    if not value:
        return None
    try:
        return datetime.fromisoformat(value)
    except ValueError:
        return None


def _parse_expiry(value):
    """Like _parse_date, but a date-only value means 'valid THROUGH that day'
    (that's what the admin promises the member), so store end-of-day."""
    parsed = _parse_date(value)
    if parsed is not None and len((value or '').strip()) == 10:
        parsed = parsed.replace(hour=23, minute=59, second=59)
    return parsed


# --------------------------------------------------------------------------- #
# Overview — the control panel home
# --------------------------------------------------------------------------- #
@admin_portal_bp.route('/admin')
@admin_required
def home():
    now = _utcnow_naive()
    d7 = now - timedelta(days=7)
    d30 = now - timedelta(days=30)

    # --- Members (one aggregate query) ---
    (users_total, users_free, users_premium, users_admin, users_guides,
     premium_active, premium_expired, users_new_7d, users_new_30d) = db.session.query(
        db.func.count(User.id),
        _n(User.tier == 'free'),
        _n(User.tier.in_(('premium', 'elite'))),
        _n(User.tier == 'admin'),
        _n(User.tier == 'mentor'),
        _n(db.and_(User.tier.in_(('premium', 'elite')),
                   db.or_(User.tier_expires_at.is_(None), User.tier_expires_at > now))),
        _n(db.and_(User.tier.in_(('premium', 'elite')), User.tier_expires_at.isnot(None),
                   User.tier_expires_at <= now)),
        _n(User.created_at >= d7),
        _n(User.created_at >= d30),
    ).one()

    # --- Membership pipeline & revenue (amounts stored in paise) ---
    status_counts = dict(db.session.query(MembershipApplication.status,
                                          db.func.count(MembershipApplication.id))
                         .group_by(MembershipApplication.status).all())
    apps_by_status = {s: status_counts.get(s, 0) for s in APP_STATUSES}
    apps_total = sum(status_counts.values())
    apps_new_7d = db.session.query(
        db.func.count(MembershipApplication.id)).filter(
        MembershipApplication.created_at >= d7).scalar()
    revenue_paise, pending_paise = db.session.query(
        db.func.coalesce(db.func.sum(MembershipInvoice.amount_paid), 0),
        db.func.coalesce(db.func.sum(MembershipInvoice.balance_due), 0)).one()
    revenue_inr = int(revenue_paise) // 100
    pending_inr = int(pending_paise) // 100

    # --- Leads & inquiries ---
    page_leads, page_leads_7d = db.session.query(
        db.func.count(PageLead.id), _n(PageLead.created_at >= d7)).one()
    dasa_leads, dasa_leads_7d = db.session.query(
        db.func.count(DasaLead.id), _n(DasaLead.timestamp >= d7)).one()
    leads_total = page_leads + dasa_leads
    leads_new_7d = page_leads_7d + dasa_leads_7d
    inquiries_total = db.session.query(db.func.count(ContactInquiry.id)).scalar()

    # --- College Guides (alumni network) ---
    guides_total, guides_active, guides_new, guides_referred = db.session.query(
        db.func.count(AlumniProfile.id),
        _n(AlumniProfile.status == 'Active'),
        _n(AlumniProfile.status == 'New'),
        _n(AlumniProfile.referred_by.isnot(None)),
    ).one()
    completed = MentorMeeting.status == 'Completed'
    sessions_done, payout_total, payout_paid = db.session.query(
        _n(db.and_(MentorMeeting.kind.in_(('meeting', 'video')), completed)),
        _sum_if(MentorMeeting.payout_amount, completed),
        _sum_if(MentorMeeting.payout_amount,
                db.and_(completed, MentorMeeting.paid.is_(True))),
    ).one()
    payout_total, payout_paid = int(payout_total), int(payout_paid)
    payout_pending = payout_total - payout_paid

    # --- Surveys ---
    surveys_total, survey_colleges, survey_want_guide, avg_rec = db.session.query(
        db.func.count(CollegeSurvey.id),
        db.func.count(db.distinct(CollegeSurvey.institute)),
        _n(CollegeSurvey.wants_to_mentor.is_(True)),
        db.func.avg(CollegeSurvey.recommend_score),
    ).one()
    survey_avg_rec = round(float(avg_rec), 1) if avg_rec is not None else None

    # --- Chart 1: activity over the last 8 weeks (users / leads / surveys) ---
    weeks = 8
    start = now - timedelta(weeks=weeks)

    def bucket(rows):
        counts = [0] * weeks
        for (dt,) in rows:
            if dt is None:
                continue
            wk = int((dt - start).days // 7)
            if 0 <= wk < weeks:
                counts[wk] += 1
        return counts

    users_series = bucket(User.query.with_entities(User.created_at)
                          .filter(User.created_at >= start).all())
    leads_series = [a + b for a, b in zip(
        bucket(PageLead.query.with_entities(PageLead.created_at)
               .filter(PageLead.created_at >= start).all()),
        bucket(DasaLead.query.with_entities(DasaLead.timestamp)
               .filter(DasaLead.timestamp >= start).all()))]
    surveys_series = bucket(CollegeSurvey.query.with_entities(CollegeSurvey.created_at)
                            .filter(CollegeSurvey.created_at >= start).all())
    week_labels = [(start + timedelta(weeks=i)).strftime('%d %b') for i in range(weeks)]

    # --- Chart 3: leads by source (top 8) ---
    src_rows = (db.session.query(PageLead.source, db.func.count(PageLead.id))
                .group_by(PageLead.source)
                .order_by(db.func.count(PageLead.id).desc()).limit(8).all())

    charts = {
        'weeks': {'labels': week_labels, 'users': users_series,
                  'leads': leads_series, 'surveys': surveys_series},
        'tiers': {'labels': ['Free', 'Premium', 'Admin', 'College Guide'],
                  'values': [users_free, users_premium, users_admin, users_guides]},
        'apps': {'labels': list(APP_STATUSES),
                 'values': [apps_by_status[s] for s in APP_STATUSES]},
        'sources': {'labels': [s or '(none)' for s, _ in src_rows],
                    'values': [c for _, c in src_rows]},
    }

    # --- recent activity ---
    recent_users = User.query.order_by(User.created_at.desc()).limit(6).all()
    recent_leads = PageLead.query.order_by(PageLead.created_at.desc()).limit(6).all()
    recent_apps = (MembershipApplication.query
                   .order_by(MembershipApplication.created_at.desc()).limit(6).all())
    recent_surveys = CollegeSurvey.query.order_by(CollegeSurvey.created_at.desc()).limit(6).all()
    recent_guides = AlumniProfile.query.order_by(AlumniProfile.created_at.desc()).limit(6).all()
    upcoming = (ScheduleEvent.query.filter(ScheduleEvent.starts_at >= _now_ist_naive())
                .order_by(ScheduleEvent.starts_at.asc()).limit(6).all())
    live_announcements = (Announcement.query.filter_by(active=True)
                          .order_by(Announcement.pinned.desc(),
                                    Announcement.created_at.desc())
                          .limit(5).all())

    stats = {
        'users_total': users_total, 'users_free': users_free,
        'users_premium': users_premium, 'users_admin': users_admin,
        'users_guides': users_guides, 'premium_active': premium_active,
        'premium_expired': premium_expired, 'users_new_7d': users_new_7d,
        'users_new_30d': users_new_30d,
        'apps_total': apps_total, 'apps_new': apps_by_status['New'],
        'apps_paid': apps_by_status['Paid'], 'apps_new_7d': apps_new_7d,
        'revenue_inr': revenue_inr, 'pending_inr': pending_inr,
        'page_leads': page_leads, 'dasa_leads': dasa_leads,
        'leads_total': leads_total, 'inquiries_total': inquiries_total,
        'leads_new_7d': leads_new_7d,
        'guides_total': guides_total, 'guides_active': guides_active,
        'guides_new': guides_new, 'guides_referred': guides_referred,
        'sessions_done': sessions_done, 'payout_total': payout_total,
        'payout_paid': payout_paid, 'payout_pending': payout_pending,
        'surveys_total': surveys_total, 'survey_colleges': survey_colleges,
        'survey_want_guide': survey_want_guide, 'survey_avg_rec': survey_avg_rec,
    }

    return render_template('admin/portal_home.html', admin_tab='overview',
                           stats=stats, charts=charts,
                           recent_users=recent_users, recent_leads=recent_leads,
                           recent_apps=recent_apps, recent_surveys=recent_surveys,
                           recent_guides=recent_guides, upcoming=upcoming,
                           live_announcements=live_announcements)


# --------------------------------------------------------------------------- #
# Members — mutating actions (list lives at membership.admin_users)
# --------------------------------------------------------------------------- #
def _users_url():
    return safe_next(request.form.get('next')) or url_for('membership.admin_users')


_EMAIL_RE = re.compile(r'^[^@\s<>,;]+@[^@\s<>,;]+\.[^@\s<>,;]{2,}$')
_MAX_TO, _MAX_CC = 15, 10


def _split_addrs(raw):
    """'a@x.com, b@y.com; c@z.com' or a list -> de-duplicated, order-kept list."""
    if raw is None:
        return []
    parts = raw if isinstance(raw, (list, tuple)) else re.split(r'[,;\s]+', str(raw))
    out, seen = [], set()
    for p_ in parts:
        p_ = str(p_).strip().strip('<>').strip()
        if p_ and p_.lower() not in seen:
            seen.add(p_.lower())
            out.append(p_)
    return out


@admin_portal_bp.route('/admin/templates/send', methods=['POST'])
@admin_required
def templates_send():
    """Send a composed template straight from the portal.

    The composer already renders the final subject/text/html client-side (fills
    the {placeholders} and wraps the body in the branded shell), so it posts that
    finished email here rather than duplicating the templating server-side.

    Supports several recipients and a chosen sender:
      to    one address, a comma/space/semicolon list, or a JSON list
      cc/bcc  optional, same format (used in mode='group' only)
      from  one of mailer.allowed_senders() (e.g. info@eduaakashaa.com)
      mode  'individual' (default — each person gets their own email, nobody sees
            the others) or 'group' (one email, everyone on the To line)
    Sends synchronously so the admin gets a real success/failure, not a maybe."""
    data = request.get_json(silent=True) or {}
    to_list = _split_addrs(data.get('to'))
    cc_list = _split_addrs(data.get('cc'))
    bcc_list = _split_addrs(data.get('bcc'))
    subject = (data.get('subject') or '').strip()[:300]
    text = (data.get('text') or '')[:100_000]
    html = (data.get('html') or '')[:400_000]
    mode = 'group' if data.get('mode') == 'group' else 'individual'
    from_addr = (data.get('from') or '').strip()

    if not to_list:
        return jsonify({'ok': False, 'error': 'Enter a valid recipient email address.'}), 400
    bad = [a for a in to_list + cc_list + bcc_list if not _EMAIL_RE.match(a)]
    if bad:
        return jsonify({'ok': False, 'error': 'Not a valid email address: ' + ', '.join(bad[:3])}), 400
    if len(to_list) > _MAX_TO:
        return jsonify({'ok': False, 'error': f'Up to {_MAX_TO} recipients at a time.'}), 400
    if len(cc_list) > _MAX_CC or len(bcc_list) > _MAX_CC:
        return jsonify({'ok': False, 'error': f'Up to {_MAX_CC} Cc / Bcc addresses.'}), 400
    if not subject:
        return jsonify({'ok': False, 'error': 'This email has no subject.'}), 400
    if not (text or html):
        return jsonify({'ok': False, 'error': 'This email has no body.'}), 400
    if from_addr:
        allowed = {a.lower(): a for a in mailer.allowed_senders()}
        if from_addr.lower() not in allowed:
            return jsonify({'ok': False, 'error': 'That sender address is not allowed.'}), 400
        from_addr = allowed[from_addr.lower()]
    if not mailer.is_configured():
        return jsonify({'ok': False, 'error': 'No email transport configured — set '
                                              'RESEND_API_KEY (see Broadcast → Email Test).'}), 503

    # one email of a list (the CSV sender posts each row with list=true, or several
    # people at once in individual mode) goes through the bulk transport, so lists
    # never run through the company's Microsoft 365 mailbox when Resend is set up
    is_list = bool(data.get('list')) or (mode == 'individual' and len(to_list) > 1)
    extra = {'from_addr': from_addr or None, 'reply_to': from_addr or None, 'bulk': is_list}
    sent, failed = [], []
    try:
        if mode == 'group' or len(to_list) == 1:
            mailer.send_now(to_list if len(to_list) > 1 else to_list[0], subject, text or ' ',
                            html or None, cc=cc_list or None, bcc=bcc_list or None, **extra)
            sent = list(to_list)
        else:
            for i, addr in enumerate(to_list):
                try:
                    mailer.send_now(addr, subject, text or ' ', html or None, **extra)
                    sent.append(addr)
                except mailer.QuotaExceeded as exc:
                    failed.append({'to': addr, 'error': str(exc)})
                    break                 # every later address would fail too
                except Exception as exc:
                    failed.append({'to': addr, 'error': f'{type(exc).__name__}: {exc}'})
                if i < len(to_list) - 1:
                    time.sleep(0.6)       # stay under the provider's rate limit
    except mailer.QuotaExceeded as exc:
        return jsonify({'ok': False, 'quota': True, 'error': f'Daily email limit reached: {exc}'}), 429
    except Exception as exc:
        return jsonify({'ok': False, 'error': f'{type(exc).__name__}: {exc}'}), 502
    if not sent:
        return jsonify({'ok': False, 'error': failed[0]['error'] if failed else 'Send failed.',
                        'failed': failed}), 502
    return jsonify({'ok': not failed, 'to': ', '.join(sent), 'sent': len(sent), 'failed': failed,
                    'mode': mode, 'from': from_addr or None,
                    'via': mailer.bulk_transport() if is_list else mailer.transport()})


@admin_portal_bp.route('/admin/email-test', methods=['GET', 'POST'])
@admin_required
def email_test():
    """Self-service SMTP diagnostics: sends synchronously and shows the real
    error on screen, so email can be debugged without a shell."""
    if request.method == 'POST':
        to = (request.form.get('to') or '').strip() or current_user.email
        if not mailer.is_configured():
            flash('No email transport configured — set RESEND_API_KEY (production), or '
                  'SMTP_HOST / SMTP_USER / SMTP_PASS (local dev). Check the Environment '
                  'tab on your host.', 'danger')
            return redirect(url_for('admin_portal.email_test'))
        try:
            mailer.send_now(
                to, 'EduAakashaa SMTP test ✅',
                'If you can read this, your SMTP settings work and automated '
                'emails (member logins, document verification, invoices) will send.')
            flash(f'Test email sent to {to}. If it does not arrive within a minute, '
                  f'check the spam folder.', 'success')
        except Exception as exc:                      # surface the real reason
            flash(f'SEND FAILED — {type(exc).__name__}: {exc}', 'danger')
        return redirect(url_for('admin_portal.email_test'))

    return render_template('admin/email_test.html', admin_tab='templates',
                           status=mailer.config_status())


def _kv(label, value_html, last=False):
    """One row of the little key/value card used in transactional emails."""
    edge = '' if last else 'border-bottom:1px solid #EFE7D4;'
    return (f"<tr><td style='padding:9px 14px;{edge}color:#5A6278;white-space:nowrap'>{label}</td>"
            f"<td style='padding:9px 14px;{edge}color:#0E1B3D'>{value_html}</td></tr>")


def _email_new_member(user, password):
    """Send a new member their login details. Best-effort (no-op without SMTP);
    the admin-set password is emailed in plaintext so the member can sign in —
    the account has no self-service flow otherwise."""
    first = user.name.split(' ')[0] if user.name else 'there'
    login_url = SITE + url_for('auth.login')
    validity = ('No expiry' if user.tier_expires_at is None
                else user.tier_expires_at.strftime('%d %b %Y'))
    send_async(
        user.email,
        'Your EduAakashaa account is ready 🎓',
        (f"Hi {first},\n\nAn EduAakashaa account has been created for you. Here are your "
         f"login details:\n\n"
         f"  Login page : {login_url}\n"
         f"  Email      : {user.email}\n"
         f"  Password   : {password}\n"
         f"  Plan       : {user.tier.capitalize()}\n"
         f"  Valid until: {validity}\n\n"
         f"Please keep this email safe. For any help, WhatsApp us at {WHATSAPP_NUMBER}.\n\n"
         f"— Team EduAakashaa"),
        branded_shell(
            f"<p style='margin:0 0 6px'>Hi {escape(first)},</p>"
            "<p style='margin:0 0 18px'>An <strong>EduAakashaa</strong> account has been "
            "created for you. Here are your login details:</p>"
            "<table role='presentation' cellpadding='0' cellspacing='0' "
            "style='border-collapse:collapse;width:100%;font-size:13.5px;"
            "background:#FBF7EE;border:1px solid #E8DFC8;border-radius:10px'>"
            + _kv('Email', f'<strong>{escape(user.email)}</strong>')
            + _kv('Password', f"<strong style='font-family:monospace;font-size:14px'>"
                              f"{escape(password)}</strong>")
            + _kv('Plan', escape(user.tier.capitalize()))
            + _kv('Valid until', escape(validity), last=True)
            + "</table>"
            f"<p style='margin:24px 0 8px'><a href='{login_url}' style='background:#FF6B0A;"
            "color:#ffffff;text-decoration:none;padding:12px 28px;border-radius:999px;"
            "font-weight:700;font-size:14px;display:inline-block'>Log in →</a></p>"
            "<p style='margin:14px 0 0;font-size:12.5px;color:#5A6278'>Please keep this email "
            f"safe. Need help? WhatsApp us at {WHATSAPP_NUMBER}.</p>"))


@admin_portal_bp.route('/admin/users/add', methods=['POST'])
@admin_required
def user_add():
    name = (request.form.get('name') or '').strip()
    email = (request.form.get('email') or '').strip().lower()
    tier = request.form.get('tier') or 'free'
    password = request.form.get('password') or ''
    expires = _parse_expiry(request.form.get('tier_expires_at'))
    notify = request.form.get('notify') == '1'   # "Email login details" checkbox (checked by default)

    if not name or not email:
        flash('Name and email are required.', 'danger')
        return redirect(_users_url())
    if tier not in TIERS:
        flash('Invalid tier.', 'danger')
        return redirect(_users_url())
    if len(password) < 6:
        flash('Password must be at least 6 characters.', 'danger')
        return redirect(_users_url())
    if User.query.filter_by(email=email).first():
        flash(f'A user with email {email} already exists.', 'danger')
        return redirect(_users_url())

    user = User(name=name, email=email, tier=tier, tier_expires_at=expires,
                password_hash=bcrypt.generate_password_hash(password).decode())
    db.session.add(user)
    db.session.commit()

    msg = f'Member {name} ({email}) created on the {tier} tier.'
    if notify:
        _email_new_member(user, password)
        msg += (' Login details emailed.' if mail_configured()
                else ' (Email not sent — SMTP is not configured.)')
    flash(msg, 'success')
    return redirect(_users_url())


@admin_portal_bp.route('/admin/users/<int:user_id>/update', methods=['POST'])
@admin_required
def user_update(user_id):
    user = db.session.get(User, user_id)
    if user is None:
        flash('User not found.', 'danger')
        return redirect(_users_url())

    tier = request.form.get('tier') or user.tier
    expires = _parse_expiry(request.form.get('tier_expires_at'))
    clear_expiry = request.form.get('clear_expiry') == '1'

    if tier not in TIERS:
        flash('Invalid tier.', 'danger')
        return redirect(_users_url())

    # Lockout guard: an admin cannot remove their own admin tier.
    if user.id == current_user.id and tier != 'admin':
        flash('You cannot remove your own admin access.', 'danger')
        return redirect(_users_url())

    user.tier = tier
    if clear_expiry:
        user.tier_expires_at = None
    elif expires is not None:
        user.tier_expires_at = expires
    db.session.commit()

    expiry_txt = ('no expiry' if user.tier_expires_at is None
                  else 'expires ' + user.tier_expires_at.strftime('%d %b %Y'))
    flash(f'{user.email} → {user.tier} ({expiry_txt}).', 'success')
    return redirect(_users_url())


@admin_portal_bp.route('/admin/users/<int:user_id>/email', methods=['POST'])
@admin_required
def user_email(user_id):
    """Change a member's login email (e.g. a typo or a new address). Optionally tells both addresses."""
    user = db.session.get(User, user_id)
    if user is None:
        flash('User not found.', 'danger')
        return redirect(_users_url())
    new = (request.form.get('email') or '').strip().lower()
    if not re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+', new) or len(new) > 200:
        flash('Enter a valid email address.', 'danger')
        return redirect(_users_url())
    old = user.email
    if new == (old or '').lower():
        flash("That is already this member's email.", 'info')
        return redirect(_users_url())
    taken = User.query.filter(db.func.lower(User.email) == new, User.id != user.id).first()
    if taken:
        flash(f'{new} already belongs to another member ({taken.name}). Emails must be unique.', 'danger')
        return redirect(_users_url())
    user.email = new
    db.session.commit()
    msg = f'Email changed: {old} → {new}. The member now signs in with the new address (password unchanged).'
    if request.form.get('notify') == '1':
        _email_changed(user, old, new)
        msg += ' Both addresses were notified.' if mail_configured() else ' (Notification not sent — email is not configured.)'
    flash(msg, 'success')
    return redirect(_users_url())


def _email_changed(user, old, new):
    first = (user.name or '').split(' ')[0] or 'there'
    text = (f'Hi {first},\n\nThe email address on your EduAakashaA account was changed from {old} to {new} by our team. '
            f'Use {new} to sign in from now on; your password is unchanged.\n\nIf you did not expect this, reply to this email '
            'or write to info@eduaakashaa.com straight away.\n\nEduAakashaA')
    html = branded_shell(f'<p>Hi {escape(first)},</p><p>The email address on your EduAakashaA account was changed from '
                         f'<strong>{escape(old)}</strong> to <strong>{escape(new)}</strong> by our team. Use the new address to sign in from now on; '
                         'your password is unchanged.</p><p>If you did not expect this, reply to this email or write to '
                         '<a href="mailto:info@eduaakashaa.com">info@eduaakashaa.com</a> straight away.</p>')
    for to in (new, old):
        send_async(to, 'Your EduAakashaA account email was changed', text, html, from_addr=mailer.INFO_FROM, reply_to=mailer.INFO_FROM)


@admin_portal_bp.route('/admin/users/<int:user_id>/access', methods=['GET', 'POST'])
@admin_required
def user_access(user_id):
    """Per-person tool access: follow the tier, or allow / block individual tools (members and mentors)."""
    from app.models_membership import UserToolAccess
    from app.services import tool_access
    user = db.session.get(User, user_id)
    if user is None:
        flash('User not found.', 'danger')
        return redirect(_users_url())
    catalog = tool_access.tools()
    if request.method == 'POST':
        if user.is_admin:
            flash('Admins always have every tool; there is nothing to customise.', 'info')
            return redirect(url_for('admin_portal.user_access', user_id=user.id))
        modes = {} if request.form.get('reset') == '1' else {t['key']: request.form.get('m_' + t['key'], '') for t in catalog}
        n = tool_access.save(user, modes, current_user.email)
        flash(f'Tool access saved for {user.email}: {n} custom setting{"" if n == 1 else "s"}.' if n else f'{user.email} now follows the plan rules for every tool.', 'success')
        return redirect(url_for('admin_portal.user_access', user_id=user.id))
    current = {r.tool_key: r.mode for r in UserToolAccess.query.filter_by(user_id=user.id).all()}
    groups = []
    for t in catalog:
        if not groups or groups[-1]['title'] != t['category']:
            groups.append({'title': t['category'], 'tools': []})
        t = dict(t)
        t['mode'] = current.get(t['key'], '')
        if t['access'] == 'elite':
            t['default'] = 'open' if user.is_elite else 'closed'
        elif t['staff']:
            t['default'] = 'open' if user.is_staff else 'closed'
        else:
            t['default'] = 'open' if user.is_premium else 'closed'
        groups[-1]['tools'].append(t)
    return render_template('admin/user_access.html', admin_tab='users', u=user, groups=groups, n_custom=len(current))


@admin_portal_bp.route('/admin/users/<int:user_id>/password', methods=['POST'])
@admin_required
def user_password(user_id):
    user = db.session.get(User, user_id)
    if user is None:
        flash('User not found.', 'danger')
        return redirect(_users_url())

    password = request.form.get('password') or ''
    if len(password) < 6:
        flash('Password must be at least 6 characters.', 'danger')
        return redirect(_users_url())

    user.password_hash = bcrypt.generate_password_hash(password).decode()
    db.session.commit()
    flash(f'Password updated for {user.email}.', 'success')
    return redirect(_users_url())


@admin_portal_bp.route('/admin/users/bulk-delete', methods=['POST'])
@admin_required
def users_bulk_delete():
    """Delete several free accounts at once. Only free accounts that nothing else points at are removed; everything else is skipped and reported.
    mode=selected deletes the ticked rows; mode=suspects deletes every free account that looks automated (random-looking name, disposable domain, many-dot e-mail)."""
    from app.services import signup_guard
    if request.form.get('mode') == 'suspects':
        ids = [u.id for u in User.query.filter(User.tier == 'free').all() if signup_guard.suspect_reason(u)]
    else:
        ids = [int(x) for x in request.form.getlist('ids') if x.isdigit()]
    if not ids:
        flash('Nothing selected.', 'info')
        return redirect(_users_url())
    deleted, skipped = signup_guard.delete_unused(ids, current_user.id)
    msg = 'Deleted %d account(s).' % len(deleted)
    if skipped:
        msg += ' Skipped %d: %s.' % (len(skipped), '; '.join('%s (%s)' % s for s in skipped[:5]) + (' ...' if len(skipped) > 5 else ''))
    flash(msg, 'success' if deleted else 'info')
    return redirect(_users_url())


@admin_portal_bp.route('/admin/users/<int:user_id>/delete', methods=['POST'])
@admin_required
def user_delete(user_id):
    user = db.session.get(User, user_id)
    if user is None:
        flash('User not found.', 'danger')
        return redirect(_users_url())
    if user.id == current_user.id:
        flash('You cannot delete your own account.', 'danger')
        return redirect(_users_url())
    if user.is_admin:
        flash('Demote the admin to free/premium before deleting.', 'danger')
        return redirect(_users_url())

    # Child rows first — the FKs have no ON DELETE CASCADE.
    Prediction.query.filter_by(user_id=user.id).delete()
    Payment.query.filter_by(user_id=user.id).delete()
    email = user.email
    db.session.delete(user)
    db.session.commit()
    flash(f'Deleted {email} (and their saved predictions/payments).', 'success')
    return redirect(_users_url())


# --------------------------------------------------------------------------- #
# Announcements
# --------------------------------------------------------------------------- #
def _announcement_recipients(scope):
    """Emails for an announcement blast. 'premium' = currently-valid premium
    members only; 'all' = every member account except College Guides (they have
    their own portal and their own comms)."""
    now = _utcnow_naive()
    q = User.query.filter(User.tier.notin_(('mentor', 'ea_mentor', 'hr_admin')))   # members only — not staff or College Guides
    if scope == 'premium':
        q = q.filter(User.tier.in_(('premium', 'elite')),
                     db.or_(User.tier_expires_at.is_(None), User.tier_expires_at > now))
    return [e for (e,) in q.with_entities(User.email).all() if e]


@admin_portal_bp.route('/admin/announcements', methods=['GET', 'POST'])
@admin_required
def announcements():
    if request.method == 'POST':
        title = (request.form.get('title') or '').strip()
        body = (request.form.get('body') or '').strip()
        audience = request.form.get('audience') or 'all'
        pinned = request.form.get('pinned') == '1'
        email_scope = request.form.get('email_scope') or 'none'   # none | all | premium
        if not title or not body:
            flash('Title and message are required.', 'danger')
        else:
            if audience not in AUDIENCES:
                audience = 'all'
            db.session.add(Announcement(title=title, body=body,
                                        audience=audience, pinned=pinned))
            db.session.commit()

            msg = 'Announcement published.'
            if email_scope in ('all', 'premium'):
                html = branded_shell(
                    f'<h2 style="margin:0 0 12px;color:#0E3A8A;font-size:20px">{escape(title)}</h2>'
                    f'<p style="white-space:pre-wrap">{escape(body)}</p>')
                n = send_bulk(_announcement_recipients(email_scope), title, body, html)
                if n:
                    msg += (f' Emailing {n} '
                            f'{"premium member" if email_scope == "premium" else "member"}'
                            f'{"s" if n != 1 else ""} in the background.')
                else:
                    msg += (' No email sent — no matching recipients, or no transport '
                            'configured (see Broadcast → Email Test).')
            flash(msg, 'success')
        return redirect(url_for('admin_portal.announcements'))

    rows = (Announcement.query
            .order_by(Announcement.pinned.desc(), Announcement.created_at.desc())
            .all())
    return render_template('admin/announcements.html', admin_tab='announcements',
                           rows=rows, audiences=AUDIENCES,
                           templates=ANNOUNCEMENT_TEMPLATES,
                           count_all=len(_announcement_recipients('all')),
                           count_premium=len(_announcement_recipients('premium')),
                           can_send=mail_configured())


@admin_portal_bp.route('/admin/announcements/<int:ann_id>/toggle', methods=['POST'])
@admin_required
def announcement_toggle(ann_id):
    ann = db.session.get(Announcement, ann_id)
    if ann is None:
        flash('Announcement not found.', 'danger')
    else:
        field = request.form.get('field')
        if field == 'pinned':
            ann.pinned = not ann.pinned
        else:
            ann.active = not ann.active
        db.session.commit()
        flash('Announcement updated.', 'success')
    return redirect(url_for('admin_portal.announcements'))


@admin_portal_bp.route('/admin/announcements/<int:ann_id>/delete', methods=['POST'])
@admin_required
def announcement_delete(ann_id):
    ann = db.session.get(Announcement, ann_id)
    if ann is not None:
        db.session.delete(ann)
        db.session.commit()
        flash('Announcement deleted.', 'success')
    return redirect(url_for('admin_portal.announcements'))


# --------------------------------------------------------------------------- #
# Schedule (exams / events)
# --------------------------------------------------------------------------- #
@admin_portal_bp.route('/admin/schedule', methods=['GET', 'POST'])
@admin_required
def schedule():
    if request.method == 'POST':
        name = (request.form.get('name') or '').strip()
        starts_at = _parse_date(request.form.get('starts_at'))
        if not name or starts_at is None:
            flash('Event name and a valid start date are required.', 'danger')
        else:
            event_type = request.form.get('event_type') or 'Exam'
            if event_type not in EVENT_TYPES:
                event_type = 'Other'
            db.session.add(ScheduleEvent(
                name=name,
                description=(request.form.get('description') or '').strip(),
                event_type=event_type,
                location=(request.form.get('location') or '').strip(),
                starts_at=starts_at,
                ends_at=_parse_date(request.form.get('ends_at')),
                important=request.form.get('important') == '1'))
            db.session.commit()
            flash('Event added to the schedule.', 'success')
        return redirect(url_for('admin_portal.schedule'))

    rows = ScheduleEvent.query.order_by(ScheduleEvent.starts_at.asc()).all()
    return render_template('admin/schedule.html', admin_tab='schedule',
                           rows=rows, event_types=EVENT_TYPES, now=_now_ist_naive())


# --------------------------------------------------------------------------- #
# AI agents: the list, their schedule and the status of their runs
# --------------------------------------------------------------------------- #
def _agent_status():
    from app.models import AgentRun
    from app.services import agents_registry as reg
    out = []
    for a in reg.AGENTS:
        runs = AgentRun.query.filter_by(agent_key=a['key']).order_by(AgentRun.created_at.desc()).limit(6).all()
        st = reg.status(a, runs)
        st['runs'] = AgentRun.query.filter_by(agent_key=a['key']).count()
        out.append(st)
    return out


def _agent_add(key, status, summary, details, source):
    from app.models import AgentRun
    from app.services import agents_registry as reg
    if key not in reg.BY_KEY:
        return 'Unknown agent.'
    if status not in reg.STATUSES:
        return 'Unknown status.'
    summary = (summary or '').strip()[:500]
    if not summary:
        return 'A one-line summary is required.'
    db.session.add(AgentRun(agent_key=key, status=status, summary=summary, details=(details or '').strip()[:8000], source=source))
    db.session.commit()
    return None


@admin_portal_bp.route('/admin/agents')
@admin_required
def agents():
    import os
    from app.services import agents_registry as reg
    st = {s['key']: s for s in _agent_status()}
    return render_template('admin/agents.html', admin_tab='agents', agents=reg.AGENTS, status=st, schedule_text=reg.schedule_text,
                           statuses=reg.STATUSES, token_set=bool(os.environ.get('AGENTS_REPORT_TOKEN')))


@admin_portal_bp.route('/admin/agents/status.json')
@admin_required
def agents_status():
    return jsonify(ok=True, agents=_agent_status())


@admin_portal_bp.route('/admin/agents/<key>/log', methods=['POST'])
@admin_required
def agents_log(key):
    err = _agent_add(key, request.form.get('status') or 'ok', request.form.get('summary'), request.form.get('details'), 'admin')
    flash(err or 'Run logged.', 'danger' if err else 'success')
    return redirect(url_for('admin_portal.agents') + '#' + key)


@admin_portal_bp.route('/admin/agents/report', methods=['POST'])
def agents_report():
    """Called by an agent at the end of its run: JSON {agent, status, summary, details}; header X-Agent-Token (env AGENTS_REPORT_TOKEN)."""
    import hmac
    import os
    from flask import abort
    token = os.environ.get('AGENTS_REPORT_TOKEN', '')
    given = request.headers.get('X-Agent-Token', '')
    if not token or not hmac.compare_digest(token, given):
        abort(404)
    d = request.get_json(silent=True) or {}
    err = _agent_add(str(d.get('agent') or ''), str(d.get('status') or 'ok'), str(d.get('summary') or ''), str(d.get('details') or ''), 'agent')
    return (jsonify(ok=False, error=err), 400) if err else jsonify(ok=True)


@admin_portal_bp.route('/admin/schedule/<int:event_id>/delete', methods=['POST'])
@admin_required
def schedule_delete(event_id):
    ev = db.session.get(ScheduleEvent, event_id)
    if ev is not None:
        db.session.delete(ev)
        db.session.commit()
        flash('Event deleted.', 'success')
    return redirect(url_for('admin_portal.schedule'))


# --------------------------------------------------------------------------- #
# Messages — template library (WhatsApp / email drafts, no SMTP needed)
# --------------------------------------------------------------------------- #
MESSAGE_TEMPLATES = {
    'welcome': {
        'label': 'Welcome / onboarding',
        'subject': 'Welcome to EduAakashaa Premium, {firstName}!',
        'body': ('Hi {firstName},\n\n'
                 'Welcome to EduAakashaa! Your {plan} membership is active'
                 '{validity}. You now have access to every premium tool — '
                 'predictors, expert reports and counsellor support.\n\n'
                 'Start here: https://www.eduaakashaa.com/dashboard\n\n'
                 'Questions? Just reply to this message.\n— Team EduAakashaa'),
    },
    'renewal': {
        'label': 'Renewal reminder',
        'subject': 'Your EduAakashaa membership{validity_short}',
        'body': ('Hi {firstName},\n\n'
                 'A quick reminder that your {plan} membership{validity}. '
                 'Renew in time to keep uninterrupted access to the premium '
                 'predictors and expert reports during counselling season.\n\n'
                 'Renew: https://www.eduaakashaa.com/members-registration\n'
                 '— Team EduAakashaa'),
    },
    'counselling': {
        'label': 'Counselling check-in',
        'subject': 'How is your counselling preparation going, {firstName}?',
        'body': ('Hi {firstName},\n\n'
                 'Counselling season is moving fast — have you finalised your '
                 'choice list? Book a session with a counsellor and we\'ll '
                 'review it together before you lock.\n\n'
                 'WhatsApp us any time: +91-80157 22706\n— Team EduAakashaa'),
    },
    'docs': {
        'label': 'Document reminder',
        'subject': 'Documents pending for your EduAakashaa profile',
        'body': ('Hi {firstName},\n\n'
                 'We are still missing a few documents needed to prepare your '
                 'report. Please send them over WhatsApp or reply to this '
                 'email so we can proceed.\n\n— Team EduAakashaa'),
    },
}


def _fill_template(tpl, user):
    first = (user.name or '').split(' ')[0] or 'there'
    if user.tier_expires_at:
        validity = ' (valid until %s)' % user.tier_expires_at.strftime('%d %b %Y')
        validity_short = ' — valid until %s' % user.tier_expires_at.strftime('%d %b %Y')
    else:
        validity = ''
        validity_short = ''
    mapping = {'firstName': first, 'name': user.name or '',
               'plan': user.tier, 'memberId': f'EA-{user.id:04d}',
               'validity': validity, 'validity_short': validity_short}
    subject = tpl['subject']
    body = tpl['body']
    for k, v in mapping.items():
        subject = subject.replace('{%s}' % k, str(v))
        body = body.replace('{%s}' % k, str(v))
    return subject, body


@admin_portal_bp.route('/admin/messages')
@admin_required
def messages():
    tpl_key = request.args.get('template') or 'welcome'
    if tpl_key not in MESSAGE_TEMPLATES:
        tpl_key = 'welcome'
    group = request.args.get('group') or 'premium'

    now = _utcnow_naive()
    query = User.query
    if group == 'premium':
        query = query.filter(User.tier.in_(('premium', 'elite')))
    elif group == 'expired':
        query = query.filter(User.tier.in_(('premium', 'elite')),
                             User.tier_expires_at.isnot(None),
                             User.tier_expires_at <= now)
    elif group == 'free':
        query = query.filter(User.tier == 'free')
    users = query.order_by(User.created_at.desc()).limit(200).all()

    tpl = MESSAGE_TEMPLATES[tpl_key]
    prepared = []
    for u in users:
        subject, body = _fill_template(tpl, u)
        prepared.append({'user': u, 'subject': subject, 'body': body})

    return render_template('admin/messages.html', admin_tab='messages',
                           templates=MESSAGE_TEMPLATES, tpl_key=tpl_key,
                           group=group, prepared=prepared)


# --------------------------------------------------------------------------- #
# Email templates — pick a template, fill placeholders, open a ready draft
# (Gmail compose / mailto) from eduaakashaa@gmail.com. Nothing is auto-sent.
# The registry itself lives in app/services/email_templates.py.
# --------------------------------------------------------------------------- #


def _recipient_directory():
    """Everyone the admin might email, deduped by address: members first (their
    tier matters most), then College Guides, page leads and inquiries. Only
    name/email/kind/hint go to the browser — nothing sensitive."""
    people, seen = [], set()

    def add(name, email, kind, hint=''):
        email = (email or '').strip().lower()
        if '@' not in email or email in seen:
            return
        seen.add(email)
        people.append({'name': (name or '').strip() or email.split('@')[0],
                       'email': email, 'kind': kind, 'hint': (hint or '').strip()})

    for name, email, tier in (User.query
                              .with_entities(User.name, User.email, User.tier)
                              .order_by(User.created_at.desc()).limit(500)):
        add(name, email, 'guide' if tier == 'mentor' else 'member', tier)
    for name, email, univ in (AlumniProfile.query
                              .with_entities(AlumniProfile.name, AlumniProfile.email,
                                             AlumniProfile.university)
                              .order_by(AlumniProfile.created_at.desc()).limit(300)):
        add(name, email, 'guide', univ)
    for name, email, source in (PageLead.query
                                .with_entities(PageLead.name, PageLead.email,
                                               PageLead.source)
                                .filter(PageLead.email.isnot(None),
                                        PageLead.email != '')
                                .order_by(PageLead.created_at.desc()).limit(300)):
        add(name, email, 'lead', source)
    for first, last, email in (ContactInquiry.query
                               .with_entities(ContactInquiry.first_name,
                                              ContactInquiry.last_name,
                                              ContactInquiry.email)
                               .order_by(ContactInquiry.created_at.desc()).limit(200)):
        add(' '.join(p for p in (first, last) if p), email, 'inquiry')
    return people


@admin_portal_bp.route('/admin/templates')
@admin_required
def templates():
    from app.services.company import fill_bank_details
    categories = []
    for t in EMAIL_TEMPLATES:
        if t['category'] not in categories:
            categories.append(t['category'])
    # what "Send now" will actually send as, so the page can't promise a sender
    # that isn't configured
    st = mailer.config_status()
    mail_from = (mailer.INFO_FROM if st['transport'] == 'graph'
                 else st['mail_from'] if st['transport'] == 'resend' else st['from'])
    return render_template('admin/templates.html', admin_tab='templates',
                           email_templates=fill_bank_details(EMAIL_TEMPLATES), categories=categories,
                           recipients=_recipient_directory(), sender=SENDER_EMAIL,
                           footer_email=FOOTER_EMAIL,
                           logo_url=LOGO_URL, site=SITE,
                           whatsapp=WHATSAPP_NUMBER,
                           mail_from=mail_from, can_send=st['configured'],
                           senders=mailer.allowed_senders(),
                           default_sender=mailer.INFO_FROM)
