"""Database models."""
import json
from datetime import datetime, timezone
from flask_login import UserMixin
from app.extensions import db


class User(UserMixin, db.Model):
    __tablename__ = 'users'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(200), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(256), nullable=False)
    tier = db.Column(db.String(20), nullable=False, default='free')  # free | premium | elite (Elite Mentorship member: premium tools + mentorship portal) | admin | mentor (alumni College Guide) | ea_mentor (EduAakashaa staff mentor)
    tier_expires_at = db.Column(db.DateTime, nullable=True)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    predictions = db.relationship('Prediction', backref='user', lazy='dynamic')
    payments = db.relationship('Payment', backref='user', lazy='dynamic')

    @property
    def is_premium(self):
        if self.tier in ('admin', 'ea_mentor'):      # staff can open every member tool
            return True
        if self.tier not in ('premium', 'elite'):          # elite includes every premium tool
            return False
        if self.tier_expires_at is None:
            return True
        # The column has no timezone, so Postgres hands back naive datetimes;
        # treat stored values as UTC or the comparison raises TypeError.
        expires = self.tier_expires_at
        if expires.tzinfo is None:
            expires = expires.replace(tzinfo=timezone.utc)
        return expires > datetime.now(timezone.utc)

    @property
    def is_elite(self):
        """Elite Mentorship member (live, not expired) or staff: the only members who get the mentorship portal. Premium alone does not."""
        if self.tier in ('admin', 'ea_mentor'):
            return True
        return self.tier == 'elite' and self.is_premium

    @property
    def is_admin(self):
        return self.tier == 'admin'

    @property
    def is_mentor(self):
        """Alumni 'College Guide' — a different role from an EA mentor."""
        return self.tier == 'mentor'

    @property
    def is_ea_mentor(self):
        """EduAakashaa's own mentor / counsellor (staff, sees student records)."""
        return self.tier == 'ea_mentor'

    @property
    def is_staff(self):
        return self.tier in ('admin', 'ea_mentor')

    @property
    def is_hr_admin(self):
        """HR Admin: issues offer, experience and relieving letters. Sees HR records only, not student records or member tools."""
        return self.tier == 'hr_admin'

    @property
    def is_hr(self):
        """May use the HR section: HR Admin and Admin."""
        return self.tier in ('admin', 'hr_admin')


class DasaLead(db.Model):
    __tablename__ = 'dasa_leads'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120))
    email = db.Column(db.String(200))
    rank = db.Column(db.Integer)
    quota = db.Column(db.String(50))
    branch = db.Column(db.String(100))
    institute = db.Column(db.String(200))
    timestamp = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    source = db.Column(db.String(50), default='dasa_predictor')


class Prediction(db.Model):
    __tablename__ = 'predictions'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    predictor = db.Column(db.String(30))  # josaa | dasa | tnea
    query_json = db.Column(db.Text)
    results_json = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))


class Payment(db.Model):
    __tablename__ = 'payments'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    razorpay_order_id = db.Column(db.String(100))
    razorpay_payment_id = db.Column(db.String(100))
    amount = db.Column(db.Integer)  # paise
    currency = db.Column(db.String(10), default='INR')
    status = db.Column(db.String(20), default='created')  # created | paid | failed
    plan = db.Column(db.String(30))  # e.g. premium_monthly
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))


class PageLead(db.Model):
    """Generic lead/response captured from any page form or assessment.

    The full submitted payload is kept as JSON so nothing is lost; name/email/
    phone are extracted into columns for searching and admin display."""
    __tablename__ = 'page_leads'

    id = db.Column(db.Integer, primary_key=True)
    source = db.Column(db.String(60), index=True)  # page slug, e.g. 'free-report'
    name = db.Column(db.String(150))
    email = db.Column(db.String(200))
    phone = db.Column(db.String(40))
    payload_json = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))


class ContactInquiry(db.Model):
    __tablename__ = 'contact_inquiries'

    id = db.Column(db.Integer, primary_key=True)
    first_name = db.Column(db.String(100))
    last_name = db.Column(db.String(100))
    email = db.Column(db.String(200))
    interested = db.Column(db.String(50))
    message = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))


