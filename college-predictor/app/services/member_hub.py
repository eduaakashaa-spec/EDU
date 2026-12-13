"""Member Home registry: categories -> tiles.

To add a feature, append a tile dict to a category (or add a category). Fields:
  title, desc, icon (emoji), endpoint (+ optional anchor),
  access: 'free' (any member) | 'premium' | 'elite' (Elite Mentorship members) | 'soon' (placeholder, not clickable).
Tiles whose endpoint does not exist are skipped, so a removed page never breaks the hub.
"""
from datetime import date

from flask import url_for

CATEGORIES = [
    {'key': 'journey', 'title': 'My Journey', 'icon': '🧭', 'color': '#2563EB', 'tint': '#EAF1FF',
     'blurb': 'Your profile, sessions, documents and assessments.',
     'tiles': [
         {'title': 'EduPulse App', 'desc': 'Your actions, sessions, dates and practice in one mobile app for students, parents and mentors. Install it on your phone.', 'icon': '📱', 'endpoint': 'edupulse_app.home', 'access': 'free'},
         {'title': 'Profile & sessions', 'desc': 'Counselling sessions and notes from your mentor.', 'icon': '👤', 'endpoint': 'members.profile', 'access': 'free'},
         {'title': 'Document verification', 'desc': 'Upload and track the documents requested from you.', 'icon': '📎', 'endpoint': 'members.profile', 'anchor': 'documents', 'access': 'free'},
         {'title': 'My assessments', 'desc': 'Every assessment result, shared with your mentor.', 'icon': '📝', 'endpoint': 'members.profile', 'anchor': 'assessments', 'access': 'free'},
         {'title': 'Stream selection', 'desc': 'Find the stream that fits your strengths.', 'icon': '🎯', 'endpoint': 'main.stream_selection', 'access': 'premium'},
     ]},
    {'key': 'school', 'title': 'School (Class 7–12)', 'icon': '🎒', 'color': '#2563EB', 'tint': '#EAF1FF',
     'blurb': 'Tools for Class 7 to 12 by class and stream: practice, boards, Olympiads and mentoring.',
     'tiles': [
         {'title': 'EduPulse-Explorer (Grades 7 to 10)', 'desc': 'Discovery test, interest check, exam tasters, skill sets and a Daily 10 review that brings back what you missed.', 'icon': '🧭', 'endpoint': 'explorer.home', 'access': 'free'},
         {'title': 'FutureReady (Class 8–9)', 'desc': 'Mentorship for Class 8–9 students: assessments, engineering exploration, action plan and reports.', 'icon': '🚀', 'endpoint': 'futureready.index', 'access': 'free'},
         {'title': 'EduPulse-TN Class 10 Mock Test Centre', 'desc': 'Mathematics and Science mocks and unit tests for Tamil Nadu Class 10 (SSLC / Matriculation), with a confidence check and unit-wise reports.', 'icon': '📘', 'endpoint': 'pulse_tn10.home', 'access': 'premium'},
         {'title': 'Olympiad foundation mentorship', 'desc': 'Sixteen weekly sessions for Classes 8 to 10: maths and junior science habits, IOQM and NSEJS style practice, error log and parent briefing.', 'icon': '🧪', 'endpoint': 'mentorship.addons', 'anchor': 'olympiad-jr', 'access': 'free'},
         {'title': 'Class 12 PCM Analytics', 'desc': 'Your marks against 11 entrance routes, a test log and subject levels, a chapter priority map for all 37 PCM chapters and a week-by-week study plan you can tick off, saved to your account.', 'icon': '📈', 'endpoint': 'pcm12.dashboard', 'access': 'premium'},
         {'title': 'Class 12 PCB Analytics', 'desc': 'For Physics, Chemistry and Biology students: your marks against NEET and other entrance rules, a test log and subject levels, a chapter priority map for 37 chapters and a week-by-week study plan, saved to your account.', 'icon': '🧬', 'endpoint': 'pcb12.dashboard', 'access': 'premium'},
         {'title': 'Physics Studio', 'desc': 'CBSE Class 12 Physics, all 14 chapters: formulas, thumb rules, memory hooks, simulations and past papers.', 'icon': '⚡', 'endpoint': 'main.physics_studio', 'access': 'premium'},
         {'title': 'Physics Studio (Class 11)', 'desc': 'CBSE Class 11 Physics, all 14 chapters: formulas, thumb rules, memory hooks, simulations and exam weight for school and JEE Main.', 'icon': '🚀', 'endpoint': 'main.physics11_studio', 'access': 'premium'},
         {'title': 'Physics Studio (TN Class 12)', 'desc': 'Tamil Nadu Class 12 Physics (Samacheer Kalvi, Matriculation and State Board) for the +2 board exam, all 11 units from Electrostatics to Recent Developments in Physics: ideas with labelled diagrams, every derivation step by step, worked numericals, a formula sheet, practice labs that check your answers, 1, 2, 3 and 5 mark questions with model answers, and how each unit turns up in the 70-mark theory paper.', 'icon': '🧲', 'endpoint': 'main.tnphysics12_studio', 'access': 'premium'},
         {'title': 'Chemistry Studio (TN Class 12)', 'desc': 'Tamil Nadu Class 12 Chemistry (Samacheer Kalvi, Matriculation and State Board) for the +2 board exam, all 15 units from Metallurgy to Chemistry in Everyday Life: ideas with labelled diagrams and structures, every reaction and mechanism step by step, worked numericals, a formula and reaction sheet, practice labs that check your answers, 1, 2, 3 and 5 mark questions with model answers, and how each unit turns up in the 70-mark theory paper.', 'icon': '⚗️', 'endpoint': 'main.tnchemistry12_studio', 'access': 'premium'},
         {'title': 'Science Studio (Class 7)', 'desc': 'CBSE Class 7 Science, all twelve chapters of the NCERT textbook Curiosity: ideas in simple words with pictures, infographics, things to try on screen, a quiz that explains every answer, memory cards and a word list.', 'icon': '🔬', 'endpoint': 'main.science_studio', 'access': 'premium'},
         {'title': 'Science Studio (Class 10)', 'desc': 'CBSE Class 10 Science for the board exam, all 13 NCERT chapters from Chemical Reactions to Our Environment: ideas with diagrams, equations and facts to know cold, labs that check your answers, board-style practice questions with reasons, and exam weight.', 'icon': '🧫', 'endpoint': 'main.science10_studio', 'access': 'premium'},
         {'title': 'Maths Studio (Class 10)', 'desc': 'CBSE Class 10 Mathematics for the board exam, Standard and Basic, all 14 NCERT chapters from Real Numbers to Probability: worked examples step by step, formulas to know cold, practice labs that check your answers, board-style questions with the working, and each chapter in the last three CBSE sample papers.', 'icon': '📏', 'endpoint': 'main.maths10_studio', 'access': 'premium'},
         {'title': 'Maths Studio (TN Class 10)', 'desc': 'Tamil Nadu Class 10 Mathematics (Samacheer Kalvi, Matriculation and State Board) for the SSLC exam, all 8 units from Relations and Functions to Statistics and Probability: worked examples written the way the SSLC paper is marked, formulas to know cold, practice labs that check your answers, 1, 2 and 5 mark questions with model answers, and how each unit turns up in the 100-mark paper.', 'icon': '📐', 'endpoint': 'main.tnmaths10_studio', 'access': 'premium'},
         {'title': 'Science Studio (TN Class 10)', 'desc': 'Tamil Nadu Class 10 Science (Samacheer Kalvi, Matriculation and State Board) for the SSLC exam, all 23 units of Physics, Chemistry, Biology and Computer science, from Laws of Motion to Visual Communication: ideas with labelled diagrams, worked examples written the way the SSLC paper is marked, practice labs that check your answers, 1, 2, 4 and 7 mark questions with model answers, and how each unit turns up in the 75-mark theory paper.', 'icon': '🔬', 'endpoint': 'main.tnscience10_studio', 'access': 'premium'},
         {'title': 'Maths Studio (Class 7)', 'desc': 'CBSE Class 7 Mathematics, all fifteen chapters of the NCERT textbook Ganita Prakash (Parts 1 and 2): ideas in simple words with pictures and worked examples, infographics, things to try on screen, a quiz that explains every answer, memory cards and a word list.', 'icon': '🧮', 'endpoint': 'main.maths_studio', 'access': 'premium'},
         {'title': 'Maths Studio (Class 12)', 'desc': 'CBSE Class 12 Mathematics, all 13 chapters from Relations and Functions to Probability: formulas typeset as in the textbook, worked examples step by step, interactive labs, CBSE and JEE Main past papers, memory cards and exam strategy.', 'icon': '∫', 'endpoint': 'main.maths12_studio', 'access': 'premium'},
         {'title': 'Maths Studio (Class 11)', 'desc': 'CBSE Class 11 Mathematics, all 14 chapters from Sets to Probability: formulas typeset as in the textbook, worked examples step by step, interactive labs and exam weight for school and JEE Main.', 'icon': '📐', 'endpoint': 'main.maths11_studio', 'access': 'premium'},
         {'title': 'Chemistry Studio', 'desc': 'CBSE Class 12 Chemistry, all ten chapters: Solutions, Electrochemistry, Chemical Kinetics, d- and f-Block and Coordination Compounds here, and the five organic chapters in the Organic Chemistry Studio. Formulas, thumb rules, memory hooks, simulations and past papers.', 'icon': '🧪', 'endpoint': 'main.chemistry_studio', 'access': 'premium'},
         {'title': 'Chemistry Studio (Class 11)', 'desc': 'CBSE Class 11 Chemistry, all 9 chapters from the mole to hydrocarbons: key ideas, formulas, thumb rules, simulations and exam weight for school and JEE Main.', 'icon': '⚗️', 'endpoint': 'main.chemistry11_studio', 'access': 'premium'},
         {'title': 'Accountancy Studio (Class 11)', 'desc': 'CBSE Class 11 Accountancy, all 10 chapters from the basics to financial statements: rules and formats, worked entries, practice labs that check your answers, and exam weight.', 'icon': '📒', 'endpoint': 'main.accountancy11_studio', 'access': 'premium'},
         {'title': 'Organic Chemistry Studio', 'desc': 'The whole organic course for CBSE Class 11 and 12 and JEE, from GOC and Hydrocarbons to Biomolecules: a study guide with thumb rules, memory hooks and ten simulations, plus mechanism labs, reaction maps, wheels and a study roadmap.', 'icon': '⚗️', 'endpoint': 'main.organic_studio', 'access': 'premium'},
         {'title': 'JEE Main Studio', 'desc': 'Past JEE Main questions with the NTA answers, filed under every Class 11 and 12 Physics, Chemistry and Maths Studio chapter: try them chapter by chapter, check each answer and jump to the chapter to revise.', 'icon': '📝', 'endpoint': 'main.jee_studio', 'access': 'premium'},
         {'title': 'TN Board 12 syllabus vs JEE & NEET', 'desc': 'Tamil Nadu State (Matriculation) Board Class 11 and 12 PCM and PCB chapters mapped to JEE Main 2026 and NEET: percentage covered, gaps and extra topics, Tier 1 to 4 chapters, a 1 to 5 self-assessment with a study plan and a +2 and entrance exam calendar.', 'icon': '📘', 'endpoint': 'main.tn_board_analytics', 'access': 'free'},
         {'title': 'Olympiad senior mentorship', 'desc': 'Twenty weekly sessions for Classes 11 and 12: IOQM to INMO maths, NSE and INO physics, chemistry and biology, mocks and proof writing.', 'icon': '🏅', 'endpoint': 'mentorship.addons', 'anchor': 'olympiad-sr', 'access': 'free'},
         {'title': 'EduPulse-Olympiad Practice Centre', 'desc': 'Subject mocks for maths, physics, chemistry, biology and junior science, practice on official IOQM, PRMO, INBO and INJSO questions, and a Daily Review that brings back what you missed.', 'icon': '🏅', 'endpoint': 'olympiad_mock.home', 'access': 'premium'},
     ]},
    {'key': 'mentorship', 'title': 'Mentorship Portal', 'icon': '🎯', 'color': '#EA580C', 'tint': '#FFEBDD',
     'blurb': 'Sessions, weekly plan, KPIs, branch fit, college preferences and your progress report.',
     'tiles': [
         {'title': 'My Mentorship', 'desc': 'Your journey, weekly plan, KPIs, reviews and reports (students and parents).', 'icon': '🧑\u200d🏫', 'endpoint': 'mentorship.index', 'access': 'elite'},
         {'title': 'Add-on programmes', 'desc': 'Ready-made mentoring for UCEED, NID, NIFT, NEET, the Olympiads, IIT Delhi–Abu Dhabi, TNEA, state colleges, SRM, Amrita and VIT.', 'icon': '🧩', 'endpoint': 'mentorship.addons', 'access': 'free'},
         {'title': 'NIFT GAT and CAT mentorship', 'desc': 'Sixteen weekly sessions for B.Des, B.F.Tech, M.Des, M.F.M and M.F.Tech: GAT sections, creative ability, situation test, mocks and counselling.', 'icon': '🧵', 'endpoint': 'mentorship.addons', 'anchor': 'nift', 'access': 'free'},
         {'title': 'NEET (UG) mentorship', 'desc': 'Sixteen weekly sessions for MBBS, BDS and other NEET-based courses: Physics, Chemistry, Botany and Zoology, negative marking, mocks and counselling.', 'icon': '🩺', 'endpoint': 'mentorship.addons', 'anchor': 'neet', 'access': 'free'},
         {'title': 'B.Arch and B.Planning mentorship', 'desc': 'JEE Paper 2A and 2B, NATA and college routes: two tracks, weekly sessions, mocks and parent reports.', 'icon': '📐', 'endpoint': 'main.barch_mentorship', 'access': 'premium'},
         {'title': 'HR letters', 'desc': 'Issue offer letters, experience certificates and relieving letters on the EduAakashaA letterhead, with a numbered register and editable templates.', 'icon': '📄', 'endpoint': 'hr.home', 'access': 'premium', 'hr': True},
         {'title': 'Action tracker', 'desc': 'Meeting actions for every member: owner, due date, completion — share by email or WhatsApp.', 'icon': '📌', 'endpoint': 'mentorship.action_tracker', 'access': 'premium', 'staff': True},
         {'title': 'Mentor dashboard', 'desc': 'Assigned students, sessions, follow-ups and interventions.', 'icon': '📋', 'endpoint': 'mentorship.mentor_home', 'access': 'premium', 'staff': True},
     ]},
    {'key': 'intel', 'title': 'Admission Intelligence', 'icon': '📊', 'color': '#D97706', 'tint': '#FFF3DD',
     'blurb': 'Latest analytics and reports for the 2026–27 cycle.',
     'tiles': [
         {'title': 'JoSAA 2026 Seat Allotment and Analytics', 'desc': 'NIT+ seats and Round 1 to 5 opening and closing ranks for 138 institutes: seat supply, cut-off drift, explorer and rank finder.', 'icon': '🏛️', 'endpoint': 'main.josaa_2026_analytics', 'access': 'premium'},
         {'title': 'NIT Admissions Atlas', 'desc': 'All 31 NITs on a map of India: JoSAA 2026 closing ranks, a rank finder by category and home state, fees, hostel, NIRF, placements and DASA.', 'icon': '🧭', 'endpoint': 'main.nit_atlas', 'access': 'premium'},
         {'title': 'IIIT Admissions Atlas', 'desc': 'All 31 IIITs on a map of India with campus photos: JoSAA 2026 closing ranks and a rank finder, IIIT Hyderabad, Bangalore and Delhi own admissions, fees, hostel, NIRF, placements and DASA.', 'icon': '🛰️', 'endpoint': 'main.iiit_atlas', 'access': 'premium'},
         {'title': 'NIT Decision Matrix', 'desc': 'SWOT, Centres of Excellence and future jobs for all 31 NITs, a decision matrix on your own weights, a student-and-parent worksheet and a PDF report.', 'icon': '🎯', 'endpoint': 'main.nit_matrix', 'access': 'premium'},
         {'title': 'DASA 2026 Analytics', 'desc': 'Round-wise closing-rank analytics.', 'icon': '📈', 'endpoint': 'main.dasa_2026_analytics', 'access': 'premium'},
         {'title': 'DASA prediction report', 'desc': 'Personalised DASA / CIWG outlook.', 'icon': '🔮', 'endpoint': 'main.dasa_prediction_report', 'access': 'premium'},
         {'title': 'JoSAA EA members', 'desc': 'Members-only JoSAA insights.', 'icon': '🇮🇳', 'endpoint': 'main.josaa_ea_members', 'access': 'premium'},
         {'title': 'UCEED 2027 Roadmap', 'desc': 'Design-entrance plan, planner and B.Des admission guide.', 'icon': '✏️', 'endpoint': 'main.uceed_2027_roadmap', 'access': 'premium'},
         {'title': 'Architecture and design career explorer', 'desc': 'Twelve architecture and design courses compared: careers, pay, AI outlook, an ROI view and a fit quiz, for Class 11-12 and NRI families.', 'icon': '🎨', 'endpoint': 'main.design_explorer', 'access': 'free'},
         {'title': 'Law Entrance 2027 Roadmap', 'desc': 'CLAT, AILET and SLAT plan, planner and law-school guide.', 'icon': '⚖️', 'endpoint': 'main.law_2027_roadmap', 'access': 'premium'},
         {'title': 'Law career explorer', 'desc': 'Twelve law courses and routes compared: careers, pay, AI outlook, an ROI view and a fit quiz, for Class 11-12 and NRI families.', 'icon': '🧑‍⚖️', 'endpoint': 'main.law_explorer', 'access': 'free'},
         {'title': 'IPM 2027 Roadmap', 'desc': 'IIM five-year IPM: IPMAT, JIPMAT, planner and admission steps.', 'icon': '🏫', 'endpoint': 'main.ipm_2027_roadmap', 'access': 'premium'},
         {'title': 'JEE Main syllabus map & formulas', 'desc': 'Every chapter ranked by its 2026 questions, with the key formulas in one compact sheet.', 'icon': '∑', 'endpoint': 'main.jee_syllabus_map', 'access': 'premium'},
         {'title': 'JEE 2027 Roadmap', 'desc': 'The exam process, mapped step by step.', 'icon': '🗺️', 'endpoint': 'main.jee_2027_roadmap', 'access': 'premium'},
         {'title': 'TNEA expert', 'desc': 'Tamil Nadu engineering counselling guide.', 'icon': '🎓', 'endpoint': 'main.tnea_expert', 'access': 'premium'},
         {'title': 'NIRF management ranking analytics', 'desc': 'The top 100 NIRF management institutes: IIMs, IITs and private B-schools by parameter, heatmap, state view and compare, like the engineering ranking page.', 'icon': '💼', 'endpoint': 'main.nirf_management', 'access': 'free'},
         {'title': 'NIRF law ranking analytics', 'desc': 'The 40 NIRF-ranked law institutes: the National Law Universities and others by parameter, heatmap, state view and compare, like the engineering ranking page.', 'icon': '⚖️', 'endpoint': 'main.nirf_law', 'access': 'free'},
         {'title': 'NIRF architecture ranking analytics', 'desc': 'The 40 NIRF-ranked architecture and planning institutes: IITs, NITs and the dedicated schools by parameter, heatmap, state view and compare, like the engineering ranking page.', 'icon': '🏛️', 'endpoint': 'main.nirf_architecture', 'access': 'free'},
         {'title': 'MHT CET analytics & college predictor', 'desc': 'Maharashtra B.E./B.Tech: MHT CET 2027 and HSC dates, CAP rounds, eligibility, top 20 colleges with NIRF ranks, branch selection, a percentile-to-rank calculator, official CAP Round I cut-offs 2023 to 2026 and a college predictor.', 'icon': '🎯', 'endpoint': 'main.mhtcet_analytics', 'access': 'free'},
         {'title': 'KEAM analytics & college predictor', 'desc': 'Kerala B.Tech: KEAM 2027 and Plus Two dates, how the rank is made, eligibility and community categories, a Kerala colleges map, the top 20 colleges, branch selection, official CEE last ranks for 2025 and 2026 and a college predictor.', 'icon': '🌴', 'endpoint': 'main.keam_analytics', 'access': 'free'},
         {'title': 'TNEA analytics & college predictor', 'desc': 'Tamil Nadu B.E./B.Tech: TN +2 and TNEA 2027 dates, the cut-off formula, eligibility and communities, a Tamil Nadu colleges map, the top 20 colleges with NIRF, branch selection, official 2026 closing marks for all three rounds and a college predictor.', 'icon': '🛕', 'endpoint': 'main.tnea_analytics', 'access': 'free'},
         {'title': 'JAC Delhi analytics & college predictor', 'desc': 'Delhi B.Tech at DTU, NSUT, IIIT-Delhi, IGDTUW and DSEU: JEE Main and JAC Delhi 2027 dates, the 85% Delhi and 15% outside-Delhi split, eligibility, categories and fees, a Delhi campus map, the top 20 courses, branch selection, official closing ranks 2024 to 2026 and a college predictor.', 'icon': '🏛️', 'endpoint': 'main.jac_delhi_analytics', 'access': 'free'},
         {'title': 'Members report', 'desc': 'Reports prepared for members.', 'icon': '📑', 'endpoint': 'main.members_report', 'access': 'premium'},
     ]},
    {'key': 'edupulse', 'title': 'EduPulse AI Tools', 'icon': '🧠', 'color': '#EA580C', 'tint': '#FFEBDD',
     'blurb': 'Daily reinforcement, mock tests and previous-year papers with a confidence check on every answer.',
     'tiles': [
         {'title': 'Smart Study Planner', 'desc': 'A day-by-day plan for beginner, average or top-scorer level, linked to EduPulse practice, with reports and PDF templates.', 'icon': '🗓️', 'endpoint': 'planner.home', 'access': 'premium'},
         {'title': 'JEE self-assessment and gap map', 'desc': 'Rate 69 JEE topics from 0 to 4, see your gaps against the chapter Tiers of JEE Main 2026, why each one matters, and build your study plan from them.', 'icon': '🧭', 'endpoint': 'planner.self_assessment', 'access': 'premium'},
         {'title': 'Study planner mentor view', 'desc': 'Students\' plans, progress, streaks and EduPulse activity, with CSV export.', 'icon': '📊', 'endpoint': 'planner.mentor_home', 'access': 'premium', 'staff': True},
         {'title': 'EduPulse – Reinforcement', 'desc': 'Short daily practice from your mentor with a confidence check on every answer.', 'icon': '🔁', 'endpoint': 'reinforce.home', 'access': 'premium'},
         {'title': 'EduPulse-UCEED', 'desc': 'Chapter-wise MCQ practice with progress reports for you, your parent and mentor.', 'icon': '🎯', 'endpoint': 'pulse.home', 'access': 'premium'},
         {'title': 'UCEED Mock Test Centre', 'desc': 'Previous-year papers 2018–2026 and EduAakashaA mocks, timed or practice, with a confidence check and reports.', 'icon': '📝', 'endpoint': 'pulse.mock_home', 'access': 'premium'},
         {'title': 'EduPulse-IAT Mock Test Centre', 'desc': 'IISER Aptitude Test: timed mocks, practice sets and solved papers 2021–2026 with confidence reports.', 'icon': '🧪', 'endpoint': 'iat.home', 'access': 'premium'},
         {'title': 'EduPulse-BITSAT Mock Test Centre', 'desc': 'BITSAT previous-year papers as timed mocks (3 hours, +3 and −1), full 130-question mocks and subject sets with a confidence check and reports.', 'icon': '🧮', 'endpoint': 'bitsat_mock.home', 'access': 'premium'},
         {'title': 'EduPulse-JEE Paper 2 Mock Test Centre', 'desc': 'JEE Main Paper 2A (B.Arch) and 2B (B.Planning): NTA papers with the official key as timed mocks, section sets and a confidence report.', 'icon': '📐', 'endpoint': 'jeep2_mock.home', 'access': 'premium'},
         {'title': 'EduPulse-NID Mock Test Centre', 'desc': 'NID DAT: B.Des and M.Des mocks, NID\u2019s own sample papers with answers, section sets, studio tasks and confidence reports.', 'icon': '🎨', 'endpoint': 'nid_mock.home', 'access': 'premium'},
         {'title': 'EduPulse-NIFT Mock Test Centre', 'desc': 'NIFT GAT mocks for B.Des, B.F.Tech, M.Des, M.F.M and M.F.Tech, earlier-year questions, section sets, CAT studio tasks and a Daily Review that brings back what you missed.', 'icon': '🧵', 'endpoint': 'nift_mock.home', 'access': 'premium'},
         {'title': 'EduPulse-NEET Mock Test Centre', 'desc': 'NEET full and half mocks in the 4-mark, minus-1 pattern, questions from the 2018 to 2026 papers, subject sets and a Daily Review that brings back what you missed.', 'icon': '🩺', 'endpoint': 'neet_mock.home', 'access': 'premium'},
         {'title': 'EduPulse-SAT Practice Centre', 'desc': 'Full practice SAT (54 Reading and Writing, 44 Math, 134 minutes), half papers, sets for the eight content domains and a Daily Review. Original questions, new Math numbers every attempt.', 'icon': '📘', 'endpoint': 'sat_mock.home', 'access': 'premium'},
         {'title': 'EduPulse-JEE Mock Test Centre', 'desc': 'JEE Main mocks in the 2027 pattern with a confidence check, negative-marking tracker and reports.', 'icon': '🧮', 'endpoint': 'pulse_jee.home', 'access': 'premium'},
         {'title': 'Reinforcement mentor view', 'desc': 'Assign daily practice, see chapter-wise strengths and confidence patterns, approve next steps.', 'icon': '🧭', 'endpoint': 'reinforce.mentor_home', 'access': 'premium', 'staff': True},
         {'title': 'EduPulse mentor view', 'desc': 'Progress of students practising UCEED.', 'icon': '📈', 'endpoint': 'pulse.mentor_home', 'access': 'premium', 'staff': True},
     ]},
    {'key': 'medicine', 'title': 'Medicine', 'icon': '🩺', 'color': '#0F766E', 'tint': '#E0F5F1',
     'blurb': 'Entrance-exam guides for medical and health-science courses.',
     'tiles': [
         {'title': 'Medicine exams', 'desc': 'Every medicine entrance-exam guide in one place.', 'icon': '🩺', 'endpoint': 'main.medicine', 'access': 'free'},
         {'title': 'NEET 2027 guide', 'desc': 'What NTA has announced, pattern, eligibility, counselling and a preparation plan.', 'icon': '🧬', 'endpoint': 'main.neet_2027', 'access': 'free'},
         {'title': 'Medicine career explorer', 'desc': 'Twelve medicine and health courses compared: careers, pay, AI outlook, an ROI view and a fit quiz, for Class 11-12 and NRI families.', 'icon': '🩺', 'endpoint': 'main.medicine_explorer', 'access': 'free'},
         {'title': 'NEET papers analysed', 'desc': 'Past NEET papers analysed chapter by chapter: what is asked most and how marks split across Physics, Chemistry and Biology.', 'icon': '📑', 'endpoint': 'main.neet_exam', 'access': 'free'},
         {'title': 'NEET 2023-2025 trends', 'desc': 'Scores, cut-offs, MBBS seats by state, MCC allotment by round and closing ranks for three years, with an Excel download.', 'icon': '📈', 'endpoint': 'main.neet_trends', 'access': 'free'},
         {'title': 'NIRF medical ranking analytics', 'desc': 'The top 50 NIRF medical institutes: parameter scores, top 10, state view and compare, like the engineering ranking page.', 'icon': '🏥', 'endpoint': 'main.nirf_medical', 'access': 'free'},
         {'title': 'NIRF pharmacy ranking analytics', 'desc': 'The top 100 NIRF pharmacy institutes: heatmap, the seven NIPERs, parameter scores, state view and compare, like the engineering ranking page.', 'icon': '💊', 'endpoint': 'main.nirf_pharmacy', 'access': 'free'},
         {'title': 'NEET MBBS seat matrix analytics', 'desc': 'All MBBS colleges in the NMC matrix for 2025–26: seats by state and management, new colleges, seat cuts, growth and a college explorer.', 'icon': '📊', 'endpoint': 'main.neet_seats_2025', 'access': 'premium'},
     ]},
    {'key': 'gulf', 'title': 'Engineering in Gulf', 'icon': '🌴', 'color': '#0F766E', 'tint': '#E0F5F1', 'img': 'gulf.svg',
     'blurb': 'Routes, exams and guides for studying engineering in the Gulf.',
     'tiles': [
         {'title': 'CAET · IIT Delhi – Abu Dhabi guide', 'desc': 'Eligibility checker, deadlines, pattern, practice paper, fees, seats, cut-offs and checklist.', 'icon': '🏛️', 'endpoint': 'main.gulf_caet_guide', 'access': 'premium'},
         {'title': 'EduPulse-CAET Mock Test Centre', 'desc': 'CAET mocks for IIT Delhi – Abu Dhabi in the 2027 pattern: 60 questions, 3 hours, integer and one-decimal answers, a worked solution for every question and your marks against the qualifying bar.', 'icon': '🧮', 'endpoint': 'caet_mock.home', 'access': 'premium'},
         {'title': 'IIT Delhi – Abu Dhabi mentoring', 'desc': 'Ready-made add-on programme: route check, CAET preparation, documents and decision.', 'icon': '🧑‍🏫', 'endpoint': 'mentorship.addons', 'anchor': 'iitd-ad', 'access': 'free'},
         {'title': 'DASA 2026 Analytics', 'desc': 'Round-wise closing-rank analytics for the DASA / CIWG route.', 'icon': '📈', 'endpoint': 'main.dasa_2026_analytics', 'access': 'premium'},
         {'title': 'NITs for DASA and NRI families', 'desc': 'The NIT Admissions Atlas: all 31 NITs on a map of India with DASA 2026 CIWG and non-CIWG closing ranks, JoSAA 2026 ranks, fees, hostel, NIRF and placements, with an NRI checklist.', 'icon': '🧭', 'endpoint': 'main.nit_atlas', 'access': 'premium'},
         {'title': 'IIITs for DASA and NRI families', 'desc': 'The IIIT Admissions Atlas: the DASA 2026-27 seat matrix at 18 IIITs, CIWG and Non-CIWG closing ranks for 2025 and 2026, the DASA fee at each IIIT, and the IIIT Hyderabad SAT and IIIT Delhi international routes.', 'icon': '🛰️', 'endpoint': 'main.iiit_atlas', 'access': 'premium'},
         {'title': 'JEE Main 2027 registration guide', 'desc': 'Dates, documents, DigiLocker and Aadhaar, exam cities abroad, fees, 36 family questions and a checklist.', 'icon': '📝', 'endpoint': 'main.jee_registration', 'access': 'free'},
         {'title': 'JEE Paper 2: B.Arch and B.Planning guide', 'desc': 'Deadlines, pattern, syllabus, drawing kit, a quick interest check and 12 aptitude questions.', 'icon': '📐', 'endpoint': 'main.jee_paper2', 'access': 'free'},
         {'title': 'B.Planning Planner (Paper 2B)', 'desc': 'Priority map of every topic, a 20-question starter check, a goal-gap calculator and a 9-week plan.', 'icon': '🗺️', 'endpoint': 'main.bplanning_planner', 'access': 'free'},
         {'title': 'Top engineering colleges by city', 'desc': 'Best NIRF-ranked colleges in Mumbai, Pune, Chennai, Coimbatore, Trichy, Calicut, Delhi, Ahmedabad and other capitals: fee, eligibility, NRI quota.', 'icon': '🏙️', 'endpoint': 'main.engineering_cities', 'access': 'free'},
         {'title': 'Architecture and Planning colleges in India', 'desc': 'Colleges state by state, admission routes, eligibility, fees, placements, NRI quota, NIRF 2025 and JoSAA 2026 allotment.', 'icon': '🏛️', 'endpoint': 'main.architecture_planning', 'access': 'free'},
         {'title': 'Architecture and Planning analytics', 'desc': 'NIRF 2025 scores, JoSAA 2026 round-by-round ranks, DASA 2025 vs 2026 and a rank finder.', 'icon': '📊', 'endpoint': 'main.architecture_analytics', 'access': 'free'},
         {'title': 'Architecture and Planning Atlas 2027', 'desc': '22 B.Arch and B.Planning colleges on a map (India and the UAE): routes, closing ranks, placements and ROI, NRI fit, exams and deadlines, syllabus matrix, future skills.', 'icon': '🏛️', 'endpoint': 'main.arch_atlas', 'access': 'premium'},
         {'title': 'NRI admission guide', 'desc': 'DASA, CIWG and NRI routes.', 'icon': '🌍', 'endpoint': 'main.nri_guide', 'access': 'free'},
         {'title': 'Europe Admissions Atlas', 'desc': '18 universities in 11 countries on a map: fees in US$, tests, deadlines, scholarships, visas, work and PR, 2027 intake.', 'icon': '🇪🇺', 'endpoint': 'main.europe_atlas', 'access': 'premium'},
         {'title': 'Asia Admissions Atlas', 'desc': '14 universities in Singapore, Hong Kong, Japan, Korea, China, Malaysia and Taiwan on a map: fees in US$, tests, deadlines, visas, work and PR.', 'icon': '🌏', 'endpoint': 'main.asia_atlas', 'access': 'premium'},
         {'title': 'Australia and New Zealand Admissions Atlas', 'desc': '14 universities in Australia and New Zealand on a world map that zooms to each region: fees in US$, entry marks, deadlines, visas, work and PR.', 'icon': '🦘', 'endpoint': 'main.anz_atlas', 'access': 'premium'},
     ]},
    {'key': 'tools', 'title': 'Choice-Filling Tools', 'icon': '🛠️', 'color': '#059669', 'tint': '#E3F7EF',
     'blurb': 'Simulate and personalise your choice list.',
     'tiles': [
         {'title': 'Choice Builder Simulator', 'desc': 'Build and test your choice-filling order.', 'icon': '🧩', 'endpoint': 'main.choice_builder_pro', 'access': 'premium'},
     ]},
    {'key': 'insights', 'title': 'Engineering Insights', 'icon': '💡', 'color': '#7C3AED', 'tint': '#F0EAFE',
     'blurb': 'Branch, location and campus-life analytics.',
     'tiles': [
         {'title': 'Why CSE?', 'desc': 'Branch demand and outcomes.', 'icon': '💻', 'endpoint': 'main.why_cse', 'access': 'premium'},
         {'title': 'Computer science stream explained', 'desc': 'CSE, IT, AI and Data Science, Cyber, CSBS compared: subjects, projects, colleges with NIRF ranks, AI impact.', 'icon': '🖥️', 'endpoint': 'main.computer_science_stream', 'access': 'premium'},
         {'title': 'Hybrid engineering courses', 'desc': '18 hybrids such as CSE with AI, ECE with VLSI and EEE with EV against their parent branch: placements, fees, colleges, verdict and a trap checker.', 'icon': '🔀', 'endpoint': 'main.hybrid_courses', 'access': 'premium'},
         {'title': 'Best location', 'desc': 'Compare cities and campuses.', 'icon': '📍', 'endpoint': 'main.best_location', 'access': 'premium'},
         {'title': 'Engineering insights', 'desc': 'Data-backed college insights.', 'icon': '🔬', 'endpoint': 'main.engineering_insights', 'access': 'premium'},
         {'title': 'Hostel & culture', 'desc': 'Campus life analytics.', 'icon': '🏠', 'endpoint': 'main.hostel_culture_analytics', 'access': 'premium'},
         {'title': 'Branch selection guide', 'desc': 'Choose the right branch.', 'icon': '🧠', 'endpoint': 'main.engineering_branch_selection_guide', 'access': 'premium'},
     ]},
    {'key': 'free', 'title': 'Free Resources', 'icon': '🎁', 'color': '#0891B2', 'tint': '#E0F5FA',
     'blurb': 'Open to every member.',
     'tiles': [
         {'title': 'Reports Library', 'desc': 'Every report, predictor and mock-test centre on one page, grouped by field, with what is free and what Premium unlocks.', 'icon': '📚', 'endpoint': 'main.reports_library', 'access': 'free'},
         {'title': 'IISER Aptitude Test (IAT) guide', 'desc': 'Pattern, dates, eligibility, the seven IISERs and five other institutes, syllabus, past papers and a mentored plan.', 'icon': '🔬', 'endpoint': 'main.iat', 'access': 'free'},
         {'title': 'BITSAT guide', 'desc': 'BITS Pilani, Goa and Hyderabad: pattern, dates, eligibility, fees, syllabus, preparation plan and the mock tests.', 'icon': '🎓', 'endpoint': 'main.bitsat', 'access': 'free'},
         {'title': 'NID past papers analysed', 'desc': 'What the NID papers asked from 2015 to 2025: format by year, topic mix, drawing themes, six free practice questions.', 'icon': '📊', 'endpoint': 'main.nid_papers', 'access': 'free'},
         {'title': 'Free student guides', 'desc': 'Download guides by email.', 'icon': '📥', 'endpoint': 'guides.library', 'access': 'free'},
         {'title': 'Exam schedule', 'desc': 'Key exam and counselling dates.', 'icon': '🗓️', 'endpoint': 'main.exam_schedule', 'access': 'free'},
         {'title': 'NRI admission guide', 'desc': 'DASA, CIWG and NRI routes.', 'icon': '🌍', 'endpoint': 'main.nri_guide', 'access': 'free'},
     ]},
    {'key': 'support', 'title': 'Support & Membership', 'icon': '🤝', 'color': '#DB2777', 'tint': '#FDE8F2',
     'blurb': 'Talk to us or manage your plan.',
     'tiles': [
         {'title': 'Portal guide', 'desc': 'Step-by-step instructions for members, parents, mentors and admins.', 'icon': '📖', 'endpoint': 'portal_guide.index', 'access': 'free'},
         {'title': 'Contact the team', 'desc': 'info@eduaakashaa.com · +91-80157 22706', 'icon': '✉️', 'endpoint': 'main.contact_alias', 'access': 'free'},
         {'title': 'Membership plans', 'desc': 'Upgrade or renew your access.', 'icon': '★', 'endpoint': 'main.members_registration', 'access': 'free'},
         {'title': 'More tools coming soon', 'desc': 'New member features land here.', 'icon': '✨', 'endpoint': None, 'access': 'soon'},
     ]},
]


