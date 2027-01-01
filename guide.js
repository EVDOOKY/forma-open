import {wholeDay} from './coach.js?v=bb1';
import {dayKey} from './core.js';
export function shift(key,n){
 const x=new Date(key+'T12:00:00'); x.setDate(x.getDate()+n);return dayKey(x)
}
export function stepsFor(goal,state){
 const custom=state?.customSteps?.[goal];
 if(Array.isArray(custom)&&custom.length===3&&custom.every(x=>typeof x==='string'&&x.trim()))return custom;
 const groups=[
 [/bench|press de banca/i,['Log a comfortable press with a spotter','Compare two sessions for steady technique','Review your next step with a coach']],
 [/grade|exam|class|school|study|college|clase|étud/i,['Pick your hardest topic and test recall','Redo the questions you missed','Check your next deadline and grade']],
 [/sleep|recover|energy|testosterone/i,['Set a regular wind-down time','Log how rested you feel each morning','Review your week of sleep and energy']],
 [/gym|muscle|strength|strong|physique|workout|lift/i,['Choose your first training day','Log one session with good form','Review your recovery before progressing']],
 [/job|intern|career|hired/i,['Save one opening that fits your schedule','Tailor a résumé to that role','Send an application and track the reply']],
 [/business|startup|company/i,['Write down one customer problem','Ask a potential customer how they solve it','Test one small version of your idea']],
 [/golf/i,['Log where you lose shots over nine holes','Practice the most common miss','Compare your next round']],
 [/read|book/i,['Choose a book and read its first few pages','Schedule a second reading session','Write down one idea you want to keep']],
 [/cook|meal|prep/i,['Pick two meals you enjoy','Check your pantry against the grocery list','Prep and store the first batch']],
 [/learn|practice|language|piano|guitar/i,['Choose one small skill to practice','Try it once without a guide','Review what felt difficult and repeat']]
 ];
 return groups.find(([rx])=>rx.test(goal))?.[1]||['Define what success would look like','Try one small step and record the result','Choose what to repeat next week']
}
export function route(s,key){
 const d=s.days[key]||{},edits=d.edits||{},fixed=s.events.filter(x=>x.date===key||!x.date&&x.weekdays?.includes(new Date(key+'T12:00:00').getDay())).map(x=>({...x,kind:'fixed',key:'fixed:'+x.id}));
 const pins=Object.entries(edits).filter(([,x])=>x&&!x.hidden).map(([id,x])=>({...x,key:id,date:key}));
 const items=(d.priorities||[]).slice(0,4);
 const offset=Math.floor(Date.parse(key)/86400000);
 const goalIndex=s.goals.map((_,i)=>((offset+i)%s.goals.length+s.goals.length)%s.goals.length).find(i=>[0,1,2].some(j=>!s.milestones?.[i+'-'+j])&&!s.events.some(x=>x.goal===s.goals[i]&&x.date>=key&&!s.milestones?.[i+'-'+x.step]))??-1;
 const plan=wholeDay({cardio:s.cardio,trainingMinutes:s.growth?(s.gear==='G'?75:s.gear==='D'?60:50):50,date:key,events:[...s.events,...pins],tasks:s.tasks,split:s.split,goals:s.goals,priorities:items,start:s.start,end:s.end,wantsFitness:s.blueprint?.wantsFitness??true,edits:goalIndex<0?{...edits,'priority:goalwork':{hidden:true}}:edits});
 for(const x of plan.blocks)if(x.title==='goalwork'&&goalIndex>=0){
  x.goal=s.goals[goalIndex];x.step=[0,1,2].find(j=>!s.milestones?.[goalIndex+'-'+j]);
  x.title=stepsFor(x.goal,s)[x.step];x.custom=true;
 }
 const rows=[...fixed,...pins,...plan.blocks].sort((a,b)=>a.start.localeCompare(b.start));
 return {rows,unplaced:plan.unplaced,done:rows.filter(x=>d.checks?.[x.key]||d.checks?.[x.start+'|'+x.title]).length};
}
import {findSlot} from './slots.js';
export function opening(s,from,earliestTime){
 const through=shift(from,6),busy=[];
 for(let k=from;k<=through;k=shift(k,1)){
  for(const {start,end} of route(s,k).rows)if(start<end)busy.push({date:k,start,end});
 }
 return findSlot({from,through,dayStart:s.start,dayEnd:s.end,earliestTime,busy,durationMinutes:20,bufferMinutes:5})
}

