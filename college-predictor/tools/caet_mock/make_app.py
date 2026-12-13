"""Builds app/data/caet_mock/app.html from the JEE Main mock app (same engine) with the CAET pattern. Usage: python3 make_app.py <jee app.html> <out>"""
import sys
src, out = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()
n_done = 0
def R(old, new, count=1):
    global s, n_done
    c = s.count(old)
    assert c == count, (c, old[:90])
    s = s.replace(old, new)
    n_done += 1

# ---- head ----
R('''  EduAakashaa JEE Main Mock Test Centre (members)
  Served by the portal at /edupulse-jee/mock/app with its data under /edupulse-jee/mock/data/.''',
  '''  EduAakashaa CAET Mock Test Centre (members): the JEE Main mock engine with the CAET 2027 pattern of IIT Delhi – Abu Dhabi.
  Served by the portal at /caet-mock/app with its data under /caet-mock/data/. Built by tools/caet_mock/make_app.py from app/data/jee_mock/app.html.''')
R('<title>JEE Main Mock Test Centre</title>', '<title>CAET Mock Test Centre</title>\n<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css">\n<script src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js"></script>')
R('/* JEE additions: negative-marking tracker, pending papers, subject tabs */',
  '/* CAET: paragraph box for Section 3, qualifying badges */\n.para{background:var(--sunk);border-left:3px solid var(--navy);border-radius:var(--r);padding:12px 14px;margin:0 0 12px;max-width:72ch}.para b{color:var(--navy-ink)}\n.qual{display:inline-block;font:600 12px var(--f-mono);padding:3px 9px;border-radius:999px;margin-top:8px}.qual.y{background:var(--ok-soft);color:var(--ok)}.qual.n{background:var(--bad-soft);color:var(--bad)}\n.katex{font-size:1.05em}\n/* JEE additions: negative-marking tracker, pending papers, subject tabs */')

# ---- constants ----
R('''/* EduAakashaa JEE Main mock test centre. Same engine as the UCEED centre: timed mock and practice modes, confidence rating on every answer,
   negative-marking tracker and a report per attempt. Marking: +4 correct, -1 wrong, 0 blank, in both MCQ and numerical sections (JEE Main 2027). */''',
  '''/* EduAakashaa CAET mock test centre (IIT Delhi – Abu Dhabi). Same engine as the JEE Main and UCEED centres: timed mock and practice modes,
   confidence rating (Guess, Low, Medium, High) on every answer, negative-marking tracker and a report per attempt.
   CAET 2027 marking, per subject: Section 1 (8 MCQ) +4 / -1 / 0; Section 2 (6 integer answers 0-9) +4 / 0 / 0;
   Section 3 (3 paragraphs, each one MCQ and one answer to one decimal place) +4 / 0 / 0. The saved result is marked again on the server. */''')
R("const KEY='ea-jee-mock-v1'", "const KEY='ea-caet-mock-v1'")
R("const SUBJ={MATH:'Mathematics',PHY:'Physics',CHEM:'Chemistry'};", "const SUBJ={PHY:'Physics',CHE:'Chemistry',MAT:'Mathematics'};")
R("const SUBJ_SHORT={MATH:'Maths',PHY:'Physics',CHEM:'Chemistry'};", "const SUBJ_SHORT={PHY:'Physics',CHE:'Chemistry',MAT:'Maths'};")
i = s.index('const CATS={'); j = s.index('};', i) + 2
s = s[:i] + "const CATS={}; // chapter names come with each paper (cats)" + s[j:]
R("const BREAK_EVEN=20; // +4 / -1: an attempt pays off only if it is right more than 1 time in 5",
  "const BREAK_EVEN=20; // Section 1, +4 / -1: an attempt pays off only if it is right more than 1 time in 5\nconst QUAL_SUBJ=8,QUAL_TOTAL=84; // CAET qualifying marks are at most 10% of 80 per subject and 35% of 240 overall")
R("const esc=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]));",
  "const esc=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]));\n/* text with $...$ maths, rendered by KaTeX (escaped text otherwise) */\nconst mx=s=>String(s==null?'':s).split(/(\\$[^$]+\\$)/).map(p=>(p.length>2&&p[0]==='$'&&p.endsWith('$'))?(window.katex?katex.renderToString(p.slice(1,-1),{throwOnError:false}):esc(p.slice(1,-1))):esc(p)).join('');")