# ---- regroup: fewer, clearer categories. The tile definitions above stay as written; this assigns each to its final category, merges the small groups and drops duplicates. ----
_EXTRA = {
    'roadmaps': {'key': 'roadmaps', 'title': 'Exam Roadmaps & Guides', 'icon': '🗺️', 'color': '#D97706', 'tint': '#FFF3DD',
                 'blurb': 'Roadmaps, registration guides and exam schedules for JEE, UCEED, law, IPM, IAT, NID and TNEA.'},
    'staff': {'key': 'staff', 'title': 'Mentor & Staff Tools', 'icon': '🧑‍💼', 'color': '#475569', 'tint': '#EEF0F4',
              'blurb': 'Mentor dashboards, planners, trackers and HR letters (shown to staff only).'},
}
_MOVE = {
    'roadmaps': ['UCEED 2027 Roadmap', 'Law Entrance 2027 Roadmap', 'IPM 2027 Roadmap', 'JEE 2027 Roadmap', 'JEE Main syllabus map & formulas', 'TNEA expert', 'BITSAT guide',
                 'JEE Main 2027 registration guide', 'JEE Paper 2: B.Arch and B.Planning guide', 'IISER Aptitude Test (IAT) guide', 'NID past papers analysed', 'Exam schedule'],
    'staff': ['HR letters', 'Action tracker', 'Mentor dashboard', 'Study planner mentor view', 'Reinforcement mentor view', 'EduPulse mentor view'],
    'intel': ['Architecture and Planning colleges in India', 'Architecture and Planning analytics'],
    'insights': ['Choice Builder Simulator'],
    'free': ['Portal guide', 'Contact the team', 'Membership plans', 'Free student guides'],
}
_RENAME = {'edupulse': ('EduPulse Practice & Mock Tests', 'Daily practice, planner and mock test centres with a confidence check on every answer.'),
           'insights': ('Engineering Insights & Choice Tools', 'Branch, location and campus-life analytics, plus the choice-filling simulator.'),
           'gulf': ('Gulf & NRI Routes', 'DASA, CAET, NRI quota, city-wise college guides and the Europe atlas for studying in India, the Gulf or Europe.'),
           'free': ('Free Resources & Help', 'Open to every member: guides, the portal guide, contact and membership plans.')}
