"""Build app/data/asia/atlas.html, the members' Asia Admissions Atlas (/asia-admissions-atlas).

Inputs: data/as_*.json (research from official pages, checked 30 Nov 2026), the counsellor overlay below (fees used, entry route, dates, SWOT,
family view) and template.html (derived from the Europe atlas by make_template.py). To refresh: update those, then run
python tools/asia_atlas/build.py  from college-predictor/.  Pass a folder as the first argument to also write a standalone copy there.
"""
import json
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import atlas_world  # noqa: E402  (world-map opening shared by the three atlases)
load = lambda n: json.load(open(os.path.join(HERE, 'data', n), encoding='utf-8'))  # noqa: E731

raw = {}
for f in ('as_A.json', 'as_B.json', 'as_C.json'):
    for u in load(f)['universities']:
        raw[u['name']] = u
CT = load('as_countries.json')
FX = dict(CT['fx']['usd_per_unit'])
FX['TWD'] = CT['fx']['twd_note']['usd_per_twd']                       # the ECB does not publish TWD; Taiwan's central bank rate
INR_PER_USD = 1 / FX['INR']
C = {c['iso2']: c for c in CT['countries']}
CUR = {'SG': 'SGD', 'HK': 'HKD', 'JP': 'JPY', 'KR': 'KRW', 'CN': 'CNY', 'MY': 'MYR', 'TW': 'TWD'}

# place overlay: months to look for work after a bachelor's (None = not verified), years to permanent residence, work rule
CO = {
    'SG': dict(iso3='SGP', name='Singapore', psw=12, pswt='1-year Long-Term Visit Pass to look for work (not renewable)', pr=None, prt='Permanent residence is by application; the authority sets no fixed number of years.', work='16 hours a week in term', fee=105, flagc='#EF3340'),
    'HK': dict(iso3='HKG', name='Hong Kong SAR', psw=24, pswt='24 months under the IANG arrangement, no job offer needed', pr=7, prt='Permanent residence after 7 years of continuous ordinary residence; whether student years count was not stated on the page read.', work='20 hours a week on campus; summer jobs 1 Jun to 31 Aug', fee=330, flagc='#DE2910'),
    'JP': dict(iso3='JPN', name='Japan', psw=12, pswt='6 months for job hunting, extendable once to 1 year', pr=10, prt='Guideline of 10 years in Japan, including 5 on a work status (from a summary of the official guideline).', work='28 hours a week; 8 hours a day in long holidays', fee=None, flagc='#BC002D'),
    'KR': dict(iso3='KOR', name='South Korea', psw=24, pswt='D-10 job-seeker status in 6-month steps, up to 2 years', pr=5, prt='F-5 permanent residence after 5 years on qualifying statuses; student (D-2) years are not listed as counting.', work='10 hours a week, or 25 on weekdays with unlimited weekends for students who meet the language or grade criteria', fee=None, flagc='#0047A0'),
    'CN': dict(iso3='CHN', name='China', psw=None, pswt='No post-study work visa could be verified', pr=None, prt='Permanent residence routes were not verified for graduates.', work='Only with an annotation on the residence permit; no hour limit verified', fee=None, flagc='#DE2910'),
    'MY': dict(iso3='MYS', name='Malaysia', psw=12, pswt='12-month Graduate Pass (the facility for Indian nationals is listed as valid to 31 Dec 2026: recheck)', pr=None, prt='Permanent residence categories exist; no graduate route was verified.', work='20 hours a week in approved sectors', fee=2110, flagc='#010066'),
    'TW': dict(iso3='TWN', name='Taiwan', psw=12, pswt='1 year to look for work (one official source says 2 years from 2026)', pr=5, prt='Permanent residence (APRC) after 5 years; study years are excluded.', work='20 hours a week in term with a work permit', fee=None, flagc='#FE0000'),
}


def star(cx, cy, r, fill, rot=-90):
    pts = []
    for i in range(10):
        a = math.radians(rot + i * 36)
        rr = r if i % 2 == 0 else r * 0.4
        pts.append('%.2f,%.2f' % (cx + rr * math.cos(a), cy + rr * math.sin(a)))
    return '<polygon points="%s" fill="%s"/>' % (' '.join(pts), fill)