# ---- answers: a valid CAET entry only (one digit; or one digit, a point and one digit) ----
R("    const v=parseFloat(String(a).replace('−','-'));\n    if(isNaN(v)) return {st:'wrong',m:s.wrong};",
  "    if(!(q.fmt==='int'?/^\\d$/:/^\\d(\\.\\d)?$/).test(String(a))) return {st:'blank',m:0};\n    const v=parseFloat(String(a));")

# ---- footer, mast ----
R('<span class="tag">JEE Main mock tests · Members</span>', '<span class="tag">CAET mock tests · Members</span>')
i = s.index('function footer(){'); j = s.index('\n}\n', i) + 3
s = s[:i] + '''function footer(){
  return `<footer class="wrap foot"><div><p>The EduAakashaa CAET mocks are original questions written for practice in the CAET 2027 pattern of IIT Delhi – Abu Dhabi: 20 questions each in Physics, Chemistry and Mathematics. In each subject, Section 1 has 8 multiple-choice questions marked +4 and −1; Section 2 has 6 questions with a single-digit answer; Section 3 has 3 paragraphs, each with one multiple-choice question and one answer to one decimal place. Sections 2 and 3 have no minus marks. Every answer is computed, not guessed.</p><p>These are not official papers. Official past papers and answer keys are on the IIT Delhi – Abu Dhabi website (iitdabudhabi.ac.ae/caet-materials). EduAakashaa is not affiliated with IIT Delhi or IIT Delhi – Abu Dhabi. Mock scores are practice guidance only and do not predict your CAET result.</p></div><div><p>EduAakashaa, Coimbatore</p><p class="contact">+91 80157 22706<br>info@eduaakashaa.com<br>www.eduaakashaa.com</p></div></footer>`;
}
''' + s[j:]

# ---- paper card ----
R("const chips=['MATH','PHY','CHEM'].map(k=>`<span class=\"chip mcq\">${SUBJ_SHORT[k]} · ${o.numnote||'20 + 5'}</span>`).join('');",
  "const chips=(o.subject?[o.subject]:['Physics','Chemistry','Maths']).map(k=>`<span class=\"chip mcq\">${k} · 8 + 6 + 6</span>`).join('');")
R('''<span class="chip">+4 / −1</span></div>''', '''<span class="chip">−1 in Section 1 only</span></div>''')

R("${o.kind==='mock'?'<span class=\"chip new\">Original · 2027 pattern</span>':", "${o.kind!=='pyq'?'<span class=\"chip new\">Original · 2027 pattern</span>':")
# ---- home ----
i = s.index('  app.innerHTML=mast()+`<main class="wrap">\n  <section class="hero">'); j = s.index('</main>`+footer();', i)
s = s[:i] + '''  const full=(S.papers||[]).filter(o=>o.kind==='full'),parts=(S.papers||[]).filter(o=>o.kind==='section');
  app.innerHTML=mast()+`<main class="wrap">
  <section class="hero"><div><div class="eyebrow">CAET · IIT Delhi – Abu Dhabi · 2027 pattern</div><h1>Practise CAET <em>and know what each mark cost.</em></h1><p>Three-hour papers with 60 questions: Physics, Chemistry and Mathematics, 20 each, set in the three CAET sections. Only Section 1 has minus marks, so the report shows where a guess paid and where it cost you, along with your confidence and weak chapters.</p></div>
  <div class="member"><label for="mname">Your name</label><input id="mname" autocomplete="name" placeholder="e.g. Aisha Rahman" value="${esc(S.name)}"><small>Shown on your score card.</small></div></section>
  ${resume}
  <div class="modes"><div><h3>Timed mock</h3><p>Exam conditions: 3 hours for the full paper or 1 hour for one subject. Answers stay hidden until you submit. Move between subjects freely.</p></div><div><h3>Practice</h3><p>No clock. Check each answer as you go and read the working straight away.</p></div><div><h3>Review</h3><p>Rate your confidence on every answer: Guess, Low, Medium or High. The report shows marks lost in Section 1, avoidable losses on guesses and answers you were sure of but got wrong.</p></div></div>
  <div class="secthead"><h2>Full CAET mocks</h2><span>60 questions · 3 hours · 240 marks</span></div>
  <div class="years">${full.map(paperCard).join('')}</div>
  <div class="secthead"><h2>One subject at a time</h2><span>20 questions · 1 hour · 80 marks</span></div>
  <div class="years">${parts.map(paperCard).join('')}</div>
  <div class="secthead"><h2>How CAET marking works</h2><span>+4 for right · −1 only in Section 1 · 0 for blank</span></div>
  <div class="pattern"><div class="insights" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">
   <div><b>Section 1: guess only after ruling out options</b><p>A wrong answer loses 1 mark, so an answer adds marks on average only if it is right more than 20% of the time. Remove one option and a guess is worth about +0.67; remove two and it is worth +1.5.</p></div>
   <div><b>Sections 2 and 3: always give an answer</b><p>There are no minus marks for the single-digit answers or the paragraph questions, so a blank can only cost you. Write your best answer even when you are unsure.</p></div>
   <div><b>Decimal answers: one decimal place</b><p>Section 3 numerical answers run from 0.0 to 9.9. Truncate or round to one decimal place, as the paper allows: both give the key in these mocks.</p></div>
   <div><b>The qualifying marks</b><p>To be ranked you need at least the qualifying mark in each subject and in total. It is set after each session and is never more than 8 of 80 per subject or 84 of 240 overall.</p></div>
  </div></div>''' + s[j:]

