const levels=[1,2,3,4,5]
let user='',key,state={},items,l,s,filter=false
const $=id=>document.getElementById(id)
const bar=n=>'<div class="bar"><i style="width:'+n*2+'%"></i></div>'
function welcome(){
 location.reload()
 scrollTo(0,0)
}

let session,version,profile,timer,dirty=false,writing=null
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
 state=result.snapshot.state;profile={answers:result.snapshot.answers}
 home();return ''
}
function statusText(msg){$('syncStatus').textContent=msg}
function save(){
 dirty=true
 statusText('Saving…')
 clearTimeout(timer)
 timer=setTimeout(syncScores,300)
}
async function syncScores(){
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
 if(dirty&&!confirm('Some changes are unsaved. Log out anyway?'))return
 try{await api('logout',{session})}catch{}
 session=null;location.reload()
}
window.addEventListener('online',syncScores)
window.addEventListener('pagehide',syncScores)
document.addEventListener('visibilitychange',()=>{if(document.hidden)syncScores()})
function home(){
 const passed=dayModules.filter((m,i)=>m.ids.length&&(day1Load(i)?.best||0)>=Math.ceil(m.ids.length*.9)).length
 app.innerHTML=`<div class="dash"><div><div class="eyebrow">YOUR PRACTICE ROOM</div><h2>Hi, <span id="who"></span>!</h2><p>Choose a day and part. Score at least 90% to pass.</p></div><div class="medal">${passed}/${dayModules.length}<small>passed</small></div></div>
 <div class="deck">`+dayModules.map((m,i)=>`<button class="folder c${i%5}" onclick="day1Open(${i})" aria-label="${m.label}: ${m.title}"><span class="tab" aria-hidden="true"></span><strong style="font-size:clamp(20px,2.8vw,32px);text-align:center">${m.label}</strong><small style="text-align:center;margin-top:8px">${m.title}</small><small style="margin-top:6px">${m.ids.length?m.ids.length+' MCQs':'Coming soon'}</small></button>`).join('')+`</div><p class="instructions">New day-wise progress is saved in this browser for your account name. The shared leaderboard still displays legacy scores.</p>`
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
async function showBoard(){
 if(!board.open)board.showModal()
 standing.textContent='Loading scores…'
 await syncScores()
 try{
  const res=await fetch(endpoint,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(9000)})
  if(!res.ok)throw Error()
  const rows=await res.json()
  if(!Array.isArray(rows))throw Error()
  standing.innerHTML=rows.length?'<table><thead><tr><th>#</th><th>Player</th><th>Attempted</th><th>Correct</th><th>Accuracy</th></tr></thead><tbody></tbody></table>':'No scores yet. Submit a level to join the leaderboard.'
  for(const [i,row] of rows.slice(0,25).entries()){
   const tr=standing.querySelector('tbody').insertRow()
   for(const val of [i+1,row.name,row.attempted,row.correct,Math.round(100*row.correct/row.attempted)+'%'])tr.insertCell().textContent=val
  }
  if(dirty)standing.insertAdjacentHTML('afterbegin','<p>Your latest answers are waiting to sync.</p>')
 }catch{standing.innerHTML='Scores are unavailable right now. <button class="plain" onclick="showBoard()">Retry</button>'}
}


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
  "why": "Your notes explain that modifiers provide additional information without changing the base CPT code."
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
  "why": "Your notes identify Block 24D for modifiers."
 },
 {
  "topic": "Modifiers (MOD)",
  "q": "Which two categories of modifiers are listed in the training notes?",
  "opts": [
   "Payment and informational modifiers",
   "Primary and secondary modifiers",
   "Inpatient and outpatient modifiers",
   "Patient and provider modifiers"
  ],
  "why": "The notes distinguish payment modifiers and informational modifiers."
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
const dayModules=[
 {label:'Day 1',title:'Healthcare Basics &amp; RCM Cycle',key:'day1-merged',ids:day1Bank.slice(0,day1OriginalCount).map((_,i)=>i)},
 {label:'Day 2, Part I',title:'Government Insurance',key:2,ids:[]},
 {label:'Day 2, Part II',title:'Liability &amp; Commercial Insurance',key:3,ids:[]},
 {label:'Day 3, Part I',title:'Payment Posting &amp; EOB Calculations',key:4,ids:[]},
 {label:'Day 3, Part II',title:'Place of Service (POS) &amp; Modifiers',key:5,ids:day1Bank.slice(day1OriginalCount).map((_,i)=>day1OriginalCount+i)}
];
let day1State,day1OnlyWrong=false,dayPart=0;
function day1Key(i=dayPart){return 'brcm-daypart-v1:'+user.toLowerCase()+':'+dayModules[i].key}
function day1Valid(x,ids){return !!(x&&Array.isArray(x.ids)&&x.ids.length===ids.length&&new Set(x.ids).size===ids.length&&x.ids.every(id=>ids.includes(id))&&Array.isArray(x.order)&&x.order.length===ids.length&&x.order.every(a=>Array.isArray(a)&&a.length===4&&new Set(a).size===4&&a.every(j=>Number.isInteger(j)&&j>=0&&j<4))&&x.answers&&typeof x.answers==='object'&&Number.isFinite(x.best)&&x.best>=0&&x.best<=ids.length)}
function day1Load(i=dayPart){
 const ids=dayModules[i].ids
 if(!ids.length)return null
 const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}
 const x=read(day1Key(i))
 if(day1Valid(x,ids))return x
 if(i!==0)return null
 const prev=read('brcm-day1-v1:'+user.toLowerCase())
 const original=day1Valid(prev,ids)?prev:null
 const splitIds=[ids.filter(id=>day1Bank[id].topic!=='RCM cycle'),ids.filter(id=>day1Bank[id].topic==='RCM cycle')]
 const split=splitIds.map((group,k)=>{const old=read('brcm-daypart-v1:'+user.toLowerCase()+':'+k);return day1Valid(old,group)?old:null})
 if(!split.some(Boolean))return original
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
 return next
}
function day1Save(){try{localStorage.setItem(day1Key(),JSON.stringify(day1State));return true}catch{return false}}
function day1New(best=0){const ids=shuffle(dayModules[dayPart].ids.slice());return {ids,order:ids.map(()=>shuffle([0,1,2,3])),answers:{},submitted:false,best}}
function day1Open(i=0){
 if(!dayModules[i])return
 dayPart=i
 const m=dayModules[i]
 if(!m.ids.length){app.innerHTML=`<button class="plain back" onclick="home()">← All days</button><div class="title"><h2>${m.label}</h2><p>${m.title}</p></div><section class="summary"><div><h3>Coming soon</h3><p>The question bank for this part has not been added yet.</p></div><button class="secondary" onclick="home()">Back to all days</button></section>`;scrollTo(0,0);return}
 day1State=day1Load()||day1New();day1OnlyWrong=false;day1Save();day1Render()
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
 day1State.submitted=true;day1State.best=Math.max(day1State.best,day1Score());day1Save();day1Render()
}
function day1Retry(){if(!day1State.submitted&&day1Answered()>0&&!confirm('Clear your current answers for this part and shuffle the questions?'))return;day1State=day1New(day1State.best);day1OnlyWrong=false;day1Save();day1Render()}
