"""Access-control decorators (plus `safe_next`) used across blueprints.

Two tiers gate the member-facing and staff-facing areas migrated from the
legacy Hostinger site, which used a separate password on every page. Here that
is replaced by our own RBAC:

    premium_required  — Premium Membership pages (member perks / tools); an admin's per-person allow/deny exception can open or close one tool
    admin_required    — EA Team / Counsellor Portal (internal staff tools)

`is_premium` already returns True for admins (see app.models.User), so admins
can open premium pages too.
"""
from functools import wraps
from urllib.parse import urlparse

from flask import abort, flash, redirect, render_template, request, url_for
from flask_login import current_user


def safe_next(target):
    """Return `target` if it is a bare same-app path, else None.

    The decorators below hand `?next=` to the login page, so whatever comes
    back is attacker-controllable. Anything carrying a scheme/host (or a
    scheme-relative '//host') is an open redirect: it bounces a user who just
    logged in on our real domain off to a look-alike, which is a credential
    phishing primitive. Callers fall back to their own default on None.
    """
    target = (target or '').strip()
    # Chrome and Safari treat a backslash in a URL as a path separator, so
    # '/\evil.com' leaves the site despite starting with a single '/'. Judge
    # the normalised form, but hand back the original.
    probe = target.replace('\\', '/')
    parsed = urlparse(probe)
    if (probe.startswith('/') and not probe.startswith('//')
            and not parsed.scheme and not parsed.netloc):
        return target
    return None


def _tool_off(staff_gate=False):
    """True when an admin has switched this page's tool off for the signed-in person (Admin -> Users -> Tool access)."""
    from app.services import tool_access
    return tool_access.request_mode(current_user, staff_gate) == 'deny'


def admin_required(f):
    """Allow only logged-in users with the 'admin' tier."""
    @wraps(f)
    def wrapped(*args, **kwargs):
        if not current_user.is_authenticated:
            flash('Please log in to continue.', 'info')
            return redirect(url_for('auth.login', next=request.path))
        if not current_user.is_admin:
            abort(403)
        return f(*args, **kwargs)
    return wrapped


def staff_required(f):
    """Admin OR EA mentor — the EduAakashaa team that supports students.

    EA mentors can work with student records (assessment results, document
    verification, meeting logs, onboarding assessments). Money, member-tier
    management, broadcasts and bulk export/import stay admin-only."""
    @wraps(f)
    def wrapped(*args, **kwargs):
        if not current_user.is_authenticated:
            flash('Please log in to continue.', 'info')
            return redirect(url_for('auth.login', next=request.path))
        if not current_user.is_staff:
            abort(403)
        if _tool_off(staff_gate=True):
            return render_template('tool_blocked.html'), 403
        return f(*args, **kwargs)
    return wrapped


def hr_required(f):
    """HR Admin or Admin: the HR section (offer, experience and relieving letters). Everyone else gets 403; anonymous visitors are sent to log in."""
    @wraps(f)
    def wrapped(*args, **kwargs):
        if not current_user.is_authenticated:
            flash('Please log in to continue.', 'info')
            return redirect(url_for('auth.login', next=request.path))
        if not current_user.is_hr:
            abort(403)
        return f(*args, **kwargs)
    return wrapped


def mentor_required(f):
    """Allow only logged-in mentor-tier users (the alumni mentor portal)."""
    @wraps(f)
    def wrapped(*args, **kwargs):
        if not current_user.is_authenticated:
            flash('Please log in to your mentor account.', 'info')
            return redirect(url_for('auth.login', next=request.path))
        if not current_user.is_mentor:
            abort(403)
        if _tool_off(staff_gate=True):
            return render_template('tool_blocked.html'), 403
        return f(*args, **kwargs)
    return wrapped


def public_sample(f):
    """Open to everyone: a free sample of a members' tool (the Organic Chemistry Studio).

    Visitors and free members get the page. A signed-in person whom an admin has
    switched off this tool (Admin -> Users -> Tool access) still gets the blocked page.
    """
    @wraps(f)
    def wrapped(*args, **kwargs):
        if current_user.is_authenticated and _tool_off():
            return render_template('tool_blocked.html'), 403
        return f(*args, **kwargs)
    return wrapped


def premium_required(f):
    """Allow only Premium (or admin) members.

    Anonymous visitors are sent to log in; logged-in non-premium members get a
    friendly upgrade page (HTTP 403) instead of a raw error, so the gate also
    works as a conversion prompt.
    """
    @wraps(f)
    def wrapped(*args, **kwargs):
        if not current_user.is_authenticated:
            flash('Please log in to access premium member tools.', 'info')
            return redirect(url_for('auth.login', next=request.path))
        from app.services import tool_access
        mode = tool_access.request_mode(current_user)
        if mode == 'deny':
            return render_template('tool_blocked.html'), 403
        if not (current_user.is_premium or mode == 'allow'):
            return render_template('premium_locked.html'), 403
        return f(*args, **kwargs)
    return wrapped