R = lambda x, y, w, h, f: '<rect x="%s" y="%s" width="%s" height="%s" fill="%s"/>' % (x, y, w, h, f)  # noqa: E731
FLAGS = {  # simplified 30x20 drawings, enough to recognise at small size
    'JP': R(0, 0, 30, 20, '#fff') + '<circle cx="15" cy="10" r="6" fill="#BC002D"/>',
    'SG': R(0, 0, 30, 10, '#EF3340') + R(0, 10, 30, 10, '#fff') + '<circle cx="7" cy="5" r="3.4" fill="#fff"/><circle cx="8.6" cy="5" r="3.1" fill="#EF3340"/>'
          + ''.join(star(x, y, 0.9, '#fff') for x, y in ((11, 2.6), (9.4, 3.8), (12.6, 3.8), (10, 5.8), (12, 5.8))),
    'HK': R(0, 0, 30, 20, '#DE2910') + ''.join('<ellipse cx="15" cy="6.2" rx="2.1" ry="4" fill="#fff" transform="rotate(%d 15 10)"/>' % (i * 72) for i in range(5)),
    'KR': R(0, 0, 30, 20, '#fff') + '<circle cx="15" cy="10" r="5" fill="#0047A0"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/>'
          + ''.join('<g transform="rotate(%d 15 10)">' % a + R(3.2, 8.2, 1, 3.6, '#000') + R(4.9, 8.2, 1, 3.6, '#000') + '</g>' for a in (34, 146, 214, 326)),
    'CN': R(0, 0, 30, 20, '#DE2910') + star(5, 5, 3, '#FFDE00') + ''.join(star(x, y, 1, '#FFDE00') for x, y in ((10, 2), (12, 4), (12, 7), (10, 9))),
    'MY': ''.join(R(0, i * 20 / 14, 30, 20 / 14 + .05, '#CC0001' if i % 2 == 0 else '#fff') for i in range(14)) + R(0, 0, 15, 11.5, '#010066')
          + '<circle cx="6" cy="5.7" r="3.6" fill="#FFCC00"/><circle cx="7.2" cy="5.7" r="3.1" fill="#010066"/>' + star(10.2, 5.7, 2.3, '#FFCC00'),
    'TW': R(0, 0, 30, 20, '#FE0000') + R(0, 0, 15, 10, '#000095') + star(7.5, 5, 3.6, '#fff') + '<circle cx="7.5" cy="5" r="2.1" fill="#000095"/><circle cx="7.5" cy="5" r="1.7" fill="#fff"/>',
}


def U(key, short, iso, **k):
    k.update(key=key, short=short, iso=iso)
    return k


