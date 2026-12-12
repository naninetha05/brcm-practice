const levels=[1,2,3,4,5]
let user='',key,state={},items,l,s,filter=false
const $=id=>document.getElementById(id)
const bar=n=>'<div class="bar"><i style="width:'+n*2+'%"></i></div>'
function welcome(){
 user='';person.hidden=true;app.innerHTML=start.innerHTML
 scrollTo(0,0)
}
function enter(e){
 e.preventDefault()
 user=$('nickname').value.trim()
 if(!user)return
 key='cp3:'+user.toLowerCase()
 state={}
 try{state=JSON.parse(localStorage.getItem(key))||{}}catch{}
 person.textContent='Switch name';person.hidden=false
 home()
}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{person.textContent='Storage unavailable'}}
function home(){
 const passed=levels.filter((_,i)=>state[i]?.best>=45).length
 app.innerHTML=`<div class="dash"><div><div class="eyebrow">YOUR PRACTICE ROOM</div><h2>Hi, <span id="who"></span>!</h2><p>Choose any level. You need 45 of 50 to pass.</p></div><div class="medal">${passed}/5<small>passed</small></div></div>
 <div class="deck">`+levels.map((number,i)=>`<button class="folder c${i}" onclick="openLevel(${i})" aria-label="Level ${number}"><span class="tab" aria-hidden="true"></span><strong>${number}</strong></button>`).join('')+`</div>
<p class="instructions">Each level has 50 questions. A new attempt shuffles the same questions. Unfinished attempts resume where you left off.</p>`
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
   state[l]={ids,answers:{},best:prev?.best||0}
 }
 s=state[l]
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
 s.count=items.filter((_,i)=>complete(i)).length;save();update()
}
function finish(){
 const i=blank()
 if(i>=0){
 const el=$('q'+i);el.classList.add('missing')
 el.querySelector('.hint').textContent=items[i].n===2?'Select exactly two answers to continue.':'Choose an answer to continue.'
 jump(i);el.querySelector('input').focus({preventScroll:true});return
 }
 s.submitted=true;s.best=Math.max(score(),s.best);save();render()
}
function retry(){
 if(!s.submitted && Object.values(s.answers).some(a=>a.length) && !confirm('Clear your current answers and shuffle this level?'))return
 s.submitted=true
 openLevel(l)
}
function sources(v){
 return v.src.split(',').map(code=>({B:'BRCM',N:'NHT',M:'BRCM MCQ'}[code[0]]+' p. '+code.slice(1))).join(' · ')
}
async function shareSite(){
 const url=location.protocol==='file:'?'https://naninetha05.github.io/brcm-practice/':location.href
 try{await navigator.clipboard.writeText(url);share.textContent='Copied ✓';setTimeout(()=>share.textContent='Share ↗',1800)}catch{prompt('Copy practice link',url)}
}
welcome()
