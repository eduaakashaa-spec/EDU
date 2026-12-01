"""Build app/data/anz/atlas.html, the members' Australia and New Zealand Admissions Atlas (/australia-new-zealand-admissions-atlas).

Inputs: data/anz_*.json (research from official pages, checked 30 Nov 2026), the counsellor overlay below (fees used, entry route, dates, SWOT,
family view), template.html (derived from the Asia atlas by make_template.py) and the built Europe and Asia atlases, whose universities appear
as dots on the opening world map. To refresh: update those, then run  python tools/anz_atlas/build.py  from college-predictor/.
Pass a folder as the first argument to also write a standalone copy there.
"""
import json
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import atlas_world  # noqa: E402
APPDATA = os.path.normpath(os.path.join(HERE, '..', '..', 'app', 'data'))
load = lambda n: json.load(open(os.path.join(HERE, 'data', n), encoding='utf-8'))  # noqa: E731

raw = {}
for f in ('anz_A.json', 'anz_B.json', 'anz_C.json'):
    for u in load(f)['universities']:
        raw[u['name']] = u
CT = load('anz_countries.json')
FX = dict(CT['fx']['usd_per_unit'])
INR_PER_USD = 1 / FX['INR']
C = {c['iso2']: c for c in CT['countries']}
CUR = {'AU': 'AUD', 'NZ': 'NZD'}

# country overlay: months to stay and work after a bachelor's, years to permanent residence (None = no fixed number), work rule, visa fee, living funds
CO = {
    'AU': dict(iso3='AUS', name='Australia', psw=24, pswt='Temporary Graduate visa: 2 years after a bachelor\'s (3 years for Indian nationals with first class honours in a STEM field); age 35 or under',
               pr=None, prt='Points-tested skilled visas (subclass 189 or 190): 65 points minimum, with points for an Australian degree and Australian study. No fixed number of years.',
               work='48 hours a fortnight in term; unlimited in course breaks', fee=2500, funds=29710, flagc='#012169'),
    'NZ': dict(iso3='NZL', name='New Zealand', psw=36, pswt='Post Study Work Visa: the same length as the study in New Zealand, up to 3 years, once only',
               pr=None, prt='Skilled Migrant Category: 6 points needed; a New Zealand bachelor\'s gives 5, and each year of skilled work in New Zealand adds 1. No fixed number of years.',
               work='25 hours a week in term; full-time in holidays', fee=850, funds=20000, flagc='#CC142B'),
}


def star(cx, cy, r, fill, n=5, inner=0.4, extra=''):
    pts = []
    for i in range(n * 2):
        a = math.radians(-90 + i * 180 / n)
        rr = r if i % 2 == 0 else r * inner
        pts.append('%.2f,%.2f' % (cx + rr * math.cos(a), cy + rr * math.sin(a)))
    return '<polygon points="%s" fill="%s"%s/>' % (' '.join(pts), fill, extra)


R = lambda x, y, w, h, f: '<rect x="%s" y="%s" width="%s" height="%s" fill="%s"/>' % (x, y, w, h, f)  # noqa: E731
JACK = ('<svg width="15" height="10" viewBox="0 0 15 10"><path d="M0 0L15 10M15 0L0 10" stroke="#fff" stroke-width="2"/><path d="M0 0L15 10M15 0L0 10" stroke="#C8102E" stroke-width=".7"/>'
        '<path d="M7.5 0V10M0 5H15" stroke="#fff" stroke-width="3"/><path d="M7.5 0V10M0 5H15" stroke="#C8102E" stroke-width="1.8"/></svg>')
FLAGS = {  # simplified 30x20 drawings, enough to recognise at small size
    'AU': R(0, 0, 30, 20, '#012169') + JACK + star(7.5, 15, 3, '#fff', n=7, inner=0.5)
          + ''.join(star(x, y, 1.3, '#fff', n=7, inner=0.5) for x, y in ((22.5, 3.5), (18.5, 9), (26.5, 8), (22.5, 16.5))) + star(24.6, 11.5, 0.7, '#fff'),
    'NZ': R(0, 0, 30, 20, '#012169') + JACK + ''.join(star(x, y, 1.9, '#C8102E', extra=' stroke="#fff" stroke-width=".6"') for x, y in ((22.5, 4), (19, 9.5), (26, 8.5), (22.5, 16))),
}


def U(key, short, iso, **k):
    k.update(key=key, short=short, iso=iso)
    return k