# Overlay. tui/live/ye are per YEAR in local currency; one = one-off costs; None = no verified figure. roiU = starting gross salary, US$ a year.
# entry: direct | conditional | indirect (not open for 2027).  eng: yes | limited | none.  prov marks a provisional cost basis.
OV = {
    'National University of Singapore (NUS)': U('nus', 'NUS', 'SG', yrs=4, tui=21400, prov=True, tuin='2026 intake fee WITH the MOE Tuition Grant, which is awarded competitively and carries a 3-year work bond in Singapore; S$39,700 a year without it. 2027 fees not yet published', live=11750, liven='NUS prospectus: living S$6,000 plus campus housing S$5,750', ye=0, one=125,
        eng='yes', entry='direct', entryt='CBSE/ISC: a good pass in five subjects including English; no cut-off published; no SAT, JEE or English test needed.', sat='Not required for CBSE/ISC', exam='None for engineering or computing', iv='Not for engineering or computing', ielts='Not required for CBSE/ISC', lang='None',
        win=[['2026-12-16', '2027-02-17', 'Application (recheck on NUS)']], due='2027-02-17', dueL='16 Dec 2026 to 17 Feb 2027', roiU=59500, sch='Named awards; values not published. Without the Tuition Grant, aid and scholarships are closed', cls='Hot and humid all year, with heavy showers',
        nri='The first name most NRI families ask about in Asia. They are often surprised that no percentage cut-off is published and that the fee depends on winning the Tuition Grant.',
        S=['QS 10, THE 15', 'No extra test for CBSE/ISC'], W=['No published cut-off', 'Housing has priority, not a guarantee'], O=['Computer Science median starting pay S$6,400 a month (2025 survey)', '1-year pass to look for work'], T=['Tuition Grant is competitive, with a 3-year bond', 'Fee nearly doubles without the grant']),
    'Nanyang Technological University (NTU Singapore)': U('ntu', 'NTU Singapore', 'SG', yrs=4, tui=21400, prov=True, tuin='2026 intake fee WITH the MOE Tuition Grant (3-year work bond); S$40,600 a year without it for lab-based programmes. 2027 fees not yet published', live=12000, liven='Planning estimate; NTU publishes no total', ye=0, one=105,
        eng='yes', entry='direct', entryt='93% average in Class 12 to apply; decided on actual board results only, so the outcome comes around the end of July.', sat='Only as proof of English', exam='None. A strong JEE Advanced rank is viewed favourably; JEE Main does not help', iv='Only for Olympiad medallists', ielts='Only if schooling was not in English (6.0)', lang='None',
        win=[['2027-01-04', '2027-06-16', 'Offer acceptance windows; closing date not shown']], due='2027-03-31', dueL='Closing date not shown: check NTU', roiU=51000, sch='Science and Technology Undergraduate Scholarship; Nanyang Global Scholarship', cls='Hot and humid all year, with heavy showers',
        nri='Seen as the engineering twin of NUS. The late July decision clashes with Indian counselling, so families need a seat held elsewhere.',
        S=['QS 12, THE 28', 'Two years of campus housing guaranteed'], W=['93% bar', 'No offer on predicted marks'], O=['JEE Advanced rank viewed favourably', 'Computer Science median starting pay S$5,500 a month'], T=['Decision as late as end July', 'Tuition Grant bond of 3 years']),
    'Singapore University of Technology and Design (SUTD)': U('sutd', 'SUTD', 'SG', yrs=4, tui=27650, prov=True, tuin='S$31,600 a year WITH the Tuition Grant for 8 terms (3.5 years), spread here over 4 calendar years; S$62,076 a year without it', live=11600, liven='Estimate from SUTD per-term figures (hostel, meals, books, transport)', ye=0, one=105,
        eng='yes', entry='direct', entryt='Holistic review, no minimum published; predicted or semester 1 marks accepted; strong Maths and Physics or Chemistry preferred.', sat='One accepted proof of English', exam='SUTD entrance exam if applying on predicted marks', iv='A conversation with faculty for selected applicants', ielts='Only if schooling was not in English', lang='None',
        win=[['2027-01-04', '2027-03-05', 'Application']], due='2027-03-05', dueL='4 Jan to 5 Mar 2027', roiU=46500, sch='Named awards; values not published', cls='Hot and humid all year, with heavy showers',
        nri='Less known than NUS and NTU. It suits students who like design-led, project-based engineering and want an answer by mid May.',
        S=['Outcome by mid May', 'Accepts predicted marks'], W=['THE band 301 to 325', 'Fee is the highest of the three'], O=['Small cohorts, design focus', 'About 92% employed (2025 survey, one degree)'], T=['Own entrance exam for predicted-mark applicants', 'Tuition Grant bond']),
    'Universiti Malaya (UM)': U('um', 'Univ. Malaya', 'MY', yrs=4, tui=33025, tuin='Engineering: MYR 132,100 for the whole 4 years (2026 entry booklet; currency not printed on the table)', live=18000, prov=True, liven='Planning estimate: campus room MYR 450 to 900 a month plus food; no official total', ye=700, one=3100,
        eng='yes', entry='conditional', entryt='Class 12 with 12 years of study; no CBSE percentage published; predicted marks not accepted and an English test is compulsory.', sat='Not verified', exam='None for engineering or computer science', iv='None', ielts='English test compulsory; programme minimum not confirmed', lang='None for entry',
        win=[['2026-10-01', '2027-01-30', 'March 2027 intake'], ['2027-02-09', '2027-08-30', 'October 2027 intake (2026 pattern)']], due='2027-01-30', dueL='30 Jan 2027 (March intake)', roiU=12000, sch='None found for international undergraduates', cls='Hot and humid all year',
        nri='The low-cost option in an English-speaking campus city, familiar to Gulf families. Pay after graduation is far lower than in Singapore.',
        S=['QS 56', 'Lowest cost among the English-taught options here'], W=['No scholarships found', 'Room subject to availability'], O=['Two intakes a year', '91% graduate employability (university figure)'], T=['Graduate Pass facility for Indians listed only to end 2026', 'Lower local salaries']),
    'The University of Hong Kong (HKU)': U('hku', 'HKU', 'HK', yrs=4, tui=280000, tuin='STEM programmes, tentative for 2027-28; not fixed for later years', live=90000, prov=True, liven='Planning estimate; the official figure could not be read', ye=0, one=1110,
        eng='yes', entry='direct', entryt='90% or better in the best five Class 12 subjects, plus a second language pass at Grade 10 or above.', sat='Not required for Indian boards', exam='None', iv='Possible for some programmes', ielts='6.5 (6.0 in writing and speaking)', lang='None stated',
        win=[['2026-11-26', '2027-08-25', 'Rolling admission']], due='2027-08-25', dueL='Rolling to 25 Aug 2027', roiU=40000, sch='Entrance scholarships up to a full fee waiver', cls='Humid subtropical: hot wet summers, mild winters',
        nri='The best-known Hong Kong name for Indian families. First-round evaluation has passed, so later applicants compete for fewer places.',
        S=['QS 11, THE 33', 'English-medium'], W=['Highest fee in Hong Kong', 'Hostel guarantee not verified'], O=['24 months to stay and work after graduating', 'India admissions route with interviews'], T=['Places fill as the rolling round goes on', 'Fee not locked']),
    'The Hong Kong University of Science and Technology (HKUST)': U('hkust', 'HKUST', 'HK', yrs=4, tui=260000, tuin='2027/28', live=100000, liven='Personal expenses HK$65,000 plus a mid-range hall fee', ye=0, one=930,
        eng='yes', entry='direct', entryt='85% overall in Class 12, with Class 10 results (figure from a search reading of the official page).', sat='Not required for Indian boards', exam='None', iv='Sometimes', ielts='6.0, or 80% in Class 12 English', lang='None',
        win=[['2026-11-26', '2027-06-30', 'Rolling admission']], due='2027-06-30', dueL='Rolling to 30 Jun 2027', roiU=38000, sch='Several admission scholarships; values not published', cls='Humid subtropical: hot wet summers, mild winters',
        nri='Valued as a focused science and engineering campus with a lower bar than HKU.',
        S=['THE 58', 'First-year hall place for non-local students'], W=['Hall for one year only', 'Scholarship values not published'], O=['24 months to stay and work', 'Class 12 English can replace IELTS'], T=['Private rent later is high', 'Rolling places']),
    'The Chinese University of Hong Kong (CUHK)': U('cuhk', 'CUHK', 'HK', yrs=4, tui=230000, tuin='2027-28; yearly rises capped at 3%', live=62000, liven='CUHK: living HK$45,000 plus campus housing HK$17,000', ye=0, one=830,
        eng='limited', entry='direct', entryt='80% average in Class 10 and Class 12.', sat='Not required', exam='None', iv='Some programmes', ielts='6.0, or 80% in Class 12 English', lang='A Chinese language module is part of every degree',
        win=[['2026-11-13', '2027-01-07', 'Regular round']], due='2027-01-07', dueL='7 Jan 2027', roiU=37000, sch='Admission scholarships; amounts not published', cls='Humid subtropical: hot wet summers, mild winters',
        nri='A collegiate, green campus with the most accessible mark bar in Hong Kong.',
        S=['QS 18, THE 42', 'Lowest fee of the four Hong Kong universities'], W=['Teaching is in Chinese or English by course', 'Engineering programme list not verified'], O=['Housing for all but two years', '24 months to stay and work'], T=['Regular round closes 7 January', 'No financial aid']),
    'The Hong Kong Polytechnic University (PolyU)': U('polyu', 'PolyU', 'HK', yrs=4, tui=240000, tuin='2027/28', live=89265, liven='PolyU sheet: housing, meals and personal expenses', ye=0, one=930,
        eng='yes', entry='conditional', entryt='No CBSE/ISC minimum published: Indian boards are assessed case by case.', sat='Separate SAT route (1190+)', exam='None', iv='Not stated', ielts='6.0, or 80% in Class 12 English', lang='None',
        win=[['2026-11-18', '2027-02-11', 'Main round'], ['2027-02-12', '2027-05-14', 'Late applications']], due='2027-02-11', dueL='11 Feb 2027 (main round)', roiU=36000, sch='Published ladder: half tuition up to full tuition plus allowance', cls='Humid subtropical: hot wet summers, mild winters',
        nri='Practical and industry-linked, with the clearest scholarship table. The missing cut-off makes it hard to judge chances.',
        S=['QS 50', 'Guaranteed internship (university statement)'], W=['No published Indian cut-off', 'Hall for year one only'], O=['Scholarships up to HK$310,000 a year', '24 months to stay and work'], T=['Budget HK$50,000 a year for housing later', 'Case-by-case assessment']),
    'Tsinghua University': U('tsinghua', 'Tsinghua', 'CN', yrs=4, tui=100000, tuin='The one fully English-taught engineering programme; Chinese-English programmes are RMB 30,000', live=40000, prov=True, liven='Planning estimate; none published', ye=800, one=800,
        eng='limited', entry='conditional', entryt='No Indian threshold published; must be 18 by 1 Sep 2027 or have a guardian in China; shortlisted applicants sit an assessment.', sat='Accepted, no minimum stated', exam='Comprehensive Assessment for shortlisted applicants', iv='Part of the assessment', ielts='High level expected; no minimum', lang='HSK 5 for Computer Science and most engineering',
        win=[['2026-11-21', '2027-02-28', 'Round 2']], due='2027-02-28', dueL='28 Feb 2027 (round 2)', roiU=30000, sch='Freshman Scholarship: about 45% of 2026 international freshmen', cls='Cold dry winters and hot summers',
        nri='A world top-15 name, but Indian families rarely consider it because of the language and the age rule.',
        S=['QS 14, THE 11', 'Many freshman scholarships'], W=['One English engineering programme', 'Rooms for some students only'], O=['Low fee if you study in Chinese', 'Strong research name'], T=['Age 18 rule', 'No post-study work route verified']),
    'National Taiwan University (NTU)': U('ntutw', 'NTU Taiwan', 'TW', yrs=4, tui=117880, tuin='2026/27 rate for Engineering, two semesters', live=140000, prov=True, liven='Estimate from NTU per-semester ranges with a general dorm', ye=9912, one=2000,
        eng='limited', entry='conditional', entryt='No Indian threshold; decided by each department on school records; documents verified by Taiwan\'s overseas office.', sat='Supporting document only', exam='Some departments test or interview', iv='Some departments', ielts='CEFR B2 for English-taught programmes', lang='Chinese certificate for Chinese-taught departments',
        win=[['2026-12-01', '2027-01-28', 'Round 2 (dates changed once: recheck)']], due='2027-01-28', dueL='1 Dec 2026 to 28 Jan 2027', roiU=20000, sch='Taiwan Scholarship and university awards; amounts not verified', cls='Humid subtropical, with typhoons in summer',
        nri='Low fees and a safe city, but most families have not looked at it. The English programme list must be checked department by department.',
        S=['THE 126', 'Very low tuition'], W=['English-taught engineering options not confirmed', 'Paperwork and bank statement'], O=['400 places for international undergraduates', 'Low living cost'], T=['Application dates changed after a system attack', 'Study years do not count for residency']),
    'The University of Tokyo': U('utokyo', 'UTokyo', 'JP', yrs=5, tui=642960, tuin='College of Design, a five-year combined Bachelor and Master', live=1560000, prov=True, liven='Estimate: compulsory first-year housing JPY 82,300 a month plus average living costs', ye=0, one=299000,
        eng='limited', entry='indirect', entryt='The only English route (College of Design) closed on 5 Nov 2026. It asks CBSE 93+ and SAT 1480 or ACT 33. Engineering itself is taught in Japanese.', sat='1480 or ACT 33', exam='None beyond SAT/ACT', iv='Online, about 30 minutes', ielts='Above 6.0', lang='None for the College of Design',
        win=[['2026-10-15', '2026-11-05', 'College of Design (closed)']], due='2027-10-15', dueL='Closed for 2027; next cycle about Oct 2027', roiU=33000, sch='Needs-based up to JPY 2.4 million a year; merit JPY 600,000', cls='Humid summers, mild dry winters',
        nri='Admired, but there is no English engineering degree any more: the PEAK programme took its last students in 2026.',
        S=['THE 27', 'Low tuition'], W=['No English engineering or computer science bachelor', 'New programme still under review'], O=['Generous needs-based scholarship', '1 year to look for work'], T=['Closed for 2027', 'Very high scores expected']),
    'Institute of Science Tokyo (formerly Tokyo Institute of Technology)': U('sciencetokyo', 'Science Tokyo', 'JP', yrs=4, tui=635400, tuin='April 2027 entry; subject to change', live=1260000, liven='JASSO average for international students, JPY 105,000 a month', ye=0, one=299000,
        eng='limited', entry='indirect', entryt='The English bachelor (GSEP) for April 2027 closed in August 2026; about 18 places; written exam in maths, physics and chemistry.', sat='Optional', exam='Written exam and interview', iv='With a professor', ielts='Required, no minimum', lang='None for GSEP',
        win=[['2027-08-01', '2027-08-31', 'Next cycle (April 2028); dates pending']], due='2027-08-21', dueL='Closed for 2027; next cycle about Aug 2027', roiU=33000, sch='MEXT through GSEP: fees waived and JPY 120,000 a month', cls='Humid summers, mild dry winters',
        nri='A hidden option for engineering in English in Japan, but tiny, and the April start leaves a gap after Class 12.',
        S=['Engineering degree fully in English', 'Dormitories from JPY 27,500 a month'], W=['About 18 places', 'One programme only'], O=['MEXT scholarship places', '1 year to look for work'], T=['Closed for 2027', 'Selection changes for 2028']),
    'KAIST (Korea Advanced Institute of Science and Technology)': U('kaist', 'KAIST', 'KR', yrs=4, tui=6866000, tuin='KRW 3,433,000 a semester; the KAIST Scholarship waives it for eight semesters if grades are kept', live=7163000, liven='KAIST estimate: dormitory, cafeteria meals and phone', ye=916680, one=107000,
        eng='yes', entry='direct', entryt='Graduate by 31 Aug 2027; at least one standardised test (national exams count); no cut-offs published.', sat='One accepted test', exam='None of its own; national exams accepted', iv='Online only if needed (3 Mar 2027)', ielts='6.5 recommended', lang='None',
        win=[['2026-11-10', '2027-01-14', 'Regular track']], due='2027-01-14', dueL='14 Jan 2027', roiU=32000, sch='KAIST Scholarship: tuition, KRW 350,000 a month and insurance', cls='Hot humid summers, cold dry winters',
        nri='The strongest value in this list for a high scorer: English teaching and a scholarship that removes tuition. Few Indian families know it.',
        S=['THE 64', 'Taught in English'], W=['Daejeon, not Seoul', 'No cut-offs published'], O=['Scholarship covers tuition for 8 semesters', 'Up to 2 years to look for work'], T=['Scholarship needs a GPA above 2.7 of 4.3', 'Student years not listed as counting for residency']),
    'Seoul National University': U('snu', 'Seoul National', 'KR', yrs=4, tui=5996000, prov=True, tuin='KRW 2,998,000 in the 2026 table for Engineering, taken as per semester (the table does not say)', live=12000000, liven='Planning estimate; none published', ye=0, one=70000,
        eng='none', entry='indirect', entryt='Spring 2027 is closed and the Fall 2027 guide is not out. Applicant and both parents must be non-Korean; no English engineering bachelor verified.', sat='Optional supporting document', exam='None', iv='None for engineering', ielts='6.0, or TOPIK 3', lang='Korean for most courses',
        win=[['2027-01-15', '2027-03-15', 'Fall 2027 guide pending']], due='2027-03-15', dueL='Fall 2027 dates not published', roiU=32000, sch='Glo-Harmony and Global Korea Scholarship', cls='Hot humid summers, cold dry winters',
        nri='Korea\'s most prestigious name, but practical only for a student ready to study in Korean.',
        S=['THE 56', 'Low tuition'], W=['No verified English engineering degree', 'Living and room costs not published'], O=['Full scholarships exist', 'Up to 2 years to look for work'], T=['Application windows are days long', 'Korean test can restrict course choice']),
}
TOP_ISSUES = {
    'nus': ['Fee depends on the competitive Tuition Grant', '3-year work bond with the grant', 'No published cut-off'],
    'ntu': ['93% bar on actual results', 'Decision around end July', 'Tuition Grant bond'],
    'sutd': ['Own entrance exam on predicted marks', 'High fee without the grant', 'Lower ranking'],
    'um': ['Predicted marks not accepted', 'English test compulsory', 'Lower salaries after graduation'],
    'hku': ['First round has passed', 'HK$280,000 tuition, not locked', '90% in best five subjects'],
    'hkust': ['Hall for one year only', 'Rolling places fill', 'Cost of private rent'],
    'cuhk': ['Regular round closes 7 January', 'Chinese or English by course', 'No financial aid'],
    'polyu': ['No published Indian cut-off', 'Housing after year one', 'Total near HK$330,000 a year'],
    'tsinghua': ['HSK 5 for most engineering', 'Age 18 rule', 'No post-study work route verified'],
    'ntutw': ['English options unconfirmed', 'Document verification', 'Dates changed once already'],
    'utokyo': ['Closed for 2027', 'No English engineering degree', 'SAT 1480 and CBSE 93+'],
    'sciencetokyo': ['Closed for 2027', 'About 18 places', 'April start'],
    'kaist': ['Deadline 14 January 2027', 'A standardised test is compulsory', 'Keep the GPA to keep the scholarship'],
    'snu': ['Korean-medium teaching', 'Fall 2027 dates not published', 'Parents\' citizenship rule'],
}
assert set(OV) == set(raw), set(OV) ^ set(raw)
assert set(TOP_ISSUES) == {o['key'] for o in OV.values()}

