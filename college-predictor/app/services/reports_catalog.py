"""Reports Library (/reports): every report, analytics page, guide and practice centre on the portal,
grouped by field of study, with who can open it.

access:
  'free'    - open to everyone, no account needed
  'account' - complimentary with a free EduAakashaA account (log in)
  'premium' - Premium membership (Premium, Elite and admin accounts)
`tests/test_reports_library.py` opens every link as a visitor and as a free member and fails if the
access label here no longer matches what the page really does, so keep it honest when a page changes.
Entries whose endpoint does not exist are skipped, so a removed page never breaks the library.
"""
from flask import url_for

GROUPS = [
    {'key': 'engineering', 'title': 'Engineering', 'icon': '⚙️', 'color': '#2563EB',
     'blurb': 'JEE, JoSAA, branches, colleges and careers: the reports families use most.'},
    {'key': 'medicine', 'title': 'Medicine', 'icon': '🩺', 'color': '#0D9488',
     'blurb': 'NEET UG, MBBS seats, cut-off trends and medical rankings.'},
    {'key': 'law', 'title': 'Law', 'icon': '⚖️', 'color': '#7C3AED',
     'blurb': 'CLAT, AILET and the National Law Universities.'},
    {'key': 'business', 'title': 'Business & Management', 'icon': '💼', 'color': '#B45309',
     'blurb': 'IPM after Class 12, CAT, MBA and MCA, B-school rankings.'},
    {'key': 'architecture', 'title': 'Architecture & Planning', 'icon': '📐', 'color': '#C2410C',
     'blurb': 'NATA, JEE Paper 2, B.Arch and B.Planning colleges.'},
    {'key': 'class8_10', 'title': 'Class 8 to 10', 'icon': '🎒', 'color': '#0891B2',
     'blurb': 'Discovery tests, foundations, Class 10 mocks and Olympiads.'},
    {'key': 'class11_12', 'title': 'Class 11 to 12 (CBSE & boards)', 'icon': '📘', 'color': '#4F46E5',
     'blurb': 'Board planners, PCM and PCB analytics, study plans and mentoring.'},
    {'key': 'nri', 'title': 'NRI Admission', 'icon': '🌍', 'color': '#059669',
     'blurb': 'DASA, CIWG, NRI quotas and studying abroad.'},
    {'key': 'state', 'title': 'State Exams', 'icon': '🗺️', 'color': '#DC2626',
     'blurb': 'TNEA, KEAM, MHT CET, JAC Delhi and state counselling.'},
    {'key': 'others', 'title': 'Design, Science & More', 'icon': '✨', 'color': '#DB2777',
     'blurb': 'UCEED, NID, NIFT, IAT, SAT, schedules, videos and free guides.'},
]