# ---- test screen ----
R("<small>${esc(S.name||'Member')} · Paper 1 · ${o.n} questions</small>", "<small>${esc(S.name||'Member')} · CAET · ${o.n} questions</small>")
R("const markLabel=s=>`+${s.right} · −${Math.abs(s.wrong)}`;", "const markLabel=s=>s.wrong?`+${s.right} · −${Math.abs(s.wrong)}`:`+${s.right} · no minus marks`;")
R("const secName=s=>`${SUBJ_SHORT[s.subj]} · ${s.type==='MCQ'?'Section A (MCQ)':(s.choose?`Section B (numerical, any ${s.choose} of ${s.hi-s.lo+1})`:'Section B (numerical)')}`;",
  "const secName=s=>`${SUBJ_SHORT[s.subj]} · ${s.type==='MCQ'?'Section 1 (MCQ)':s.type==='INT'?'Section 2 (answer 0 to 9)':'Section 3 (paragraphs)'}`;")
R('''    input=`<div class="lab">Type your answer or use the keypad. Numbers only (a whole number is expected).</div><div class="natrow"><input id="natin" inputmode="decimal" autocomplete="off" aria-label="Your numerical answer" value="${esc(val||'')}" ${checked?'disabled':''}>
    <div class="pad" ${checked?'hidden':''}>${['7','8','9','⌫','4','5','6','−','1','2','3','.'].map(k=>`<button data-act="key" data-k="${k}">${k}</button>`).join('')}''',
  '''    const dec=q.fmt==='dec';
    input=`<div class="lab">${dec?'Type your answer or use the keypad: one digit, a point and one digit, from 0.0 to 9.9.':'Type your answer or use the keypad: a single digit from 0 to 9.'}</div><div class="natrow"><input id="natin" inputmode="${dec?'decimal':'numeric'}" maxlength="${dec?3:1}" autocomplete="off" aria-label="Your numerical answer" value="${esc(val||'')}" ${checked?'disabled':''}>
    <div class="pad" ${checked?'hidden':''}>${['7','8','9','⌫','4','5','6',dec?'.':'','1','2','3',''].map(k=>k?`<button data-act="key" data-k="${k}">${k}</button>`:'<span></span>').join('')}''')
R("return `<button class=\"${cls}\" role=\"radio\" aria-checked=\"${!!on}\" data-act=\"opt\" data-c=\"${c}\" ${checked?'disabled':''}><span class=\"box\"></span>${labOf(c)}</button>`;",
  "return `<button class=\"${cls}\" role=\"radio\" aria-checked=\"${!!on}\" data-act=\"opt\" data-c=\"${c}\" ${checked?'disabled':''}><span class=\"box\"></span>${labOf(c)}</button>`;")
R("  const warn=(!practice&&q.t==='NAT')?`<p class=\"negnote\">A wrong numerical answer loses 1 mark. Leave it blank if you are not sure.${sec.choose?` Attempt any ${sec.choose} of these ${sec.hi-sec.lo+1}: only the first ${sec.choose} you answer are marked.`:''}</p>`:'';",
  "  const warn=practice?'':(sec.wrong?'<p class=\"negnote\">A wrong answer in Section 1 loses 1 mark. Answer when you can rule out at least one option.</p>':'<p class=\"negnote\">No minus marks in this section, so give your best answer rather than leave it blank.</p>');")