unis = []
for name, o in OV.items():
    r = raw[name]
    cur = CUR[o['iso']]
    fx = FX[cur]
    usd = lambda v: None if v is None else round(v * fx)  # noqa: E731
    tu, lv, ye, one = usd(o['tui']), usd(o['live']), usd(o['ye']), usd(o['one'])
    total = None if tu is None else (tu + lv + ye) * o['yrs'] + one
    place = r.get('placement_employability')
    d = dict(o)
    d.setdefault('prov', False)
    d.update(
        name=name.split(' (formerly')[0], city=r['city'], lat=r['lat'], lon=r['lon'], cur=cur, tuiU=tu, liveU=lv, oneU=one, yeU=ye, totalU=total,
        qs=str(r['qs_rank']) if r.get('qs_rank') else None, the=str(r['the_rank']) if r.get('the_rank') else None, web=r.get('website'), adm=r.get('admissions_url'),
        feeurl=(r.get('tuition_non_eu') or {}).get('url'), liveurl=(r.get('living_cost') or {}).get('url'),
        progs=r.get('programmes_english') or [], teach=r.get('teaching_language_bachelor'), elig=r.get('eligibility_cbse'), other=r.get('other_requirements'),
        app=r.get('application') or {}, fees_other=r.get('other_fees'), living_text=(r.get('living_cost') or {}).get('amount_text'),
        schol=r.get('scholarships') or [], hostel=r.get('hostel') or {}, place=place if isinstance(place, dict) else ({'text': place} if place else None),
        alumni=r.get('alumni') or [], sources=r.get('sources') or [], notes=r.get('notes') if isinstance(r.get('notes'), str) else ' '.join(r.get('notes') or []),
        tests=r.get('tests') or {}, issues=TOP_ISSUES[o['key']])
    unis.append(d)