# Overlay. tui/live/ye are per YEAR in local currency; one = one-off costs (application fee + student visa fee). roiU = starting gross salary, US$ a year.
# entry: direct | conditional | indirect.  eng: yes | limited | none.  prov marks a provisional cost basis.
# Australia: living = the Home Affairs visa figure of A$29,710 unless the university gives one; ye = amenities fee + about A$1,300 health cover (UQ's estimate).
# New Zealand: ye = student services fee + insurance where the university publishes it.
AUS = 2500   # student visa fee, A$
NZS = 850    # student visa fee, NZ$
OV = {
    'University of Melbourne': U('melbourne', 'Melbourne', 'AU', yrs=3, tui=55556, prov=True, tuin='2027 first-year fee for the Bachelor of Science, lower end of A$55,556 to 65,344. The 3-year BSc is not a professional engineering degree: that needs a further 2-year Master of Engineering', live=29710, liven='Government visa figure; the university gives no yearly total', ye=1300, one=154 + AUS,
        eng='yes', entry='direct', entryt='CBSE or ISC: 85% average in the best four subjects for 2027 (it was 75% for 2026); English, Maths and one science needed.', sat='Not needed with CBSE or ISC', exam='None', iv='None', ielts='6.5, no band below 6.0', lang='None',
        win=[['2026-11-30', '2027-05-31', 'July 2027 start']], due='2027-05-31', dueL='31 May 2027 (July start); February start closed 30 Nov 2026', roiU=49000, sch='Two automatic awards of 20% off tuition', cls='Changeable: warm summers, cool damp winters',
        nri='The highest-ranked name in Australia. Families often miss that engineering here means a 3-year science degree plus a 2-year master\'s, so five years of fees.',
        S=['QS 22, THE 34', 'Two automatic 20% scholarships'], W=['Engineering needs 3 + 2 years', 'Bar raised to 85% for 2027'], O=['Housing offer for students new to Melbourne', '2 years to stay and work'], T=['Fee rises each year', 'About a quarter of computing graduates go on to more study before working']),
    'University of Sydney': U('sydney', 'Sydney', 'AU', yrs=4, tui=63600, tuin='2027 fee for Engineering Honours and Advanced Computing; reviewed every year', live=29710, prov=True, liven='Government visa figure; the university gives monthly ranges, and Sydney rent is the highest in Australia', ye=386 + 1300, one=150 + AUS,
        eng='yes', entry='direct', entryt='Software Engineering: CBSE 15.5 grade points of 20 (English or Hindi plus best four) or ISC 87%. Advanced Computing: CBSE 17.0 or ISC 90%.', sat='Not needed with CBSE or ISC', exam='None', iv='None', ielts='6.5, at least 6.0 in each band', lang='None',
        win=[['2026-11-30', '2026-12-01', 'February 2027 start'], ['2026-12-02', '2027-05-29', 'August 2027 start']], due='2026-12-01', dueL='1 Dec 2026 (February start); 29 May 2027 (August start)', roiU=53300, sch='20% Sydney International Student Award (India listed); Vice-Chancellor\'s awards A$5,000 to 60,000', cls='Mild and sunny, with humid summers',
        nri='A prestige name with a large Indian community. The grade-point rule for CBSE confuses families: a few B grades can miss the bar even with a high percentage.',
        S=['QS 28, THE 51', '88% of engineering graduates in full-time work'], W=['Highest tuition in this list', 'No housing guarantee'], O=['20% award for Indian students', 'Median engineering starting pay A$80,000'], T=['Courses can close early when full', 'Sydney rents']),
    'UNSW Sydney': U('unsw', 'UNSW', 'AU', yrs=4, tui=61500, prov=True, tuin='2026 figure for Engineering (Honours); 2027 fees were not yet published. A further A$1,000 a year covers lab kits and field work', live=28860, liven='UNSW estimate, lower end for an on-campus apartment (A$28,860 to 49,920)', ye=373 + 1000 + 1300, one=150 + AUS,
        eng='yes', entry='direct', entryt='Engineering (Honours): CBSE 81, ISC 90, accepted state boards 96. Predicted CBSE marks are accepted with a 2-point buffer; Indian passport holders get 5 bonus points.', sat='Not needed with CBSE or ISC (a separate SAT route exists)', exam='None', iv='None', ielts='6.5, at least 6.0 in each part; waived with CBSE English Core C1 or ISC 70%', lang='None',
        win=[['2026-11-30', '2027-02-25', 'Term 2 (starts 31 May 2027)'], ['2027-02-26', '2027-06-10', 'Term 3 (starts 13 Sep 2027)']], due='2027-02-25', dueL='25 Feb 2027 (Term 2); 10 Jun 2027 (Term 3); Term 1 closed', roiU=53100, sch='20% International Student Award; Scientia full tuition or A$20,000 a year', cls='Mild and sunny, with humid summers',
        nri='The engineering favourite among Indian families, with three intakes a year. ISC and state-board students face a much higher bar than CBSE students.',
        S=['QS 19', 'Three intakes a year'], W=['ISC 90 and state boards 96', 'No housing guarantee found'], O=['Predicted CBSE marks accepted', '5 bonus points and a 20% award for Indian passport holders'], T=['Term 1 2027 has closed for overseas applicants', 'Not every programme starts in Terms 2 and 3']),
    'Australian National University (ANU)': U('anu', 'ANU', 'AU', yrs=4, tui=57640, tuin='2027 indicative fee for Engineering (Honours) and Advanced Computing (Honours)', live=29710, prov=True, liven='Government visa figure; ANU\'s own estimate was not found', ye=1300, one=150 + AUS,
        eng='yes', entry='direct', entryt='Engineering and Advanced Computing: CBSE 15.5 grade points of 20, or ISC 87%. Decided on final Class 12 results only: predicted marks are not accepted.', sat='Not needed with CBSE or ISC', exam='None', iv='None', ielts='Minimum not verified', lang='None',
        win=[['2026-11-30', '2026-12-15', 'Semester 1 2027'], ['2026-12-16', '2027-05-15', 'Semester 2 2027']], due='2026-12-15', dueL='15 Dec 2026 (Semester 1); 15 May 2027 (Semester 2)', roiU=53900, sch='Chancellor\'s International Scholarship, 25% (2027 round not confirmed)', cls='Inland and dry: hot summers, cold frosty winters',
        nri='Respected for research and the only one with a housing guarantee. Canberra is a small, quiet capital, which some families like and some students do not.',
        S=['QS 29, THE 77', 'Campus housing offer guaranteed for a Semester 1 start'], W=['Final results only', 'Small inland city'], O=['81% of computing graduates in full-time work', 'Canberra counts as regional for a longer post-study stay (check the current list)'], T=['A 15 May deadline falls around CBSE results', 'English minimum not verified']),
    'Monash University': U('monash', 'Monash', 'AU', yrs=4, tui=63040, tuin='2027 fee for Engineering (Honours); Computer Science is A$58,940', live=29710, prov=True, liven='Government visa figure; Monash points to the national calculator', ye=386 + 1300, one=125 + AUS,
        eng='yes', entry='direct', entryt='Engineering (Honours): CBSE 80% or ISC 75%. Computer Science: CBSE 75% or ISC 70%. Average of the best four academic subjects.', sat='Not needed with CBSE or ISC', exam='None', iv='None', ielts='6.5, each band 6.0; Class 12 English judged case by case', lang='None',
        win=[['2026-11-30', '2027-07-01', 'Apply any time: March or July 2027 start']], due='2027-07-01', dueL='No closing date: apply any time', roiU=50000, sch='International Merit Scholarship A$15,000 a year (about 20 awards)', cls='Changeable: warm summers, cool damp winters',
        nri='Well known in the Gulf and in India, with a clear percentage rule. The Clayton campus is suburban, about 20 km from central Melbourne.',
        S=['QS 31, THE 61', 'Clear percentage rule'], W=['Second-highest tuition', 'No housing guarantee found'], O=['Open all year for applications', 'March and July intakes'], T=['Merit scholarship is limited to about 20 awards', 'Plan to sit an English test']),
    'The University of Queensland (UQ)': U('uq', 'UQ', 'AU', yrs=4, tui=60952, tuin='2027 indicative fee for Engineering (Honours), Computer Science and IT', live=29710, prov=True, liven='Government visa figure; UQ estimates A$1,326 to 3,739 a month', ye=1300, one=150 + AUS,
        eng='yes', entry='direct', entryt='CBSE or ISC: 70 for Engineering (Honours), Computer Science and IT; listed state boards 85. How the score is worked out is not explained in the guide.', sat='Not needed with CBSE or ISC', exam='None', iv='None', ielts='6.5, no band below 6.0', lang='None',
        win=[['2026-11-30', '2027-05-31', 'Semester 2 (starts 26 Jul 2027)']], due='2027-05-31', dueL='31 May 2027 (July start); February start closed 30 Nov 2026', roiU=55000, sch='International Excellence Scholarship: 25% off tuition, automatic', cls='Subtropical: hot humid summers, mild dry winters',
        nri='A top-50 university with the gentlest mark bar of the leading group, and a warm climate close to what Gulf families know.',
        S=['QS 40, THE 73', 'Entry at 70 for CBSE and ISC'], W=['Tuition near A$61,000', 'English waiver not confirmed'], O=['25% scholarship without a separate form', 'Housing guaranteed through approved providers'], T=['February 2027 intake closed on 30 November', 'Apply to the housing provider by 31 December']),
    'The University of Western Australia (UWA)': U('uwa', 'UWA', 'AU', yrs=4, tui=56200, tuin='2027 fee for Engineering (Honours); computing majors in the BSc are A$54,400', live=29710, prov=True, liven='Government visa figure; UWA publishes none', ye=386 + 1300, one=150 + AUS,
        eng='yes', entry='direct', entryt='Engineering (Honours): CBSE 12.0 points on UWA\'s own best-four grade scale, or ISC 70%. Computing majors: ISC 60% or CBSE 9.0 points.', sat='Not needed with CBSE or ISC', exam='None', iv='None', ielts='6.5; waived with CBSE English B2 or ISC English 60%', lang='None',
        win=[['2026-11-30', '2027-01-11', 'Semester 1 2027'], ['2027-01-12', '2027-06-07', 'Semester 2 2027']], due='2027-01-11', dueL='11 Jan 2027 (February start); 7 Jun 2027 (July start)', roiU=55000, sch='Global Excellence Scholarship: 10% or 20% off tuition', cls='Hot dry summers, mild wetter winters',
        nri='Perth is the closest Australian city to India and the Gulf, and still open for February 2027. Less talked about than the east-coast names.',
        S=['QS 77', 'Class 12 English can replace IELTS'], W=['No housing guarantee', 'No living-cost figure published'], O=['Still open for February 2027', 'Perth counts as regional for a longer post-study stay (check the current list)'], T=['CBSE rule is in grade points, not percentage', 'Some countries have earlier closing dates: confirm yours']),
    'Adelaide University': U('adelaide', 'Adelaide Uni', 'AU', yrs=4, tui=57100, tuin='2027 fee for Engineering (Honours) and Software Engineering; Computer Science A$55,400; IT A$52,500', live=29710, prov=True, liven='Government visa figure; the guide gives weekly ranges (housing A$300 to 600)', ye=1300, one=150 + AUS,
        eng='yes', entry='direct', entryt='CBSE or ISC best-four average: 75 for Engineering (Honours), 70 for Computer Science, 65 for IT. Indian citizens must apply through an authorised agent.', sat='Not needed with CBSE or ISC', exam='None', iv='None', ielts='6.5, 6.0 in every band', lang='None',
        win=[['2026-11-30', '2027-06-30', 'No general closing date: February or July 2027']], due='2027-06-30', dueL='No general closing date: dates vary by degree', roiU=55000, sch='Published ladder: 50%, 25% or 15% off tuition', cls='Warm dry summers, short mild winters',
        nri='The new university formed from the University of Adelaide and UniSA. A lower-cost city with large scholarships, but a new name families have to get used to.',
        S=['QS 79', 'Scholarships up to 50%'], W=['New institution: no outcome data of its own yet', 'No housing guarantee stated'], O=['Lower rent than Sydney or Melbourne', 'Adelaide counts as regional for a longer post-study stay (check the current list)'], T=['Agent application is compulsory for Indian citizens', 'State-board scores differ between the guide and the website']),
    'University of Technology Sydney (UTS)': U('uts', 'UTS', 'AU', yrs=4, tui=57240, tuin='A$28,620 a session in 2027, two sessions a year', live=29710, prov=True, liven='Government visa figure; UTS gives monthly ranges and campus rent of A$406 to 524 a week', ye=386 + 1300, one=100 + AUS,
        eng='yes', entry='direct', entryt='Engineering (Honours), Computing Science and IT: CBSE 12.0 grade points on the best four subjects, or ISC 80%. AI and Cybersecurity: 13.0 or 82%.', sat='Not needed with CBSE or ISC', exam='None', iv='None; a personal statement may be asked', ielts='6.5, writing 6.0', lang='None',
        win=[['2026-11-30', '2027-04-30', 'Spring session (July 2027)']], due='2027-04-30', dueL='30 Apr (July start); autumn closed 30 Nov. Year not printed: confirm', roiU=55000, sch='30% or 15% off tuition, automatic', cls='Mild, with warm humid summers',
        nri='A city-centre, industry-linked university with a strong internship culture, at a lower mark bar than Sydney or UNSW for CBSE students.',
        S=['QS 87', 'Automatic 30% or 15% scholarship'], W=['ISC bar of 80%', 'No housing guarantee'], O=['Central Sydney campus near employers', 'Engineering degree includes internships'], T=['Sydney rent', 'Closing dates are printed without a year']),
    'RMIT University': U('rmit', 'RMIT', 'AU', yrs=4, tui=48960, tuin='2027 fee for Engineering (Honours); computing degrees A$45,120', live=30000, liven='RMIT estimate for Indian students, lower end of A$30,000 to 45,000', ye=386 + 1300, one=100 + AUS,
        eng='yes', entry='direct', entryt='Engineering (Honours) and Computer Science: 65% average in CBSE or ISC; 70% for state boards.', sat='Not needed with CBSE or ISC', exam='None', iv='None', ielts='6.5, no band below 6.0', lang='None',
        win=[['2026-11-30', '2027-03-03', 'Semester 1 2027'], ['2027-03-04', '2027-07-01', 'Semester 2 2027: dates pending']], due='2027-03-03', dueL='3 Mar 2027 (February start); July dates pending', roiU=55000, sch='Future Leaders Scholarship: 20% off, automatic for Indian citizens', cls='Changeable: warm summers, cool damp winters',
        nri='The most accessible entry and the lowest tuition among the Australian names here, in central Melbourne. Ranked lower than the others.',
        S=['Lowest Australian tuition here', 'Entry at 65%'], W=['QS 119, THE 239', 'No housing guarantee'], O=['Still open for February 2027', '20% scholarship for Indian citizens'], T=['The one affiliated residence is 18 km from the city campus', 'Genuine Student check stressed for Indian applicants']),
    'The University of Auckland': U('auckland', 'Auckland', 'NZ', yrs=4, tui=60910, tuin='2027 estimate for the BE(Hons); a BSc with computing majors is NZ$49,582 to 60,910', live=20000, prov=True, liven='University advice for 2026: at least NZ$20,000 a year; catered halls cost about NZ$550 a week', ye=1158 + 999, one=NZS,
        eng='yes', entry='direct', entryt='BE(Hons): 85% overall with 85% in Physics and in Maths (best four subjects). BSc computing majors: 80%. General bar 75% with 70% in English.', sat='Not mentioned', exam='None', iv='None', ielts='6.5 for BE(Hons); waived with 75% in Class 12 English', lang='None',
        win=[['2026-11-30', '2026-12-08', 'Semester One 2027'], ['2026-12-09', '2027-07-04', 'Semester Two 2027']], due='2026-12-08', dueL='8 Dec 2026 (March start); 4 Jul 2027 (July start)', roiU=34000, sch='India High Achievers Scholarship up to NZ$20,000 (undergraduate cover for 2027 unclear)', cls='Mild and humid, with wet winters',
        nri='New Zealand\'s top-ranked university and its largest city. The engineering bar is the highest here, and the fee matches Australian levels.',
        S=['QS 67', '94% of graduates employed (university survey)'], W=['85% in Physics and Maths', 'Hall place not guaranteed'], O=['Class 12 English can replace IELTS', 'Up to 3 years to stay and work'], T=['8 December deadline falls before board results', 'Costliest of the four in New Zealand']),
    'University of Otago': U('otago', 'Otago', 'NZ', yrs=3, tui=47145, tuin='2027 fee for the BSc in Computer Science (3 years). The new BE(Hons) in Software Engineering is NZ$49,875 a year for 4 years', live=21000, liven='Otago flyer: about NZ$21,000 a year; catered colleges are NZ$21,488 to 25,550', ye=1290, one=NZS,
        eng='yes', entry='direct', entryt='CBSE or ISC: 75% overall with 60% in English. No separate bar was found for the BE(Hons) in Software Engineering.', sat='Not mentioned', exam='None', iv='None', ielts='6.0; waived with 70% in Class 12 English', lang='None',
        win=[['2026-11-30', '2027-04-30', 'July 2027 start']], due='2027-04-30', dueL='30 Apr 2027 (July start); February start closed 15 Nov 2026', roiU=32000, sch='Global Scholarship NZ$15,000 for Indian passport holders, no separate form', cls='Cool: mild summers, cold winters with frost',
        nri='A classic student town with a strong residential college life. It has no general engineering school: the only engineering degree is software.',
        S=['QS 198', 'NZ$15,000 scholarship for Indian passport holders'], W=['No civil, mechanical or electrical engineering', 'Small, cold southern city'], O=['Lower fee than Auckland', 'Class 12 English can replace IELTS'], T=['February 2027 intake closed for overseas applicants', 'The BE(Hons) starts in Semester 1 only']),
    'University of Canterbury': U('canterbury', 'Canterbury', 'NZ', yrs=4, tui=53020, tuin='BE(Hons), 2027 rates: NZ$49,540 in year one and NZ$54,180 a year after that, averaged here over 4 years', live=20000, prov=True, liven='Immigration New Zealand minimum; halls cost NZ$277 to 766 a week', ye=1285 + 950, one=NZS,
        eng='yes', entry='conditional', entryt='General bar: 75% in CBSE or ISC with 60% in English. No Indian percentage is published for normal BE(Hons) entry; calculus-based Maths and Physics are expected.', sat='Not accepted', exam='None', iv='None', ielts='6.0, each part 5.5', lang='None',
        win=[['2026-11-30', '2026-12-01', 'Semester One 2027'], ['2026-12-02', '2027-05-01', 'Semester Two 2027']], due='2026-12-01', dueL='1 Dec 2026 (February start); 1 May 2027 (July start)', roiU=32000, sch='International First Year Scholarship NZ$15,000 (about 7 a year); India High Achievers NZ$5,000', cls='Fairly dry: warm summers, cold frosty winters',
        nri='New Zealand\'s traditional engineering school, with the full range of disciplines. Students enter a common first year and compete for their discipline.',
        S=['Full range of engineering disciplines', '91% employed or studying within a year (university figure)'], W=['THE band 551 to 600', 'Hall place not guaranteed'], O=['Lower living cost than Auckland', 'Up to 3 years to stay and work'], T=['Fee rises to NZ$54,180 from year two', 'Entry to a discipline is competitive after year one']),
    'Te Herenga Waka - Victoria University of Wellington': U('wellington', 'Wellington', 'NZ', yrs=4, tui=49250, tuin='2027 estimate for the BE(Hons); science degrees NZ$39,728 to 44,616', live=24000, liven='University guide: NZ$600 a week essential costs, two 20-week trimesters', ye=1310, one=NZS,
        eng='yes', entry='direct', entryt='75% on the best four academic subjects in CBSE or ISC, the same for every bachelor\'s degree including engineering.', sat='Not mentioned', exam='None', iv='None', ielts='6.0; waived with 65% in Class 12 English', lang='None',
        win=[['2026-11-30', '2026-12-08', 'Trimester 1 2027'], ['2026-12-09', '2027-05-01', 'Trimester 2 2027']], due='2026-12-08', dueL='8 Dec 2026 (February start); 1 May 2027 (July start)', roiU=32000, sch='Undergraduate International Scholarship NZ$15,000 (value from a search reading)', cls='Mild but very windy',
        nri='The capital-city option, strong in software, cybersecurity and electronics. It offers no civil, mechanical or chemical engineering.',
        S=['One clear bar: 75%', 'Class 12 English can replace IELTS'], W=['Narrow engineering range', 'THE band 401 to 450'], O=['Government and technology employers in the city', 'Up to 3 years to stay and work'], T=['A B average in year one is needed to continue', '800 hours of work experience required']),
}
TOP_ISSUES = {
    'melbourne': ['Engineering takes 3 + 2 years', '85% bar from 2027', 'February 2027 intake closed'],
    'sydney': ['A$63,600 a year tuition', 'CBSE rule in grade points', '1 December deadline'],
    'unsw': ['2027 fee not yet published', 'ISC 90, state boards 96', 'Term 1 2027 closed'],
    'anu': ['Final results only', 'Small inland city', 'English minimum not verified'],
    'monash': ['A$63,040 a year tuition', 'No housing guarantee', 'English test likely needed'],
    'uq': ['February 2027 intake closed', 'Tuition near A$61,000', 'Housing application by 31 December'],
    'uwa': ['Grade-point rule for CBSE', 'No housing guarantee', '11 January deadline'],
    'adelaide': ['Agent application compulsory', 'New institution', 'No closing date published'],
    'uts': ['ISC 80%', 'Sydney rent', 'Dates printed without a year'],
    'rmit': ['Lower ranking', 'Housing far from the city campus', 'July dates pending'],
    'auckland': ['85% in Physics and Maths', '8 December deadline', 'Hall not guaranteed'],
    'otago': ['Only software engineering', 'February intake closed', 'Small, cold city'],
    'canterbury': ['No published Indian bar for engineering', 'Fee rises from year two', 'Competitive entry to a discipline'],
    'wellington': ['Narrow engineering range', 'B average needed in year one', '8 December deadline'],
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
        name=name.replace('Te Herenga Waka - ', ''), city=r['city'].split(' (')[0], lat=r['lat'], lon=r['lon'], cur=cur, tuiU=tu, liveU=lv, oneU=one, yeU=ye, totalU=total,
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
    clean = lambda v: txt(v).replace('General knowledge: ', '').replace(' (general knowledge)', '')  # noqa: E731
    countries.append(dict(
        iso=iso, iso3=o['iso3'], name=o['name'], color=o['flagc'], cur=CUR[iso], psw=o['psw'], pswt=o['pswt'], pr=o['pr'], prt=o['prt'], work=o['work'],
        fundsU=round(o['funds'] * FX[CUR[iso]]), fundsT=(sv.get('proof_of_funds') or {}).get('amount_text'), feeU=round(o['fee'] * FX[CUR[iso]]), feeT=sv.get('fee'),
        visa=sv['name'], reqs=sv.get('key_requirements') or [], visaurl=sv.get('url'), workurl=g('work_during_study').get('url'), pswurl=g('post_study_work').get('url'),
        prurl=g('pr_route').get('url'), health=g('health_insurance').get('text'), india=g('india_specific').get('text'), indiaurl=g('india_specific').get('url'),
        climate=clean(c.get('climate')), culture=clean(c.get('culture_note')), nri=g('nri_note').get('text'), sources=c.get('sources') or []))


CFG = dict(
    sub='%d universities in Australia and New Zealand for engineering and computing after Class 12. Compare fees in US dollars, entry marks, dates, visas, work rights and risks. '
        'Checked against official pages on 30 November 2026; confirm every figure on the linked page before paying or applying.' % len(unis),
    flags=FLAGS,
    urgent=[['2026-12-01', 'University of Sydney (February start) and Canterbury (Semester One) close.', 'sydney'], ['2026-12-08', 'Auckland and Wellington close for the February or March 2027 start.', 'auckland'],
            ['2026-12-15', 'ANU Semester 1 2027 closes.', 'anu'], ['2027-01-11', 'UWA Semester 1 2027 closes.', 'uwa'], ['2027-02-25', 'UNSW Term 2 (starts 31 May 2027) closes.', 'unsw'],
            ['2027-03-03', 'RMIT Semester 1 2027 closes.', 'rmit'], ['2027-04-30', 'Otago (July start) and UTS (spring session) close.', 'otago'], ['2027-05-31', 'Melbourne and UQ close for the July 2027 start.', 'melbourne']],
    plan=[['Dec 2026', 'February 2027 start: only late options remain (Sydney 1 Dec, Auckland and Wellington 8 Dec, ANU 15 Dec, UWA 11 Jan, RMIT 3 Mar). Most Class 12 students of 2027 should plan for July 2027 or February 2028.'],
          ['Jan–Feb 2027', 'Shortlist by budget and city. Book IELTS or check whether Class 12 English waives it. UNSW Term 2 closes on 25 February. Ask each university whether predicted marks earn a conditional offer.'],
          ['Mar–Apr 2027', 'Board exams. Apply for the July intake before results where conditional offers are given: Otago and UTS close on 30 April, Canterbury and Wellington on 1 May.'],
          ['May 2027', 'Class 12 results. ANU closes on 15 May, Sydney on 29 May, Melbourne and UQ on 31 May. Send final marks at once and accept the offer to get the enrolment confirmation needed for the visa.'],
          ['Jun 2027', 'Lodge the student visa as soon as the enrolment confirmation arrives: Australia asks for A$29,710 living funds plus a year of fees, New Zealand NZ$20,000 plus a year of fees. UWA closes on 7 June, UNSW Term 3 on 10 June.'],
          ['Jul–Aug 2027', 'July intake begins (Sydney in August). If the visa or results come late, defer to February 2028 rather than arrive after classes start. Apply for housing early: only ANU and UQ guarantee a place.']],
    fit=[['🏆 Top-50 name, higher budget', ['melbourne', 'sydney', 'unsw', 'anu', 'monash', 'uq']], ['💰 Lower fee or an automatic scholarship', ['rmit', 'uts', 'adelaide', 'uwa', 'otago']],
         ['🎯 Moderate marks (65 to 75%)', ['rmit', 'uq', 'adelaide', 'wellington', 'otago']], ['🥝 New Zealand: up to 3 years of post-study work', ['auckland', 'canterbury', 'wellington', 'otago']]],
    checklist=['Check the intake first: the Australian and New Zealand year starts in February. A student finishing Class 12 in 2027 normally joins in July 2027 or February 2028.',
               'Work out your CBSE score the way each university does: Sydney, ANU, UTS and UWA use grade points, not percentage, and the scales differ.',
               'Ask each university in writing whether a CBSE or ISC certificate from a Gulf school is treated the same as one from India, and whether predicted marks earn a conditional offer.',
               'Budget the visa funds early: Australia asks for A$29,710 for living costs plus the first year of fees and A$2,000 travel; New Zealand asks for NZ$20,000 a year plus the first year of fees.',
               'Australia: most student visa applications must now be lodged from outside Australia, and the fee starts at A$2,500. Confirm where a Gulf resident gives biometrics.',
               'New Zealand: if you apply from India, only immediate family may sponsor you. Ask Immigration New Zealand whether this applies to an Indian citizen applying from the Gulf.',
               'Engineering at Melbourne means a 3-year science degree plus a 2-year master\'s. Compare five years of cost there with four years elsewhere.',
               'Apply for housing as soon as you accept an offer. Only ANU (Semester 1 start) and UQ (through approved providers) guarantee a first-year place.'],
    jeeNote='JEE: no university in Australia or New Zealand in this atlas mentions JEE. Entry is on Class 12 board marks; none sets an entrance exam or interview for engineering or computing. The SAT is not needed with CBSE or ISC, and Canterbury does not accept it.',
    fxText='European Central Bank reference rates of %s (1 AUD = US$ %.3f, 1 NZD = US$ %.3f)' % (CT['fx']['date'], FX['AUD'], FX['NZD']))

standalone = len(sys.argv) > 1
data = dict(unis=unis, countries=countries, fx=FX, fxdate=CT['fx']['date'], fxurl=CT['fx']['url'], inr=round(INR_PER_USD, 2), checked='2026-11-30', img=None, cfg=CFG, world=None)
data['world'] = atlas_world.world('anz', data, APPDATA)
tpl = open(os.path.join(HERE, 'template.html'), encoding='utf-8').read()
dump = lambda d: json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')  # noqa: E731
frag = tpl.replace('/*DATA*/null', dump(data))
head, body = frag.split('</style>', 1)
page = '\n'.join(['<!doctype html>', '<html lang="en" data-theme="light">', '<head>', '<meta charset="utf-8">',
                  '<meta name="viewport" content="width=device-width, initial-scale=1">', head + '</style>', '</head>', '<body>' + body, '</body>', '</html>', ''])
out = os.path.join(APPDATA, 'anz', 'atlas.html')
os.makedirs(os.path.dirname(out), exist_ok=True)
with open(out, 'w', encoding='utf-8', newline='\n') as fh:
    fh.write(page)
if standalone:                                                          # standalone copy (page fragment) for a preview: no portal links
    data['world'] = atlas_world.world('anz', data, APPDATA, links=False)
    with open(os.path.join(sys.argv[1], 'australia-new-zealand-admissions-atlas.html'), 'w', encoding='utf-8', newline='\n') as fh:
        fh.write(tpl.replace('/*DATA*/null', dump(data)))
print('written', out, len(page.encode('utf-8')), 'bytes', len(unis), 'universities')
for z in data['world']['zones']:
    print(' zone', z['key'], z['n'], z['box'])
for u in sorted(unis, key=lambda u: (u['totalU'] is None, u['totalU'] or 0)):
    print(f"  {u['short']:14} tuition/yr {u['tuiU']}  living/yr {u['liveU']}  programme {u['totalU']}{'  *' if u['prov'] else ''}")
