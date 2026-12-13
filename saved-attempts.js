// Keep answers only when the saved question still has its original choices.
function updateDraft(draft, level) {
 if(draft.edition === 4)return
 const previousEdits = [103,130,131,132,133,134,153,165,180,181,182,183,184,196,203,215,230,231,232,233,234,235,192]
 const unchangedBeginnerItems = [3,50,52,60]
 draft.ids.forEach((id,i)=>{
  if(level===1 && bank[id].opts.length===4 && draft.order?.[i]?.length===2){
   draft.order[i]=shuffle([0,1,2,3])
   delete draft.answers[i]
  }
  if(draft.edition===3)return
  if(previousEdits.includes(id) || (level < 2 && !draft.edition && !unchangedBeginnerItems.includes(id))){
   delete draft.answers[i]
  }
 })
 draft.count=draft.ids.filter((id,i)=>draft.answers[i]?.length===bank[id].n).length
 draft.edition=4
}