R("  if(ni) ni.addEventListener('input',e=>{const v=e.target.value.replace(/[^0-9.\\-−]/g,'');if(v!==e.target.value)e.target.value=v;setAns(v);syncConf(v);});",
  "  if(ni) ni.addEventListener('input',e=>{const v=cleanNum(q,e.target.value);if(v!==e.target.value)e.target.value=v;setAns(v);syncConf(v);});")
R("function syncConf(v){", "/* keep a typed answer to the CAET form: one digit (Section 2) or d.d (Section 3) */\nfunction cleanNum(q,v){v=String(v).replace(/[^0-9.]/g,'');if(q.fmt!=='dec')return v.slice(0,1);const m=/^(\\d)?(\\.)?(\\d)?/.exec(v);return m[1]?(m[1]+(m[2]?'.'+(m[3]||''):'')):'';}\nfunction syncConf(v){")
R('''  let h=`<div class="sheet orig"><p class="stem">${q.stem}</p>`;''',
  '''  let h=`<div class="sheet orig">${q.para?`<div class="para"><b>${esc(q.para.label)}.</b> ${mx(q.para.text)}</div>`:''}<p class="stem">${mx(q.stem)}</p>`;''')
R('''  if(q.opts) h+=`<div class="olist${q.layout==='grid'?' og':''}">${q.opts.map((o,i)=>`<div class="oi"><b>${'ABCD'[i]}</b><div>${o}</div></div>`).join('')}</div>`;''',
  '''  if(q.opts) h+=`<div class="olist${q.layout==='grid'?' og':''}">${q.opts.map((o,i)=>`<div class="oi"><b>${'ABCD'[i]}</b><div>${mx(o)}</div></div>`).join('')}</div>`;''')
R('''  let h=`<div class="exp"><div class="h">How to solve it</div><ol>${q.steps.map(s=>`<li><span>${s}</span></li>`).join('')}</ol>`;''',
  '''  let h=`<div class="exp"><div class="h">Worked solution</div><ol>${q.steps.map(s=>`<li><span>${mx(s)}</span></li>`).join('')}</ol>`;''')
R("<p>Each wrong answer costs 1 mark. Unanswered questions score 0.</p>",
  "<p>A wrong answer costs 1 mark in Section 1 only. Unanswered questions score 0, so check Sections 2 and 3 for blanks.</p>")
R('''${unrated.length?`<p class="need"><b>${unrated.length}</b> answered question${unrated.length>1?'s have':' has'} no confidence level and will be left out of the confidence report.</p>`:''}''',
  '''${unrated.length?`<p class="need"><b>${unrated.length}</b> answered question${unrated.length>1?'s have':' has'} no confidence level (Guess, Low, Medium or High) and will be left out of the confidence report.</p>`:''}''')
# keypad: only digits and the point, with the CAET limits
R("      if(k==='⌫')v=v.slice(0,-1);else if(k==='C')v='';else if(k==='−'){v=v.startsWith('-')?v.slice(1):'-'+v;}else if(k==='.'){if(!v.includes('.'))v+=(v===''||v==='-'?'0.':'.');}else v+=k;\n      inp.value=v;",
  "      if(k==='⌫')v=v.slice(0,-1);else if(k==='C')v='';else if(k==='.'){if(!v.includes('.'))v+=(v===''?'0.':'.');}else v+=k;\n      v=cleanNum(curQ(),v);inp.value=v;")

# ---- data: chapter names come with the paper; a paper can be opened straight from the portal ----
R("  const d=await r.json();S.data[y]=d;return d;", "  const d=await r.json();Object.assign(CATS,d.cats||{});S.data[y]=d;return d;")

