// SPDX-License-Identifier: MIT
// Receives command metadata, overrides and explicit editor input only.
function render({commands,values,query='',modified=false,edit}){
 const keys=c=>Object.hasOwn(values,c.id)?(values[c.id]?[values[c.id]]:[]):c.defaults
 if(edit){
  const selected=commands.find(c=>c.id===edit.id)
  if(!selected)return {conflicts:[]}
  // Reverting restores aliases as well, so it can conflict with more than
  // one command. Only propose unassigning the keys that actually overlap.
  const wanted=edit.key===null?selected.defaults:[edit.key]
  return {conflicts:commands.filter(c=>c!==selected&&keys(c).some(k=>wanted.includes(k))).map(c=>c.id)}
 }
 const normalize=s=>s.toLowerCase().replace(/[\s+]/g,'').replaceAll('control','ctrl')
 const word=normalize(query)
 return {ids:commands.filter(c=>{
  if(modified&&!Object.hasOwn(values,c.id))return false
  return [c.label,c.section,c.id,...keys(c),...c.defaults].some(s=>normalize(s).includes(word))
 }).map(c=>c.id)}
}
