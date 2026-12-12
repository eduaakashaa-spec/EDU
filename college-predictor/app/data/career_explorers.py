"""The five Premium career explorers, as shown on the public promotion page /career-explorers (routes in app/routes/__init__.py)."""

EXPLORERS = [
    dict(slug='engineering', icon='🚀', title='Engineering Career Explorer', endpoint='main.career_explorer', who='Class 12 (PCM) and NRI families',
         blurb='Which engineering branch leads where: the careers behind each branch, the skills and projects that matter, how AI is changing the work, and the return on the fees.',
         covers=['Branches compared side by side', 'Careers and growth paths', 'Skills and starter projects', 'AI impact on each field',
                 'Pathways in India and abroad', 'Fit quiz and ROI view']),
    dict(slug='commerce', icon='💹', title='Commerce Career Explorer', endpoint='main.commerce_explorer', who='Class 11-12 commerce and NRI families',
         blurb='B.Com, CA, CS, CMA, ACCA, economics, BBA, IPM, finance, law, actuarial science and analytics: where each course leads and what it takes.',
         covers=['Twelve courses compared', 'Professional exams explained', 'Careers and pay', 'AI impact', 'Pathways after Class 12', 'Fit quiz and ROI view']),
    dict(slug='medicine', icon='🧬', title='Medicine Career Explorer', endpoint='main.medicine_explorer', who='Class 11-12 biology and NRI families',
         blurb='MBBS and eleven other health courses (BDS, AYUSH, nursing, pharmacy, physiotherapy, allied health, veterinary, biotech and more): what each costs, pays and leads to.',
         covers=['Twelve health courses compared', 'Costs and pay', 'Careers and specialisations', 'AI impact', 'Routes beyond MBBS', 'Fit quiz and ROI view']),
    dict(slug='law', icon='🧑‍⚖️', title='Law Career Explorer', endpoint='main.law_explorer', who='Class 11-12 of any stream and NRI families',
         blurb='Five-year and three-year LLB, judiciary, litigation, law firms, in-house counsel and study abroad: twelve routes, where each leads and what it pays.',
         covers=['Twelve law routes compared', 'CLAT, AILET and other entrances', 'Careers and pay', 'AI outlook for law', 'Study abroad options', 'Fit quiz and ROI view']),
    dict(slug='design', icon='📐', title='Architecture & Design Career Explorer', endpoint='main.design_explorer', who='Class 11-12 and NRI families',
         blurb='B.Arch, B.Planning, interiors, product, communication, UX, fashion, animation and fine arts: twelve courses, careers, pay and the AI outlook.',
         covers=['Twelve design courses compared', 'Entrances (NATA, JEE Paper 2, UCEED, NID, NIFT)', 'Careers and pay', 'AI outlook', 'Portfolio and projects', 'Fit quiz and ROI view']),
]