# ---- send the finished test to the portal, which marks it again from the answers ----
i = s.index('function sendResult(a,d,r){'); j = s.index('\nconst syncText=', i)
s = s[:i] + '''function sendResult(a,d,r){
  if(!CFG.submitBase) return;
  const C=a.cscored||{},answers={};
  for(const q of d.qs){const v=a.scored[q.n];if(v==null||v==='')continue;
    answers[q.qid]={a:q.t==='MCQ'?'ABCD'.indexOf(v):(q.fmt==='int'?parseInt(v,10):String(v)),c:C[q.n]||null,sec:Math.round(((a.tm||{})[q.n]||0)/1000)};}
  const body={answers,timed:a.mode==='mock',seconds:Math.round((a.finishedAt-a.startAt)/1000),autoSubmitted:!!a.auto};
  a.sync='sending';
  fetch(CFG.submitBase+encodeURIComponent(a.y),{method:'POST',headers:{'Content-Type':'application/json','X-CSRFToken':CFG.csrf||''},credentials:'include',keepalive:true,body:JSON.stringify(body)})
    .then(res=>res.ok?res.json():Promise.reject()).then(j=>{a.sync='saved';a.reportUrl=j.url||'';}).catch(()=>{a.sync='failed';})
    .finally(()=>{save();const el=document.getElementById('sync');if(el)el.innerHTML=syncText(a);});
}''' + s[j:]
R("const syncText=a=>a.sync==='saved'?' · saved to your member account'",
  "const syncText=a=>a.sync==='saved'?(' · saved to your member account'+(a.reportUrl?` · <a href=\"${esc(a.reportUrl)}\" target=\"_top\">full report</a>`:''))")
R('<span id="sync">${syncText(a)}</span>', '<span id="sync">${syncText(a)}</span>${qualLine(bySubj,r.total,o.max)}')

# ---- report: qualifying marks per subject and in total ----
R('''    <div class="legend"><span><i class="sw ans"></i>${s.right} right</span><span><i class="sw bad"></i>${s.wrong} wrong</span><span><i class="sw"></i>${s.blank} blank</span></div></div>`;}).join('');''',
  '''    <div class="legend"><span><i class="sw ans"></i>${s.right} right</span><span><i class="sw bad"></i>${s.wrong} wrong</span><span><i class="sw"></i>${s.blank} blank</span></div>
    <span class="qual ${s.score>=QUAL_SUBJ?'y':'n'}">${s.score>=QUAL_SUBJ?'clears':'below'} ${QUAL_SUBJ} of 80</span></div>`;}).join('');''')
R("/* Negative marking tracker: where marks were lost, which of those losses were avoidable, and what guessing really did. */",
  '''/* The qualifying line: each subject and the total against the highest the CAET qualifying marks can be (8 of 80, 84 of 240). */
function qualLine(bySubj,total,max){
  const ks=Object.keys(bySubj);
  if(max<240) return `<div class="rmeta">One subject: the qualifying mark is never more than ${QUAL_SUBJ} of 80 per subject.</div>`;
  const all=ks.every(k=>bySubj[k].score>=QUAL_SUBJ)&&total>=QUAL_TOTAL;
  return `<div><span class="qual ${all?'y':'n'}">${all?'Clears':'Below'} the highest qualifying marks: ${QUAL_SUBJ} of 80 in each subject and ${QUAL_TOTAL} of 240 in total</span></div>`;
}
/* Negative marking tracker: where marks were lost, which of those losses were avoidable, and what guessing really did. */''')
R("  const avoid=wrongQs.filter(q=>C[q.n]==='G'||C[q.n]==='L');", "  const avoid=wrongQs.filter(q=>(C[q.n]==='G'||C[q.n]==='L')&&r.per[q.n].m<0);")
R("  const sure=wrongQs.filter(q=>C[q.n]==='H');\n  const gl=d.qs.filter(q=>(C[q.n]==='G'||C[q.n]==='L')&&r.per[q.n].st!=='blank');",
  "  const sure=wrongQs.filter(q=>C[q.n]==='H');\n  const s1=q=>secOf(d,q.n).wrong<0;\n  const gl=d.qs.filter(q=>s1(q)&&(C[q.n]==='G'||C[q.n]==='L')&&r.per[q.n].st!=='blank');")
R("  const natWrong=wrongQs.filter(q=>q.t==='NAT').length,mcqWrong=wrongQs.length-natWrong;",
  "  const s1Wrong=wrongQs.filter(s1).length,freeWrong=wrongQs.length-s1Wrong;\n  const freeBlank=d.qs.filter(q=>!s1(q)&&r.per[q.n].st==='blank').length;")