_ORDER = ['journey', 'school', 'edupulse', 'intel', 'roadmaps', 'medicine', 'gulf', 'insights', 'mentorship', 'staff', 'free']


def _regroup(cats):
    where = {t: k for k, titles in _MOVE.items() for t in titles}
    base = {c['key']: dict(c, tiles=[]) for c in cats}
    base.update({k: dict(v, tiles=[]) for k, v in _EXTRA.items()})
    seen = set()
    for c in cats:
        for t in c['tiles']:
            if t['access'] == 'soon' or t['title'] in seen:         # the "coming soon" placeholder and repeated tiles go
                continue
            seen.add(t['title'])
            base[where.get(t['title'], c['key'])]['tiles'].append(t)
    for k, (title, blurb) in _RENAME.items():
        base[k]['title'], base[k]['blurb'] = title, blurb
    return [base[k] for k in _ORDER if base[k]['tiles']]


CATEGORIES = _regroup(CATEGORIES)


# ---- presentation metadata for the dashboard (icons, labels, "New" window). Not business logic: access rules stay in each tile's `access`. ----
CATEGORY_ICON = {'roadmaps': 'map', 'staff': 'dashboard', 'school': 'book', 'journey': 'route', 'mentorship': 'users', 'intel': 'bar', 'edupulse': 'target', 'medicine': 'life-buoy', 'gulf': 'globe', 'tools': 'sliders', 'insights': 'bulb', 'free': 'download', 'support': 'life-buoy'}
TILE_ICON = {
    'EduPulse App': 'target', 'Profile & sessions': 'user', 'Document verification': 'file-check', 'My assessments': 'clipboard', 'Stream selection': 'compass',
    'My Mentorship': 'cap', 'Add-on programmes': 'puzzle', 'FutureReady (Class 8–9)': 'compass', 'Action tracker': 'check-square', 'Mentor dashboard': 'dashboard',
    'DASA 2026 Analytics': 'bar', 'NEET MBBS seat matrix analytics': 'bar', 'JoSAA 2026 Seat Allotment and Analytics': 'bar', 'DASA prediction report': 'trend', 'JoSAA EA members': 'users', 'EduPulse-UCEED': 'target', 'EduPulse mentor view': 'dashboard', 'EduPulse – Reinforcement': 'target', 'Reinforcement mentor view': 'dashboard', 'Smart Study Planner': 'calendar', 'Study planner mentor view': 'dashboard',
    'EduPulse-JEE Mock Test Centre': 'calculator', 'EduPulse-BITSAT Mock Test Centre': 'calculator', 'EduPulse-JEE Paper 2 Mock Test Centre': 'calculator', 'JEE Main 2027 registration guide': 'clipboard', 'JEE Paper 2: B.Arch and B.Planning guide': 'compass', 'Architecture and Planning colleges in India': 'map', 'Top engineering colleges by city': 'building', 'Architecture and Planning analytics': 'bar', 'B.Arch and B.Planning mentorship': 'compass', 'IISER Aptitude Test (IAT) guide': 'bulb', 'EduPulse-TN Class 10 Mock Test Centre': 'book', 'UCEED Mock Test Centre': 'clipboard', 'EduPulse-IAT Mock Test Centre': 'calculator', 'EduPulse-NID Mock Test Centre': 'clipboard', 'EduPulse-NIFT Mock Test Centre': 'clipboard', 'EduPulse-Explorer (Grades 7 to 10)': 'target', 'NID past papers analysed': 'bar', 'UCEED 2027 Roadmap': 'map', 'Law Entrance 2027 Roadmap': 'scale', 'IPM 2027 Roadmap': 'briefcase', 'JEE 2027 Roadmap': 'map', 'JEE Main syllabus map & formulas': 'calculator', 'TNEA expert': 'book', 'Members report': 'file-text',
    'IIT Delhi – Abu Dhabi mentoring': 'cap', 'EduPulse-NEET Mock Test Centre': 'calculator', 'EduPulse-SAT Practice Centre': 'calculator', 'EduPulse-Olympiad Practice Centre': 'calculator', 'Class 12 PCM Analytics': 'bar', 'Class 12 PCB Analytics': 'bar', 'Olympiad foundation mentorship': 'cap', 'Olympiad senior mentorship': 'cap', 'NIFT GAT and CAT mentorship': 'cap', 'NEET (UG) mentorship': 'cap', 'NRI admission guide': 'globe', 'Choice Builder Simulator': 'sliders',
    'Why CSE?': 'code', 'Best location': 'pin', 'Engineering insights': 'bulb', 'Hostel & culture': 'home', 'Branch selection guide': 'branch',
    'Free student guides': 'download', 'NEET 2027 guide': 'book', 'Medicine exams': 'life-buoy', 'Exam schedule': 'calendar', 'Contact the team': 'mail', 'Membership plans': 'star', 'Portal guide': 'book', 'More tools coming soon': 'sparkle',
}
# tiles added recently show a "New" label for 30 days after this date (real dates, no fabricated badges)
NEW_SINCE = {'EduPulse App': date(2026, 11, 19), 'Class 12 PCB Analytics': date(2026, 11, 5), 'Class 12 PCM Analytics': date(2026, 11, 5), 'EduPulse-Olympiad Practice Centre': date(2026, 11, 5), 'Olympiad foundation mentorship': date(2026, 11, 5), 'Olympiad senior mentorship': date(2026, 11, 5), 'EduPulse-SAT Practice Centre': date(2026, 11, 5), 'JoSAA 2026 Seat Allotment and Analytics': date(2026, 11, 3), 'NIFT GAT and CAT mentorship': date(2026, 11, 3), 'NEET (UG) mentorship': date(2026, 11, 4), 'NEET MBBS seat matrix analytics': date(2026, 11, 4), 'IPM 2027 Roadmap': date(2026, 10, 18), 'Add-on programmes': date(2026, 10, 19), 'Action tracker': date(2026, 10, 20),
             'IIT Delhi – Abu Dhabi mentoring': date(2026, 10, 21), 'FutureReady (Class 8–9)': date(2026, 10, 23), 'UCEED Mock Test Centre': date(2026, 10, 24), 'EduPulse-JEE Mock Test Centre': date(2026, 10, 25), 'EduPulse – Reinforcement': date(2026, 10, 25)}
