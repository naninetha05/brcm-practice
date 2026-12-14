const levels=[1,2,3,4,5]
let user='',key,state={},items,l,s,filter=false
const $=id=>document.getElementById(id)
const bar=n=>'<div class="bar"><i style="width:'+n*2+'%"></i></div>'
function welcome(){
 location.reload()
 scrollTo(0,0)
}

let reviews={},session,version,profile,timer,dirty=false,writing=null
async function api(path,data){
 const res=await fetch(endpoint.replace('/scores','/'+path),{method:'POST',body:JSON.stringify(data),credentials:'omit',signal:AbortSignal.timeout(20000),keepalive:true})
 const result=await res.json()
 if(!res.ok)throw new Error(result.error||'Please try again.')
 return result
}
async function enter(mode,name,password){
 name=name.normalize('NFKC').trim().replace(/\s+/g,' ')
 if(!name)return 'Enter your name.'
 const data={name,password}
 let result
 try{result=await api(mode,data)}catch(e){return e.message.replace(/Username/g,'Name').replace(/username/g,'name')}
 if(!result.session)return 'Login unavailable. Try again.'
 session=result.session;version=result.version;user=result.name
 reviews=result.reviews||{}
 state=result.snapshot.state;profile={answers:result.snapshot.answers}
 home();loadSavedScores();openSharedLink();return ''
}
function statusText(msg){$('syncStatus').textContent=msg}
function save(){
 dirty=true
 statusText('Saving…')
 clearTimeout(timer)
 timer=setTimeout(syncScores,300)
}
async function syncPractice(){
 clearTimeout(timer)
 if(writing)return writing
 if(!session||!dirty)return
 writing=(async()=>{
  try{
   while(dirty){
    dirty=false
    const result=await api('sync',{session,version,snapshot:{state,answers:profile.answers}})
    version=result.version
   }
   statusText('Saved')
  }catch(err){dirty=true;statusText(err.message+' · Unsaved')}
  finally{writing=null}
 })()
 return writing
}
async function signOut(){
 await syncScores()
 if((dirty||pendingScores.size)&&!confirm('Some changes are unsaved. Log out anyway?'))return
 try{await api('logout',{session})}catch{}
 session=null;location.reload()
}
window.addEventListener('online',()=>{syncScores();if(board.open)showBoard()})
window.addEventListener('pagehide',()=>syncScores())
document.addEventListener('visibilitychange',()=>{if(document.hidden)syncScores()})
function home(){
 const passed=dayModules.filter((m,i)=>m.ids.length&&Math.max(day1Load(i)?.best||0,reviews[m.key]?.correct||0)>=Math.ceil(m.ids.length*.9)).length
 app.innerHTML=`<div class="dash"><div><div class="eyebrow">YOUR PRACTICE ROOM</div><h2>Hi, <span id="who"></span>!</h2><p>Choose a day and part. Score at least 90% to pass.</p></div><div class="medal">${passed}/${dayModules.length}<small>passed</small></div></div>
 <div class="deck">`+dayModules.map((m,i)=>`<button class="folder c${i%5}" onclick="day1Open(${i})" aria-label="${m.label}: ${m.title}"><span class="tab" aria-hidden="true"></span><strong style="font-size:clamp(20px,2.8vw,32px);text-align:center">${m.label}</strong><small style="text-align:center;margin-top:8px">${m.title}</small><small style="margin-top:6px">${m.ids.length?m.ids.length+' MCQs':'Coming soon'}</small></button>`).join('')+`</div><p class="instructions">Your latest submitted score for each folder counts toward the shared scoreboard. Unfinished assessments stay on this browser.</p>`
 document.querySelectorAll('.deck .folder').forEach((button,i)=>{
  const m=dayModules[i]
  if(!m.ids.length||(!Number.isInteger(reviews[m.key]?.correct)&&!day1Load(i)?.submitted))return
  const stamp=document.createElement('span')
  stamp.className='completed-stamp'
  stamp.textContent='✓ Completed'
  button.appendChild(stamp)
  button.setAttribute('aria-label',button.getAttribute('aria-label')+', completed')
 })
 $('who').textContent=user
 scrollTo(0,0)
}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function openLevel(i){
 l=i
 const prev=state[l]
 if(!prev || prev.submitted || !Object.values(prev.answers).some(a=>a.length)){
   let ids
   do { ids=shuffle(Array.from({length:50},(_,j)=>l*50+j)) }
   while(prev && ids.some((id,k)=>id===prev.ids[k]))
   state[l]={edition:4,ids,answers:{},best:prev?.best||0}
 }
 s=state[l]
 updateDraft(s,l)
 items=s.ids.map(id=>bank[id])
 if(!s.order)s.order=items.map(v=>v.opts.length===2?(v.opts[0]==='True'?[0,1]:[1,0]):shuffle([0,1,2,3]))
 filter=false;save();render()
 if(Object.values(s.answers).some(a=>a.length))jump(blank())
}
const selected=i=>s.answers[i]||[]
const complete=i=>selected(i).length===items[i].n
const correct=i=>complete(i)&&selected(i).every(j=>j<items[i].n)
const blank=()=>items.findIndex((_,i)=>!complete(i))
const score=()=>items.filter((_,i)=>correct(i)).length
function jump(i){$(i<0?'panel':'q'+i)?.scrollIntoView({block:'start'})}
function question(v,i){
 const d=s.submitted,ok=correct(i)
 if(d&&filter&&ok)return ''
 return `<section class="question c${l}" id="q${i}">
 <div class="between"><b>Q${String(i+1).padStart(2,'0')}</b><span class="kind">${v.n===2?'Select two':v.opts.length===2?'True or False':'Choose one'}</span></div>
 <h3 id="h${i}">${v.q}</h3><div class="choices" role="${v.n===2?'group':'radiogroup'}" aria-labelledby="h${i}">`+
 s.order[i].map(j=>{
 const on=selected(i).includes(j),right=j<v.n
 return `<label class="opt ${d?right?'good':on?'bad':'':''}"><input type="${v.n===2?'checkbox':'radio'}" name="r${i}" value="${j}" onchange="pick(${i},${j})" ${on?'checked':''} ${d||(!on&&v.n===2&&complete(i))?'disabled':''}><span>${v.opts[j]}</span>${d&&right?'<b>✓ '+(on?'Correct':'Correct answer')+'</b>':d&&on?'<b>✕ Incorrect</b>':''}</label>`
 }).join('')+`</div><div class="hint" aria-live="polite">${d&&!ok?'<strong>Why</strong> · '+v.why:''}</div>${d?'<small class="source">'+sources(v)+'</small>':''}</section>`
}
function render(){
 const d=s.submitted,n=score()
 app.innerHTML=`<button class="plain back" onclick="home()">← All levels</button><div class="title between"><h2>Level ${l+1}</h2>${d?'':'<button class="secondary" onclick="retry()">Start over ↻</button>'}</div>`+
 (d?`<section class="summary ${n>=45?'good':'bad'}"><div><h2>${n>=45?'Passed':'Failed'} · ${2*n}%</h2>${n} correct · ${50-n} wrong · Best ${2*s.best}%</div><div class="row">${n<50?'<button class="secondary" onclick="filter=!filter;render()">'+(filter?'Show all':'Review mistakes')+'</button>':''}<button class="secondary" onclick="retry()">Try again</button>${l<4&&n>=45?'<button class="main" onclick="openLevel(l+1)">Next level →</button>':''}</div></section>`:'')+
 '<div class="mobile between" id="mobile"></div><div class="layout"><div>'+items.map(question).join('')+'<button class="main wide" onclick="'+(d?'scrollTo(0,0)':'finish()')+'">'+(d?'Back to results':'Submit answers →')+'</button></div><aside id="panel"></aside></div>'
 update();scrollTo(0,0)
}
function update(){
 const n=s.count||0,d=s.submitted
 mobile.innerHTML=(d?score()*2+'% · Review':n+'/50 answered')+'<button class="secondary" onclick="jump(-1)">Questions ↓</button>'
 panel.innerHTML='<h3>'+(d?'Answer review':n+' of 50 answered')+'</h3>'+bar(d?score():n)+'<div class="grid">'+items.map((v,i)=>{
 const ok=correct(i)
 return d&&filter&&ok?'':`<button class="${d?ok?'good':'bad':complete(i)?'done':selected(i).length?'partial':''}" onclick="jump(${i})">${i+1}</button>`
 }).join('')+'</div>'+(d?'<button class="secondary wide" onclick="scrollTo(0,0)">Back to results</button>':'<p>45 correct to pass. Answer all questions before submitting.</p><button class="main wide" onclick="finish()">Submit answers →</button>')
}
function pick(i,j){
 if(s.submitted)return
 const v=items[i],a=selected(i),el=$('q'+i)
 el.classList.remove('missing')
 s.answers[i]=v.n===1?[j]:a.includes(j)?a.filter(x=>x!==j):[...a,j].slice(0,2)
 if(v.n===2){
 el.querySelectorAll('input').forEach(input=>input.disabled=complete(i)&&!input.checked)
 el.querySelector('.hint').textContent=complete(i)?'2 of 2 selected. Uncheck one to change it.':selected(i).length+' of 2 selected.'
 }else el.querySelector('.hint').textContent=''
 if(complete(i))recordAnswer(i)
 s.count=items.filter((_,i)=>complete(i)).length;save();update()
}
function finish(){
 const i=blank()
 if(i>=0){
 const el=$('q'+i);el.classList.add('missing')
 el.querySelector('.hint').textContent=items[i].n===2?'Select exactly two answers to continue.':'Choose an answer to continue.'
 jump(i);el.querySelector('input').focus({preventScroll:true});return
 }
 s.submitted=true;s.best=Math.max(score(),s.best);save();syncScores();render()
}
function retry(){
 if(!s.submitted && Object.values(s.answers).some(a=>a.length) && !confirm('Clear your current answers and shuffle this level?'))return
 s.submitted=true
 openLevel(l)
}
function sources(v){
 return v.src.split(',').map(code=>({B:'BRCM',N:'NHT',M:'BRCM MCQ'}[code[0]]+' p. '+code.slice(1))).join(' · ')
}
const endpoint='https://claimpath-scores-naninetha05.smarthull2.chatgpt.site/scores'
function recordAnswer(i){profile.answers[s.ids[i]]=selected(i).slice()}
// Day 1 independent practice; legacy question IDs and shared scores are unchanged.
const day1Bank = [
 {
  "topic": "3Ps",
  "q": "Which three groups form the foundation of US healthcare?",
  "opts": [
   "Patient, provider and payer",
   "Patient, pharmacist and policy",
   "Provider, premium and procedure",
   "Payer, policy and posting"
  ],
  "why": "The three Ps are the patient receiving care, the provider delivering care and the payer processing covered claims."
 },
 {
  "topic": "3Ps",
  "q": "A person visits a clinic for treatment. Which of the 3Ps is this person?",
  "opts": [
   "Patient",
   "Provider",
   "Payer",
   "Billing representative"
  ],
  "why": "The patient receives the healthcare service."
 },
 {
  "topic": "3Ps",
  "q": "An insurance company processes a claim submitted by a clinic. Which role does it perform?",
  "opts": [
   "Payer",
   "Patient",
   "Provider",
   "Guarantor"
  ],
  "why": "The payer processes claims and determines benefits under the coverage."
 },
 {
  "topic": "PCP, specialist and referral",
  "q": "Who is usually the first point of contact for routine healthcare?",
  "opts": [
   "Primary care provider (PCP)",
   "Claim adjuster",
   "Payment poster",
   "Clearinghouse representative"
  ],
  "why": "A PCP is generally the patient's first contact for medical care."
 },
 {
  "topic": "PCP, specialist and referral",
  "q": "A patient needs treatment from a doctor focused on a particular medical field. Who should provide that care?",
  "opts": [
   "Specialist",
   "Payer",
   "Guarantor",
   "Biller"
  ],
  "why": "A specialist focuses on a particular medical area."
 },
 {
  "topic": "PCP, specialist and referral",
  "q": "What directs a patient from a PCP to a specialist when required by the plan?",
  "opts": [
   "Referral",
   "EOB",
   "Charge entry",
   "Claim rejection"
  ],
  "why": "A referral directs the patient to another provider for care."
 },
 {
  "topic": "RCM representative characteristics",
  "q": "An employee takes responsibility for correcting their own work error. Which characteristic is demonstrated?",
  "opts": [
   "Ownership and accountability",
   "Multitasking only",
   "Avoidance",
   "Claim adjudication"
  ],
  "why": "Ownership and accountability mean taking responsibility for the work and its outcome."
 },
 {
  "topic": "RCM representative characteristics",
  "q": "An employee compares claim details to find the reason for an error. Which characteristic is most relevant?",
  "opts": [
   "Analytical mindset",
   "Appointment scheduling",
   "Financial eligibility",
   "Insurance enrollment"
  ],
  "why": "An analytical mindset helps a representative investigate problems systematically."
 },
 {
  "topic": "RCM representative characteristics",
  "q": "Which behavior demonstrates learnability?",
  "opts": [
   "Applying feedback to improve future work",
   "Repeating a known mistake",
   "Ignoring new instructions",
   "Avoiding unfamiliar tasks"
  ],
  "why": "Learnability means being able to learn and apply new information."
 },
 {
  "topic": "RCM representative characteristics",
  "q": "Which pair of characteristics helps a representative explain issues clearly and pursue a target?",
  "opts": [
   "Communication and goal orientation",
   "Avoidance and carelessness",
   "Silence and procrastination",
   "Confusion and indifference"
  ],
  "why": "Communication and goal orientation are both listed characteristics of RCM representatives."
 },
 {
  "topic": "AR, billing and payment posting",
  "q": "Which team investigates why a claim remains unpaid or partially paid?",
  "opts": [
   "Accounts Receivable (AR)",
   "Appointment scheduling",
   "Medical transcription",
   "Front-end registration"
  ],
  "why": "AR investigates unpaid and underpaid claims and follows up as appropriate."
 },
 {
  "topic": "AR, billing and payment posting",
  "q": "A claim fails a pre-bill scrubber edit. Which team normally resolves this issue in the training workflow?",
  "opts": [
   "Billing",
   "Payment posting",
   "Appointment scheduling",
   "Patient registration"
  ],
  "why": "Billing works on pre-bill edits and claim rejections."
 },
 {
  "topic": "AR, billing and payment posting",
  "q": "The payer rejects a claim before it can be processed. Which team handles the rejection in this workflow?",
  "opts": [
   "Billing",
   "Medical transcription",
   "Appointment scheduling",
   "Payment posting"
  ],
  "why": "Billing reviews payer and clearinghouse rejections and corrects claim issues."
 },
 {
  "topic": "AR, billing and payment posting",
  "q": "Which activity belongs to the payment posting team?",
  "opts": [
   "Recording insurance payments, patient payments and denials",
   "Assigning appointment dates",
   "Writing clinical diagnoses",
   "Creating insurance policies"
  ],
  "why": "Payment posting records payments and denials against patient accounts."
 },
 {
  "topic": "AR, billing and payment posting",
  "q": "What common goal connects AR, billing and payment posting?",
  "opts": [
   "Timely claim submission, reimbursement and payment reconciliation",
   "Increasing appointment length",
   "Replacing clinical documentation",
   "Avoiding claim follow-up"
  ],
  "why": "These teams support accurate and timely reimbursement and reconciliation."
 },
 {
  "topic": "Premiums and policies",
  "q": "What is the regular amount paid to maintain health insurance coverage called?",
  "opts": [
   "Premium",
   "Claim charge",
   "Contractual adjustment",
   "Remittance"
  ],
  "why": "A premium is the payment for maintaining insurance coverage; this is a general practice definition."
 },
 {
  "topic": "Premiums and policies",
  "q": "Which term describes the agreement that sets out insurance coverage?",
  "opts": [
   "Insurance policy",
   "Appointment schedule",
   "Superbill",
   "Payment receipt"
  ],
  "why": "An insurance policy defines the coverage agreement; this is a general practice definition."
 },
 {
  "topic": "Premiums and policies",
  "q": "Which policy type covers one person rather than a family or employer group?",
  "opts": [
   "Individual policy",
   "Family policy",
   "Group policy",
   "Claim form"
  ],
  "why": "An individual policy covers an individual; this is a general practice definition."
 },
 {
  "topic": "Guarantor, beneficiary and dependent",
  "q": "Who is financially responsible for a patient's bill when designated on the account?",
  "opts": [
   "Guarantor",
   "Clearinghouse",
   "Rendering provider",
   "Coding representative"
  ],
  "why": "A guarantor is the person responsible for payment; this is a general practice definition."
 },
 {
  "topic": "Guarantor, beneficiary and dependent",
  "q": "What is a person entitled to receive insurance benefits called?",
  "opts": [
   "Beneficiary",
   "Biller",
   "Claim scrubber",
   "Adjuster"
  ],
  "why": "A beneficiary is entitled to benefits; this is a general practice definition."
 },
 {
  "topic": "Guarantor, beneficiary and dependent",
  "q": "A child is covered under a parent's insurance policy. What is the child usually classified as?",
  "opts": [
   "Dependent",
   "Payer",
   "Policy administrator",
   "Clearinghouse"
  ],
  "why": "A dependent is covered under another person's policy; this is a general practice definition."
 },
 {
  "topic": "RCM cycle",
  "q": "Which activity starts the nine-step RCM cycle?",
  "opts": [
   "Appointment scheduling",
   "Charge entry",
   "Payment posting",
   "Accounts receivable"
  ],
  "why": "The first step is scheduling the appointment."
 },
 {
  "topic": "RCM cycle",
  "q": "Which step follows appointment scheduling in the training cycle?",
  "opts": [
   "Insurance verification",
   "Payment posting",
   "Billing",
   "Accounts receivable"
  ],
  "why": "Insurance verification is step two."
 },
 {
  "topic": "RCM cycle",
  "q": "What should the appointment scheduler confirm?",
  "opts": [
   "Demographics, insurance details and appointment type",
   "Payment posting batch totals",
   "Claim denial codes only",
   "Provider remittance totals"
  ],
  "why": "The scheduler confirms patient details, insurance and the type of appointment."
 },
 {
  "topic": "RCM cycle",
  "q": "What is the purpose of eligibility verification?",
  "opts": [
   "Checking whether the patient's insurance coverage is active",
   "Determining the final claim payment",
   "Entering the diagnosis code",
   "Creating an EOB"
  ],
  "why": "Eligibility verification checks active coverage."
 },
 {
  "topic": "RCM cycle",
  "q": "What is the purpose of benefits verification?",
  "opts": [
   "Checking whether the planned service is covered",
   "Assigning a provider's diagnosis",
   "Reconciling a bank deposit",
   "Generating a superbill"
  ],
  "why": "Benefits verification checks coverage for the service."
 },
 {
  "topic": "RCM cycle",
  "q": "Coverage is active, but the planned service is excluded. What could happen to the claim?",
  "opts": [
   "It may be denied as a noncovered service",
   "It must be paid in full",
   "It cannot be submitted as a claim",
   "It automatically becomes a patient refund"
  ],
  "why": "Active coverage does not guarantee that every service is covered."
 },
 {
  "topic": "RCM cycle",
  "q": "What else may the EVBV team check with the payer besides eligibility and benefits?",
  "opts": [
   "Authorization requirements",
   "The provider's staff salaries",
   "The patient's bank password",
   "The coding team's attendance"
  ],
  "why": "The training workflow includes checking authorization with the payer."
 },
 {
  "topic": "RCM cycle",
  "q": "After insurance verification, what is the next step in the cycle?",
  "opts": [
   "Front-end registration",
   "Coding",
   "Charge entry",
   "Accounts receivable"
  ],
  "why": "Front-end registration is step three."
 },
 {
  "topic": "RCM cycle",
  "q": "Which information is captured during front-end registration?",
  "opts": [
   "Patient name, date of birth and insurance member ID",
   "Only the claim adjustment reason",
   "Only the insurance payment amount",
   "Only the medical coding batch number"
  ],
  "why": "Registration verifies demographics and insurance information."
 },
 {
  "topic": "RCM cycle",
  "q": "What is the purpose of an Assignment of Benefits (AOB) form?",
  "opts": [
   "Authorizing benefits to be paid to the provider as applicable",
   "Recording a procedure code",
   "Scheduling a specialist's shift",
   "Recording a bank deposit"
  ],
  "why": "AOB concerns assignment of insurance benefits to the provider."
 },
 {
  "topic": "RCM cycle",
  "q": "Which form concerns permission to release information?",
  "opts": [
   "ROI",
   "AOB",
   "UB-04",
   "EOB"
  ],
  "why": "ROI stands for Release of Information."
 },
 {
  "topic": "RCM cycle",
  "q": "Which form is associated with advance notice of possible Medicare noncoverage?",
  "opts": [
   "ABN",
   "ERA",
   "CMS-1500",
   "ROI"
  ],
  "why": "ABN is the Advance Beneficiary Notice of Noncoverage."
 },
 {
  "topic": "RCM cycle",
  "q": "What does WOL stand for in the registration forms covered?",
  "opts": [
   "Waiver of Liability",
   "Write-off Ledger",
   "Work Order List",
   "Weekly Output Log"
  ],
  "why": "The training identifies WOL as Waiver of Liability."
 },
 {
  "topic": "RCM cycle",
  "q": "What payment may be collected during check-in or check-out?",
  "opts": [
   "Copay or over-the-counter payment",
   "Payer remittance batch",
   "Clearinghouse fee schedule",
   "Provider payroll"
  ],
  "why": "Registration includes collecting patient payments when applicable."
 },
 {
  "topic": "RCM cycle",
  "q": "During the face-to-face encounter, what does the provider do?",
  "opts": [
   "Discusses the patient's condition and determines treatment",
   "Posts the insurer's payment",
   "Adjudicates the insurance claim",
   "Processes the clearinghouse rejection"
  ],
  "why": "The encounter is the clinical interaction between provider and patient."
 },
 {
  "topic": "RCM cycle",
  "q": "Which document details the services the patient received and helps charge entry?",
  "opts": [
   "Superbill",
   "Insurance policy",
   "Bank statement",
   "Appointment reminder"
  ],
  "why": "A superbill records service details for billing."
 },
 {
  "topic": "RCM cycle",
  "q": "What does EHR stand for?",
  "opts": [
   "Electronic Health Record",
   "Electronic Hospital Receipt",
   "Eligibility Handling Report",
   "External Health Reimbursement"
  ],
  "why": "EHR stores clinical documentation electronically."
 },
 {
  "topic": "RCM cycle",
  "q": "What happens during the documentation step?",
  "opts": [
   "Clinical information from the encounter is recorded in the EHR",
   "The payer issues an ERA",
   "The AR team collects a denial",
   "The patient purchases a policy"
  ],
  "why": "Documentation records the details of the services rendered."
 },
 {
  "topic": "RCM cycle",
  "q": "What does a CPT code primarily describe?",
  "opts": [
   "A medical procedure or service",
   "A patient's insurance premium",
   "A claim payment date",
   "A patient's address"
  ],
  "why": "CPT codes describe procedures and services."
 },
 {
  "topic": "RCM cycle",
  "q": "What do ICD-10 diagnosis codes identify?",
  "opts": [
   "The patient's diagnosis or condition",
   "The payer's payment method",
   "The appointment type",
   "The provider's salary"
  ],
  "why": "Diagnosis codes describe the patient's condition."
 },
 {
  "topic": "RCM cycle",
  "q": "Once procedure and diagnosis codes are assigned, which team updates charges in the system?",
  "opts": [
   "Charge entry",
   "Appointment scheduling",
   "Insurance verification",
   "Accounts receivable"
  ],
  "why": "Charge entry updates the billing system with charge and code information."
 },
 {
  "topic": "RCM cycle",
  "q": "Which step follows charge entry?",
  "opts": [
   "Billing",
   "Front-end registration",
   "Appointment scheduling",
   "Documentation"
  ],
  "why": "Billing is step seven and follows charge entry."
 },
 {
  "topic": "RCM cycle",
  "q": "Which claim form is used for professional or physician claims?",
  "opts": [
   "CMS-1500 (HCFA-1500)",
   "UB-04",
   "ABN",
   "ROI"
  ],
  "why": "CMS-1500 is the professional claim form."
 },
 {
  "topic": "RCM cycle",
  "q": "Which form is used for institutional or hospital facility claims?",
  "opts": [
   "UB-04",
   "CMS-1500",
   "AOB",
   "ERA"
  ],
  "why": "UB-04 is the institutional claim form."
 },
 {
  "topic": "RCM cycle",
  "q": "In the electronic billing workflow shown in training, who checks claims before forwarding them to the payer?",
  "opts": [
   "Clearinghouse",
   "Patient",
   "Specialist",
   "Guarantor"
  ],
  "why": "A clearinghouse helps process and check electronic claims before forwarding."
 },
 {
  "topic": "RCM cycle",
  "q": "What is adjudication?",
  "opts": [
   "The payer's decision to pay, deny or partially pay a claim",
   "Booking the patient's next visit",
   "Entering clinical notes into the EHR",
   "Collecting the patient's demographic details"
  ],
  "why": "Adjudication is the payer's claim processing and payment decision."
 },
 {
  "topic": "RCM cycle",
  "q": "Which document communicates the payer's claim decision and payment details?",
  "opts": [
   "EOB",
   "AOB",
   "Superbill",
   "Referral"
  ],
  "why": "The Explanation of Benefits explains how the claim was processed."
 },
 {
  "topic": "RCM cycle",
  "q": "What is the electronic remittance used for communicating claim payment information?",
  "opts": [
   "ERA",
   "ROI",
   "ABN",
   "EHR"
  ],
  "why": "ERA stands for Electronic Remittance Advice."
 },
 {
  "topic": "RCM cycle",
  "q": "Which step follows payment posting in the nine-step training cycle?",
  "opts": [
   "Accounts receivable",
   "Insurance verification",
   "Charge entry",
   "Appointment scheduling"
  ],
  "why": "AR follows payment posting to address outstanding balances."
 }
];
const day1OriginalCount=day1Bank.length;
day1Bank.push(...[
 {
  "topic": "Place of Service (POS)",
  "q": "Which POS code identifies a physician's office?",
  "opts": [
   "11",
   "12",
   "21",
   "23"
  ],
  "why": "POS 11 identifies an office."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "A patient receives healthcare services at home. Which POS code applies?",
  "opts": [
   "12",
   "11",
   "22",
   "24"
  ],
  "why": "POS 12 identifies home."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "Which POS code identifies an inpatient hospital?",
  "opts": [
   "21",
   "22",
   "23",
   "24"
  ],
  "why": "POS 21 identifies an inpatient hospital."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "Which POS code identifies an on-campus outpatient hospital?",
  "opts": [
   "22",
   "21",
   "12",
   "24"
  ],
  "why": "POS 22 identifies an on-campus outpatient hospital."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "Which POS code identifies a hospital emergency room?",
  "opts": [
   "23",
   "22",
   "11",
   "24"
  ],
  "why": "POS 23 identifies a hospital emergency room."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "Which POS code identifies an ambulatory surgical center?",
  "opts": [
   "24",
   "21",
   "23",
   "12"
  ],
  "why": "POS 24 identifies an ambulatory surgical center."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "What does a modifier add to a CPT code?",
  "opts": [
   "Additional information without changing the base CPT code",
   "A new patient name",
   "A different diagnosis",
   "The insurance premium"
  ],
  "why": "Modifiers provide additional information without changing the base CPT code."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "In which block of the CMS-1500 form are modifiers entered?",
  "opts": [
   "24D",
   "24B",
   "24A",
   "21"
  ],
  "why": "Modifiers are entered in item 24D of the CMS-1500 form."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "What are the two categories of modifiers?",
  "opts": [
   "Payment and informational modifiers",
   "Primary and secondary modifiers",
   "Inpatient and outpatient modifiers",
   "Patient and provider modifiers"
  ],
  "why": "Payment modifiers and informational modifiers are the two categories."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "A procedure needs extra information while retaining its original CPT code. What should be used?",
  "opts": [
   "An appropriate modifier",
   "A new patient ID",
   "An insurance premium",
   "A payment receipt"
  ],
  "why": "A modifier supplies additional information about the procedure without replacing the base CPT code."
 }
]);
const day2Part1Start=day1Bank.length;
day1Bank.push(...[
 {
  "topic": "Medicare — Parts A, B, C and D",
  "q": "A patient is admitted to a hospital as an inpatient. Which part of Medicare principally covers the stay?",
  "opts": [
   "Part A",
   "Part B",
   "Part C only",
   "Part D"
  ],
  "why": "Part A is hospital insurance and principally covers inpatient hospital care.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare — Parts A, B, C and D",
  "q": "Which part of Original Medicare generally covers outpatient physician services?",
  "opts": [
   "Part B",
   "Part A",
   "Part D",
   "Medigap"
  ],
  "why": "Part B covers medical services such as outpatient physician visits.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare — Parts A, B, C and D",
  "q": "Medicare Advantage is another name for which part?",
  "opts": [
   "Part C",
   "Part A",
   "Part B",
   "Part D"
  ],
  "why": "Part C is Medicare Advantage.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare — Parts A, B, C and D",
  "q": "Which part principally provides outpatient prescription drug coverage?",
  "opts": [
   "Part D",
   "Part A",
   "Part B",
   "Part C only"
  ],
  "why": "Part D is Medicare prescription drug coverage.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare — Parts A, B, C and D",
  "q": "Which two parts form Original Medicare?",
  "opts": [
   "Part A and Part B",
   "Part A and Part D",
   "Part B and Part C",
   "Part C and Part D"
  ],
  "why": "Original Medicare includes Parts A and B.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare — Parts A, B, C and D",
  "q": "Which statement about Medicare Advantage drug coverage is accurate?",
  "opts": [
   "It includes Parts A and B and usually Part D",
   "It includes only Part D",
   "It always includes every drug benefit",
   "It replaces Medicaid eligibility"
  ],
  "why": "Medicare Advantage includes A and B benefits and usually drug coverage; not every plan includes Part D.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare — Parts A, B, C and D",
  "q": "Which statement describes Medicare enrollment?",
  "opts": [
   "It is a federal health insurance program with individual enrollment",
   "It is a state-only family policy",
   "It is exclusively employer-provided insurance",
   "It is a workers' compensation policy"
  ],
  "why": "Medicare is federally administered and coverage is individual.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare — Parts A, B, C and D",
  "q": "At what age do most people first become eligible for Medicare?",
  "opts": [
   "65",
   "18",
   "50",
   "70"
  ],
  "why": "Most people qualify at age 65; certain disabilities, ESRD or ALS may allow earlier eligibility. Supplemental official reference: Medicare.gov.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare terminology",
  "q": "After Medicare processes a claim, it automatically sends claim information to another participating insurer. What is this called?",
  "opts": [
   "Medicare crossover",
   "Claim rejection",
   "Charge entry",
   "Prior authorization"
  ],
  "why": "Crossover transfers processed claim data to another payer for its review.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare terminology",
  "q": "Which crossover remark code indicates that claim information has also been forwarded to Medicaid?",
  "opts": [
   "MA07",
   "MA18",
   "CO-45",
   "PR-1"
  ],
  "why": "X12 identifies MA07 as the Medicaid forwarding alert.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare terminology",
  "q": "Which remark code indicates that claim information is also being sent to the patient's supplemental insurer?",
  "opts": [
   "MA18",
   "MA07",
   "CO-29",
   "PR-2"
  ],
  "why": "X12 identifies MA18 as the supplemental insurer forwarding alert.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare terminology",
  "q": "A patient qualifies for both Medicare and Medicaid. What is this called?",
  "opts": [
   "Dual eligibility",
   "Medicare Advantage",
   "Medicaid spend down",
   "Private insurance enrollment"
  ],
  "why": "Dual eligibility means eligibility for both Medicare and Medicaid.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare terminology",
  "q": "What does PTAN stand for?",
  "opts": [
   "Provider Transaction Access Number",
   "Patient Treatment Authorization Number",
   "Primary Transaction Account Number",
   "Provider Tax Assessment Number"
  ],
  "why": "PTAN is an identifier assigned to an enrolled Medicare provider or supplier.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare terminology",
  "q": "What does MAC stand for in Medicare claims processing?",
  "opts": [
   "Medicare Administrative Contractor",
   "Medical Authorization Code",
   "Medicaid Account Coordinator",
   "Managed Advantage Coverage"
  ],
  "why": "A MAC administers Medicare fee-for-service claims and related functions in its jurisdiction.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare terminology",
  "q": "What does DME stand for?",
  "opts": [
   "Durable Medical Equipment",
   "Direct Medical Enrollment",
   "Diagnostic Medical Eligibility",
   "Deferred Medical Expense"
  ],
  "why": "DME means durable medical equipment, such as covered equipment for ongoing medical use.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Medicare terminology",
  "q": "What does FFS mean?",
  "opts": [
   "Fee-for-Service",
   "Federal Filing System",
   "Fee-Free Supplement",
   "Final Financial Statement"
  ],
  "why": "Fee-for-service is a reimbursement method based on services delivered.",
  "studySource": "Study reference: handwritten notes p. 6–8."
 },
 {
  "topic": "Timely filing and fee schedule",
  "q": "What is the timely filing limit?",
  "opts": [
   "The deadline for submitting a claim",
   "The amount payable to the patient",
   "The time allotted for an appointment",
   "The policy renewal date"
  ],
  "why": "A timely filing limit is the payer's claim submission deadline.",
  "studySource": "Study reference: handwritten notes p. 7."
 },
 {
  "topic": "Timely filing and fee schedule",
  "q": "A provider submits a claim after the applicable filing deadline. Which adjustment reason commonly identifies expired filing time?",
  "opts": [
   "CO-29",
   "CO-45",
   "PR-1",
   "MA18"
  ],
  "why": "CARC 29 means the filing time limit expired; CO indicates contractual obligation when used with that reason.",
  "studySource": "Study reference: handwritten notes p. 7."
 },
 {
  "topic": "Timely filing and fee schedule",
  "q": "One payer allows 90 days and another allows 120 days to submit a claim. What should a biller follow?",
  "opts": [
   "The applicable payer's filing rule",
   "The longer deadline for every payer",
   "A universal 30-day deadline",
   "The date the patient pays"
  ],
  "why": "Filing limits vary by payer. The 90- and 120-day periods are examples, not universal rules.",
  "studySource": "Study reference: handwritten notes p. 7."
 },
 {
  "topic": "Timely filing and fee schedule",
  "q": "What is a fee schedule?",
  "opts": [
   "A list of payment or allowed rates for services",
   "A list of patient appointment dates",
   "A record of staff salaries",
   "A list of member IDs"
  ],
  "why": "Fee schedules establish reimbursement rates for services.",
  "studySource": "Study reference: handwritten notes p. 7."
 },
 {
  "topic": "Timely filing and fee schedule",
  "q": "A contracted service is billed above the agreed allowed rate. Which reason code commonly identifies the excess?",
  "opts": [
   "CO-45",
   "CO-29",
   "MA07",
   "PR-3"
  ],
  "why": "CARC 45 concerns charges above a fee arrangement; CO-45 represents a contractual adjustment when applicable.",
  "studySource": "Study reference: handwritten notes p. 7."
 },
 {
  "topic": "In-network and out-of-network",
  "q": "What makes a provider in-network for a health plan?",
  "opts": [
   "A participating contract with the plan",
   "The provider treats only Medicare patients",
   "The provider always works in a hospital",
   "The patient has already paid"
  ],
  "why": "An in-network provider has an agreement with the plan.",
  "studySource": "Study reference: handwritten notes p. 8."
 },
 {
  "topic": "In-network and out-of-network",
  "q": "Which statement best describes an out-of-network provider?",
  "opts": [
   "The provider has no participating agreement with that plan",
   "The provider has no medical license",
   "The provider cannot submit claims",
   "The provider has no patients"
  ],
  "why": "Out-of-network status means the provider is not contracted with the particular plan.",
  "studySource": "Study reference: handwritten notes p. 8."
 },
 {
  "topic": "In-network and out-of-network",
  "q": "Why may an in-network service cost a patient less?",
  "opts": [
   "The plan has negotiated rates with the provider",
   "The service is always completely free",
   "The payer never reviews the claim",
   "All deductibles are automatically waived"
  ],
  "why": "Negotiated rates and network benefits can reduce patient costs.",
  "studySource": "Study reference: handwritten notes p. 8."
 },
 {
  "topic": "In-network and out-of-network",
  "q": "Which cost-sharing items may a patient owe even for an in-network covered service?",
  "opts": [
   "Deductible, copay or coinsurance",
   "The insurer's administrative payroll",
   "A claim's contractual adjustment in every case",
   "A provider's license renewal fee"
  ],
  "why": "Network participation does not eliminate applicable patient cost sharing.",
  "studySource": "Study reference: handwritten notes p. 8."
 },
 {
  "topic": "In-network and out-of-network",
  "q": "What can happen when a patient chooses an out-of-network provider?",
  "opts": [
   "Higher patient costs or limited coverage, depending on plan and protections",
   "All services become free",
   "The provider becomes in-network automatically",
   "All claims must be paid in full"
  ],
  "why": "Out-of-network benefits and balance-billing protections vary; check the plan and applicable rules.",
  "studySource": "Study reference: handwritten notes p. 8."
 },
 {
  "topic": "Managed care plans",
  "q": "What does HMO stand for?",
  "opts": [
   "Health Maintenance Organization",
   "Hospital Medical Office",
   "Health Management Option",
   "Home Medical Organization"
  ],
  "why": "HMO is Health Maintenance Organization.",
  "studySource": "Study reference: handwritten notes p. 9."
 },
 {
  "topic": "Managed care plans",
  "q": "What does PPO stand for?",
  "opts": [
   "Preferred Provider Organization",
   "Patient Payment Office",
   "Primary Policy Option",
   "Professional Provider Order"
  ],
  "why": "PPO is Preferred Provider Organization.",
  "studySource": "Study reference: handwritten notes p. 9."
 },
 {
  "topic": "Managed care plans",
  "q": "In the managed care plan list, what does POS stand for?",
  "opts": [
   "Point of Service",
   "Payment of Services",
   "Provider Office System",
   "Place of Service code"
  ],
  "why": "Here POS means a Point of Service insurance plan, not the billing location code.",
  "studySource": "Study reference: handwritten notes p. 9."
 },
 {
  "topic": "Medigap",
  "q": "Who sells Medicare Supplement Insurance (Medigap)?",
  "opts": [
   "Private insurance companies",
   "Hospital registration teams",
   "The Medicaid eligibility office exclusively",
   "A clearinghouse"
  ],
  "why": "Medigap policies are sold by private insurers.",
  "studySource": "Study reference: handwritten notes p. 9."
 },
 {
  "topic": "Medigap",
  "q": "What is the main purpose of Medigap?",
  "opts": [
   "To help pay certain out-of-pocket costs for services covered by Original Medicare",
   "To replace Medicare with Medicaid",
   "To provide every service excluded by Medicare",
   "To replace workers' compensation"
  ],
  "why": "Medigap supplements Original Medicare cost sharing; it does not cover every excluded service.",
  "studySource": "Study reference: handwritten notes p. 9."
 },
 {
  "topic": "Medigap",
  "q": "Does every Medigap plan cover the Medicare deductible?",
  "opts": [
   "No, benefits depend on the specific plan",
   "Yes, every plan covers all deductibles",
   "Yes, but only for Part D drugs",
   "No, because Medigap never pays any cost sharing"
  ],
  "why": "Medigap benefits differ by plan. See Medicare.gov for plan-specific benefits.",
  "studySource": "Study reference: handwritten notes p. 9."
 },
 {
  "topic": "Medicare Secondary Payer (MSP)",
  "q": "What does MSP stand for?",
  "opts": [
   "Medicare Secondary Payer",
   "Medical Service Provider",
   "Medicaid Supplement Plan",
   "Monthly Service Premium"
  ],
  "why": "MSP rules determine circumstances in which another payer pays before Medicare.",
  "studySource": "Study reference: handwritten notes p. 9."
 },
 {
  "topic": "Medicare Secondary Payer (MSP)",
  "q": "Which MSP code identifies a working-aged beneficiary with applicable employer group health coverage?",
  "opts": [
   "12",
   "13",
   "15",
   "47"
  ],
  "why": "MSP value code 12 identifies working-aged group coverage.",
  "studySource": "Study reference: handwritten notes p. 9."
 },
 {
  "topic": "Medicare Secondary Payer (MSP)",
  "q": "Which MSP code identifies the applicable employer group coverage during the ESRD coordination period?",
  "opts": [
   "13",
   "12",
   "14",
   "43"
  ],
  "why": "MSP value code 13 is associated with ESRD coordination with employer group coverage.",
  "studySource": "Study reference: handwritten notes p. 9."
 },
 {
  "topic": "Medicare Secondary Payer (MSP)",
  "q": "Which pair correctly matches MSP codes with their categories?",
  "opts": [
   "14 — no-fault/auto; 15 — workers' compensation",
   "14 — workers' compensation; 15 — ESRD",
   "14 — disability; 15 — working aged",
   "14 — federal agency; 15 — liability"
  ],
  "why": "Codes 14 and 15 identify no-fault coverage and workers' compensation respectively.",
  "studySource": "Study reference: handwritten notes p. 9."
 },
 {
  "topic": "Medicare Secondary Payer (MSP)",
  "q": "Which pair of MSP codes is correctly matched?",
  "opts": [
   "16 — other federal agency; 47 — liability insurance",
   "16 — working aged; 47 — ESRD",
   "16 — no-fault; 47 — disability",
   "16 — workers' compensation; 47 — Black Lung"
  ],
  "why": "CMS identifies 16 as federal agency and 47 as liability coverage.",
  "studySource": "Study reference: handwritten notes p. 9."
 },
 {
  "topic": "Medicare Secondary Payer (MSP)",
  "q": "Which set of MSP code mappings is correct?",
  "opts": [
   "41 — Black Lung; 42 — Veterans Affairs; 43 — disability group coverage",
   "41 — no-fault; 42 — ESRD; 43 — working aged",
   "41 — liability; 42 — disability; 43 — workers' compensation",
   "41 — federal agency; 42 — no-fault; 43 — liability"
  ],
  "why": "CMS confirms these code categories; specific eligibility conditions apply.",
  "studySource": "Study reference: handwritten notes p. 9."
 },
 {
  "topic": "Medicaid (MCD)",
  "q": "When another legally responsible insurer covers a Medicaid beneficiary's service, which payer generally pays first?",
  "opts": [
   "The other liable insurer",
   "Medicaid in every case",
   "The patient regardless of coverage",
   "The provider's bank"
  ],
  "why": "Medicaid is generally payer of last resort; applicable exceptions exist.",
  "studySource": "Study reference: handwritten notes p. 10."
 },
 {
  "topic": "Medicaid (MCD)",
  "q": "Which statement describes Medicaid funding and administration?",
  "opts": [
   "Joint federal and state program following applicable state rules",
   "A privately funded plan with no state involvement",
   "A program only for military personnel",
   "A federal program exclusively for people over 65"
  ],
  "why": "Medicaid is a joint federal-state program. See Medicaid.gov for program details.",
  "studySource": "Study reference: handwritten notes p. 10."
 },
 {
  "topic": "Medicaid (MCD)",
  "q": "An eligible medically needy person has income above the state limit and incurs qualifying medical expenses to meet the limit. What is this process called?",
  "opts": [
   "Medicaid spend down",
   "Medicare crossover",
   "Medigap enrollment",
   "Claim adjudication"
  ],
  "why": "Spend down may establish eligibility in applicable state programs when qualifying expenses meet the required amount.",
  "studySource": "Study reference: handwritten notes p. 10."
 },
 {
  "topic": "Medicaid (MCD)",
  "q": "What does retroactive Medicaid eligibility mean?",
  "opts": [
   "Coverage may apply to a prior period if the eligibility and state rules allow it",
   "All earlier claims are automatically payable forever",
   "Coverage only starts after the patient's next visit",
   "A new Medicare Part C plan is created"
  ],
  "why": "Retroactive eligibility concerns earlier service dates, subject to applicable eligibility and program rules.",
  "studySource": "Study reference: handwritten notes p. 10."
 },
 {
  "topic": "Medicaid (MCD)",
  "q": "What does MMC mean in the Medicaid section?",
  "opts": [
   "Medicaid Managed Care",
   "Medical Member Claim",
   "Medicare Monthly Coverage",
   "Managed Medicare Crossover"
  ],
  "why": "MMC refers to Medicaid Managed Care.",
  "studySource": "Study reference: handwritten notes p. 10."
 },
 {
  "topic": "SCHIP / CHIP",
  "q": "What does SCHIP stand for?",
  "opts": [
   "State Children's Health Insurance Program",
   "Supplemental Care Hospital Insurance Policy",
   "State Claim Handling Insurance Plan",
   "Senior Citizens Health Insurance Program"
  ],
  "why": "SCHIP is the historical name for the Children's Health Insurance Program (CHIP).",
  "studySource": "Study reference: handwritten notes p. 10."
 },
 {
  "topic": "SCHIP / CHIP",
  "q": "Which group is CHIP mainly intended to cover?",
  "opts": [
   "Eligible children in families earning too much for Medicaid but unable to afford private coverage",
   "Only people aged 65 and older",
   "Only active-duty military members",
   "Only injured employees"
  ],
  "why": "CHIP helps eligible children whose families fall within the applicable income and coverage criteria.",
  "studySource": "Study reference: handwritten notes p. 10."
 },
 {
  "topic": "TRICARE",
  "q": "Which group is TRICARE primarily designed to serve?",
  "opts": [
   "Eligible uniformed service members, retirees and their eligible families",
   "All Medicaid beneficiaries",
   "Only patients with private employer coverage",
   "All children regardless of eligibility"
  ],
  "why": "TRICARE is the military health program for eligible beneficiaries.",
  "studySource": "Study reference: handwritten notes p. 11."
 },
 {
  "topic": "TRICARE",
  "q": "Which two regions make up the TRICARE regional structure in the United States?",
  "opts": [
   "East and West",
   "North and South",
   "Central and Pacific",
   "Urban and Rural"
  ],
  "why": "The TRICARE regional structure in the United States is East and West. TRICARE Standard and Extra are historical plans replaced by Select in 2018.",
  "studySource": "Study reference: handwritten notes p. 11."
 },
 {
  "topic": "CHAMPVA",
  "q": "What does CHAMPVA stand for?",
  "opts": [
   "Civilian Health and Medical Program of the Department of Veterans Affairs",
   "Children's Health and Medical Program for Veterans",
   "Civilian Hospital and Managed Payment for Veterans",
   "Commercial Health and Medical Plan for Veterans"
  ],
  "why": "CHAMPVA is a VA health benefits program.",
  "studySource": "Study reference: handwritten notes p. 11."
 },
 {
  "topic": "CHAMPVA",
  "q": "Which person may qualify for CHAMPVA, subject to VA eligibility rules?",
  "opts": [
   "An eligible spouse or dependent child of a qualifying disabled or deceased veteran who is not eligible for TRICARE",
   "Every active-duty service member automatically",
   "Every person with an employer policy",
   "Every Medicare beneficiary automatically"
  ],
  "why": "CHAMPVA is for qualifying family members and survivors who meet VA requirements, including applicable TRICARE exclusions.",
  "studySource": "Study reference: handwritten notes p. 11."
 },
 {
  "topic": "CHAMPVA",
  "q": "A CHAMPVA beneficiary also has an ordinary commercial health insurance policy. Which plan normally pays first?",
  "opts": [
   "Commercial insurance",
   "CHAMPVA in every situation",
   "Both must pay first",
   "Neither can pay"
  ],
  "why": "CHAMPVA generally pays after other ordinary insurance, but exceptions include Medicaid; it is not always secondary.",
  "studySource": "Study reference: handwritten notes p. 11."
 }
]);
const day2Part2Start=day1Bank.length;
day1Bank.push(...[
 {
  "topic": "Workers' Compensation (WC)",
  "q": "What does WC stand for in liability insurance?",
  "opts": [
   "Workers' Compensation",
   "Written Consent",
   "Waiver of Coverage",
   "Weekly Contribution"
  ],
  "why": "WC is the abbreviation for workers' compensation.",
  "studySource": "Study basis: BRCM (1), p. 12; MCQ p. 3; U.S. Department of Labor, Workers' Compensation (dol.gov/general/topic/workcomp)."
 },
 {
  "topic": "Workers' Compensation (WC)",
  "q": "Which type of coverage addresses qualifying injuries or illnesses arising from employment?",
  "opts": [
   "Workers' compensation",
   "Medicare Part D",
   "Medigap",
   "Ordinary auto collision coverage"
  ],
  "why": "Workers' compensation is intended for covered occupational injuries and diseases.",
  "studySource": "Study basis: BRCM (1), p. 12; MCQ p. 3; U.S. Department of Labor, Workers' Compensation (dol.gov/general/topic/workcomp)."
 },
 {
  "topic": "Workers' Compensation (WC)",
  "q": "A warehouse employee fractures an arm while performing assigned duties. Which coverage should be investigated first for the work injury?",
  "opts": [
   "Workers' compensation",
   "Medicare supplement",
   "Personal dental insurance",
   "Individual life insurance"
  ],
  "why": "A work-related injury may be covered under the employer's workers' compensation arrangements.",
  "studySource": "Study basis: BRCM (1), p. 12; MCQ p. 3; U.S. Department of Labor, Workers' Compensation (dol.gov/general/topic/workcomp)."
 },
 {
  "topic": "Workers' Compensation (WC)",
  "q": "An employee develops an occupational disease after prolonged workplace exposure. Which insurance may cover this condition?",
  "opts": [
   "Workers' compensation",
   "Auto medical payments coverage",
   "Medicare Part D exclusively",
   "Homeowners' property coverage"
  ],
  "why": "Occupational diseases may qualify under workers' compensation rules.",
  "studySource": "Study basis: BRCM (1), p. 12; MCQ p. 3; U.S. Department of Labor, Workers' Compensation (dol.gov/general/topic/workcomp)."
 },
 {
  "topic": "Workers' Compensation (WC)",
  "q": "Which of these is least likely to be a workers' compensation claim?",
  "opts": [
   "An unrelated routine checkup with no work-related condition",
   "A covered injury from operating workplace equipment",
   "A covered illness caused by workplace exposure",
   "A covered occupational disease"
  ],
  "why": "Workers' compensation is tied to employment-related conditions, not unrelated routine medical care.",
  "studySource": "Study basis: BRCM (1), p. 12; MCQ p. 3; U.S. Department of Labor, Workers' Compensation (dol.gov/general/topic/workcomp)."
 },
 {
  "topic": "Workers' Compensation (WC)",
  "q": "Which benefit may accompany medical treatment for a qualifying work injury?",
  "opts": [
   "Wage replacement for eligible lost work time",
   "Automatic lifetime salary without conditions",
   "Refund of every insurance premium",
   "Payment for unrelated vehicle repairs"
  ],
  "why": "Workers' compensation programs can provide wage replacement and other benefits under applicable rules.",
  "studySource": "Study basis: BRCM (1), p. 12; MCQ p. 3; U.S. Department of Labor, Workers' Compensation (dol.gov/general/topic/workcomp)."
 },
 {
  "topic": "Workers' Compensation (WC)",
  "q": "A Medicare beneficiary has an accepted workers' compensation claim for a job-related injury. Which payer normally has primary responsibility for covered treatment of that injury?",
  "opts": [
   "Workers' compensation",
   "Medicare automatically",
   "Medigap automatically",
   "The patient automatically"
  ],
  "why": "Under CMS Medicare Secondary Payer rules, workers' compensation is primary for covered job-related treatment.",
  "studySource": "Study basis: BRCM (1), p. 12; MCQ p. 3; U.S. Department of Labor, Workers' Compensation (dol.gov/general/topic/workcomp)."
 },
 {
  "topic": "Workers' Compensation (WC)",
  "q": "A worker's injury claim has not yet been accepted. What is the safest billing action?",
  "opts": [
   "Verify the claim status and applicable coverage before assuming payment",
   "Assume workers' compensation will pay every charge",
   "Treat it as an accepted claim without checking",
   "Change the injury to a non-work-related condition"
  ],
  "why": "An occupational injury does not by itself establish that a particular claim has been accepted. This is a practice scenario, not a quoted training rule.",
  "studySource": "Study basis: BRCM (1), p. 12; MCQ p. 3; U.S. Department of Labor, Workers' Compensation (dol.gov/general/topic/workcomp)."
 },
 {
  "topic": "Adjuster",
  "q": "What is an insurance adjuster's main function?",
  "opts": [
   "Investigating and evaluating insurance claims",
   "Assigning clinical diagnosis codes",
   "Performing medical treatment",
   "Scheduling patient appointments"
  ],
  "why": "An adjuster assesses a claim and its potential payment or settlement under the insurance policy.",
  "studySource": "Study basis: BRCM (1), p. 12; California Department of Insurance, Automobile Insurance Terms; NAIC Glossary."
 },
 {
  "topic": "Adjuster",
  "q": "Who would normally assess the reported circumstances and loss for an assigned auto insurance claim?",
  "opts": [
   "Claims adjuster",
   "Primary care physician",
   "Medical coder",
   "Patient's employer in every case"
  ],
  "why": "Evaluating a reported insured loss is an adjuster's responsibility.",
  "studySource": "Study basis: BRCM (1), p. 12; California Department of Insurance, Automobile Insurance Terms; NAIC Glossary."
 },
 {
  "topic": "Adjuster",
  "q": "A representative needs an update on an assigned liability claim. Which contact is most directly relevant?",
  "opts": [
   "The assigned claims adjuster or insurer's claims department",
   "The provider's clinical transcription team",
   "The patient's pharmacist",
   "An unrelated insurance sales agent"
  ],
  "why": "An assigned adjuster or claims department can be the relevant contact for the claim.",
  "studySource": "Study basis: BRCM (1), p. 12; California Department of Insurance, Automobile Insurance Terms; NAIC Glossary."
 },
 {
  "topic": "Adjuster",
  "q": "An adjuster requests records to assess a reported injury. What is the purpose of this review?",
  "opts": [
   "To evaluate the claim and the covered loss",
   "To create a new diagnosis without a clinician",
   "To change the original accident date",
   "To guarantee every charge is paid"
  ],
  "why": "An adjuster evaluates claim information; a request for records is not a payment guarantee.",
  "studySource": "Study basis: BRCM (1), p. 12; California Department of Insurance, Automobile Insurance Terms; NAIC Glossary."
 },
 {
  "topic": "Adjuster",
  "q": "Which activity is outside the normal role of an insurance claims adjuster?",
  "opts": [
   "Prescribing medication to an injured patient",
   "Investigating claim circumstances",
   "Reviewing the extent of a loss",
   "Evaluating payment under policy terms"
  ],
  "why": "Prescribing medication is a clinical activity, not an adjuster's claim evaluation function.",
  "studySource": "Study basis: BRCM (1), p. 12; California Department of Insurance, Automobile Insurance Terms; NAIC Glossary."
 },
 {
  "topic": "Adjuster",
  "q": "What is the distinction between an adjuster and a payment poster?",
  "opts": [
   "An adjuster evaluates the insurance claim; a poster records the payer's decision and payment",
   "Both prescribe treatment",
   "An adjuster schedules visits; a poster determines legal liability",
   "Both issue insurance policies"
  ],
  "why": "Their functions differ: claim evaluation versus recording payment information in the billing system.",
  "studySource": "Study basis: BRCM (1), p. 12; California Department of Insurance, Automobile Insurance Terms; NAIC Glossary."
 },
 {
  "topic": "DOI, DOL and injury/accident dates",
  "q": "What does DOI stand for in the workers' compensation terminology?",
  "opts": [
   "Date of Injury",
   "Date of Insurance",
   "Date of Invoice",
   "Date of Investigation"
  ],
  "why": "DOI stands for Date of Injury.",
  "studySource": "Study basis: BRCM (1), p. 12; applied practice scenarios based on the date terminology."
 },
 {
  "topic": "DOI, DOL and injury/accident dates",
  "q": "What does DOL stand for in the accident and liability terminology?",
  "opts": [
   "Date of Loss",
   "Date of Liability",
   "Date of Listing",
   "Date of Ledger"
  ],
  "why": "DOL stands for Date of Loss.",
  "studySource": "Study basis: BRCM (1), p. 12; applied practice scenarios based on the date terminology."
 },
 {
  "topic": "DOI, DOL and injury/accident dates",
  "q": "A worker suffers a sudden injury on June 4 and receives treatment on June 6. What is the DOI for this incident?",
  "opts": [
   "June 4",
   "June 6",
   "The claim submission date",
   "The payment posting date"
  ],
  "why": "In this example the injury occurred on June 4; the treatment date is separate.",
  "studySource": "Study basis: BRCM (1), p. 12; applied practice scenarios based on the date terminology."
 },
 {
  "topic": "DOI, DOL and injury/accident dates",
  "q": "A vehicle collision causes a loss on July 8, and the insurer is notified on July 10. Which date is the DOL for this incident?",
  "opts": [
   "July 8",
   "July 10",
   "The policy renewal date",
   "The check issue date"
  ],
  "why": "The loss occurred on July 8, not on the date the insurer was notified.",
  "studySource": "Study basis: BRCM (1), p. 12; applied practice scenarios based on the date terminology."
 },
 {
  "topic": "DOI, DOL and injury/accident dates",
  "q": "A patient is injured in a car accident on August 12 and attends a follow-up visit on August 20. Which is the accident date?",
  "opts": [
   "August 12",
   "August 20",
   "The date of claim adjudication",
   "The date of premium payment"
  ],
  "why": "The accident date records when the incident occurred, even if follow-up occurs later.",
  "studySource": "Study basis: BRCM (1), p. 12; applied practice scenarios based on the date terminology."
 },
 {
  "topic": "DOI, DOL and injury/accident dates",
  "q": "Which distinction is correct for an injury claim with treatment on a later day?",
  "opts": [
   "DOI identifies when the injury occurred; date of service identifies when care was provided",
   "DOI and date of service must always match",
   "DOI is the date the insurer sends payment",
   "Date of service is always the accident date"
  ],
  "why": "Injury dates and service dates represent different events.",
  "studySource": "Study basis: BRCM (1), p. 12; applied practice scenarios based on the date terminology."
 },
 {
  "topic": "DOI, DOL and injury/accident dates",
  "q": "The patient's accident date is unclear in the records. What should the representative do?",
  "opts": [
   "Verify the actual incident date from appropriate documentation before entering it",
   "Use the payment date as the accident date",
   "Invent a date to complete the claim",
   "Use the date of birth instead"
  ],
  "why": "A billing representative should not invent missing claim details. This is an applied data-accuracy scenario.",
  "studySource": "Study basis: BRCM (1), p. 12; applied practice scenarios based on the date terminology."
 },
 {
  "topic": "DOI, DOL and injury/accident dates",
  "q": "Why is it important to associate the correct injury or loss date with an accident claim?",
  "opts": [
   "It helps identify the relevant incident and coverage record",
   "It establishes the final payment amount by itself",
   "It replaces the member's identity",
   "It eliminates the need for all other claim information"
  ],
  "why": "Accurate dates help distinguish incidents and support claim verification; they do not establish coverage alone.",
  "studySource": "Study basis: BRCM (1), p. 12; applied practice scenarios based on the date terminology."
 },
 {
  "topic": "Managed Care Organization (MCO)",
  "q": "What is the full form of MCO?",
  "opts": [
   "Managed Care Organization",
   "Medical Claims Office",
   "Member Coverage Option",
   "Medicare Crossover Order"
  ],
  "why": "MCO is Managed Care Organization.",
  "studySource": "Study basis: BRCM (1), p. 12; Medicaid.gov, Managed Care and List of Commonly Used Acronyms."
 },
 {
  "topic": "Managed Care Organization (MCO)",
  "q": "What is the general role of a managed care organization?",
  "opts": [
   "Organizing or managing delivery of covered healthcare services for enrolled members",
   "Recording the date of a car accident",
   "Determining a driver's legal fault",
   "Printing patient payment receipts only"
  ],
  "why": "Managed care organizations arrange covered services and manage healthcare delivery.",
  "studySource": "Study basis: BRCM (1), p. 12; Medicaid.gov, Managed Care and List of Commonly Used Acronyms."
 },
 {
  "topic": "Managed Care Organization (MCO)",
  "q": "Which example most clearly represents managed care?",
  "opts": [
   "An organization arranging covered services through a participating provider network",
   "An auto adjuster inspecting a damaged car",
   "An employee reporting a workplace injury",
   "A patient recording an accident date"
  ],
  "why": "Provider networks are a common component of managed care arrangements.",
  "studySource": "Study basis: BRCM (1), p. 12; Medicaid.gov, Managed Care and List of Commonly Used Acronyms."
 },
 {
  "topic": "Managed Care Organization (MCO)",
  "q": "A member belongs to a managed care plan. What should be checked before assuming a service is covered?",
  "opts": [
   "The applicable plan's benefits, network and authorization requirements",
   "Only the member's date of birth",
   "Only the provider's preferred payment method",
   "The auto accident date regardless of the service"
  ],
  "why": "Coverage and utilization requirements depend on the plan. This is an applied insurance-verification example.",
  "studySource": "Study basis: BRCM (1), p. 12; Medicaid.gov, Managed Care and List of Commonly Used Acronyms."
 },
 {
  "topic": "Managed Care Organization (MCO)",
  "q": "Which statement best distinguishes an MCO from an insurance adjuster?",
  "opts": [
   "An MCO manages covered healthcare delivery; an adjuster evaluates insurance claims",
   "Both terms mean date of loss",
   "An MCO is a type of accident date",
   "An adjuster is always the member's PCP"
  ],
  "why": "The terms refer to different organizational and claims functions.",
  "studySource": "Study basis: BRCM (1), p. 12; Medicaid.gov, Managed Care and List of Commonly Used Acronyms."
 },
 {
  "topic": "Subrogation",
  "q": "What does subrogation mean in insurance?",
  "opts": [
   "Seeking recovery from a responsible third party after paying a covered loss",
   "Entering a diagnosis code",
   "Collecting a regular insurance premium",
   "Changing an appointment date"
  ],
  "why": "Subrogation is a mechanism by which an insurer may recover money from a legally responsible party after paying a loss.",
  "studySource": "Study basis: BRCM (1), p. 12; NAIC Glossary; California Department of Insurance, Automobile Insurance Terms."
 },
 {
  "topic": "Subrogation",
  "q": "An insurer pays for a covered accident loss and then pursues the responsible third party for reimbursement. Which process is illustrated?",
  "opts": [
   "Subrogation",
   "Eligibility verification",
   "Charge entry",
   "Appointment scheduling"
  ],
  "why": "The payer's attempt to recover its payment from the responsible party is subrogation.",
  "studySource": "Study basis: BRCM (1), p. 12; NAIC Glossary; California Department of Insurance, Automobile Insurance Terms."
 },
 {
  "topic": "Subrogation",
  "q": "What is generally being recovered in a subrogation action?",
  "opts": [
   "Money previously paid for a covered loss",
   "A patient's date of birth",
   "A new medical diagnosis",
   "A provider's entire unrelated revenue"
  ],
  "why": "Subrogation concerns recovery of covered amounts paid, subject to applicable rights and rules.",
  "studySource": "Study basis: BRCM (1), p. 12; NAIC Glossary; California Department of Insurance, Automobile Insurance Terms."
 },
 {
  "topic": "Subrogation",
  "q": "Which party is usually the target of a subrogation recovery effort?",
  "opts": [
   "The legally responsible third party or its insurer",
   "Any unrelated patient",
   "The clinician solely because treatment was delivered",
   "The appointment scheduler"
  ],
  "why": "Recovery is directed toward a responsible party when the insurer has applicable recovery rights.",
  "studySource": "Study basis: BRCM (1), p. 12; NAIC Glossary; California Department of Insurance, Automobile Insurance Terms."
 },
 {
  "topic": "Subrogation",
  "q": "Which activity is not subrogation?",
  "opts": [
   "A member paying their ordinary monthly health insurance premium",
   "An insurer seeking reimbursement for an accident loss from a responsible party",
   "A payer exercising an applicable right of recovery after payment",
   "An insurer pursuing a liable third party for covered payments"
  ],
  "why": "Paying a premium maintains coverage; it is not recovery of a paid loss.",
  "studySource": "Study basis: BRCM (1), p. 12; NAIC Glossary; California Department of Insurance, Automobile Insurance Terms."
 },
 {
  "topic": "Subrogation",
  "q": "What is the difference between an initial insurance payment and subrogation?",
  "opts": [
   "An initial payment covers a loss; subrogation may recover that payment from a responsible party",
   "Both terms refer only to booking a medical appointment",
   "Subrogation means no claim can ever be paid",
   "An initial payment automatically proves that a third party is liable"
  ],
  "why": "An insurer may pay a covered loss before separately exercising recovery rights.",
  "studySource": "Study basis: BRCM (1), p. 12; NAIC Glossary; California Department of Insurance, Automobile Insurance Terms."
 },
 {
  "topic": "MedPay",
  "q": "What does MedPay stand for?",
  "opts": [
   "Medical Payments Coverage",
   "Medicare Payment Policy",
   "Medical Payroll",
   "Member Premium Pay"
  ],
  "why": "MedPay is medical payments coverage, commonly discussed with auto insurance.",
  "studySource": "Study basis: BRCM (1), p. 12; California Department of Insurance, Automobile Insurance Terms; CMS liability/no-fault guidance."
 },
 {
  "topic": "MedPay",
  "q": "What kind of expense can auto MedPay help cover?",
  "opts": [
   "Covered medical expenses resulting from an automobile accident",
   "Routine vehicle servicing",
   "A replacement car battery",
   "An unrelated monthly insurance premium"
  ],
  "why": "Auto medical payments coverage can help with covered accident-related medical expenses.",
  "studySource": "Study basis: BRCM (1), p. 12; California Department of Insurance, Automobile Insurance Terms; CMS liability/no-fault guidance."
 },
 {
  "topic": "MedPay",
  "q": "Does auto MedPay generally require the covered person to establish that another driver caused the accident before eligible benefits can be paid?",
  "opts": [
   "No, it can pay covered expenses regardless of fault",
   "Yes, it always requires a court judgment",
   "Yes, it pays only when a doctor is at fault",
   "No, because it covers every medical expense without limits"
  ],
  "why": "MedPay is generally no-fault medical coverage, subject to policy terms and limits.",
  "studySource": "Study basis: BRCM (1), p. 12; California Department of Insurance, Automobile Insurance Terms; CMS liability/no-fault guidance."
 },
 {
  "topic": "MedPay",
  "q": "A covered passenger needs medical care after a car collision. Which auto policy benefit is specifically intended to help with those medical expenses regardless of fault?",
  "opts": [
   "MedPay",
   "Collision coverage for vehicle damage",
   "Comprehensive vehicle property coverage",
   "Roadside assistance"
  ],
  "why": "MedPay can cover qualifying medical expenses for covered vehicle occupants.",
  "studySource": "Study basis: BRCM (1), p. 12; California Department of Insurance, Automobile Insurance Terms; CMS liability/no-fault guidance."
 },
 {
  "topic": "MedPay",
  "q": "A policy has a $5,000 MedPay limit. Eligible accident medical expenses total $6,000 and no prior payments have used the limit. What is the most the policy can pay under that limit?",
  "opts": [
   "$5,000",
   "$6,000",
   "$11,000",
   "$0 automatically"
  ],
  "why": "A policy limit caps the amount payable under that coverage. This is an illustrative calculation.",
  "studySource": "Study basis: BRCM (1), p. 12; California Department of Insurance, Automobile Insurance Terms; CMS liability/no-fault guidance."
 },
 {
  "topic": "MedPay",
  "q": "A patient has auto MedPay and Medicare for the same covered accident-related treatment. Which coverage is generally primary under Medicare Secondary Payer rules?",
  "opts": [
   "Applicable auto MedPay coverage",
   "Medicare in every case",
   "Medigap in every case",
   "Both are always primary at the same time"
  ],
  "why": "CMS treats MedPay as no-fault coverage that can be primary to Medicare for applicable accident-related services.",
  "studySource": "Study basis: BRCM (1), p. 12; California Department of Insurance, Automobile Insurance Terms; CMS liability/no-fault guidance."
 },
 {
  "topic": "AA, MVA and auto liability",
  "q": "What does AA stand for in your Day 2 Part II accident terminology?",
  "opts": [
   "Automobile Accident",
   "Allowed Amount",
   "Account Adjustment",
   "Advance Authorization"
  ],
  "why": "In this accident context AA means Automobile Accident, not the payment-posting abbreviation for Allowed Amount.",
  "studySource": "Study basis: BRCM (1), pp. 1 and 12; BRCM MCQ, p. 2; CMS liability/no-fault guidance."
 },
 {
  "topic": "AA, MVA and auto liability",
  "q": "What does MVA stand for?",
  "opts": [
   "Motor Vehicle Accident",
   "Medical Verification Account",
   "Member Validation Agreement",
   "Medicare Visit Approval"
  ],
  "why": "MVA stands for Motor Vehicle Accident.",
  "studySource": "Study basis: BRCM (1), pp. 1 and 12; BRCM MCQ, p. 2; CMS liability/no-fault guidance."
 },
 {
  "topic": "AA, MVA and auto liability",
  "q": "A patient needs treatment after a motor vehicle collision. Which type of insurance should be investigated for the accident-related medical costs?",
  "opts": [
   "Applicable auto or motor vehicle insurance",
   "A dental-only policy as the only option",
   "A provider's payroll insurance",
   "A vehicle maintenance contract"
  ],
  "why": "Auto coverage may include accident-related medical benefits; coverage must be verified.",
  "studySource": "Study basis: BRCM (1), pp. 1 and 12; BRCM MCQ, p. 2; CMS liability/no-fault guidance."
 },
 {
  "topic": "AA, MVA and auto liability",
  "q": "Which event would be documented as an MVA rather than a routine medical visit?",
  "opts": [
   "A patient sustains injuries during a car collision",
   "A patient attends an unrelated annual checkup",
   "A member pays a premium",
   "A provider posts an insurance remittance"
  ],
  "why": "MVA refers to an accident involving a motor vehicle.",
  "studySource": "Study basis: BRCM (1), pp. 1 and 12; BRCM MCQ, p. 2; CMS liability/no-fault guidance."
 },
 {
  "topic": "AA, MVA and auto liability",
  "q": "Which statement distinguishes bodily injury liability coverage from MedPay?",
  "opts": [
   "Bodily injury liability addresses legal responsibility for injuries to others; MedPay may cover eligible medical expenses regardless of fault",
   "Both always cover only vehicle repairs",
   "MedPay always requires another driver to be at fault",
   "Bodily injury liability is a government health insurance program"
  ],
  "why": "Liability and no-fault medical payments are different forms of coverage.",
  "studySource": "Study basis: BRCM (1), pp. 1 and 12; BRCM MCQ, p. 2; CMS liability/no-fault guidance."
 },
 {
  "topic": "Commercial insurance and payer categories",
  "q": "Which three payer categories are presented in your training?",
  "opts": [
   "Government or federal insurance, liability insurance and commercial insurance",
   "Hospital, clinic and pharmacy",
   "Patient, physician and coder",
   "Premium, deductible and copay"
  ],
  "why": "These are the three categories shown in the payer classification activity.",
  "studySource": "Study basis: BRCM (1), p. 1; Day2-II, pp. 4 and 7; HealthCare.gov group health plan glossary."
 },
 {
  "topic": "Commercial insurance and payer categories",
  "q": "In the training's payer classification activity, which pair represents liability insurance examples?",
  "opts": [
   "Auto or motor vehicle insurance and workers' compensation",
   "Medicare and Medicaid",
   "Aetna and Humana commercial plans",
   "CHAMPVA and SCHIP"
  ],
  "why": "The exercise groups auto insurance and workers' compensation under liability insurance.",
  "studySource": "Study basis: BRCM (1), p. 1; Day2-II, pp. 4 and 7; HealthCare.gov group health plan glossary."
 },
 {
  "topic": "Commercial insurance and payer categories",
  "q": "Which pair consists of commercial health insurance companies?",
  "opts": [
   "Aetna and Humana",
   "Medicare and Medicaid",
   "TRICARE and CHAMPVA",
   "Workers' compensation and auto insurance"
  ],
  "why": "The activity presents Aetna and Humana as commercial insurer examples; insurers may also administer government program products.",
  "studySource": "Study basis: BRCM (1), p. 1; Day2-II, pp. 4 and 7; HealthCare.gov group health plan glossary."
 },
 {
  "topic": "Commercial insurance and payer categories",
  "q": "Which other commercial payer example appears in the training activity?",
  "opts": [
   "BCBS / AmeriHealth",
   "CHAMPVA",
   "SCHIP",
   "Medicare"
  ],
  "why": "The payer activity includes BCBS / AmeriHealth among commercial insurance examples.",
  "studySource": "Study basis: BRCM (1), p. 1; Day2-II, pp. 4 and 7; HealthCare.gov group health plan glossary."
 },
 {
  "topic": "Commercial insurance and payer categories",
  "q": "A private employer offers ordinary health coverage to its employees and eligible families. What type of plan is this generally called?",
  "opts": [
   "Employer group health plan",
   "Workers' compensation claim",
   "Auto MedPay",
   "Government military health benefit"
  ],
  "why": "An employer group health plan provides health coverage through employment; this is a supplemental plan-type definition.",
  "studySource": "Study basis: BRCM (1), p. 1; Day2-II, pp. 4 and 7; HealthCare.gov group health plan glossary."
 },
 {
  "topic": "Commercial insurance and payer categories",
  "q": "A person buys private health coverage directly for themselves rather than enrolling through their employer. Which plan type best fits?",
  "opts": [
   "Individual health insurance plan",
   "Employer group health plan",
   "Workers' compensation policy",
   "Auto bodily injury liability coverage"
  ],
  "why": "An individual plan is coverage obtained directly rather than through an employer group; this is a supplemental plan-type definition.",
  "studySource": "Study basis: BRCM (1), p. 1; Day2-II, pp. 4 and 7; HealthCare.gov group health plan glossary."
 }
]);
const day3Part1Start=day1Bank.length;
day1Bank.push(...[
 {
  "topic": "Patient types and COB",
  "q": "What are the two patient types used in medical billing?",
  "opts": [
   "New and established patients",
   "Primary and secondary patients",
   "Inpatient and payer",
   "Beneficiary and insurer"
  ],
  "why": "Patient types are new and established.",
  "studySource": "Study basis: handwritten notes pp. 13."
 },
 {
  "topic": "Patient types and COB",
  "q": "What does COB stand for?",
  "opts": [
   "Coordination of Benefits",
   "Calculation of Billing",
   "Contract of Benefits",
   "Claim Order Balance"
  ],
  "why": "COB determines the coordination of benefits when more than one insurance plan is involved.",
  "studySource": "Study basis: handwritten notes pp. 13."
 },
 {
  "topic": "Patient types and COB",
  "q": "What is the main purpose of COB when a patient has multiple insurance plans?",
  "opts": [
   "Determine the order and coordination of payer benefits",
   "Increase the billed charge",
   "Change the diagnosis",
   "Replace the date of service"
  ],
  "why": "COB helps establish which plan processes the claim first and how benefits coordinate.",
  "studySource": "Study basis: handwritten notes pp. 13."
 },
 {
  "topic": "Patient types and COB",
  "q": "Which insurance plan normally processes the claim first under the established COB order?",
  "opts": [
   "Primary insurance",
   "Secondary insurance",
   "Tertiary insurance",
   "Any plan chosen by the patient"
  ],
  "why": "Primary insurance is first in the established payer order.",
  "studySource": "Study basis: handwritten notes pp. 13."
 },
 {
  "topic": "Patient types and COB",
  "q": "Which payer ordinarily reviews the claim after primary insurance has processed it?",
  "opts": [
   "Secondary insurance",
   "Tertiary insurance",
   "Primary insurance again",
   "The patient's employer automatically"
  ],
  "why": "Secondary insurance follows the primary payer, subject to coverage rules.",
  "studySource": "Study basis: handwritten notes pp. 13."
 },
 {
  "topic": "Patient types and COB",
  "q": "A patient has three active policies and the first two have processed the claim. Which plan is next under the established order?",
  "opts": [
   "Tertiary insurance",
   "Primary insurance",
   "Secondary insurance",
   "A fourth insurance policy"
  ],
  "why": "Tertiary insurance is the third payer in the coordination order.",
  "studySource": "Study basis: handwritten notes pp. 13."
 },
 {
  "topic": "Patient types and COB",
  "q": "What is the correct order of the three payer priorities?",
  "opts": [
   "Primary, secondary, tertiary",
   "Tertiary, primary, secondary",
   "Secondary, tertiary, primary",
   "Primary, tertiary, secondary"
  ],
  "why": "The order is primary, secondary and tertiary, subject to applicable coordination of benefits rules.",
  "studySource": "Study basis: handwritten notes pp. 13."
 },
 {
  "topic": "EOB, ERA and adjustment codes",
  "q": "What does EOB mean in payment posting?",
  "opts": [
   "Explanation of Benefits",
   "Electronic Order of Billing",
   "Estimate of Balance",
   "End of Benefits"
  ],
  "why": "An EOB explains the payer's claim processing and benefit decision.",
  "studySource": "Study basis: handwritten notes pp. 13–14."
 },
 {
  "topic": "EOB, ERA and adjustment codes",
  "q": "What does ERA stand for in the remittance workflow?",
  "opts": [
   "Electronic Remittance Advice",
   "Electronic Revenue Account",
   "Estimated Reimbursement Amount",
   "Eligibility Review Advice"
  ],
  "why": "ERA is the electronic remittance sent to providers with claim processing information.",
  "studySource": "Study basis: handwritten notes pp. 13–14."
 },
 {
  "topic": "EOB, ERA and adjustment codes",
  "q": "Which code type gives the reason for a claim payment adjustment?",
  "opts": [
   "CARC — Claim Adjustment Reason Code",
   "RARC — diagnosis code",
   "CPT — payment group code",
   "POS — adjustment reason"
  ],
  "why": "CARCs explain the reasons for differences between billed and processed amounts.",
  "studySource": "Study basis: handwritten notes pp. 13–14."
 },
 {
  "topic": "EOB, ERA and adjustment codes",
  "q": "Which code type provides further explanation of a remittance adjustment?",
  "opts": [
   "RARC — Remittance Advice Remark Code",
   "CPT — Current Procedural Terminology",
   "ICD — diagnosis classification",
   "PTAN — provider identification"
  ],
  "why": "RARCs can supplement the adjustment reason with additional information.",
  "studySource": "Study basis: handwritten notes pp. 13–14."
 },
 {
  "topic": "EOB, ERA and adjustment codes",
  "q": "What does CO-16 commonly indicate on a remittance?",
  "opts": [
   "Missing information or a submission/billing error",
   "Deductible applied",
   "Filing time expired",
   "Benefit maximum reached"
  ],
  "why": "CARC 16 relates to missing information or billing/submission errors; consult the accompanying remark code for details.",
  "studySource": "Study basis: handwritten notes pp. 13–14."
 },
 {
  "topic": "EOB, ERA and adjustment codes",
  "q": "Which adjustment reason identifies that the benefit maximum for the relevant period or occurrence has been reached?",
  "opts": [
   "CO-119",
   "CO-16",
   "PR-2",
   "CO-29"
  ],
  "why": "CARC 119 identifies the applicable benefit maximum being reached.",
  "studySource": "Study basis: handwritten notes pp. 13–14."
 },
 {
  "topic": "EOB, ERA and adjustment codes",
  "q": "What does the group code CO indicate?",
  "opts": [
   "Contractual obligation",
   "Coinsurance only",
   "Coordination order",
   "Cash outstanding"
  ],
  "why": "CO assigns an adjustment to the provider under the applicable contractual or regulatory obligation.",
  "studySource": "Study basis: handwritten notes pp. 13–14."
 },
 {
  "topic": "EOB, ERA and adjustment codes",
  "q": "Which pairing of patient responsibility codes is correct?",
  "opts": [
   "PR-1 deductible, PR-2 coinsurance, PR-3 copay",
   "PR-1 copay, PR-2 deductible, PR-3 coinsurance",
   "PR-1 denial, PR-2 write-off, PR-3 premium",
   "PR-1 coinsurance, PR-2 copay, PR-3 deductible"
  ],
  "why": "The standardized CARCs 1, 2 and 3 identify deductible, coinsurance and copayment respectively; PR indicates patient responsibility.",
  "studySource": "Study basis: handwritten notes pp. 13–14."
 },
 {
  "topic": "Payment amounts and cost sharing",
  "q": "What does BA represent on an EOB worksheet?",
  "opts": [
   "Billed Amount",
   "Balance Adjustment",
   "Benefits Authorization",
   "Bank Amount"
  ],
  "why": "BA is the provider's charge for the service.",
  "studySource": "Study basis: handwritten notes pp. 14–16."
 },
 {
  "topic": "Payment amounts and cost sharing",
  "q": "What is the Allowed Amount (AA) in payment posting?",
  "opts": [
   "The amount recognized or approved by the plan for the service",
   "The total premium paid by a patient",
   "The amount always deposited by the insurer",
   "The amount charged for every unrelated visit"
  ],
  "why": "The allowed amount is the amount recognized for the service; it is not necessarily the actual payer payment.",
  "studySource": "Study basis: handwritten notes pp. 14–16."
 },
 {
  "topic": "Payment amounts and cost sharing",
  "q": "What does Paid Amount (PA) represent?",
  "opts": [
   "The amount the payer actually pays for the claim or service",
   "The original billed charge",
   "The full patient deductible",
   "The amount of a provider's fee reduction"
  ],
  "why": "PA is the actual amount paid by the payer.",
  "studySource": "Study basis: handwritten notes pp. 14–16."
 },
 {
  "topic": "Payment amounts and cost sharing",
  "q": "What is a contractual adjustment?",
  "opts": [
   "The amount adjusted under the applicable provider-payer fee agreement",
   "The patient's monthly premium",
   "A second payment from the insurer",
   "A new charge for the same service"
  ],
  "why": "For the simple contracted claim examples, CA is the difference between billed and allowed amounts.",
  "studySource": "Study basis: handwritten notes pp. 14–16."
 },
 {
  "topic": "Payment amounts and cost sharing",
  "q": "Which term describes a fixed dollar amount the patient pays for a covered visit, when required by the plan?",
  "opts": [
   "Copay",
   "Coinsurance",
   "Contractual adjustment",
   "Premium refund"
  ],
  "why": "Copay is a fixed cost-sharing amount.",
  "studySource": "Study basis: handwritten notes pp. 14–16."
 },
 {
  "topic": "Payment amounts and cost sharing",
  "q": "Which term describes a percentage of the covered cost shared by the patient?",
  "opts": [
   "Coinsurance",
   "Copay",
   "Contractual write-off",
   "Electronic remittance"
  ],
  "why": "Coinsurance is percentage-based cost sharing.",
  "studySource": "Study basis: handwritten notes pp. 14–16."
 },
 {
  "topic": "Payment amounts and cost sharing",
  "q": "What is a deductible?",
  "opts": [
   "An amount the patient pays for applicable covered services before the plan begins sharing those costs",
   "A fixed monthly premium",
   "A discount owed by the provider on every claim",
   "The insurer's final payment"
  ],
  "why": "A deductible must be met for services subject to it, according to the plan.",
  "studySource": "Study basis: handwritten notes pp. 14–16."
 },
 {
  "topic": "Payment amounts and cost sharing",
  "q": "Which option lists four common deductible categories?",
  "opts": [
   "In-network, out-of-network, individual and family",
   "Primary, secondary, tertiary and federal",
   "Copay, coinsurance, premium and billed amount",
   "New, established, inpatient and outpatient"
  ],
  "why": "Deductibles may be categorized as in-network, out-of-network, individual or family.",
  "studySource": "Study basis: handwritten notes pp. 14–16."
 },
 {
  "topic": "Payment amounts and cost sharing",
  "q": "Which amounts commonly contribute to a patient's out-of-pocket cost sharing for covered services?",
  "opts": [
   "Deductible, copay and coinsurance",
   "Provider contractual adjustments and payroll",
   "Insurer's administrative costs",
   "The full billed charge on every claim"
  ],
  "why": "Deductibles, copays and coinsurance are common out-of-pocket costs.",
  "studySource": "Study basis: handwritten notes pp. 14–16."
 },
 {
  "topic": "Payment amounts and cost sharing",
  "q": "What is the contracted rate?",
  "opts": [
   "An agreed reimbursement rate between a provider and payer",
   "The member's monthly premium",
   "The date a claim is submitted",
   "The amount always owed by the patient"
  ],
  "why": "A contracted rate reflects an applicable agreement; in-network providers typically have such arrangements.",
  "studySource": "Study basis: handwritten notes pp. 14–16."
 },
 {
  "topic": "EFT, zero pay, denial, appeal and write-off",
  "q": "Which term describes electronically transferring insurance payment funds to the provider?",
  "opts": [
   "EFT — Electronic Funds Transfer",
   "ERA — Electronic Remittance Advice",
   "EOB — Explanation of Benefits",
   "COB — Coordination of Benefits"
  ],
  "why": "EFT transfers money electronically; ERA communicates payment and adjustment information.",
  "studySource": "Study basis: handwritten notes pp. 16."
 },
 {
  "topic": "EFT, zero pay, denial, appeal and write-off",
  "q": "What does zero pay mean in payment posting?",
  "opts": [
   "The payer paid zero dollars",
   "The billed amount must be zero",
   "The patient has no responsibility in every case",
   "The claim must be deleted"
  ],
  "why": "Zero pay means there is no payer payment; the reason needs to be reviewed.",
  "studySource": "Study basis: handwritten notes pp. 16."
 },
 {
  "topic": "EFT, zero pay, denial, appeal and write-off",
  "q": "What distinguishes a denial from a covered claim paid at zero because of deductible?",
  "opts": [
   "A denial is a refusal of payment for a stated reason; a deductible allocation may be covered",
   "Every zero payment is necessarily a denial",
   "A denial always means a full payer payment",
   "A deductible always means the claim was rejected"
  ],
  "why": "A covered claim can have zero insurer payment because its allowed amount is allocated to deductible.",
  "studySource": "Study basis: handwritten notes pp. 16."
 },
 {
  "topic": "EFT, zero pay, denial, appeal and write-off",
  "q": "What is an appeal in the claims process?",
  "opts": [
   "A request for the payer to reconsider its decision",
   "Posting a duplicate payment",
   "Increasing the original charge without review",
   "Transferring funds to the provider"
  ],
  "why": "An appeal asks the payer to reconsider a claim determination.",
  "studySource": "Study basis: handwritten notes pp. 16."
 },
 {
  "topic": "EFT, zero pay, denial, appeal and write-off",
  "q": "What should a representative check before submitting an appeal?",
  "opts": [
   "The payer's applicable appeal requirements and deadline",
   "Only the patient's age",
   "The number of other patients treated",
   "The provider's next appointment time"
  ],
  "why": "Appeals have deadlines and requirements that vary by payer.",
  "studySource": "Study basis: handwritten notes pp. 16."
 },
 {
  "topic": "EFT, zero pay, denial, appeal and write-off",
  "q": "What is a write-off in payment posting?",
  "opts": [
   "An authorized adjustment removing an amount that will not be collected",
   "A new billed charge",
   "The amount of cash received",
   "A patient appointment confirmation"
  ],
  "why": "A write-off removes a balance under the applicable adjustment rules; it is not an automatic action for every unpaid claim.",
  "studySource": "Study basis: handwritten notes pp. 16."
 },
 {
  "topic": "EFT, zero pay, denial, appeal and write-off",
  "q": "A payer reports CO-29 and zero payment because filing time expired. Which classification best fits?",
  "opts": [
   "A timely-filing denial",
   "An ordinary deductible allocation",
   "A full insurance payment",
   "A patient premium"
  ],
  "why": "CARC 29 identifies expired filing time; a zero payment with this reason differs from zero pay due to a deductible.",
  "studySource": "Study basis: handwritten notes pp. 16."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "Which formula gives contractual adjustment (CA) in a simple contracted claim?",
  "opts": [
   "BA − AA",
   "AA − PA",
   "PA + PR",
   "BA + AA"
  ],
  "why": "CA = billed amount minus allowed amount.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "Which formula calculates allowed amount when BA and CA are known?",
  "opts": [
   "BA − CA",
   "BA + CA",
   "PA − PR",
   "CA − BA"
  ],
  "why": "AA = BA − CA.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "Which formula gives billed amount when AA and CA are known?",
  "opts": [
   "AA + CA",
   "AA − CA",
   "PA − PR",
   "CA − AA"
  ],
  "why": "BA = AA + CA.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "For a simple covered claim with no other adjustments, which formula gives allowed amount?",
  "opts": [
   "PA + PR",
   "PA − PR",
   "BA + CA",
   "CA − PR"
  ],
  "why": "AA = PA + PR under the stated simplified assumptions.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "For the same simple covered claim, which equation balances the billed amount?",
  "opts": [
   "PA + PR + CA",
   "PA − PR − CA",
   "AA + PR + PA",
   "BA + AA + CA"
  ],
  "why": "BA = PA + PR + CA.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "With no other adjustments or payer payments, which formula calculates patient responsibility?",
  "opts": [
   "AA − PA",
   "BA − PA",
   "CA + PA",
   "AA + PA"
  ],
  "why": "PR = AA − PA in a simple covered claim; do not use blindly for denied claims.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "With no other adjustments, which formula calculates payer paid amount?",
  "opts": [
   "AA − PR",
   "AA + PR",
   "BA − PR",
   "CA − PR"
  ],
  "why": "PA = AA − PR for a simple covered claim with no other adjustments, because AA = PA + PR.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "BA is $600 and AA is $450. What is the contractual adjustment?",
  "opts": [
   "$150",
   "$450",
   "$1,050",
   "$250"
  ],
  "why": "CA = 600 − 450 = 150.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "BA is $800 and CA is $260. What is AA?",
  "opts": [
   "$540",
   "$1,060",
   "$460",
   "$260"
  ],
  "why": "AA = 800 − 260 = 540.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "AA is $370 and CA is $130. What is BA?",
  "opts": [
   "$500",
   "$240",
   "$370",
   "$130"
  ],
  "why": "BA = 370 + 130 = 500.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "AA is $450 and the patient's coinsurance is 20% of AA. No deductible or copay applies. What is the patient share?",
  "opts": [
   "$90",
   "$360",
   "$45",
   "$450"
  ],
  "why": "PR = 450 × 20% = 90.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "AA is $450 and PR is $90. With no other adjustments, what is PA?",
  "opts": [
   "$360",
   "$540",
   "$90",
   "$450"
  ],
  "why": "PA = 450 − 90 = 360.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "A covered claim has BA $500, AA $300 and PA $0; the entire allowed amount is allocated to deductible. What is PR?",
  "opts": [
   "$300",
   "$500",
   "$200",
   "$0"
  ],
  "why": "The remittance assigns the $300 allowed amount to the patient deductible; CA is $200.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "A covered claim has BA $950, AA $700 and PA $560. The only remaining allowed amount is patient cost sharing. What is PR?",
  "opts": [
   "$140",
   "$390",
   "$250",
   "$560"
  ],
  "why": "PR = 700 − 560 = 140.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "An EOB lists PA $280, PR $70 and CA $150. Under the simple balancing equation, what is BA?",
  "opts": [
   "$500",
   "$350",
   "$430",
   "$200"
  ],
  "why": "BA = 280 + 70 + 150 = 500.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "AA is $200. The plan allocates $40 to deductible and $20 to copay, with no other cost sharing or adjustments. What is PA?",
  "opts": [
   "$140",
   "$160",
   "$180",
   "$60"
  ],
  "why": "PR = 40 + 20 = 60; PA = 200 − 60 = 140.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "BA is $1,000, AA is $600 and PA is $480. All remaining allowed dollars are assigned to the patient. Which pair is correct?",
  "opts": [
   "CA $400 and PR $120",
   "CA $520 and PR $480",
   "CA $120 and PR $400",
   "CA $600 and PR $520"
  ],
  "why": "CA = 1,000 − 600 = 400; PR = 600 − 480 = 120.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 },
 {
  "topic": "EOB formulas and calculations",
  "q": "A claim has BA $700 and an insurer payment of $0 due to CO-29. Can the representative simply calculate patient responsibility as BA minus PA?",
  "opts": [
   "No; check adjustment codes and applicable billing rules before assigning a patient balance",
   "Yes, always bill the entire $700 to the patient",
   "Yes, automatically assign a $700 copay",
   "No, because the insurer must always pay $700"
  ],
  "why": "The simplified EOB equations do not assign financial responsibility on a denial. Use the remittance and applicable rules.",
  "studySource": "Study basis: handwritten notes pp. 14–17; new numerical examples are practice scenarios."
 }
]);
const day3Part2ExtraStart=day1Bank.length;
day1Bank.push(...[
 {
  "topic": "Place of Service (POS)",
  "q": "How many digits are used in a Place of Service (POS) code?",
  "opts": [
   "Two",
   "Three",
   "Four",
   "Five"
  ],
  "why": "A POS code contains two digits.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "What information does a POS code identify on a professional medical claim?",
  "opts": [
   "The setting where medical services were rendered",
   "The patient's diagnosis",
   "The amount paid by insurance",
   "The type of health insurance policy"
  ],
  "why": "POS identifies the service setting rather than the diagnosis or payment.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "A claim shows POS 11. Which setting does this represent?",
  "opts": [
   "Office",
   "Home",
   "Inpatient hospital",
   "Emergency room"
  ],
  "why": "POS 11 is Office.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "A service line contains POS 12. Where did the patient receive the service?",
  "opts": [
   "Home",
   "Physician's office",
   "Ambulatory surgical center",
   "On-campus outpatient hospital"
  ],
  "why": "POS 12 identifies a patient's home.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "The POS field contains code 21. Which setting does this identify?",
  "opts": [
   "Inpatient hospital",
   "On-campus outpatient hospital",
   "Emergency room",
   "Home"
  ],
  "why": "POS 21 is the inpatient hospital setting.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "The claim lists POS 22. Which facility setting does this indicate?",
  "opts": [
   "On-campus outpatient hospital",
   "Inpatient hospital",
   "Independent ambulatory surgical center",
   "Physician's office"
  ],
  "why": "POS 22 identifies an outpatient department on a hospital's main campus.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "What location is represented by POS 23?",
  "opts": [
   "Hospital emergency room",
   "Inpatient hospital ward",
   "Freestanding ambulatory surgical center",
   "Patient's home"
  ],
  "why": "POS 23 is the hospital emergency room.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "A professional claim shows POS 24. Which type of facility does this identify?",
  "opts": [
   "Ambulatory surgical center (ASC)",
   "Hospital emergency room",
   "Inpatient hospital",
   "Physician's office"
  ],
  "why": "POS 24 identifies a freestanding ambulatory surgical center.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "A patient attends a scheduled examination at a physician's private office, not a hospital department. Which POS is appropriate for that setting?",
  "opts": [
   "11",
   "12",
   "22",
   "23"
  ],
  "why": "The documented setting is a physician's office, represented by POS 11.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "A clinician provides an in-person medical service in a patient's own private residence. Which POS code matches the setting?",
  "opts": [
   "12",
   "11",
   "21",
   "24"
  ],
  "why": "A service in the patient's private residence matches POS 12.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "A physician treats a patient formally admitted to a nonpsychiatric hospital ward. Which POS code matches the inpatient status?",
  "opts": [
   "21",
   "22",
   "23",
   "11"
  ],
  "why": "The setting and inpatient status identify POS 21.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "A patient receives a scheduled diagnostic service in the main-campus hospital outpatient department without being admitted. Which POS code applies to this setting?",
  "opts": [
   "22",
   "21",
   "24",
   "12"
  ],
  "why": "An on-campus outpatient hospital department is POS 22.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "A patient receives immediate treatment in a hospital emergency department before being discharged. Which setting code matches that emergency department encounter?",
  "opts": [
   "23",
   "21",
   "22",
   "24"
  ],
  "why": "A hospital emergency department is identified by POS 23.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "A patient has same-day surgery at a freestanding facility specifically established as an ambulatory surgical center. Which POS code matches that facility?",
  "opts": [
   "24",
   "22",
   "21",
   "11"
  ],
  "why": "A freestanding ASC is POS 24.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "Which pair correctly distinguishes inpatient hospital from on-campus outpatient hospital?",
  "opts": [
   "Inpatient 21; on-campus outpatient 22",
   "Inpatient 22; on-campus outpatient 21",
   "Inpatient 23; on-campus outpatient 24",
   "Inpatient 11; on-campus outpatient 12"
  ],
  "why": "POS 21 identifies inpatient hospital; POS 22 identifies on-campus outpatient hospital.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "A procedure takes place in an on-campus hospital outpatient department rather than in a freestanding ASC. Which comparison is correct?",
  "opts": [
   "Hospital outpatient 22; ASC 24",
   "Hospital outpatient 24; ASC 22",
   "Hospital outpatient 21; ASC 23",
   "Hospital outpatient 12; ASC 11"
  ],
  "why": "The site matters even when both encounters are outpatient procedures.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "Which pair correctly matches the POS codes for office and home?",
  "opts": [
   "Office 11 and home 12",
   "Office 12 and home 11",
   "Office 21 and home 22",
   "Office 23 and home 24"
  ],
  "why": "Office and home are coded 11 and 12 respectively.",
  "studySource": "Study basis: handwritten BRCM (1), p. 18."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "Which CMS-1500 item records the place of service for a service line?",
  "opts": [
   "24B",
   "24D",
   "24E",
   "24F"
  ],
  "why": "Item 24B is the POS field. Supplemental CMS claim-form detail. | Supplemental reference: CMS claim-form guidance and POS code set."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "Which POS code identifies an off-campus provider-based hospital outpatient department?",
  "opts": [
   "19",
   "22",
   "21",
   "24"
  ],
  "why": "CMS identifies off-campus hospital outpatient departments with POS 19, unlike on-campus POS 22. Supplemental CMS code. | Supplemental reference: CMS claim-form guidance and POS code set."
 },
 {
  "topic": "Place of Service (POS)",
  "q": "Which POS code identifies an urgent care facility that is distinct from a hospital emergency room?",
  "opts": [
   "20",
   "23",
   "21",
   "24"
  ],
  "why": "CMS identifies urgent care facilities with POS 20. Hospital emergency rooms use POS 23. Supplemental CMS code. | Supplemental reference: CMS claim-form guidance and POS code set."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "Which modifier category is associated with how a service is reimbursed?",
  "opts": [
   "Payment modifier",
   "Place of service code",
   "Diagnosis pointer",
   "Patient identifier"
  ],
  "why": "Payment modifiers may affect reimbursement under applicable payer rules.",
  "studySource": "Study basis: handwritten MOD notes; applied examples where relevant."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "Which modifier category primarily communicates additional service details?",
  "opts": [
   "Informational modifier",
   "Insurance premium",
   "Diagnosis code",
   "Payer identifier"
  ],
  "why": "Informational modifiers convey additional details about a service.",
  "studySource": "Study basis: handwritten MOD notes; applied examples where relevant."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "The base procedure is correctly coded, but a documented circumstance must be communicated to the payer. Which coding element can supply that detail?",
  "opts": [
   "A suitable CPT or HCPCS modifier",
   "A different patient account number",
   "A new insurance premium",
   "The billed amount alone"
  ],
  "why": "A modifier adds qualifying information to the procedure code without replacing the base code.",
  "studySource": "Study basis: handwritten MOD notes; applied examples where relevant."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "Which statement correctly distinguishes a POS code from a modifier?",
  "opts": [
   "POS identifies the service setting; a modifier adds information about the coded service",
   "POS identifies a diagnosis; a modifier identifies the payer",
   "Both identify the patient's insurance member ID",
   "Both replace the base procedure code"
  ],
  "why": "POS and modifiers convey different information on the claim.",
  "studySource": "Study basis: handwritten MOD notes; applied examples where relevant."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "A professional claim requires both a service setting and a procedure modifier. Which CMS-1500 item combination is correct?",
  "opts": [
   "POS in 24B; modifier with procedure in 24D",
   "POS in 24D; modifier in 24B",
   "Both in 24F",
   "Both in item 21"
  ],
  "why": "CMS-1500 uses item 24B for POS and item 24D for procedure codes and modifiers.",
  "studySource": "Study basis: handwritten MOD notes; applied examples where relevant."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "Does adding a modifier automatically guarantee claim payment?",
  "opts": [
   "No, it must be appropriate and coverage and payment rules still apply",
   "Yes, any modifier guarantees full payment",
   "Yes, modifiers cancel all coverage exclusions",
   "No, because modifiers can never affect payments"
  ],
  "why": "An appropriate modifier communicates information; adjudication still depends on the claim and payer rules.",
  "studySource": "Study basis: handwritten MOD notes; applied examples where relevant."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "What should a representative use to confirm that a modifier is appropriate?",
  "opts": [
   "Relevant documentation and applicable coding and payer rules",
   "The amount the representative wants the payer to pay",
   "A randomly selected modifier",
   "The patient's name alone"
  ],
  "why": "Supplemental practice: modifier selection must be supported by the service documentation and applicable rules.",
  "studySource": "Study basis: handwritten MOD notes; applied examples where relevant."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "Two claims contain the same valid base procedure code but different applicable payment modifiers. What may differ between the claims?",
  "opts": [
   "The reimbursement calculation",
   "The patient's date of birth automatically",
   "The meaning of every diagnosis code",
   "The patient's insurance member ID automatically"
  ],
  "why": "Payment modifiers can affect the applicable reimbursement without replacing the underlying procedure code.",
  "studySource": "Study basis: handwritten MOD notes; applied examples where relevant."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "The payer reports a possible modifier error. What is the appropriate first step?",
  "opts": [
   "Review the documented service and applicable coding rules before correcting the claim",
   "Add unrelated modifiers until the claim pays",
   "Change the patient's diagnosis without documentation",
   "Remove all modifiers regardless of their purpose"
  ],
  "why": "Supplemental practice: verify the actual error before making a supported correction.",
  "studySource": "Study basis: handwritten MOD notes; applied examples where relevant."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "How many modifiers can the standard CMS-1500 claim form capture on one service line?",
  "opts": [
   "Four",
   "One",
   "Two",
   "Six"
  ],
  "why": "CMS states the form has capacity for up to four modifiers. Supplemental claim-form detail. | Supplemental reference: CMS claim-form and modifier guidance."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "When applicable payer instructions require payment modifiers before informational modifiers, which order should be used?",
  "opts": [
   "Payment modifiers first, then informational modifiers",
   "Informational modifiers first in every case",
   "Always put modifiers in alphabetical order",
   "Always put modifiers in the POS field"
  ],
  "why": "Some CMS contractor billing instructions require payment modifiers before informational modifiers; follow the applicable payer instructions. | Supplemental reference: CMS claim-form and modifier guidance."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "Which modifier identifies the professional component of a diagnostic service when separate component billing is permitted?",
  "opts": [
   "26",
   "TC",
   "RT",
   "LT"
  ],
  "why": "Modifier 26 identifies the professional component for eligible services. Supplemental CMS example. | Supplemental reference: CMS claim-form and modifier guidance."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "Which modifier identifies the technical component when a diagnostic service can be billed in separate components?",
  "opts": [
   "TC",
   "26",
   "25",
   "50"
  ],
  "why": "TC identifies the technical component for eligible services. Supplemental CMS example. | Supplemental reference: CMS claim-form and modifier guidance."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "For an eligible diagnostic test, a physician bills only the interpretation and report rather than the equipment-related component. Which modifier indicates the professional portion?",
  "opts": [
   "26",
   "TC",
   "LT",
   "50"
  ],
  "why": "The interpretation is the professional component in this simplified example. Supplemental CMS practice. | Supplemental reference: CMS claim-form and modifier guidance."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "Which modifier is used to identify a service performed on the right side of the body when laterality coding is applicable?",
  "opts": [
   "RT",
   "LT",
   "TC",
   "26"
  ],
  "why": "RT denotes the right side. Supplemental CMS laterality example. | Supplemental reference: CMS claim-form and modifier guidance."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "Which modifier identifies the left side of the body when laterality coding is applicable?",
  "opts": [
   "LT",
   "RT",
   "TC",
   "25"
  ],
  "why": "LT denotes the left side. Supplemental CMS laterality example. | Supplemental reference: CMS claim-form and modifier guidance."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "Which modifier identifies a bilateral procedure when applicable coding and payer rules permit it?",
  "opts": [
   "50",
   "26",
   "TC",
   "25"
  ],
  "why": "Modifier 50 identifies a bilateral procedure when appropriate. Supplemental CMS example. | Supplemental reference: CMS claim-form and modifier guidance."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "Which modifier can be appended to an E/M code for a significant, separately identifiable evaluation and management service on the same day as another procedure, when supported?",
  "opts": [
   "25",
   "50",
   "RT",
   "TC"
  ],
  "why": "Modifier 25 indicates a separately identifiable E/M service under the applicable requirements. Supplemental CMS example. | Supplemental reference: CMS claim-form and modifier guidance."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "A valid procedure code describes the service, and a supported modifier identifies its right-sided location. What happens to the base procedure code?",
  "opts": [
   "It remains the procedure code and the appropriate modifier is appended",
   "It is replaced entirely by the POS code",
   "It is replaced by the patient's diagnosis",
   "It becomes the insurance claim number"
  ],
  "why": "A modifier adds information without changing the base procedure code.",
  "studySource": "Study basis: handwritten MOD notes; applied examples where relevant."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "Which statement about payment and informational modifiers is most accurate?",
  "opts": [
   "They describe different functions, and the actual effect depends on the code and payer rules",
   "Every informational modifier always increases reimbursement",
   "Payment modifiers must replace the base CPT code",
   "Modifiers exist only for inpatient claims"
  ],
  "why": "Payment and informational modifiers serve different functions; actual coding and reimbursement rules depend on context.",
  "studySource": "Study basis: handwritten MOD notes; applied examples where relevant."
 }
]);
// Starred revision assessment: selected questions across all five modules, plus CMS-1500 note details.
day1Bank.push(...[
 {
  "topic": "CMS-1500",
  "q": "How many numbered blocks are on the CMS-1500 professional claim form?",
  "opts": [
   "33",
   "24",
   "12",
   "6"
  ],
  "why": "The CMS-1500 has 33 numbered blocks, some with subfields."
 },
 {
  "topic": "CMS-1500",
  "q": "How many procedure/service lines can be entered on a single paper CMS-1500 form?",
  "opts": [
   "6",
   "12",
   "33",
   "24"
  ],
  "why": "The paper CMS-1500 has six procedure/service lines."
 },
 {
  "topic": "CMS-1500",
  "q": "How many diagnosis codes can be listed in item 21 of the current CMS-1500 form?",
  "opts": [
   "12",
   "6",
   "33",
   "24"
  ],
  "why": "Item 21 of the CMS-1500 accommodates up to twelve diagnosis entries."
 }
]);
const dayModules=[
 {label:'Day 1',title:'Healthcare Basics &amp; RCM Cycle',key:'day1-merged',ids:day1Bank.slice(0,day1OriginalCount).map((_,i)=>i===9?250:i)},
 {label:'Day 2, Part I',title:'Government Insurance',key:2,ids:Array.from({length:50},(_,i)=>day2Part1Start+i)},
 {label:'Day 2, Part II',title:'Liability &amp; Commercial Insurance',key:3,ids:Array.from({length:50},(_,i)=>day2Part2Start+i)},
 {label:'Day 3, Part I',title:'Payment Posting &amp; EOB Calculations',key:4,ids:Array.from({length:50},(_,i)=>day3Part1Start+i)},
 {label:'Day 3, Part II',title:'Place of Service (POS) &amp; Modifiers',key:'5-v2',ids:[...day1Bank.slice(day1OriginalCount,day2Part1Start).map((_,i)=>day1OriginalCount+i),...Array.from({length:40},(_,i)=>day3Part2ExtraStart+i)]},
 {label:'Strat IMP',title:'Star-marked topics: Day 1 to Day 3 Part II',key:'star-imp-v2',ids:[43,250,251,252,60,61,62,63,68,71,72,79,80,81,82,90,92,98,100,108,154,111,118,124,125,128,132,137,143,166,169,170,171,172,179,181,185,187,188,190,202,208,210,224,225,226,54,56,57,58]}
];
let reviewingDraft=false,day1State,day1OnlyWrong=false,dayPart=0;
function day1Key(i=dayPart){return 'brcm-daypart-v1:'+user.toLowerCase()+':'+dayModules[i].key}
function day1Valid(x,ids){return !!(x&&Array.isArray(x.ids)&&x.ids.length===ids.length&&new Set(x.ids).size===ids.length&&x.ids.every(id=>ids.includes(id))&&Array.isArray(x.order)&&x.order.length===ids.length&&x.order.every(a=>Array.isArray(a)&&a.length===4&&new Set(a).size===4&&a.every(j=>Number.isInteger(j)&&j>=0&&j<4))&&x.answers&&typeof x.answers==='object'&&Number.isFinite(x.best)&&x.best>=0&&x.best<=ids.length)}
function day1Load(i=dayPart){
 let ids=dayModules[i].ids
 if(!ids.length)return null
 const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}
 const x=read(day1Key(i))
 if(day1Valid(x,ids))return x
 if(dayModules[i].key==='5-v2'){
  const previousIds=ids.slice(0,10)
  const previous=read('brcm-daypart-v1:'+user.toLowerCase()+':5')
  if(!day1Valid(previous,previousIds))return null
  const entries=shuffle(ids.map(id=>{
   const j=previous.ids.indexOf(id)
   const answer=j>=0?previous.answers[j]:undefined
   return {id,order:j>=0?previous.order[j].slice():shuffle([0,1,2,3]),answer:Number.isInteger(answer)&&answer>=0&&answer<4?answer:undefined}
  }))
  const migrated={ids:entries.map(e=>e.id),order:entries.map(e=>e.order),answers:{},submitted:false,best:0}
  entries.forEach((e,j)=>{if(e.answer!==undefined)migrated.answers[j]=e.answer})
  return migrated
 }
 if(i!==0)return null
 // Replace the retired question without transferring its answer to the new question.
 const upgrade=old=>{
  if(!old)return null
  const j=old.ids.indexOf(9)
  if(j<0||old.submitted)return old
  const migrated={...old,ids:old.ids.map(id=>id===9?250:id),order:old.order.map(a=>a.slice()),answers:{...old.answers},submitted:false}
  delete migrated.answers[j]
  migrated.order[j]=shuffle([0,1,2,3])
  return migrated
 }
 ids=ids.map(id=>id===250?9:id)
 if(day1Valid(x,ids))return upgrade(x)
 const prev=read('brcm-day1-v1:'+user.toLowerCase())
 const original=day1Valid(prev,ids)?prev:null
 const splitIds=[ids.filter(id=>day1Bank[id].topic!=='RCM cycle'),ids.filter(id=>day1Bank[id].topic==='RCM cycle')]
 const split=splitIds.map((group,k)=>{const old=read('brcm-daypart-v1:'+user.toLowerCase()+':'+k);return day1Valid(old,group)?old:null})
 if(!split.some(Boolean))return upgrade(original)
 const parts=splitIds.map((group,k)=>{
  const saved=split[k]||original
  return {submitted:!!saved?.submitted,entries:group.map(id=>{
   const j=saved?saved.ids.indexOf(id):-1
   const answer=j>=0?saved.answers[j]:undefined
   return {id,order:j>=0?saved.order[j].slice():shuffle([0,1,2,3]),answer:Number.isInteger(answer)&&answer>=0&&answer<4?answer:undefined}
  })}
 })
 const entries=shuffle(parts.flatMap(p=>p.entries))
 const next={ids:entries.map(e=>e.id),order:entries.map(e=>e.order),answers:{},submitted:parts.every(p=>p.submitted)&&entries.every(e=>e.answer!==undefined),best:original?.best||0}
 entries.forEach((e,j)=>{if(e.answer!==undefined)next.answers[j]=e.answer})
 if(next.submitted)next.best=Math.max(next.best,Object.values(next.answers).filter(a=>a===0).length)
 return upgrade(next)
}
function day1Save(){try{localStorage.setItem(day1Key(),JSON.stringify(day1State));return true}catch{return false}}
function day1New(best=0){const ids=shuffle(dayModules[dayPart].ids.slice());return {ids,order:ids.map(()=>shuffle([0,1,2,3])),answers:{},submitted:false,best}}
function previousReview(i){
 const m=dayModules[i],r=reviews[m.key]
 if(!r)return null
 const sheet=r.sheet
 if(sheet&&day1Valid({...sheet,best:r.correct},m.ids)&&fullAnswers({...sheet,submitted:true})){
  return {...sheet,answers:{...sheet.answers},best:r.correct,submitted:true,privateReview:true}
 }
 // A perfect total proves every answer was correct. Do not invent an
 // individual selection for any non-perfect result or save this as an attempt.
 if(r.correct!==m.ids.length)return null
 return {ids:m.ids.slice(),order:m.ids.map(()=>shuffle([0,1,2,3])),
  answers:Object.fromEntries(m.ids.map((_,j)=>[j,0])),submitted:true,
  best:r.correct,answerKey:true,privateReview:true}
}
function day1Open(i=0,review=false){
 if(!dayModules[i])return
 dayPart=i
 const m=dayModules[i]
 if(!m.ids.length){app.innerHTML=`<button class="plain back" onclick="home()">← All days</button><div class="title"><h2>${m.label}</h2><p>${m.title}</p></div><section class="summary"><div><h3>Coming soon</h3><p>The question bank for this part has not been added yet.</p></div><button class="secondary" onclick="home()">Back to all days</button></section>`;scrollTo(0,0);return}
 const local=day1Load(),saved=previousReview(i)
 const blank=!local||(!local.submitted&&!local.retry&&!Object.keys(local.answers).length)
 const changedQuestion=i===0&&local&&!local.submitted&&!local.retry&&local.best===50&&Object.keys(local.answers).length===49&&local.answers[local.ids.indexOf(250)]===undefined
 reviewingDraft=!!(review&&local&&!local.submitted&&!changedQuestion)
 day1State=saved&&(review||blank||changedQuestion)?saved:local||day1New()
 day1OnlyWrong=false
 day1Render()
}
function day1Score(){return day1State.ids.filter((_,i)=>day1State.answers[i]===0).length}
function day1Answered(){return day1State.ids.filter((_,i)=>Number.isInteger(day1State.answers[i])).length}
function day1Percent(n,total){return (100*n/total).toFixed(2).replace(/\.?0+$/,'')}
function day1Pass(){return Math.ceil(day1State.ids.length*.9)}
function day1Question(id,i){
 const v=day1Bank[id],d=day1State.submitted,on=day1State.answers[i]
 if(d&&day1OnlyWrong&&on===0)return ''
 return `<section class="question c${dayPart%5}" id="dayq${i}"><div class="between"><b>Q${String(i+1).padStart(2,'0')}</b><span class="kind">${v.topic}</span></div><h3 id="dayh${i}">${v.q}</h3><div class="choices" role="radiogroup" aria-labelledby="dayh${i}">${day1State.order[i].map(j=>`<label class="opt ${d?(j===0?'good':on===j?'bad':''):''}"><input type="radio" name="dayr${i}" value="${j}" onchange="day1Pick(${i},${j})" ${on===j?'checked':''} ${d?'disabled':''}><span>${v.opts[j]}</span>${d&&j===0?'<b>✓ Correct answer</b>':d&&on===j?'<b>✕ Incorrect</b>':''}</label>`).join('')}</div>${d?`<div class="hint"><strong>Why</strong> · ${v.why}</div>`:'<div class="hint" aria-live="polite"></div>'}</section>`
}
function day1Jump(i){$(i<0?'daypanel':'dayq'+i)?.scrollIntoView({block:'start'})}
function day1Render(){
 const d=day1State.submitted,n=day1Score(),total=day1State.ids.length,pass=day1Pass(),m=dayModules[dayPart]
 app.innerHTML=`<button class="plain back" onclick="home()">← All days</button><div class="title between"><div><h2>${m.label}</h2><p>${m.title} · ${total} MCQs</p></div>${d?'':'<button class="secondary" onclick="day1Retry()">Start over ↻</button>'}</div>${d?`<section class="summary ${n>=pass?'good':'bad'}"><div><h2>${n>=pass?'Passed':'Failed'} · ${day1Percent(n,total)}%</h2>${n} correct · ${total-n} wrong · Best ${day1Percent(day1State.best,total)}%</div><div class="row">${n<total?`<button class="secondary" onclick="day1OnlyWrong=!day1OnlyWrong;day1Render()">${day1OnlyWrong?'Show all':'Review mistakes'}</button>`:''}<button class="secondary" onclick="day1Retry()">Try again</button></div></section>`:''}<div class="mobile between" id="daymobile"></div><div class="layout"><div>${day1State.ids.map(day1Question).join('')}<button class="main wide" onclick="${d?'scrollTo(0,0)':'day1Finish()'}">${d?'Back to results':'Submit answers →'}</button></div><aside id="daypanel"></aside></div>`
 if(day1State.answerKey){
  document.querySelector('.summary').insertAdjacentHTML('afterend','<p class="instructions">Answer key from your saved perfect score. The original question order was unavailable.</p>')
 }
 if(!d&&reviews[m.key]){
  const r=reviews[m.key],link=previousReview(dayPart)?'<button class="secondary" onclick="day1Open(dayPart,true)">Review submission</button>':''
  document.querySelector('.title').insertAdjacentHTML('afterend','<p class="instructions">Last submission: '+r.correct+'/50 '+link+'</p>')
 }
 if(reviewingDraft){
  document.querySelector('.summary .row').innerHTML='<button class="secondary" onclick="day1Open(dayPart)">Resume draft</button>'
 }
 day1Update();scrollTo(0,0)
}
function day1Update(){
 const d=day1State.submitted,n=day1Answered(),sc=day1Score(),total=day1State.ids.length
 $('daymobile').innerHTML=(d?day1Percent(sc,total)+'% · Review':n+'/'+total+' answered')+'<button class="secondary" onclick="day1Jump(-1)">Questions ↓</button>'
 $('daypanel').innerHTML='<h3>'+(d?'Answer review':n+' of '+total+' answered')+'</h3><div class="bar"><i style="width:'+100*(d?sc:n)/total+'%"></i></div><div class="grid">'+day1State.ids.map((_,i)=>d&&day1OnlyWrong&&day1State.answers[i]===0?'':`<button class="${d?(day1State.answers[i]===0?'good':'bad'):Number.isInteger(day1State.answers[i])?'done':''}" onclick="day1Jump(${i})">${i+1}</button>`).join('')+'</div>'+(d?'<button class="secondary wide" onclick="scrollTo(0,0)">Back to results</button>':'<p>'+day1Pass()+' correct to pass. Answer all '+total+' questions before submitting.</p><button class="main wide" onclick="day1Finish()">Submit answers →</button>')
}
function day1Pick(i,j){if(day1State.submitted)return;day1State.answers[i]=j;const el=$('dayq'+i);el.classList.remove('missing');el.querySelector('.hint').textContent=day1Save()?'':'Browser storage unavailable; progress may not resume.';day1Update()}
function day1Finish(){
 const i=day1State.ids.findIndex((_,k)=>!Number.isInteger(day1State.answers[k]))
 if(i>=0){const el=$('dayq'+i);el.classList.add('missing');el.querySelector('.hint').textContent='Choose an answer before submitting.';day1Jump(i);el.querySelector('input').focus({preventScroll:true});return}
 if(day1State.submitted)return
 day1State.submitted=true
 day1State.best=Math.max(day1State.best,day1Score())
 day1State.submission={id:crypto.randomUUID(),time:Date.now()}
 reviews[dayModules[dayPart].key]={correct:day1Score(),sheet:{ids:day1State.ids,order:day1State.order,answers:day1State.answers}}
 const saved=day1Save()
 recordSubmission()
 day1Render()
 if(!saved)app.insertAdjacentHTML('afterbegin','<p class="instructions" role="status">This browser could not save your review. Check the score sync status above.</p>')
}
function day1Retry(){if(!day1State.submitted&&day1Answered()>0&&!confirm('Clear your current answers for this part and shuffle the questions?'))return;day1State=day1New(day1State.best);day1State.retry=true;day1OnlyWrong=false;day1Save();day1Render()}