countries = []
for iso, o in CO.items():
    c = C[iso]
    sv = c['student_visa']
    g = lambda k: (c.get(k) or {})  # noqa: E731
    txt = lambda v: v if isinstance(v, str) else ''  # noqa: E731
    countries.append(dict(
        iso=iso, iso3=o['iso3'], name=o['name'], color=o['flagc'], cur=CUR[iso], psw=o['psw'], pswt=o['pswt'], pr=o['pr'], prt=o['prt'], work=o['work'],
        fundsU=None, fundsT=(sv.get('proof_of_funds') or {}).get('amount_text'), feeU=None if o['fee'] is None else round(o['fee'] * FX[CUR[iso]]), feeT=sv.get('fee'),
        visa=sv['name'], reqs=sv.get('key_requirements') or [], visaurl=sv.get('url'), workurl=g('work_during_study').get('url'), pswurl=g('post_study_work').get('url'),
        prurl=g('pr_route').get('url'), health=g('health_insurance').get('text'), india=g('india_specific').get('text'), indiaurl=g('india_specific').get('url'),
        climate=txt(c.get('climate')).replace('General knowledge: ', ''), culture=txt(c.get('culture_note')).replace('General knowledge: ', ''),
        nri=g('nri_note').get('text'), sources=c.get('sources') or []))

