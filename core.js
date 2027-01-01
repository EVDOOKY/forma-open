import {findSlot} from './slots.js';
export const dayKey=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
export const uid=()=>globalThis.crypto.randomUUID();
const days=['sun','mon','tue','wed','thu','fri','sat'];
const time=s=>{const m=s.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);if(!m)return null;let h=+m[1],n=+(m[2]||0);if(m[3]){if(h<1||h>12)return null;h=h%12+(m[3].toLowerCase()==='pm'?12:0)}return h<24&&n<60?String(h).padStart(2,'0')+':'+String(n).padStart(2,'0'):null};
export function parseBrief(brief){
 const goals=[],events=[],split={},tasks=[],unparsed=[];
 for(const raw of brief.split(/\n/)){const line=raw.trim().replace(/^[-•]\s*/,'');if(!line)continue;
 const goal=line.match(/^(?:goals?|objetivos?|objectifs?)\s*:\s*(.*)$/i);if(goal){goals.push(...goal[1].split(/[,;]+/).map(s=>s.trim()).filter(Boolean));continue}
 const workout=line.match(/^(?:split|workout|training)\s*:\s*(.*)$/i);if(workout){const names=workout[1].split(/[,;\/]+/).map(s=>s.trim()).filter(Boolean);names.slice(0,7).forEach((s,i)=>split[(i+1)%7]=s);continue}
 const task=line.match(/^task\s*:\s*(.+?)(?:\s+due\s+(\d{4}-\d{2}-\d{2}))?$/i);if(task){tasks.push({id:uid(),title:task[1],due:task[2]||'',minutes:45,done:false,source:'manual'});continue}
 const schedule=line.match(/^(?:([a-z, /]+)\s+)?(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)\s*[-–]\s*(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)\s+(.+)$/i);
 if(schedule){const start=time(schedule[2]),end=time(schedule[3]),weekdays=schedule[1]?schedule[1].toLowerCase().split(/[ ,/]+/).map(d=>days.indexOf(d.slice(0,3))).filter(x=>x>=0):[0,1,2,3,4,5,6];if(start&&end&&start!==end&&weekdays.length){events.push({id:uid(),title:schedule[4],start,end,weekdays,source:'manual'});continue}}
 const daily=line.match(/^(sun|mon|tue|wed|thu|fri|sat)(?:day)?\s*:\s*(.+)$/i);if(daily){split[days.indexOf(daily[1].toLowerCase())]=daily[2];continue}
 if(!/\d{1,2}[:–-]\d{1,2}/.test(line))goals.push(line);else unparsed.push(line);
 }
 return {goals,events,split,tasks,unparsed};
}
export function categories(text){return {study:/class|grade|exam|study|school|academic|clase|examen|cours|étud/i.test(text),strength:/bench|strength|stronger|lift|muscle|physique|workout|gym|model|fuerza|músculo|musculation|force/i.test(text),recovery:/testosterone|testosterona|testostérone|recover|sleep|stress|rest|energy|sueño|sommeil/i.test(text),meal:/meal|nutrition|cook|food|comida|cocina|repas/i.test(text)}}
export function planDay({date,events,tasks,split,goals,priorities=[],start='07:00',end='22:00',earliest='00:00'}){
 const weekday=new Date(date+'T12:00:00').getDay();const flags=categories(goals.join(' '));let busy=events.filter(e=>e.start&&e.end).map(({date,weekdays,start,end})=>({...(date?{date}:{weekdays}),start,end}));const blocks=[],unplaced=[];
 const todo=tasks.filter(t=>!t.done).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999')).map(t=>({title:t.title,minutes:t.minutes||45,kind:'study',id:t.id}));
 const items=[...priorities.filter(Boolean).map(title=>({title,minutes:30,kind:'priority'})),...todo.slice(0,5)];
 if(split[weekday]&&!/rest|off|recovery|descanso|repos/i.test(split[weekday]))items.push({title:split[weekday],minutes:60,kind:'training'});else if(flags.strength)items.push({title:'recovery',minutes:20,kind:'recovery'});
 if(flags.study&&!todo.length)items.push({title:'study',minutes:45,kind:'study'});
 if(flags.recovery)items.push({title:'winddown',minutes:20,kind:'recovery',late:true});
 if(flags.meal||flags.strength)items.push({title:'mealprep',minutes:30,kind:'meal'});
 for(const item of items){let slot=null;try{slot=findSlot({from:date,through:date,dayStart:start,dayEnd:end,earliestTime:item.late&&earliest<'19:00'?'19:00':earliest,busy,durationMinutes:item.minutes,bufferMinutes:5,stepMinutes:15})}catch{} if(slot){blocks.push({...item,...slot});busy.push(slot)}else unplaced.push(item)}
 return {blocks:blocks.sort((a,b)=>a.start.localeCompare(b.start)),unplaced};
}
export function importICS(raw){
 const events=[],skipped=[];const lines=raw.replace(/\r?\n[ \t]/g,'').split(/\r?\n/);let e=null;
 const decode=s=>s.replace(/\\n/gi,' ').replace(/\\([,;\\])/g,'$1');
 const stamp=(v)=>{if(/^\d{8}$/.test(v))return {date:v.slice(0,4)+'-'+v.slice(4,6)+'-'+v.slice(6,8),time:'00:00',allDay:true};const m=v.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)$/);if(!m)return null;const date=m[1]+'-'+m[2]+'-'+m[3],clock=m[4]+':'+m[5];if(m[7]){const d=new Date(date+'T'+clock+':'+m[6]+'Z');return {date:dayKey(d),time:d.toTimeString().slice(0,5)}}return {date,time:clock}}
 for(const line of lines){if(line==='BEGIN:VEVENT'){e={};continue}if(line==='END:VEVENT'&&e){const a=stamp(e.DTSTART||''),b=stamp(e.DTEND||'');if(!a||!b||e.RRULE||e.tzid||a.allDay||a.date!==b.date||a.time>=b.time)skipped.push(e.SUMMARY||'Event');else events.push({id:e.UID||uid(),title:decode(e.SUMMARY||'Event'),date:a.date,start:a.time,end:b.time,source:'ics'});e=null;continue}if(e){const i=line.indexOf(':');if(i<0)continue;const prop=line.slice(0,i);if(/TZID=/i.test(prop))e.tzid=true;e[prop.split(';')[0]]=line.slice(i+1)}}
 return {events,skipped};
}
export const recipes=[
 {id:'bowl',name:['Chicken shawarma bowls','Tazones de pollo shawarma','Bols de poulet shawarma'],desc:['Chicken, rice, cucumber, tomato, yogurt sauce. Cook in batches.','Pollo, arroz, pepino, tomate y salsa de yogur.','Poulet, riz, concombre, tomate et sauce au yaourt.'],tags:['strength','meal']},
 {id:'salmon',name:['Sheet-pan salmon and potatoes','Salmón con papas al horno','Saumon et pommes de terre au four'],desc:['Roast salmon, potatoes and broccoli; add lemon.','Asa salmón, papas y brócoli con limón.','Rôtir saumon, pommes de terre et brocoli au citron.'],tags:['recovery','meal']},
 {id:'oats',name:['Overnight oats','Avena nocturna','Flocons d’avoine de la veille'],desc:['Oats, yogurt, milk, banana, berries; chill overnight.','Avena, yogur, leche, plátano y frutos rojos.','Avoine, yaourt, lait, banane et fruits rouges.'],tags:['study','meal']},
 {id:'chili',name:['Bean and beef chili','Chili de frijoles y carne','Chili aux haricots et bœuf'],desc:['Simmer beans, beef, tomatoes and spices; serve with rice.','Cocina frijoles, carne, tomates y especias; sirve con arroz.','Mijoter haricots, bœuf, tomates et épices; servir avec riz.'],tags:['strength','study','meal']},
 {id:'lentils',name:['Lentil dal and rice','Dal de lentejas con arroz','Dal de lentilles et riz'],desc:['Simmer lentils with spices, tomato and onion.','Cocina lentejas con especias, tomate y cebolla.','Mijoter lentilles, épices, tomate et oignon.'],tags:['study','meal']}
];