NEW_DAYS = 30


def _norm(x):
    return x.replace('–', '-').replace('—', '-').replace('�', '-')


_ICON_N = {_norm(k): v for k, v in TILE_ICON.items()}
_NEW_N = {_norm(k): v for k, v in NEW_SINCE.items()}


def slugify(title):
    import re
    return re.sub(r'[^a-z0-9]+', '-', _norm(title).lower()).strip('-')


_TILE_ART = set()
try:
    import os as _os
    _TILE_ART = {f[:-4] for f in _os.listdir(_os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), 'static', 'img', 'tiles')) if f.endswith('.svg')}
except OSError:
    pass


def _decorate(t, today=None):
    """Icon, type tag, action label and New flag for one resolved tile."""
    today = today or date.today()
    title = t['title']
    low = title.lower()
    key = _norm(title)
    if not t.get('banner') and slugify(title) in _TILE_ART:          # banner picture: static/img/tiles/<slug>.svg (made by tools/make_tile_banners.py, or replaced by hand)
        t['banner'] = 'tiles/%s.svg' % slugify(title)
    t['ic'] = _ICON_N.get(key) or ('cap' if 'mentoring' in low else ('book' if 'guide' in low else 'grid'))
    if 'CAET' in title:
        t['ic'] = 'building'
    t['tag'] = 'roadmap' if 'roadmap' in low else ('report' if ('report' in low or 'assessment' in low) else '')
    if t['access'] == 'soon':
        t['action'] = 'Coming soon'
    elif t.get('locked'):
        t['action'] = 'Elite Mentorship members' if t['access'] == 'elite' else 'Unlock with membership'
    elif t['tag'] == 'roadmap':
        t['action'] = 'View roadmap'
    elif t['tag'] == 'report':
        t['action'] = 'View report'
    elif 'guide' in low:
        t['action'] = 'Open guide'
    elif t.get('staff') or 'mentor' in low or 'sessions' in low or 'action tracker' in low or 'add-on' in low:
        t['action'] = 'Open workspace'
    else:
        t['action'] = 'Open tool'
    since = _NEW_N.get(key)
    t['new'] = bool(since and 0 <= (today - since).days <= NEW_DAYS)
    return t


