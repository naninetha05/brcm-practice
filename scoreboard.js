// The existing account session owns every upload. The previous browser-only
// leaderboard is a read-only migration source, never a source for public ranks.
const pendingScores=new Map()
const localBoardKey='brcm-leaderboard-six-folders-v1'
const pendingPrefix=()=> 'brcm-score-outbox-v1:'+encodeURIComponent(user.toLowerCase())+':'
const nameKey=s=>s.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase()
const moduleKeys=()=>dayModules.map(m=>String(m.key))
const isScore=n=>Number.isInteger(n)&&n>=0&&n<=50
let sendingScores, retryTimer, retryDelay=5000, refreshTimer, boardRequest=0
let storageWarning=''

function stored(key){
 try{return JSON.parse(localStorage.getItem(key)||'null')}
 catch{storageWarning='Some saved scores could not be read on this browser.';return null}
}
function fullAnswers(attempt){
 if(attempt?.submitted!==true||attempt.ids?.length!==50)return null
 const values=Array.from({length:50},(_,i)=>attempt.answers?.[i])
 return values.every(n=>Number.isInteger(n)&&n>=0&&n<4)?values:null
}
function validSubmission(e){
 return e?.kind==='submit' && moduleKeys().includes(e.module) &&
  typeof e.id==='string' && /^[a-f0-9-]{36}$/.test(e.id) &&
  Number.isSafeInteger(e.time)&&e.time>0 && Array.isArray(e.answers)&&
  e.answers.length===50&&e.answers.every(n=>Number.isInteger(n)&&n>=0&&n<4)
}
function loadSavedScores(){
 const rows=stored(localBoardKey)
 const imports=new Map()
 if(Array.isArray(rows)){
  for(const row of rows){
   const id=row?.id??row?.name
   if(typeof id!=='string'||nameKey(id)!==nameKey(user))continue
   for(const key of moduleKeys()){
    const n=row.modules?.[key]
    if(isScore(n))imports.set(key,Math.max(n,imports.get(key)??0))
   }
  }
 }
 // Also recover completed attempts if a browser failed between saving the
 // assessment and writing its leaderboard row. Never rank a draft or a best.
 moduleKeys().forEach((key,i)=>{
  const saved=stored(day1Key(i))
  const ids=dayModules[i].ids
  const beforeRevision=i===0 && day1Valid(saved,ids.map(id=>id===250?9:id))
  if(!day1Valid(saved,ids)&&!beforeRevision)return
  const answers=fullAnswers(saved)
  if(!answers)return
  if(saved.submission){
   const e={kind:'submit',module:key,answers,ids:saved.ids,order:saved.order,...saved.submission}
   if(validSubmission(e))pendingScores.set(e.id,e)
  }else if(!imports.has(key)&&i===0&&saved.ids.includes(250)){
   // The revised Day 1 question was introduced after the six-folder release.
   // Other unversioned drafts alone cannot establish the assessment season.
   imports.set(key,answers.filter(n=>n===0).length)
  }
 })
 for(const [module,score] of imports){
  pendingScores.set('import:'+module,{kind:'import',module,score})
 }
 // One durable key per event keeps a second tab from losing an offline retry.
 try{
  const prefix=pendingPrefix()
  for(const k of Object.keys(localStorage)){
   if(!k.startsWith(prefix))continue
   const e=stored(k)
   if(validSubmission(e)&&k===prefix+e.id)pendingScores.set(e.id,e)
  }
 }catch{storageWarning='Browser storage unavailable.'}
 flushScores()
}

function recordSubmission(){
 const e={kind:'submit',module:String(dayModules[dayPart].key),
  answers:fullAnswers(day1State),ids:day1State.ids,order:day1State.order,...day1State.submission}
 if(!validSubmission(e)){statusText('Incomplete assessment. Score not sent.');return}
 pendingScores.set(e.id,e)
 try{localStorage.setItem(pendingPrefix()+e.id,JSON.stringify(e))}
 catch{storageWarning='Browser storage unavailable.'}
 flushScores()
}
async function syncScores(){
 await Promise.all([syncPractice(),flushScores()])
}
function flushScores(){
 if(sendingScores)return sendingScores
 if(!session)return
 if(!pendingScores.size){if(!dirty)statusText(storageWarning||'Scores synced');return}
 clearTimeout(retryTimer)
 statusText('Syncing scores…')
 sendingScores=(async()=>{
  try{
   while(pendingScores.size){
    const batch=Array.from(pendingScores.entries()).slice(0,12)
    const result=await api('assessments',{session,entries:batch.map(([,entry])=>entry)})
    if(!result.saved)throw Error('Score sync unavailable.')
    for(const [key,e] of batch){
     pendingScores.delete(key)
     // Only discard this transient delivery receipt, never an existing score.
     if(e.kind==='submit'){
      try{localStorage.removeItem(pendingPrefix()+e.id)}catch{}
     }
    }
   }
   retryDelay=5000
   statusText(storageWarning||'Scores synced')
  }catch(err){
   if(/log in/i.test(err.message))statusText('Sign in again to sync scores')
   else{
    statusText('Score sync pending · Retry')
    retryTimer=setTimeout(flushScores,retryDelay)
    retryDelay=Math.min(120000,retryDelay*2)
   }
  }finally{sendingScores=null}
 })()
 return sendingScores
}