CFG = dict(
    sub='%d universities in %d countries and regions of Asia, outside India, for engineering and computing after Class 12. Compare fees in US dollars, tests, dates, visas, work rights and risks. '
        'Checked against official pages on 30 November 2026; confirm every figure on the linked page before paying or applying.' % (len(unis), len(countries)),
    flags=FLAGS,
    mapPoints=[[99.5, 0.5], [142, 37.5], [116, 41], [127, 38], [103.8, 1.3], [121.5, 25]],
    urgent=[['2027-01-07', 'CUHK regular round closes.', 'cuhk'], ['2027-01-14', 'KAIST regular track closes (taught in English, scholarship covers tuition).', 'kaist'],
            ['2027-01-28', 'National Taiwan University round 2 closes.', 'ntutw'], ['2027-01-30', 'Universiti Malaya March 2027 intake closes.', 'um'],
            ['2027-02-11', 'PolyU main round closes.', 'polyu'], ['2027-02-17', 'NUS application window closes (recheck the date on NUS).', 'nus'],
            ['2027-02-28', 'Tsinghua round 2 closes.', 'tsinghua'], ['2027-03-05', 'SUTD applications close.', 'sutd']],
    plan=[['Dec 2026', 'Decide which places fit the budget and language. NUS opens on 16 December. Start KAIST, CUHK and NTU Taiwan forms and book any English or standardised test you need.'],
          ['Jan 2027', 'Submit CUHK (7 Jan), KAIST (14 Jan), NTU Taiwan (28 Jan) and Universiti Malaya for March (30 Jan). SUTD opens on 4 January. HKU and HKUST are rolling: apply early.'],
          ['Feb–Mar 2027', 'PolyU main round (11 Feb), NUS (17 Feb), Tsinghua round 2 (28 Feb), SUTD (5 Mar). KAIST results on 25 March.'],
          ['Apr–May 2027', 'Offers from Hong Kong and SUTD arrive. Compare the net cost with and without the Singapore Tuition Grant. PolyU accepts late applications to 14 May.'],
          ['Jun–Jul 2027', 'Class 12 results: send them at once (NUS asks within 3 days). NTU Singapore decides around the end of July. HKUST closes on 30 June.'],
          ['Aug–Sep 2027', 'Student pass or visa, housing, travel. HKU rolling admission ends on 25 August. Check the next cycle for Japan if that is the goal.']],
    fit=[['🏆 Top rank, English, higher budget', ['nus', 'ntu', 'hku', 'hkust']], ['💰 Scholarship or low tuition in English', ['kaist', 'um', 'polyu']],
         ['🗣️ Ready to study in the local language', ['tsinghua', 'ntutw', 'snu']], ['⏳ Plan a year ahead: closed for 2027', ['utokyo', 'sciencetokyo']]],
    checklist=['Singapore: decide before applying whether you would accept the Tuition Grant and its 3-year work bond. Without it the fee is close to double.',
               'Ask each university in writing whether a CBSE or ISC certificate from a Gulf school is treated the same as one from India.',
               'NTU Singapore and Universiti Malaya decide on actual Class 12 results, so keep a confirmed seat elsewhere until late July.',
               'Check the teaching language of the exact programme, not the university: CUHK, Tsinghua, NTU Taiwan and Seoul National vary by department.',
               'Confirm which embassy or visa centre handles a resident of the UAE, Saudi Arabia, Qatar, Oman, Kuwait or Bahrain. Japan and China accept applications in the country of residence.',
               'No fixed proof-of-funds amount is published for any of these places. Ask the university what the immigration office expects and keep 6 months of bank statements ready.'],
    jeeNote='JEE: only NTU Singapore mentions it (a strong JEE Advanced rank is viewed favourably; JEE Main does not help). No other university here names JEE. KAIST accepts national exams in general.',
    fxText='European Central Bank reference rates of %s (1 SGD = US$ %.3f, 1 HKD = US$ %.3f, 100 JPY = US$ %.3f, 1,000 KRW = US$ %.3f, 1 CNY = US$ %.3f, 1 MYR = US$ %.3f); Taiwan dollar from Taiwan\'s central bank (1 TWD = US$ %.4f)'
           % (CT['fx']['date'], FX['SGD'], FX['HKD'], FX['JPY'] * 100, FX['KRW'] * 1000, FX['CNY'], FX['MYR'], FX['TWD']))

