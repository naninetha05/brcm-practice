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
 const passed=levels.filter((_,i)=>state[i]?.best>=45).length
 app.innerHTML=`<div class="dash"><div><div class="eyebrow">YOUR PRACTICE ROOM</div><h2>Hi, <span id="who"></span>!</h2><p>Choose any level. You need 45 of 50 to pass.</p></div><div class="medal">${passed}/5<small>passed</small></div></div>
 <div class="deck">`+levels.map((number,i)=>`<button class="folder c${i}" onclick="openLevel(${i})" aria-label="Level ${number}"><span class="tab" aria-hidden="true"></span><strong>${number}</strong></button>`).join('')+`</div>
<p class="instructions">Your nickname and score appear on the public leaderboard after you submit a level. Each level has 50 questions. A new attempt shuffles the same questions. Unfinished attempts resume where you left off.</p>`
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
   state[l]={edition:2,ids,answers:{},best:prev?.best||0}
 }
 s=state[l]
 const questions=l<2 && !s.edition ? previousQuestions : bank
 items=s.ids.map(id=>questions[id])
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
 (l<2 && !s.edition && !d ? '<p class="instructions">You are finishing a saved quiz. Choose Start over for the new easier questions.</p>' : '')+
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