// Accept numeric totals serialized as either integers or decimal digit strings.
function standingInteger(value){
 return typeof value==='string'&&/^\d{1,3}$/.test(value)?Number(value):value
}
function eligibleStandings(rows){
 return rows.filter(row=>row?.source==='current'&&typeof row.name==='string'&&row.name.trim())
 .map(row=>({...row,attempted:standingInteger(row.attempted),correct:standingInteger(row.correct)}))
 .filter(row=>Number.isInteger(row.attempted)&&row.attempted>=50&&row.attempted<=300&&row.attempted%50===0&&
  Number.isInteger(row.correct)&&row.correct>=0&&row.correct<=row.attempted)
 .sort((a,b)=>b.correct-a.correct||b.correct/b.attempted-a.correct/a.attempted||a.name.localeCompare(b.name))
}
function top25Standings(rows){return eligibleStandings(rows).slice(0,25)}
function drawStandings(rows){
 const target=$('standing')
 if(!rows.length){
  target.textContent='No submissions yet. Complete any assessment to join the scoreboard.'
  return
 }
 target.innerHTML='<table><thead><tr><th>#</th><th>Player</th><th>Answered</th><th>Score / 300</th><th>Accuracy</th></tr></thead><tbody></tbody></table>'
 const body=target.querySelector('tbody')
 const medals=['🥇 1','🥈 2','🥉 3']
 for(const [i,row] of rows.entries()){
  const tr=body.insertRow()
  if(i<3)tr.className='rank-'+(i+1)
  for(const val of [medals[i]||i+1,row.name,row.attempted,row.correct,Math.round(100*row.correct/row.attempted)+'%']){
   tr.insertCell().textContent=val
  }
 }
}
async function showBoard(){
 if(!session)return
 const ticket=++boardRequest
 clearTimeout(refreshTimer)
 if(!board.open){board.showModal();$('standing').textContent='';board.scrollTop=0}
 const note=$('boardStatus')
 note.textContent='Updating…'
 try{
  await flushScores()
  const rows=await api('standings',{session})
  if(!Array.isArray(rows))throw Error()
  if(ticket!==boardRequest||!board.open)return
  const eligible=eligibleStandings(rows),ranked=eligible.slice(0,25)
  drawStandings(ranked)
  const currentCount=rows.filter(row=>row?.source==='current').length
  const invalidCount=currentCount-eligible.length
  note.textContent=(pendingScores.size?'Your score is waiting to sync. · ':'')+
   'Showing '+ranked.length+' of '+eligible.length+' eligible players · Server returned '+rows.length+' rows'+
   (invalidCount?' · '+invalidCount+' current rows have invalid or incomplete totals':'')+
   (rows.length>currentCount?' · '+(rows.length-currentCount)+' rows not marked current':'')
 }catch(error){
  if(ticket===boardRequest&&/log in/i.test(error.message)){
   $('standing').textContent=''
   note.textContent='Please log in again to see the scoreboard.'
   boardRequest++
   return
  }
  if(ticket===boardRequest)note.textContent='Could not update rankings. Try Refresh.'
 }finally{
  if(ticket===boardRequest&&board.open)refreshTimer=setTimeout(()=>{if(board.open)showBoard()},12000)
 }
}
$('board').addEventListener('close',()=>{clearTimeout(refreshTimer);boardRequest++})

// A tab with an older build may still publish a six-folder result locally.
window.addEventListener('storage',event=>{
 if(session&&event.key===localBoardKey){
  loadSavedScores()
  if(board.open)showBoard()
 }
})
function openSharedLink(){if(session&&location.hash==='#scoreboard')showBoard()}
window.addEventListener('hashchange',openSharedLink)
$('board').addEventListener('close',()=>{
 if(location.hash==='#scoreboard')history.replaceState(null,'',location.pathname+location.search)
})
openSharedLink()