R("  const levelRows=[...CONF].reverse().map(([k,l,c])=>{const qs=d.qs.filter(q=>C[q.n]===k&&r.per[q.n].st!=='blank');",
  "  const levelRows=[...CONF].reverse().map(([k,l,c])=>{const qs=d.qs.filter(q=>s1(q)&&C[q.n]===k&&r.per[q.n].st!=='blank');")
R('''    notes.push(`You lost <b>${tot.loss}</b> mark${tot.loss===1?'':'s'} to ${wrongQs.length} wrong answer${wrongQs.length===1?'':'s'} (${mcqWrong} multiple-choice, ${natWrong} numerical).`);
    if(avoid.length) notes.push(`<b>${avoid.length}</b> of them were answers you rated Guess or Low. Leaving those blank would have saved ${avoidLoss} mark${avoidLoss===1?'':'s'}, but your ${gl.length} Guess/Low answers together scored <b>${sign(glNet)}</b> (${glRight} right), so ${glNet>0?'guessing helped overall: keep it for questions where you can rule out at least one option':glNet<0?'guessing cost you overall: skip questions where you cannot rule out two options':'guessing broke even'}.`);''',
  '''    notes.push(`You lost <b>${tot.loss}</b> mark${tot.loss===1?'':'s'} to ${s1Wrong} wrong answer${s1Wrong===1?'':'s'} in Section 1.${freeWrong?` Your ${freeWrong} wrong answer${freeWrong===1?'':'s'} in Sections 2 and 3 cost nothing beyond the 4 marks missed.`:''}`);
    if(avoid.length) notes.push(`<b>${avoid.length}</b> of the Section 1 losses were answers you rated Guess or Low. Leaving those blank would have saved ${avoidLoss} mark${avoidLoss===1?'':'s'}, but your ${gl.length} Guess/Low answers in Section 1 together scored <b>${sign(glNet)}</b> (${glRight} right), so ${glNet>0?'guessing helped overall: keep it for questions where you can rule out at least one option':glNet<0?'guessing cost you overall: skip Section 1 questions where you cannot rule out two options':'guessing broke even'}.`);''')
R('''    if(natWrong>=2) notes.push(`Numerical questions are not multiple-choice, so there is no lucky guess: ${natWrong} wrong numerical answers cost ${natWrong} marks. Attempt a numerical question only after checking the working.`);
  }''',
  '''  }
  if(freeBlank) notes.push(`<b>${freeBlank}</b> question${freeBlank===1?' was':'s were'} left blank in Sections 2 and 3, where there are no minus marks. A reasoned answer there can only add marks.`);''')
R('''  <p class="lead">Marking is +4 for a correct answer, −1 for a wrong one and 0 for a blank. An answer adds marks on average only if it is right more than ${BREAK_EVEN}% of the time.</p>''',
  '''  <p class="lead">Marking is +4 for a correct answer and 0 for a blank. A wrong answer loses 1 mark in Section 1 only, where an answer adds marks on average only if it is right more than ${BREAK_EVEN}% of the time.</p>''')
R('''<div class="sub">wrong answers rated Guess or Low</div>''', '''<div class="sub">Section 1 wrong answers rated Guess or Low</div>''')
R('''  <h4 style="margin:18px 0 6px">Is it worth attempting? By your confidence</h4>''', '''  <h4 style="margin:18px 0 6px">Section 1: is it worth attempting? By your confidence</h4>''')
R('''Each cost you 5 marks compared with getting it right (the 4 you missed plus the 1 deducted).''',
  '''Each cost you 4 marks compared with getting it right, and 5 in Section 1 where 1 is deducted.''')
R("<span class=\"chip ${q.t==='NAT'?'nat':'mcq'} ty\">${q.t==='NAT'?'NUM':'MCQ'}</span>", "<span class=\"chip ${q.t==='NAT'?'nat':'mcq'} ty\">${q.t==='NAT'?(q.fmt==='dec'?'0.0–9.9':'0–9'):'MCQ'}</span>")
R("<span class=\"lbl\">Official</span>", "<span class=\"lbl\">Key</span>")
R("Open any question to see the official answer and how to solve it", "Open any question to see the key and the worked solution")
R("<div class=\"k\">Official answer: ${esc(officialAns(q))}", "<div class=\"k\">Answer: ${esc(officialAns(q))}")