R = [
    # ---------------- Engineering
    ('engineering', 'JoSAA 2026 Seat Allotment & Analytics', 'Round 1 to 5 opening and closing ranks for 138 institutes, seat supply, cut-off drift and a rank finder.', '🏛️', 'main.josaa_2026_analytics'),
    ('engineering', 'NIT Admissions Atlas', 'All 31 NITs on a map: closing ranks, rank finder, fees, NIRF, placements, home-state quota and DASA.', '🧭', 'main.nit_atlas'),
    ('engineering', 'IIIT Admissions Atlas', 'All 31 IIITs on a map with campus photos: JoSAA and DASA closing ranks, rank finders, fees, NIRF, placements and routes.', '🛰️', 'main.iiit_atlas'),
    ('engineering', 'NIT Decision Matrix', 'SWOT, Centres of Excellence and future jobs for all 31 NITs, with a weighted matrix, a family worksheet and a PDF.', '🎯', 'main.nit_matrix'),
    ('engineering', 'JoSAA Predictor', 'Enter your JEE rank and category to see the IIT, NIT and IIIT branches within reach.', '🎯', 'main.josaa'),
    ('engineering', 'JoSAA Assessment', 'A short assessment to check your JoSAA readiness and choice-filling plan.', '📝', 'main.josaa_assessment'),
    ('engineering', 'JoSAA EA Members Insights', 'Members-only JoSAA insights and counselling notes.', '🏅', 'main.josaa_ea_members'),
    ('engineering', 'JEE 2027 Roadmap', 'The whole JEE process mapped step by step, with dates and decisions.', '🗺️', 'main.jee_2027_roadmap'),
    ('engineering', 'JEE Main Syllabus Map & Formulas', 'Every chapter ranked by its 2026 questions, with key formulas on one sheet.', '∑', 'main.jee_syllabus_map'),
    ('engineering', 'JEE Main 2027 Registration Guide', 'Dates, documents, file sizes, fees in India and abroad and a checklist.', '🧾', 'main.jee_registration'),
    ('engineering', 'EduPulse-JEE Mock Test Centre', 'Timed JEE Main mocks with a confidence check on every answer.', '🧠', 'pulse_jee.home'),
    ('engineering', 'Hybrid Engineering Courses', '18 hybrid B.Tech branches against their parent branch: packages, fees, verdicts and a trap checker.', '🔀', 'main.hybrid_courses'),
    ('engineering', 'Engineering Branch Selection Guide', 'Match branches to your strengths, interests and the job market.', '🧭', 'main.engineering_branch_selection_guide'),
    ('engineering', 'Why CSE?', 'What computer science really offers, and when another branch is the better call.', '💻', 'main.why_cse'),
    ('engineering', 'Computer Stream Explained', 'CSE, IT, AI, data science and cyber: how the computing branches differ.', '🖥️', 'main.computer_science_stream'),
    ('engineering', 'Engineering Insights', 'Placements, salaries and trends across engineering branches.', '📊', 'main.engineering_insights'),
    ('engineering', 'Hostel & Culture Analytics', 'Hostel life, campus culture and student experience, college by college.', '🏠', 'main.hostel_culture_analytics'),
    ('engineering', 'Best Location', 'Which city and region suit your goals, budget and comfort.', '📍', 'main.best_location'),
    ('engineering', 'Choice Builder Simulator', 'Build and test your choice list against past closing ranks before you lock it.', '🧩', 'main.choice_builder_pro'),
    ('engineering', 'NIRF Engineering Rankings', 'NIRF engineering ranks with scores by parameter.', '🏆', 'main.nirf_ranking'),
    ('engineering', 'NIRF Analytics', 'Heatmaps, state views and side-by-side comparison of ranked institutes.', '📈', 'main.nirf_analytic'),
    ('engineering', 'Engineering Colleges in India', 'Engineering colleges across India with type, location and links.', '🏫', 'main.enggcolleges_india'),
    ('engineering', 'Top Colleges by City', 'The best engineering colleges city by city and state by state.', '🌆', 'main.engineering_cities'),
    ('engineering', 'Engineering Career Explorer', 'Careers each branch leads to, with skills and growth paths.', '🚀', 'main.career_explorer'),
    ('engineering', 'BITSAT Guide', 'Pattern, eligibility, campuses, fees, syllabus and a preparation plan.', '🧮', 'main.bitsat'),
    ('engineering', 'EduPulse-BITSAT Mock Test Centre', 'Previous-year BITSAT papers as timed mocks with a confidence report.', '⏱️', 'bitsat_mock.home'),
    ('engineering', 'VITEEE', 'VIT entrance: dates, pattern, campuses and the NRI route.', '🎓', 'main.viteee_nri'),
    ('engineering', 'Amrita AEEE', 'Amrita entrance: dates, pattern, campuses and fees.', '🎓', 'main.amrita_aeee'),
    ('engineering', 'Members Report', 'Detailed reports prepared for Premium members.', '📑', 'main.members_report'),
    # ---------------- Medicine
    ('medicine', 'Medicine Exams Hub', 'Every medical entrance and guide on EduAakashaA in one place.', '🩺', 'main.medicine'),
    ('medicine', 'Medicine Career Explorer', 'MBBS, BDS, AYUSH, nursing, pharmacy, allied health and more: careers, pay, AI impact and a fit quiz.', '🧬', 'main.medicine_explorer'),
    ('medicine', 'NEET UG 2027 Guide', 'MBBS, BDS, AYUSH and nursing: dates, eligibility, pattern and counselling.', '📋', 'main.neet_2027'),
    ('medicine', 'NEET Papers Analysed', 'Nine papers, 2018 to 2026: questions by year, subject and topic.', '🔬', 'main.neet_exam'),
    ('medicine', 'NEET Trends 2023–2025', 'Three years of scores, cut-offs, MBBS seats and MCC closing ranks.', '📉', 'main.neet_trends'),
    ('medicine', 'NEET MBBS Seat Analytics', 'Every MBBS college in the NMC seat matrix: seats by state and management.', '🏥', 'main.neet_seats_2025'),
    ('medicine', 'NIRF Medical Ranking', 'The top 50 medical institutes: heatmap, state view and compare.', '🏆', 'main.nirf_medical'),
    ('medicine', 'NIRF Pharmacy Ranking', 'The top 100 pharmacy institutes by parameter.', '💊', 'main.nirf_pharmacy'),
    ('medicine', 'EduPulse-NEET Mock Test Centre', 'Full 180-question mocks and a daily review that brings mistakes back.', '🧬', 'neet_mock.home'),
    # ---------------- Law
    ('law', 'Law Career Explorer', 'Five-year and three-year LLB, judiciary, litigation, law firms, in-house and study abroad: careers, pay, AI impact and a fit quiz.', '🧑‍⚖️', 'main.law_explorer'),
    ('law', 'Law Entrance 2027 Roadmap', 'CLAT, AILET and SLAT: the plan, a planner and the law-school guide.', '⚖️', 'main.law_2027_roadmap'),
    ('law', 'NIRF Law Ranking', 'The 40 ranked law institutes and the National Law Universities.', '🏛️', 'main.nirf_law'),
    # ---------------- Business
    ('business', 'Commerce Career Explorer', 'B.Com, CA, CS, CMA, ACCA, economics, BBA, IPM, finance and law: careers, pay, AI impact and a fit quiz.', '💹', 'main.commerce_explorer'),
    ('business', 'IPM 2027 Roadmap', 'IIM five-year IPM after Class 12: IPMAT, JIPMAT, a planner and admission steps.', '🏫', 'main.ipm_2027_roadmap'),
    ('business', 'NIRF Management Ranking', 'The top 100 management institutes and the IIMs, parameter by parameter.', '💼', 'main.nirf_management'),
    ('business', 'CAT', 'CAT pattern, dates, IIM selection and preparation.', '📊', 'main.cat'),
    ('business', 'MBA / MCA Programmes', 'MBA and MCA routes, entrances and colleges.', '🎓', 'main.mbamca'),
    ('business', 'TANCET', 'Tamil Nadu MBA, MCA and M.E. entrance: pattern and colleges.', '📝', 'main.tancet'),
    # ---------------- Architecture
    ('architecture', 'Architecture & Design Career Explorer', 'B.Arch, B.Planning, interiors, product, UX, fashion, animation and fine arts: careers, pay, AI impact and a fit quiz.', '🎨', 'main.design_explorer'),
    ('architecture', 'Architecture & Planning Atlas 2027', 'Colleges, placements, ROI, NRI fit, exam schedule and the future of the profession.', '🗺️', 'main.arch_atlas'),
    ('architecture', 'Architecture & Planning Analytics', 'Seats, fees and rankings for B.Arch and B.Planning.', '📊', 'main.architecture_analytics'),
    ('architecture', 'Architecture Colleges (India)', 'B.Arch and B.Planning colleges across India.', '🏛️', 'main.architecture_planning'),
    ('architecture', 'NIRF Architecture Ranking', 'The 40 ranked architecture and planning institutes.', '🏆', 'main.nirf_architecture'),
    ('architecture', 'NATA', 'NATA pattern, dates, drawing tests and colleges.', '✏️', 'main.nata'),
    ('architecture', 'JEE Paper 2: B.Arch & B.Planning', 'Paper 2A and 2B explained: pattern, syllabus and colleges.', '📐', 'main.jee_paper2'),
    ('architecture', 'B.Planning Planner (Paper 2B)', 'A topic priority map, a starter check, a goal-gap calculator and a nine-week plan.', '🗓️', 'main.bplanning_planner'),
    ('architecture', 'EduPulse-JEE Paper 2 Mock Test Centre', 'NTA Paper 2A and 2B papers with the official key as timed mocks.', '📐', 'jeep2_mock.home'),
    ('architecture', 'B.Arch & B.Planning Mentorship', 'Two tracks of weekly sessions, mocks and parent reports.', '🧑‍🏫', 'main.barch_mentorship'),
    # ---------------- Class 8 to 10
    ('class8_10', 'Maths Studio: Class 7 maths', 'All fifteen chapters of the NCERT textbook Ganita Prakash with pictures, worked examples, on-screen activities and quizzes.', '🧮', 'main.maths_studio'),
    ('class8_10', 'Science Studio: Class 7 science', 'All twelve chapters of the NCERT textbook Curiosity with pictures, infographics, on-screen activities and quizzes.', '🔬', 'main.science_studio'),
    ('class8_10', 'Science Studio (Class 10): all 13 chapters', 'Topics with diagrams, equations and facts, labs, board-style practice questions and exam weight for every CBSE Class 10 science chapter, from Chemical Reactions and Equations to Our Environment.', '🧫', 'main.science10_studio'),
    ('class8_10', 'Maths Studio (Class 10): all 14 chapters', 'Worked examples, formulas, practice labs, board-style questions and exam weight for every CBSE Class 10 maths chapter, Standard and Basic, from Real Numbers to Probability, with each chapter in the last three CBSE sample papers.', '📏', 'main.maths10_studio'),
    ('class8_10', 'Maths Studio (TN Class 10): all 8 units', 'Worked examples, formulas, practice labs, 1, 2 and 5 mark SSLC-style questions with model answers and how each unit turns up in the paper, for every unit of Tamil Nadu Class 10 Mathematics (Samacheer Kalvi), from Relations and Functions to Statistics and Probability.', '📐', 'main.tnmaths10_studio'),
    ('class8_10', 'Science Studio (TN Class 10): all 23 units', 'Topics with labelled diagrams, worked examples, practice labs, 1, 2, 4 and 7 mark SSLC-style questions with model answers and how each unit turns up in the paper, for every unit of Tamil Nadu Class 10 Science (Samacheer Kalvi), from Laws of Motion to Visual Communication.', '🔬', 'main.tnscience10_studio'),
    ('class8_10', 'School Hub: Class 7 to 12', 'Every school tool by class and stream.', '🏫', 'main.school'),
    ('class8_10', 'Grade 7–10 Explorer', 'A discovery test, interest check, exam tasters and a Daily 10 review.', '🧭', 'main.explorer_landing'),
    ('class8_10', 'FutureReady (Class 8–9)', 'Assessments, engineering exploration, an action plan and reports.', '🚀', 'futureready.index'),
    ('class8_10', 'EduPulse-TN Class 10 Mock Tests', 'Maths and Science mocks and unit tests for Tamil Nadu Class 10.', '📘', 'pulse_tn10.home'),
    ('class8_10', 'Olympiad Exams Guide', 'IOQM, RMO, INMO, NSE and INO stages, dates and eligibility.', '🏅', 'main.olympiad_exam'),
    ('class8_10', 'EduPulse-Olympiad Practice Centre', 'Subject mocks and official IOQM, PRMO, INBO and INJSO questions.', '🥇', 'olympiad_mock.home'),
    ('class8_10', 'Stream Selection', 'Find the Class 11 stream that fits your strengths.', '🎯', 'main.stream_selection'),
    # ---------------- Class 11 to 12
    ('class11_12', 'CBSE Class 12 Boards 2027 Planner', 'Board dates, chapter weightage and a planner for CBSE Class 12.', '📅', 'main.cbse12_boards'),
    ('class11_12', 'Class 12 PCM Analytics', 'Your marks against 11 entrance routes, a chapter priority map and a study plan.', '📈', 'pcm12.hub'),
    ('class11_12', 'Class 12 PCB Analytics', 'NEET and state medical routes, Biology thumb rules and a study plan.', '🧬', 'pcb12.hub'),
    ('class11_12', 'TN Board 12 vs JEE & NEET', 'TN Class 11 and 12 chapters mapped to JEE Main and NEET, with the gaps.', '📘', 'main.tn_board_analytics'),
    ('class11_12', 'Physics Studio (Class 11): all 14 chapters', 'Formulas, thumb rules, simulations and exam weight for every Class 11 physics chapter, from Units and Measurements to Waves.', '🚀', 'main.physics11_studio'),
    ('class11_12', 'Physics Studio: all 14 chapters', 'Formulas, thumb rules, simulations, CBSE and JEE past papers for every Class 12 physics chapter.', '⚡', 'main.physics_studio'),
    ('class11_12', 'Physics Studio (TN Class 12): all 11 units', 'Topics with labelled diagrams, every derivation step by step, worked numericals, practice labs, 1, 2, 3 and 5 mark +2-style questions with model answers and how each unit turns up in the paper, for every unit of Tamil Nadu Class 12 Physics (Samacheer Kalvi), from Electrostatics to Recent Developments in Physics.', '🧲', 'main.tnphysics12_studio'),
    ('class11_12', 'Chemistry Studio (TN Class 12): all 15 units', 'Topics with labelled diagrams and structures, every reaction and mechanism step by step, worked numericals, practice labs, 1, 2, 3 and 5 mark +2-style questions with model answers and how each unit turns up in the paper, for every unit of Tamil Nadu Class 12 Chemistry (Samacheer Kalvi), from Metallurgy to Chemistry in Everyday Life.', '⚗️', 'main.tnchemistry12_studio'),
    ('class11_12', 'Maths Studio (Class 11): all 14 chapters', 'Formulas, worked examples, interactive labs and exam weight for every Class 11 mathematics chapter, from Sets to Probability.', '📐', 'main.maths11_studio'),
    ('class11_12', 'Maths Studio (Class 12): all 13 chapters', 'Formulas, worked examples, interactive labs, CBSE and JEE past papers for every Class 12 mathematics chapter.', '∫', 'main.maths12_studio'),
    ('class11_12', 'Chemistry Studio (Class 11): all 9 chapters', 'Key ideas, formulas, simulations and exam weight for every Class 11 chemistry chapter, from Some Basic Concepts to Hydrocarbons.', '⚗️', 'main.chemistry11_studio'),
    ('class11_12', 'Accountancy Studio (Class 11): all 10 chapters', 'Rules, formats, worked entries, practice labs and exam weight for every Class 11 accountancy chapter, from Introduction to Accounting to Incomplete Records.', '📒', 'main.accountancy11_studio'),
    ('class11_12', 'Chemistry Studio: Class 12 chemistry', 'Solutions, Electrochemistry, Kinetics, d- and f-Block and Coordination Compounds, plus the organic chapters.', '🧪', 'main.chemistry_studio'),
    ('class11_12', 'Organic Chemistry Studio', 'Board and JEE organic chemistry from Class 11 GOC and Hydrocarbons to Class 12: thumb rules, memory hooks, ten simulations, mechanism labs and reaction maps.', '⚗️', 'main.organic_studio'),
    ('class11_12', 'JEE Main Studio: past questions by chapter', 'Past JEE Main questions with the NTA answers, filed under the Class 11 and 12 Physics, Chemistry and Maths chapters.', '📝', 'main.jee_studio'),
    ('class11_12', 'Entrance Exam Equivalency', 'How boards and entrance exams line up, chapter by chapter.', '🔗', 'equivalency.hub'),
    ('class11_12', 'Board Score Playbook', 'How to lift board marks where they count for admissions.', '🎯', 'pcm12.board_playbook'),
    ('class11_12', 'Thumb Rules Handbook', 'Quick rules of thumb for Physics, Chemistry and Maths.', '👍', 'pcm12.thumb_rules'),
    ('class11_12', 'Elite Mentorship (Grade 11 & 12)', 'A self-check, Grade 11 and 12 roadmaps, the two tracks with fees.', '⭐', 'main.elite_mentorship'),
    ('class11_12', 'Smart Study Planner', 'A day-by-day plan for your level, linked to EduPulse practice.', '🗓️', 'planner.home'),
    ('class11_12', 'JEE Self-Assessment & Gap Map', 'Rate 69 JEE topics and build your study plan from your gaps.', '🧭', 'planner.self_assessment'),
    ('class11_12', 'Student Assessment', 'A profile of your strengths and the routes that fit them.', '🧪', 'main.student_assessment'),
    # ---------------- NRI admission
    ('nri', 'NRI Admission Guide', 'NRI and foreign-national routes into Indian colleges, step by step.', '🌍', 'main.nri_guide'),
    ('nri', 'DASA 2027', 'DASA and CIWG for 2027: eligibility, dates, seats and fees.', '✈️', 'main.dasa_2026'),
    ('nri', 'DASA 2026 Analytics', 'Round-wise DASA closing-rank analytics.', '📈', 'main.dasa_2026_analytics'),
    ('nri', 'DASA Prediction Report', 'A personalised DASA and CIWG outlook from your JEE Main score.', '🔮', 'main.dasa_prediction_report'),
    ('nri', 'DASA Predictor', 'See the NITs and IIITs within reach of your score.', '🎯', 'main.dasa_predictor_alias'),
    ('nri', 'DASA Seat Matrix', 'Seats by institute and branch under DASA and CIWG.', '🪑', 'main.dasa_seat_matrix'),
    ('nri', 'DASA / CIWG Guide', 'How DASA and CIWG work, from registration to reporting.', '📘', 'main.dasa_guide'),
    ('nri', 'DASA Choice-Filling Strategy', 'A strategic approach to ordering your DASA choices.', '♟️', 'main.dasa_strategic_approach'),
    ('nri', 'DASA 2025 Closing Ranks', 'Last year\'s closing ranks, institute by institute.', '📊', 'main.dasa2025_ranks'),
    ('nri', 'DASA 2025 vs 2026 Changes', 'What changed between the two cycles and why it matters.', '🔄', 'main.dasa_2025_vs_2026'),
    ('nri', 'Anna University (NRI)', 'NRI admission to Anna University and its colleges.', '🎓', 'main.annanri'),
    ('nri', 'CAET · IIT Delhi – Abu Dhabi', 'The CAET route to IIT Delhi Abu Dhabi: eligibility, dates and fees.', '🕌', 'main.gulf_caet_guide'),
    ('nri', 'Europe Admissions Atlas', 'Universities across Europe for Indian students: fees, eligibility, ROI and PR.', '🏰', 'main.europe_atlas'),
    ('nri', 'Asia Admissions Atlas', 'Universities across Asia for Indian and NRI students.', '🌏', 'main.asia_atlas'),
    ('nri', 'Australia & New Zealand Atlas', 'Universities in Australia and New Zealand, with costs and outcomes.', '🦘', 'main.anz_atlas'),
    # ---------------- State exams
    ('state', 'TNEA Analytics & Predictor', '419 Tamil Nadu colleges, the cut-off calculator, 2026 closing marks and a predictor.', '🛕', 'main.tnea_analytics'),
    ('state', 'TNEA 2026 Admissions', 'TNEA dates, process and counselling rounds.', '📋', 'main.tnea2026'),
    ('state', 'TNEA Colleges', 'Tamil Nadu engineering colleges with codes and details.', '🏫', 'main.tnea_colleges'),
    ('state', 'TNEA Cut-off Simulator', 'Work out your cut-off and where it places you.', '🧮', 'main.tnea_simulator'),
    ('state', 'Free TNEA Report', 'A free personalised TNEA report from your marks.', '🎁', 'main.free_report'),
    ('state', 'TNEA Expert', 'Expert TNEA counselling guidance for members.', '🎓', 'main.tnea_expert'),
    ('state', 'KEAM Analytics & Predictor', '142 Kerala colleges, the rank formula, CEE last ranks and a predictor.', '🌴', 'main.keam_analytics'),
    ('state', 'MHT CET Analytics & Predictor', 'CAP Round I cut-offs 2023 to 2026, a percentile-to-rank calculator and a predictor.', '🎯', 'main.mhtcet_analytics'),
    ('state', 'JAC Delhi Analytics & Predictor', 'DTU, NSUT, IIIT-Delhi, IGDTUW and DSEU closing ranks and a predictor.', '🏙️', 'main.jac_delhi_analytics'),
    ('state', 'IIITs', 'The IIITs: locations, branches and how to get in.', '🏛️', 'main.iiits'),
    # ---------------- Design, science and more
    ('others', 'UCEED 2027 Roadmap', 'Design entrance plan, a planner and the B.Des admission guide.', '✏️', 'main.uceed_2027_roadmap'),
    ('others', 'UCEED Mock Test Centre', 'Previous-year papers 2018–2026 and EduAakashaA mocks with reports.', '📝', 'pulse.mock_home'),
    ('others', 'NID (Design)', 'NID DAT: pattern, campuses, dates and preparation.', '🎨', 'main.nid'),
    ('others', 'NID Papers Analysed', 'Past NID DAT papers, question by question.', '🖌️', 'main.nid_papers'),
    ('others', 'EduPulse-NID Mock Test Centre', 'NID DAT mocks with a confidence check.', '🎨', 'nid_mock.home'),
    ('others', 'NIFT Papers Analysed', 'Past NIFT GAT and CAT papers, analysed.', '🧵', 'main.nift_exam'),
    ('others', 'EduPulse-NIFT Mock Test Centre', 'NIFT GAT mocks with a confidence check.', '👗', 'nift_mock.home'),
    ('others', 'IISER Aptitude Test (IAT)', 'IAT pattern, IISER campuses, dates and preparation.', '🔭', 'main.iat'),
    ('others', 'EduPulse-IAT Mock Test Centre', 'IAT timed mocks and solved papers 2021–2026.', '🧪', 'iat.home'),
    ('others', 'SAT Exam Guidelines', 'SAT dates, fees, ID rules, format and scoring.', '📗', 'main.sat_exam'),
    ('others', 'EduPulse-SAT Practice Centre', 'SAT practice with a confidence check on every answer.', '📚', 'sat_mock.home'),
    ('others', 'Professional Exams', 'CA, CS, CMA and other professional routes after Class 12.', '📒', 'main.professional_exam'),
    ('others', 'Exam Schedule 2026–27', '60+ entrance exams with dates and deadlines, each marked Confirmed, Tentative or Expected.', '📅', 'main.exam_schedule'),
    ('others', 'Videos Library', 'Short explainers on exams, counselling and colleges.', '🎬', 'main.videos_library'),
    ('others', 'Free Student Guides', 'Downloadable guides, including the Engineering College admission map.', '📥', 'guides.library'),
    ('others', 'EduPulse Free Mock Tests', 'Nine free 10-question samples across JEE, NEET, SAT, Olympiads and design.', '🆓', 'free_mock.home'),
    ('others', 'Career Path', 'Explore careers and the routes that lead to them.', '🛤️', 'main.career_path'),
]