data = dict(unis=unis, countries=countries, fx=FX, fxdate=CT['fx']['date'], fxurl=CT['fx']['url'], inr=round(INR_PER_USD, 2), checked='2026-11-30', img='/static/img/asia/', cfg=CFG)   # Canva illustrations, one per university key
APPDATA = os.path.normpath(os.path.join(HERE, '..', '..', 'app', 'data'))
data['world'] = atlas_world.world('as', data, APPDATA)
blob = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
frag = atlas_world.patch(open(os.path.join(HERE, 'template.html'), encoding='utf-8').read(), 'Asia').replace('/*DATA*/null', blob)
head, body = frag.split('</style>', 1)
page = '\n'.join(['<!doctype html>', '<html lang="en" data-theme="light">', '<head>', '<meta charset="utf-8">',
                  '<meta name="viewport" content="width=device-width, initial-scale=1">', head + '</style>', '</head>', '<body>' + body, '</body>', '</html>', ''])
out = os.path.normpath(os.path.join(HERE, '..', '..', 'app', 'data', 'asia', 'atlas.html'))
with open(out, 'w', encoding='utf-8', newline='\n') as fh:
    fh.write(page)
if len(sys.argv) > 1:                                                   # standalone copy (page fragment) for a preview
    with open(os.path.join(sys.argv[1], 'asia-admissions-atlas.html'), 'w', encoding='utf-8', newline='\n') as fh:
        fh.write(frag)
print('written', out, len(page.encode('utf-8')), 'bytes', len(unis), 'universities')
for u in sorted(unis, key=lambda u: (u['totalU'] is None, u['totalU'] or 0)):
    print(f"  {u['short']:18} tuition/yr {u['tuiU']}  living/yr {u['liveU']}  programme {u['totalU']}{'  *' if u['prov'] else ''}")