class Announcement(db.Model):
    """Admin-posted notices shown on member dashboards (ports the
    Announcements tab of the legacy Apps Script member portal)."""
    __tablename__ = 'announcements'

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    body = db.Column(db.Text, nullable=False)
    audience = db.Column(db.String(20), nullable=False, default='all')  # all | students | parents
    pinned = db.Column(db.Boolean, nullable=False, default=False)
    active = db.Column(db.Boolean, nullable=False, default=True)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))


class MemberFavourite(db.Model):
    """A Member Home tool a member has starred. tool_key is the tile's slug (services/member_hub.slugify of its title)."""
    __tablename__ = 'member_favourites'
    __table_args__ = (db.UniqueConstraint('user_id', 'tool_key', name='uq_member_favourite'),)

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id', ondelete='CASCADE'), nullable=False, index=True)
    tool_key = db.Column(db.String(120), nullable=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))


class AgentRun(db.Model):
    """One reported run of an AI agent (Admin → AI Agents). The agents run on the owner's computer and report here; see services/agents_registry.py."""
    __tablename__ = 'agent_runs'

    id = db.Column(db.Integer, primary_key=True)
    agent_key = db.Column(db.String(60), nullable=False, index=True)
    status = db.Column(db.String(20), nullable=False, default='ok')      # ok | partial | failed | running
    summary = db.Column(db.String(500), nullable=False, default='')
    details = db.Column(db.Text, nullable=False, default='')
    source = db.Column(db.String(20), nullable=False, default='agent')   # agent (reported by the task) | admin (logged by hand)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), index=True)


class ScheduleEvent(db.Model):
    """Exams / counselling events managed by admins and shown to members
    (ports the Schedule tab of the legacy Apps Script member portal)."""
    __tablename__ = 'schedule_events'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    event_type = db.Column(db.String(40), default='Exam')  # Exam | Counselling | Deadline | Webinar | Other
    location = db.Column(db.String(200))
    starts_at = db.Column(db.DateTime, nullable=False)
    ends_at = db.Column(db.DateTime, nullable=True)
    important = db.Column(db.Boolean, nullable=False, default=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))


class AlumniProfile(db.Model):
    """Alumni & current students at top universities who join the EduAakashaa
    mentor network to share first-hand college experience with parents (paid
    per meeting). Collected via the public /alumni-network page and matched to
    parents by admins. Resume + photo are stored in the DB so they survive
    Render's ephemeral filesystem."""
    __tablename__ = 'alumni_profiles'

    id = db.Column(db.Integer, primary_key=True)

    # the mentor's login account (tier='mentor'); nullable so a profile can
    # exist without an account (e.g. admin-imported) and vice versa
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True, index=True)
    user = db.relationship('User', backref=db.backref('alumni_profile', uselist=False))

    # identity / contact
    name = db.Column(db.String(150), nullable=False)
    email = db.Column(db.String(200), nullable=False, index=True)
    phone = db.Column(db.String(40))            # WhatsApp
    country = db.Column(db.String(80))          # current location
    city = db.Column(db.String(80))

    # academic — the matching keys
    university = db.Column(db.String(200), nullable=False)   # college attended
    program = db.Column(db.String(200))         # course / branch / major
    degree_level = db.Column(db.String(40))     # UG / PG / PhD / Diploma
    grad_year = db.Column(db.String(16))        # 2025, "2027 (expected)", …
    stage = db.Column(db.String(30))            # current-student | alumni | working
    admission_route = db.Column(db.String(160))  # JEE/JOSAA, DASA/CIWG, SAT, …
    current_role = db.Column(db.String(200))    # role @ company, if working
    linkedin = db.Column(db.String(300))
    languages = db.Column(db.String(200))       # languages they can mentor in
    bio = db.Column(db.Text)                     # what they can help parents with
    availability = db.Column(db.String(200))    # preferred times / weekly hours

    # resume — stored as an external link (Google Drive / Dropbox / etc.) to
    # keep multi-MB files out of Postgres. The legacy resume_data columns are
    # retained (nullable) so any pre-link uploads still download.
    resume_url = db.Column(db.String(500))
    resume_data = db.Column(db.LargeBinary)     # legacy — new rows use resume_url
    resume_name = db.Column(db.String(255))
    resume_mime = db.Column(db.String(100))
    # photo is kept in the DB but capped small (~200 KB); Render's disk is wiped
    # on every deploy so we can't rely on the filesystem for it.
    photo_data = db.Column(db.LargeBinary)
    photo_name = db.Column(db.String(255))
    photo_mime = db.Column(db.String(100))

    # referral programme
    referral_code = db.Column(db.String(16), unique=True, index=True)
    referred_by = db.Column(db.String(16), index=True)   # referrer's code

    # workflow
    status = db.Column(db.String(20), nullable=False, default='New')  # New | Verified | Active | Rejected
    admin_notes = db.Column(db.Text)
    consent = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    @property
    def has_resume(self):
        return bool(self.resume_url) or self.resume_data is not None

    @property
    def has_photo(self):
        return self.photo_data is not None