# ---- open a paper straight from the portal's links (?y=F1&mode=mock) ----
R("  else renderHome();\n}).catch(", "  else if(CFG.start&&meta(CFG.start.y)&&!(S.att&&!S.att.done)){newAttempt(CFG.start.y,CFG.start.mode==='practice'?'practice':'mock');openTest();}\n  else renderHome();\n}).catch(")
R("const CFG=Object.assign({dataPath:'data/',memberName:'',memberId:'',resultsEndpoint:''},window.EA_CONFIG||{});",
  "const CFG=Object.assign({dataPath:'data/',memberName:'',memberId:'',submitBase:'',csrf:'',start:null},window.EA_CONFIG||{});")

# ---- official previous-year papers (kind 'pyq', ids C24-1 ... C26-2): each marked as printed on its own paper ----
R("  const chips=(o.subject?[o.subject]:['Physics','Chemistry','Maths']).map(k=>`<span class=\"chip mcq\">${k} · 8 + 6 + 6</span>`).join('');",
  "  const pat=o.pattern||'2027',split=pat==='2024'?'10 + 10 + 10':'8 + 6 + 6';\n  const markChip={'2024':'+3 / −0.75 on choices','2025':'−1 on every choice'}[pat]||'−1 in Section 1 only';\n  const chips=(o.subject?[o.subject]:['Physics','Chemistry','Maths']).map(k=>`<span class=\"chip mcq\">${k} · ${split}</span>`).join('');")
R("(o.solved?'<span class=\"chip new\">NTA paper · solved</span>':(o.recreated?'<span class=\"chip new\">NTA paper · recreated</span>':'<span class=\"chip new\">NTA paper</span>'))}${chips}<span class=\"chip\">−1 in Section 1 only</span></div>",
  "'<span class=\"chip new\">Official paper · answer key</span>'}${chips}<span class=\"chip\">${markChip}</span></div>")
i = s.index('function yearOf(y){'); j = s.index('function pyqBlock(pyq){', i)
s = s[:i] + ("function yearOf(y){const m=/^C(\\d{2})-/.exec(y);return m?2000+ +m[1]:0;}\n"
             "/* within a year: Session 1, 2, 3, 4, then the SD (second-date) session */\n"
             "function dayKey(y){const m=/^C\\d{2}-(\\d|SD)$/.exec(y);return m?(m[1]==='SD'?9:+m[1]):0;}\n") + s[j:]
R("<span>NTA JEE Main B.Tech papers with answer keys; some with worked solutions</span></div>${chips}${parts}`;",
  "<span>Official CAET papers from IIT Delhi – Abu Dhabi, marked with their answer keys</span></div><p class=\"lead\" style=\"max-width:78ch;margin:0 0 12px\">Question papers and answer keys: IIT Delhi – Abu Dhabi, published on its CAET materials page (iitdabudhabi.ac.ae/caet-materials). Each paper is marked as it was printed. 2026 follows the 2027 pattern. In 2025 every multiple-choice question had −1, Section 3 included. 2024 was Physics only: 30 questions, +3 / −0.75 on choices and +4 on single-digit answers. The official papers come with keys only, so practice mode shows the key but no worked solution.</p>${chips}${parts}`;")
R("  <div class=\"years\">${parts.map(paperCard).join('')}</div>",
  "  <div class=\"years\">${parts.map(paperCard).join('')}</div>\n  ${pyq.length?pyqBlock(pyq):''}")
R("Three-hour papers with 60 questions: Physics, Chemistry and Mathematics, 20 each, set in the three CAET sections.",
  "Three-hour papers with 60 questions: Physics, Chemistry and Mathematics, 20 each, set in the three CAET sections, and the official CAET papers of 2024 to 2026 with their answer keys.")
R("question ${q.n} as printed in the NTA paper", "question ${q.n} as printed in the official CAET paper")
R("${qualLine(bySubj,r.total,o.max)}", "${o.qual===false?'':qualLine(bySubj,r.total,o.max)}")
R("    <span class=\"qual ${s.score>=QUAL_SUBJ?'y':'n'}\">${s.score>=QUAL_SUBJ?'clears':'below'} ${QUAL_SUBJ} of 80</span></div>`;}).join('');",
  "    ${o.qual===false?'':`<span class=\"qual ${s.score>=QUAL_SUBJ?'y':'n'}\">${s.score>=QUAL_SUBJ?'clears':'below'} ${QUAL_SUBJ} of 80</span>`}</div>`;}).join('');")
