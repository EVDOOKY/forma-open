const covered=new Set()
import {clips as videoClips} from '../training.js';
import {plans,session,detail,training} from '../training.js';
import {shift} from '../guide.js';
import assert from 'node:assert/strict';
const unique=new Set();let tests=0
for(const gear of ['G','D','H'])for(const [name,plan] of Object.entries(plans)){
 const s={growth:true,gear,split:Object.fromEntries(plan.map((x,i)=>[(i+1)%7,x])),days:{}}
 for(let i=0;i<7;i++){
 const k=shift('2027-01-04',i),{list}=session(s,k)
 assert.equal(Boolean(list.length),Boolean(plan[i]))
 assert.equal(new Set(list.map(x=>x.id)).size,list.length)
 const html=training(s,k,String,String,shift)
 for(const x of list){
 assert(x.pool.length>1,x.name);assert(html.includes('data-anatomy="'+x.id+'"'))
 for(const y of x.pool){
 assert(x.group===y.group&&x.primary===y.primary)
 assert(gear==='G'||y.gear===gear||y.gear==='H')
 unique.add(y.id)
 const h=detail(y.id);assert(!h.includes('NaN')&&h.includes('Execution'));assert(h.includes('fill="#6ce2b5"')&&h.includes(y.cue),y.name)
 s.days[k]={replacements:{[x.base]:y.id}}
 assert(session(s,k).list.some(a=>a.id===y.id));tests++
 }
 }
 }
}
console.log(unique.size,'exercises',tests,'swap cases passed')
for(const plan of Object.values(plans))for(let i=0;i<7;i++){
 const s={days:{},gear:'G',growth:true,split:{[(i+1)%7]:plan[i]}}
 for(const x of session(s,'2027-01-'+String(4+i).padStart(2,'0')).list){
 assert(videoClips[x.id]&&detail(x.id).includes('youtube-nocookie.com/embed/'+videoClips[x.id]),x.id)
 covered.add(x.id)
 }
}
console.log(covered.size,'gym exercises',Object.keys(videoClips).length,'clips')