class MentorMeeting(db.Model):
    """A logged session (or referral bonus) for a mentor — the source of the
    mentor's 'calls attended' count and their INR payout ledger. Admins create
    these when a mentor completes a meeting with a parent."""
    __tablename__ = 'mentor_meetings'

    id = db.Column(db.Integer, primary_key=True)
    alumni_id = db.Column(db.Integer, db.ForeignKey('alumni_profiles.id'),
                          nullable=False, index=True)
    kind = db.Column(db.String(20), nullable=False, default='meeting')  # meeting | video | referral | bonus | adjustment
    # for auto-credited referral bonuses: which referred mentor triggered this
    # (a plain id, not an FK — used to credit the bonus exactly once per referral)
    referred_alumni_id = db.Column(db.Integer, nullable=True, index=True)
    parent_name = db.Column(db.String(150))     # who they met
    topic = db.Column(db.String(200))           # college / topic discussed
    meeting_date = db.Column(db.DateTime)
    status = db.Column(db.String(20), nullable=False, default='Completed')  # Scheduled | Completed | No-show | Cancelled
    payout_amount = db.Column(db.Integer, nullable=False, default=0)  # whole INR (₹)
    paid = db.Column(db.Boolean, nullable=False, default=False)
    paid_at = db.Column(db.DateTime, nullable=True)
    notes = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    alumni = db.relationship('AlumniProfile',
                             backref=db.backref('meetings', lazy='dynamic',
                                                cascade='all, delete-orphan'))

    @property
    def counts_as_call(self):
        return self.kind == 'meeting' and self.status == 'Completed'


class MentorMessage(db.Model):
    """A message in the mentor ↔ admin thread. Mentors send from their portal;
    admins read/reply from the alumni detail page."""
    __tablename__ = 'mentor_messages'

    id = db.Column(db.Integer, primary_key=True)
    alumni_id = db.Column(db.Integer, db.ForeignKey('alumni_profiles.id'),
                          nullable=False, index=True)
    sender = db.Column(db.String(10), nullable=False)   # 'mentor' | 'admin'
    body = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    alumni = db.relationship('AlumniProfile',
                             backref=db.backref('messages', lazy='dynamic',
                                                cascade='all, delete-orphan'))


class CollegeSurvey(db.Model):
    """A free, public, VERY detailed 'rate your college' survey filled in by
    students / alumni. No payment involved — it collects an exhaustive honest
    read of a college (dozens of ratings + MCQs + written notes) that the
    EduAakashaa team uses to advise parents, and doubles as a soft funnel into
    the paid mentor network.

    Only a few high-value fields are first-class columns (for admin search and
    sorting); every other answer is stored in a single ``responses_json`` blob
    keyed by question id. The question set lives in routes/survey.py, so the
    survey can grow without a schema migration."""
    __tablename__ = 'college_surveys'

    id = db.Column(db.Integer, primary_key=True)

    # first-class fields (used by the admin list / search / sort)
    name = db.Column(db.String(150), nullable=False)
    email = db.Column(db.String(200), index=True)
    phone = db.Column(db.String(40))
    institute = db.Column(db.String(200), nullable=False, index=True)
    branch = db.Column(db.String(200))
    batch = db.Column(db.String(16))                 # graduating batch / year
    overall_rating = db.Column(db.String(20))        # Excellent / Good / Average / Poor
    recommend_score = db.Column(db.Integer)          # 0–10 (would you recommend?)
    wants_to_mentor = db.Column(db.Boolean, default=False)

    # every other answer, keyed by question id (see routes/survey.py SECTIONS)
    responses_json = db.Column(db.Text)

    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    @property
    def responses(self):
        try:
            return json.loads(self.responses_json) if self.responses_json else {}
        except (ValueError, TypeError):
            return {}