R("(sec.wrong?'<p class=\"negnote\">A wrong answer in Section 1 loses 1 mark. Answer when you can rule out at least one option.</p>'",
  "(sec.wrong?`<p class=\"negnote\">A wrong answer in this section loses ${fmt(Math.abs(sec.wrong))} mark${Math.abs(sec.wrong)===1?'':'s'}. Answer when you can rule out at least one option.</p>`")
R("  const s1=q=>secOf(d,q.n).wrong<0;",
  "  const s1=q=>secOf(d,q.n).wrong<0;\n  const negSecs=d.sections.filter(x=>x.wrong<0),only1=negSecs.every(x=>x.sec===1);\n  const negWhere=only1?'Section 1':'the multiple-choice sections',freeWhere=only1?'Sections 2 and 3':'Section 2';\n  const minus=negSecs.length?fmt(Math.abs(negSecs[0].wrong)):'1';")
R("  const avoidLoss=avoid.length; // each wrong costs 1", "  const avoidLoss=avoid.reduce((t,q)=>t-r.per[q.n].m,0);")
R("wrong answer${s1Wrong===1?'':'s'} in Section 1.${freeWrong?` Your ${freeWrong} wrong answer${freeWrong===1?'':'s'} in Sections 2 and 3 cost nothing beyond the 4 marks missed.`:''}`);",
  "wrong answer${s1Wrong===1?'':'s'} in ${negWhere}.${freeWrong?` Your ${freeWrong} wrong answer${freeWrong===1?'':'s'} in ${freeWhere} cost nothing beyond the marks missed.`:''}`);")
R("<b>${avoid.length}</b> of the Section 1 losses were answers you rated Guess or Low. Leaving those blank would have saved ${avoidLoss} mark${avoidLoss===1?'':'s'}, but your ${gl.length} Guess/Low answers in Section 1 together",
  "<b>${avoid.length}</b> of those losses were answers you rated Guess or Low. Leaving those blank would have saved ${fmt(avoidLoss)} mark${avoidLoss===1?'':'s'}, but your ${gl.length} Guess/Low answers in ${negWhere} together")
R("'guessing cost you overall: skip Section 1 questions where you cannot rule out two options'", "'guessing cost you overall: skip multiple-choice questions where you cannot rule out two options'")
R("left blank in Sections 2 and 3, where there are no minus marks.", "left blank in ${freeWhere}, where there are no minus marks.")
R("<p class=\"lead\">Marking is +4 for a correct answer and 0 for a blank. A wrong answer loses 1 mark in Section 1 only, where an answer adds marks on average only if it is right more than ${BREAK_EVEN}% of the time.</p>",
  "<p class=\"lead\">A blank scores 0. A wrong answer loses ${minus} mark${minus==='1'?'':'s'} in ${negWhere} only, where an answer adds marks on average only if it is right more than ${BREAK_EVEN}% of the time.</p>")
R("${avoidLoss?'−'+avoidLoss:'0'}</div><div class=\"sub\">Section 1 wrong answers rated Guess or Low</div>",
  "${avoidLoss?'−'+fmt(avoidLoss):'0'}</div><div class=\"sub\">wrong answers with minus marks rated Guess or Low</div>")
R("<h4 style=\"margin:18px 0 6px\">Section 1: is it worth attempting? By your confidence</h4>", "<h4 style=\"margin:18px 0 6px\">${negWhere==='Section 1'?'Section 1':'Multiple choice'}: is it worth attempting? By your confidence</h4>")
R("Each cost you 4 marks compared with getting it right, and 5 in Section 1 where 1 is deducted.", "Each cost you the marks for getting it right, plus the minus mark where the section has one.")
R("<p>A wrong answer costs 1 mark in Section 1 only. Unanswered questions score 0, so check Sections 2 and 3 for blanks.</p>",
  "<p>${D().sections.some(x=>x.wrong<0&&x.sec!==1)?'In this paper a wrong multiple-choice answer loses marks in every section. Unanswered questions score 0, so check Section 2 for blanks.':'A wrong answer costs 1 mark in Section 1 only. Unanswered questions score 0, so check Sections 2 and 3 for blanks.'}</p>")
open(out, 'w', encoding='utf-8').write(s)
print('replacements', n_done)