def build(user, today=None, favourites=()):
    from app.services import tool_access
    """Resolve URLs and lock state for this user; returns categories with resolved tiles."""
    out = []
    for cat in CATEGORIES:
        tiles = []
        for t in cat['tiles']:
            t = dict(t)
            if t.get('hr') and not user.is_hr:
                continue
            if t.get('staff') and (not user.is_staff or tool_access.mode_for(user, slugify(t['title'])) == 'deny'):
                continue
            if t['access'] == 'soon':
                t['url'], t['locked'] = None, False
            else:
                try:
                    url = url_for(t['endpoint'])
                except Exception:       # endpoint removed/renamed: skip the tile, keep the hub alive
                    continue
                if t.get('anchor'):
                    url += '#' + t['anchor']
                t['url'] = url
                t['locked'] = False if t.get('hr') else not tool_access.can_open(user, t)
            t['key'] = slugify(t['title'])
            t['can_fav'] = bool(t['url']) and not t['locked']                 # only tools the member can open can be starred
            t['fav'] = t['can_fav'] and t['key'] in favourites
            tiles.append(_decorate(t, today))
        if tiles:
            out.append({**cat, 'ic': CATEGORY_ICON.get(cat['key'], 'grid'), 'tiles': tiles,
                        'open': sum(1 for t in tiles if t['url'] and not t['locked'])})
    return out
