const levels=[
['Healthcare foundations','Patients, providers, insurance and care settings','#126c60','#def6ee','M12 3v18M3 12h18M8 3h8v5h5v8h-5v5H8v-5H3V8h5Z'],
['The revenue cycle','From appointment scheduling to accounts receivable','#335ab5','#e6efff','M20 10a8 8 0 0 0-14-4L3 9m0-6v6h6m-5 5a8 8 0 0 0 14 4l3-3m0 6v-6h-6'],
['Insurance plans','Medicare, Medicaid, managed care and military benefits','#7642ad','#f1e8ff','M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6'],
['Claims and coding','CMS-1500 fields, procedure codes and places of service','#aa5417','#fff0db','M5 2h10l4 4v16H5Zm4 6h4m-4 4h6m-6 4h6'],
['Payment scenarios','Payer order, claim decisions and billing calculations','#ad395d','#ffe6ed','M3 4h18v16H3ZM7 8h10m-9 5h1m5 0h1m-7 3h1m5 0h1']]
const arrow='<svg width="18" height="18" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
let pool,k,bank=[],seed=2138
function shuffle(a){for(let i=a.length-1;i;i--){seed=seed*16807%2147483647;let j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
for(let line of source.split(/\r?\n/)){
 if(line.startsWith('#')){pool=line.slice(1).split('|');k=0;continue}
 let [q,why]=line.split('|'),a=pool[k++];bank.push({q,why,a,opts:shuffle([a,...shuffle(pool.filter(v=>v!==a)).slice(0,3)])})
}
let state={},l,items,s,wrongOnly=false
try{state=JSON.parse(localStorage.getItem('claimpath1'))||{}}catch{}
function save(){try{localStorage.setItem('claimpath1',JSON.stringify(state))}catch{}}
const count=x=>Object.keys(x?.answers||{}).length
const score=()=>items.filter((v,i)=>s.answers[i]===v.a).length
const bar=n=>'<div class=track><i style="width:'+n+'%"></i></div>'
function home(){
let passed=levels.filter((_,i)=>state[i]?.best>=45).length
let next=levels.findIndex((_,i)=>count(state[i])&&!state[i].submitted)
if(next<0)next=levels.findIndex((_,i)=>!(state[i]?.best>=45))
if(next<0)next=0
app.innerHTML='<section class=hero>'+art.innerHTML+'<div class=copy><div class=tag>◆ &nbsp; BRCM practice</div><h1>Master the<br>revenue cycle.</h1><p>5 levels &nbsp; · &nbsp; 250 questions &nbsp; · &nbsp; 90% to pass</p><button class=primary onclick="openLevel('+next+')">'+(state[next]?.submitted?'Review':count(state[next])?'Resume':'Start')+' level '+(next+1)+arrow+'</button></div></section><div class="between heading"><h2>Practice levels</h2><span class=muted>'+passed+' of 5 levels passed</span></div>'+levels.map(([title,desc,ink,bg,path],i)=>{
let x=state[i],n=count(x),b=x?.best
return `<section class=card style="--ink:${ink};--bg:${bg}"><span class=tile><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg></span><div><small>Level 0${i+1}</small><h3>${title}</h3><p>${desc}</p></div><div class="meter muted">${x?.submitted?(b>=45?'✓ Passed':'Best')+' · '+b*2+'%':n?n+'/50 answered':'50 questions'}${bar((x?.submitted?b:n)*2)}</div><button onclick="openLevel(${i})">${x?.submitted?'Results':n?'Resume':'Start level'}${arrow}</button></section>`
}).join('')+'<p style="text-align:center">Progress is saved in this browser. Share the link for a fresh practice session on another device.</p>'
scrollTo(0,0)}
function openLevel(i){
l=i;items=bank.slice(i*50,i*50+50);s=state[i]??={answers:{}};wrongOnly=false;render();if(!s.submitted&&count(s))jump(firstBlank())}
function firstBlank(){return items.findIndex((_,i)=>!s.answers[i])}
function jump(i){document.getElementById(i<0?'panel':'q'+i)?.scrollIntoView({block:'start'})}
function render(){
let done=s.submitted,n=score()
app.innerHTML=`<button class=light onclick="home()">← All levels</button><div class="heading between"><h2>Level ${l+1} · ${levels[l][0]}</h2><p>Pass mark · 45/50 (90%)</p></div>`+
(done?`<div class="summary between ${n>=45?'good':'bad'}"><div><h2>${n>=45?'Passed':'Failed'} · ${2*n}%</h2>${n} correct · ${50-n} wrong · Best ${2*s.best}%</div>${n<50?'<button class=light onclick="wrongOnly=!wrongOnly;render()">'+(wrongOnly?'Show all':'Review mistakes')+'</button>':''}<button onclick="retry()">Try again</button>${n>=45&&l<4?'<button onclick="openLevel(l+1)">Next level →</button>':''}</div>`:'')+
'<div class="mobile between" id=mobile></div><div class=layout><div>'+items.map(({q,a,opts,why},i)=>{
let ok=s.answers[i]===a
if(done&&wrongOnly&&ok)return ''
return `<section class=question id=q${i}><small style="color:#397277">Question ${i+1} / 50</small><h3 id=h${i}>${q}</h3><div role=radiogroup aria-labelledby=h${i}>`+opts.map((v,j)=>{
let chosen=s.answers[i]===v
return `<label class="opt ${done?v===a?'good':chosen?'bad':'':chosen?'chosen':''}"><input type=radio name=r${i} onchange="pick(${i},${j})" ${chosen?'checked':''} ${done?'disabled':''}>${v}${done&&v===a?'<b>✓ Correct</b>':done&&chosen?'<b>✕ Your answer</b>':''}</label>`
}).join('')+'</div>'+(done&&!ok?'<p class=why><strong>Why:</strong> '+why+'</p>':'')+'</section>'
}).join('')+'<button class=wide onclick="'+(done?'scrollTo(0,0)':'submitLevel()')+'">'+(done?'Back to results':'Submit answers')+'</button></div><aside id=panel></aside></div>'
update();scrollTo(0,0)}
function update(){
let n=count(s),d=s.submitted
mobile.innerHTML=(d?score()*2+'% · Review':n+'/50 answered')+'<button onclick="jump(-1)">Questions ↓</button>'
panel.innerHTML='<h3>'+(d?'Answer review':n+' of 50 answered')+'</h3>'+bar(d?score()*2:n*2)+'<div class=grid>'+items.map((v,i)=>{
let ok=v.a===s.answers[i]
return d&&wrongOnly&&ok?'':`<button class="${d?ok?'good':'bad':s.answers[i]?'done':''}" onclick="jump(${i})">${i+1}</button>`
}).join('')+'</div>'+(d?'<button class="wide light" onclick="scrollTo(0,0)">Back to results</button>':'<p>Answer all 50 questions before submitting.</p><button class=wide onclick="submitLevel()">Submit answers</button>')}
function pick(i,j){if(s.submitted)return;s.answers[i]=items[i].opts[j];save();document.querySelectorAll('#q'+i+' label').forEach((el,k)=>el.classList.toggle('chosen',k===j));update()}
function submitLevel(){let i=firstBlank();if(i>=0){jump(i);let el=document.getElementById('q'+i);el.style.borderColor='#d98924';el.querySelector('input').focus({preventScroll:true});return}
s.submitted=true;s.best=Math.max(score(),s.best||0);save();render()}
function retry(){s.answers={};s.submitted=false;wrongOnly=false;save();render()}
async function shareSite(){let url=location.protocol==='file:'?'https://naninetha05.github.io/brcm-practice/':location.href;try{await navigator.clipboard.writeText(url);share.textContent='Link copied ✓';setTimeout(()=>share.textContent='Share practice ↗',2000)}catch{prompt('Copy practice link',url)}}
home()