ACCESS = {
    'free': {'label': 'Free', 'long': 'Free for everyone', 'icon': '🔓'},
    'account': {'label': 'Free account', 'long': 'Complimentary with a free account', 'icon': '🎁'},
    'premium': {'label': 'Premium', 'long': 'Premium members', 'icon': '👑'},
}

# Access per endpoint: anything not listed here is open to everyone.
_PREMIUM = {
    'main.josaa_2026_analytics', 'main.josaa_ea_members', 'main.jee_2027_roadmap', 'main.jee_syllabus_map', 'pulse_jee.home',
    'main.hybrid_courses', 'main.engineering_branch_selection_guide', 'main.why_cse', 'main.computer_science_stream',
    'main.engineering_insights', 'main.hostel_culture_analytics', 'main.best_location', 'main.choice_builder_pro',
    'bitsat_mock.home', 'main.members_report', 'main.neet_seats_2025', 'neet_mock.home', 'main.law_2027_roadmap',
    'main.ipm_2027_roadmap', 'main.arch_atlas', 'jeep2_mock.home', 'pulse_tn10.home', 'olympiad_mock.home',
    'main.stream_selection', 'planner.home', 'planner.self_assessment', 'main.dasa_2026_analytics',
    'main.dasa_prediction_report', 'main.gulf_caet_guide', 'main.europe_atlas', 'main.asia_atlas', 'main.anz_atlas', 'main.nit_atlas', 'main.iiit_atlas', 'main.nit_matrix',
    'main.tnea_expert', 'main.uceed_2027_roadmap', 'pulse.mock_home', 'nid_mock.home', 'nift_mock.home', 'iat.home',
    'sat_mock.home', 'main.barch_mentorship', 'main.organic_studio', 'main.physics_studio', 'main.physics11_studio', 'main.maths11_studio', 'main.chemistry11_studio', 'main.accountancy11_studio', 'main.science10_studio', 'main.maths10_studio', 'main.tnmaths10_studio', 'main.tnscience10_studio', 'main.tnphysics12_studio', 'main.tnchemistry12_studio', 'main.maths12_studio', 'main.jee_studio',
    'main.career_explorer', 'main.commerce_explorer', 'main.medicine_explorer', 'main.law_explorer', 'main.design_explorer',
}
_ACCOUNT = set()


def access_of(endpoint):
    if endpoint in _PREMIUM:
        return 'premium'
    if endpoint in _ACCOUNT:
        return 'account'
    return 'free'


def build(app, img_url=None):
    """Groups with their resolvable reports, for the template. img_url(key) gives a group picture URL or None."""
    have = {r.endpoint for r in app.url_map.iter_rules()}
    out = []
    for g in GROUPS:
        items = []
        for key, title, desc, icon, ep in R:
            if key != g['key'] or ep not in have:
                continue
            items.append({'title': title, 'desc': desc, 'icon': icon, 'url': url_for(ep), 'endpoint': ep, 'access': access_of(ep)})
        out.append(dict(g, items=items, img=img_url(g['key']) if img_url else None,
                        n_free=sum(i['access'] != 'premium' for i in items), n_premium=sum(i['access'] == 'premium' for i in items)))
    return out