class OnboardingResponse(db.Model):
    """One completed membership onboarding assessment — either the student's or a
    parent's half. The two halves of a family are paired on `family_key` (a
    normalised student name + contact) so the consultant sees them together and
    can run the AI rubric on the pair. Answers keyed by item id (S1…/P1…) live in
    responses_json — see services/onboarding_assessment.py."""
    __tablename__ = 'onboarding_responses'

    id = db.Column(db.Integer, primary_key=True)
    role = db.Column(db.String(10), nullable=False, index=True)   # 'student' | 'parent'
    # pairing key: lowercased student name + last 10 phone digits (or email)
    family_key = db.Column(db.String(240), index=True)
    student_name = db.Column(db.String(150))       # the student's name (both roles enter it)
    respondent_name = db.Column(db.String(150))    # who filled this half
    email = db.Column(db.String(200), index=True)
    phone = db.Column(db.String(40))
    responses_json = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    @property
    def responses(self):
        try:
            return json.loads(self.responses_json) if self.responses_json else {}
        except (ValueError, TypeError):
            return {}


class AssessmentResult(db.Model):
    """One completed assessment, stored in our own database (replaces the Google
    Sheets / Apps Script backends). The whole submission is kept as JSON in
    `payload_json`; the columns below are the structured, queryable fields used
    for the member/mentor views and for analysis exports.

    Linked to a member by `user_id` when the student was logged in; otherwise it
    is matched at read time by student/parent email, so results captured before
    someone registers still appear in their profile."""
    __tablename__ = 'assessment_results'
    __table_args__ = (db.UniqueConstraint('source', 'source_ref', name='uq_assessment_source_ref'),)

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True, index=True)
    source = db.Column(db.String(60), nullable=False, index=True)   # 'stream-selection', 'student-assessment', ...

    # who it is about
    student_name = db.Column(db.String(150), index=True)
    student_email = db.Column(db.String(200), index=True)
    student_phone = db.Column(db.String(40))
    parent_name = db.Column(db.String(150))
    parent_email = db.Column(db.String(200), index=True)
    parent_phone = db.Column(db.String(40))
    school = db.Column(db.String(200))
    city = db.Column(db.String(120))
    board = db.Column(db.String(60))
    current_class = db.Column(db.String(40))

    # headline outcome + normalised scores (for filtering / charts / analysis)
    result_label = db.Column(db.String(200), index=True)   # e.g. recommended stream
    result_score = db.Column(db.Float)                     # e.g. aptitude score %
    scores_json = db.Column(db.Text)                       # {"Science": 46, "Commerce": 31, ...}

    payload_json = db.Column(db.Text)                      # full submission (answers + results)
    lang = db.Column(db.String(8))
    origin = db.Column(db.String(12), default='web')       # 'web' | 'import'
    source_ref = db.Column(db.String(80))                  # external id / hash, makes imports idempotent
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), index=True)

    user = db.relationship('User', backref=db.backref('assessment_results', lazy='dynamic'))

    @property
    def payload(self):
        try:
            return json.loads(self.payload_json) if self.payload_json else {}
        except (ValueError, TypeError):
            return {}

    @property
    def scores(self):
        try:
            return json.loads(self.scores_json) if self.scores_json else {}
        except (ValueError, TypeError):
            return {}


class FreeGuide(db.Model):
    """A free, downloadable guide (PDF / Office file) shown as a tile on
    /free-guides. The file itself is stored in the database (deferred, so list
    queries never load it) — durable on hosts with an ephemeral disk and needs
    no extra storage service. Downloads are gated behind an email."""
    __tablename__ = 'free_guides'

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(160), nullable=False)
    description = db.Column(db.Text)
    category = db.Column(db.String(60), index=True, default='General')
    file_name = db.Column(db.String(255), nullable=False)
    file_mime = db.Column(db.String(100))
    file_size = db.Column(db.Integer, default=0)
    data = db.deferred(db.Column(db.LargeBinary))
    sort_order = db.Column(db.Integer, default=100, index=True)
    active = db.Column(db.Boolean, nullable=False, default=True, index=True)
    download_count = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc),
                           onupdate=lambda: datetime.now(timezone.utc))


class StudentProfile(db.Model):
    """Student details + photo shown on the Member Home. Own table (no ALTER on users);
    the photo lives in the DB because the host disk is ephemeral."""
    __tablename__ = 'student_profiles'

    user_id = db.Column(db.Integer, db.ForeignKey('users.id', ondelete='CASCADE'), primary_key=True)
    student_name = db.Column(db.String(150))
    grade = db.Column(db.String(60))
    school = db.Column(db.String(200))
    board = db.Column(db.String(60))
    city = db.Column(db.String(100))
    country = db.Column(db.String(80))
    target_exams = db.Column(db.String(200))
    target_year = db.Column(db.String(20))
    phone = db.Column(db.String(40))
    parent_name = db.Column(db.String(150))
    photo_mime = db.Column(db.String(60))
    photo_data = db.deferred(db.Column(db.LargeBinary))
    photo_size = db.Column(db.Integer, default=0)
    updated_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc),
                           onupdate=lambda: datetime.now(timezone.utc))

    user = db.relationship('User', backref=db.backref(
        'student_profile', uselist=False, cascade='all, delete-orphan', passive_deletes=True))


class FreeGuideCover(db.Model):
    """Optional tile image for a free guide. Kept in its own table so the guide
    list never loads image bytes and no ALTER TABLE is needed on existing data."""
    __tablename__ = 'free_guide_covers'

    guide_id = db.Column(db.Integer, db.ForeignKey('free_guides.id', ondelete='CASCADE'), primary_key=True)
    mime = db.Column(db.String(60), nullable=False)
    data = db.deferred(db.Column(db.LargeBinary, nullable=False))
    size = db.Column(db.Integer, default=0)
    updated_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc),
                           onupdate=lambda: datetime.now(timezone.utc))

    guide = db.relationship('FreeGuide', backref=db.backref(
        'cover', uselist=False, cascade='all, delete-orphan', passive_deletes=True))


class GuideDownload(db.Model):
    """One person who requested a free guide — the lead record (name + email)."""
    __tablename__ = 'guide_downloads'

    id = db.Column(db.Integer, primary_key=True)
    guide_id = db.Column(db.Integer, db.ForeignKey('free_guides.id', ondelete='SET NULL'), index=True)
    guide_title = db.Column(db.String(160))          # kept even if the guide is later deleted
    name = db.Column(db.String(150))
    email = db.Column(db.String(200), index=True)
    phone = db.Column(db.String(40))
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), index=True)

    guide = db.relationship('FreeGuide', backref=db.backref('downloads', lazy='dynamic'))


class MemberMeeting(db.Model):
    """A counselling session the admin logs for a premium member. The member
    sees it read-only on their profile (meeting log + notes) — mirrors the
    College Guide meeting log, but keyed to a User instead of an AlumniProfile."""
    __tablename__ = 'member_meetings'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    title = db.Column(db.String(200))              # topic / what was discussed
    counsellor = db.Column(db.String(120))         # who took the session
    meeting_date = db.Column(db.DateTime)
    status = db.Column(db.String(20), nullable=False, default='Completed')  # Scheduled | Completed | Cancelled
    notes = db.Column(db.Text)                      # notes shown to the member
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    user = db.relationship('User', backref=db.backref(
        'member_meetings', lazy='dynamic', cascade='all, delete-orphan'))


class DocVerification(db.Model):
    """One requested document for a premium member, tracked through its whole
    request → upload → review cycle. The uploaded file lives privately in R2
    (services/r2.py); only the object key is stored here."""
    __tablename__ = 'doc_verifications'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    doc_type = db.Column(db.String(120), nullable=False)   # label from DOC_TYPES or a custom one
    status = db.Column(db.String(20), nullable=False, default='Requested')  # Requested | Submitted | Approved | Rejected
    # uploaded file (R2)
    file_key = db.Column(db.String(300))
    file_name = db.Column(db.String(255))
    file_mime = db.Column(db.String(100))
    admin_comment = db.Column(db.Text)             # reason on reject / note on approve
    requested_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    submitted_at = db.Column(db.DateTime)
    reviewed_at = db.Column(db.DateTime)

    user = db.relationship('User', backref=db.backref(
        'doc_verifications', lazy='dynamic', cascade='all, delete-orphan'))

    @property
    def has_file(self):
        return bool(self.file_key)
