import {cardioAt} from './fuel.js?v=bb1';
import {parseBrief,categories} from './core.js';
import {findSlot} from './slots.js';
export const sources={
 training:'https://acsm.org/resistance-training-guidelines-update-2026/',
 youth:'https://www.healthychildren.org/English/healthy-living/sports/Pages/Strength-Training.aspx',
 storage:'https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely/'
};
const names=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const dayWords=/\b(sun(?:day)?|mon(?:day)?|tue(?:sday|s)?|wed(?:nesday)?|thu(?:rsday|rs|r)?|fri(?:day)?|sat(?:urday)?)\b/gi;
const clock=(raw,meridian)=>{const m=raw.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);if(!m)return null;let h=+m[1],n=+(m[2]||0);const ap=(m[3]||meridian||'').toLowerCase();if(ap){if(h<1||h>12)return null;h=h%12+(ap==='pm'?12:0)}return h<24&&n<60?String(h).padStart(2,'0')+':'+String(n).padStart(2,'0'):null};
const ageOf=brief=>{const m=brief.match(/\b(?:i(?:'m| am)|age\s*:?|aged)\s*(\d{1,2})\b|\b(\d{1,2})\s*(?:years? old|yo|year-old)\b/i);return m?+(m[1]||m[2]):null};
const exerciseDays=brief=>{const m=brief.match(/\b(?:lift|work\s*out|train|gym)\s*(?:for\s*)?(\d)\s*(?:days|times)\b|\b(\d)\s*(?:days|times)\s*(?:a|per)\s*week\b/i);return m?Math.max(2,Math.min(5,+(m[1]||m[2]))):null};
export function trainingSplit(brief,parsed={}){
 const age=ageOf(brief),requested=exerciseDays(brief),adult=age!==null&&age>=18;
 const experienced=/experienced|intermediate|advanced|been lifting|already lift|currently lift|years of lifting/i.test(brief);
 const count=adult&&experienced?requested||3:Math.min(requested||3,3);
 const custom=Object.values(parsed).filter(x=>x&&!/rest|off|recover/i.test(x));
 if(custom.length&&adult&&experienced&&custom.length<=5)return {...Object.fromEntries(names.map((_,i)=>[i,'Recovery'])),...parsed};
 if(count===2)return {0:'Recovery',1:'Full body A',2:'Recovery',3:'Recovery',4:'Full body B',5:'Recovery',6:'Recovery'};
 if(count===4)return {0:'Recovery',1:'Upper A',2:'Lower A',3:'Recovery',4:'Upper B',5:'Lower B',6:'Recovery'};
 if(count===5)return {0:'Recovery',1:'Push',2:'Pull',3:'Legs',4:'Recovery',5:'Upper B',6:'Lower B'};
 return {0:'Recovery',1:'Full body A',2:'Recovery',3:'Full body B',4:'Recovery',5:'Full body A',6:'Recovery'};
}
export function buildProfile(brief,{start='07:00',end='22:00',preferences=''}={}){
 const parts=brief.replace(/\b([ap])\.m\./gi,'$1m').split(/\n+|(?<=[.!?])\s+(?=[A-Z])|;\s*(?=[A-Z])/).map(x=>x.trim()).filter(Boolean);
 const p=parseBrief(parts.join('\n'));const events=[],goals=[],unparsed=[];
 for(const line of parts){
  if(/^(goals?|objetivos?|objectifs?)\s*:/i.test(line)){goals.push(...line.slice(line.indexOf(':')+1).split(/[,;]+/).map(s=>s.trim()).filter(Boolean));continue}
  if(/^(split|workout|training|task)\s*:/i.test(line))continue;
  const days=[...line.matchAll(dayWords)].map(x=>names.findIndex(n=>n.slice(0,3).toLowerCase()===x[0].slice(0,3).toLowerCase()));
  const range=line.match(/\b(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)\s*(?:[-–—]|\bto\b)\s*(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)\b/i);
  if(range&&days.length){
   const ap=range[2].match(/(am|pm)$/i)?.[1];let a=clock(range[1],ap),b=clock(range[2]);
   if(!/am|pm/i.test(range[0])&&(!range[1].includes(':')||!range[2].includes(':'))){unparsed.push(line);continue}
   if(a&&b&&a<b){const title=line.replace(range[0],'').replace(dayWords,'').replace(/\b(?:i have|i work|on|from|at|every)\b/gi,'').replace(/^[\s,/:–-]+|[\s,/:–.\-]+$/g,'').replace(/\s{2,}/g,' ').trim()||'Commitment';if(!events.some(e=>e.start===a&&e.end===b&&String(e.weekdays)===String([...new Set(days)])))events.push({id:globalThis.crypto.randomUUID(),title,start:a,end:b,weekdays:[...new Set(days)],source:'prompt'});continue}
   unparsed.push(line);continue;
  }
  if(range){const fixed=p.events.find(e=>line.endsWith(e.title)&&e.weekdays?.length===7);if(fixed&&/^\d{2}:\d{2}/.test(line))events.push(fixed);else unparsed.push(line);continue}
  if(/^(sun|mon|tue|wed|thu|fri|sat)(?:day)?\s*:/i.test(line))continue;
  if(/^(?:i (?:am|train|lift|work out|have been lifting|wake|go to bed|like|eat|have gym)|i'm|age|equipment|preferences|allergies)\b/i.test(line)&&!/(?:want|goal|aim|hope|dream|improve|ace|build|become)/i.test(line))continue;
  if(/\b(want|goal|hope|aim|dream|aspir|improve|ace|build|learn|become|bench|strength|study|grade|fitness|muscle|sleep|recover|career|business|job|save|read|run|golf|meal|cook|class|school|exam)\b/i.test(line))goals.push(line.replace(/^[Ii] (?:want to|hope to|aim to)\s*/,'').replace(/[.!]$/,''));
  else if(!/\b(age|years old|gym access|allerg|vegetarian|vegan|wake up|bedtime)\b/i.test(line))goals.push(line);
 }
 const wake=brief.match(/(?:wake(?: up)?|day starts?)\s*(?:at|around|:)??\s*(\d{1,2}(?::\d{2})?\s*(?:am|pm))/i);
 const bed=brief.match(/(?:bedtime|go to bed|sleep at|day ends?)\s*(?:at|around|:)??\s*(\d{1,2}(?::\d{2})?\s*(?:am|pm))/i);
 const a=wake?clock(wake[1]):start,b=bed?clock(bed[1]):end;const age=ageOf(brief);
 const unique=[...new Set(goals.flatMap(g=>g.split(/\s*,\s*(?:and\s+)?(?=(?:ace|earn|get|grow|become|build|bench|improve|maximi[sz]e|achieve|have|learn|save|read|run|study|cook|prep|sleep|recover|find|land|start)\b)|\s+and\s+(?=(?:ace|earn|get|grow|become|build|bench|improve|maximi[sz]e|achieve|have|learn|save|read|run|study|cook|prep|sleep|recover|find|land|start)\b)/i)).map(g=>g.trim()).filter(Boolean))].slice(0,16);const flags=categories(unique.join(' ')+' '+brief);
 const wantsFitness=flags.strength||/sport|exercise|run|active|golf|work out/i.test(brief);
 const split=wantsFitness?trainingSplit(brief,p.split):Object.fromEntries(names.map((_,i)=>[i,'Recovery']));
 const equipment=/\b(?:no gym|home only|bodyweight|no equipment|at home)\b/i.test(brief+' '+preferences)?'home':/\b(gym|barbell|dumbbell|fitness center|lifting)\b/i.test(brief+' '+preferences)?'gym':'home';
 return {goals:unique.length?unique:['Build a sustainable daily routine'],events,tasks:p.tasks,unparsed:[...new Set(unparsed)],split,start:a&&b&&a<b?a:start,end:a&&b&&a<b?b:end,preferences:preferences,age,equipment,wantsFitness,created:new Date().toISOString(),assumptions:[!wake?'Wake time defaults to '+start:null,!bed?'Bedtime defaults to '+end:null,!events.length?'No class or work hours were found. Add fixed commitments or import your calendar.':null,age===null?'Age and experience unspecified; conservative training template selected.':age<18?'Youth-friendly template: use qualified supervision and prioritize technique.':null].filter(Boolean)};
}
export const exercises={
 bench:{name:'Dumbbell bench press',muscles:'Chest / triceps / front delts',primary:'chest',pose:'bench',cue:'Feet grounded, control the lowering, press smoothly. Use a spotter when needed.'},
 pushup:{name:'Incline push-up',muscles:'Chest / triceps / shoulders',primary:'chest',pose:'pushup',cue:'Brace your body; use a sturdy raised surface; lower under control.'},
 row:{name:'Supported dumbbell row',muscles:'Upper back / lats / biceps',primary:'back',pose:'row',cue:'Support your torso, pull elbow toward your ribs, lower slowly.'},
 bandrow:{name:'Prone W raise',muscles:'Upper back / rear shoulders',primary:'back',pose:'prone',cue:'Lie face down, squeeze shoulder blades gently, lift arms slightly.'},
 squat:{name:'Goblet squat',muscles:'Quads / glutes',primary:'legs',pose:'squat',cue:'Keep your feet planted, sit down between your hips, stand tall.'},
 bodySquat:{name:'Bodyweight squat',muscles:'Quads / glutes',primary:'legs',pose:'squat',cue:'Keep heels grounded and knees tracking comfortably.'},
 hinge:{name:'Dumbbell Romanian deadlift',muscles:'Hamstrings / glutes',primary:'legs',pose:'hinge',cue:'Soft knees, hips back, neutral spine; stop before rounding.'},
 bridge:{name:'Glute bridge',muscles:'Glutes / hamstrings',primary:'legs',pose:'bridge',cue:'Feet flat; lift hips gently without arching your back.'},
 press:{name:'Seated dumbbell shoulder press',muscles:'Shoulders / triceps',primary:'arms',pose:'press',cue:'Keep ribs comfortably down and press weights overhead.'},
 lateral:{name:'Light lateral raise',muscles:'Side delts',primary:'arms',pose:'raise',cue:'Raise arms to a comfortable height; avoid swinging.'},
 lunge:{name:'Reverse lunge',muscles:'Quads / glutes',primary:'legs',pose:'lunge',cue:'Step backward gently, stay balanced, push through front foot.'},
 plank:{name:'Forearm plank',muscles:'Abdominals / trunk',primary:'core',pose:'plank',cue:'Brace gently and breathe normally; stop when posture breaks.'},
 curl:{name:'Dumbbell curl',muscles:'Biceps',primary:'arms',pose:'curl',cue:'Keep elbows close, lift and lower without swinging.'},
 calf:{name:'Standing calf raise',muscles:'Calves',primary:'legs',pose:'calf',cue:'Use a stable support, lift heels and lower slowly.'}
};
export function availableExercises(equipment='gym'){return Object.entries(exercises).filter(([id])=>equipment!=='home'||['pushup','bandrow','bodySquat','bridge','lunge','plank','calf'].includes(id)).map(([id,e])=>({id,...e}));}
export function workoutFor(split,equipment='gym'){
 if(!split||/rest|off|recover|descanso|repos/i.test(split))return [];
 let ids=/push|chest/i.test(split)?['bench','press','lateral','plank']:/pull|back/i.test(split)?['row','bandrow','curl','plank']:/legs|lower/i.test(split)?['squat','hinge','lunge','calf','plank']:/upper/i.test(split)?['bench','row','press','lateral','curl']:/body b/i.test(split)?['hinge','row','pushup','lunge','plank']:['squat','bench','row','bridge','plank'];
 if(equipment==='home')ids=[...new Set(ids.map(x=>({bench:'pushup',row:'bandrow',squat:'bodySquat',hinge:'bridge',press:'pushup',lateral:'bandrow',curl:'bandrow'}[x]||x)))];
 return ids.map(id=>({id,...exercises[id],sets:2,reps:id==='plank'?'15–30 sec':'8–12',rest:'60–120 sec'}));
}
export const recipeLibrary=[
 {id:'oats',name:'Overnight oatmeal',type:'Breakfast',ingredients:['rolled oats','plain yogurt','milk','berries','apple'],tags:['vegetarian'],allergens:['dairy'],time:15,source:'NIH MedlinePlus',url:'https://magazine.medlineplus.gov/nih-resources/recipe-overnight-oatmeal',note:'Prepare the night before; keep chilled and add fruit as desired.'},
 {id:'chicken',name:'Chicken and rice',type:'Lunch or dinner',ingredients:['chicken','rice','tomatoes','peppers','carrots','peas','onion','garlic'],tags:[],allergens:[],time:90,source:'NIH / NHLBI',url:'https://medlineplus.gov/recipes/chicken-and-rice/',note:'Batch-friendly one-pot meal. Freeze extra portions you will not eat within a few days.'},
 {id:'lentil',name:'Lentil confetti salad',type:'Lunch or dinner',ingredients:['lentils','brown rice','tomatoes','pepper','onion','celery','olives','Italian dressing'],tags:['vegetarian','vegan'],allergens:[],time:35,source:'NIH MedlinePlus / Food Hero',url:'https://medlineplus.gov/recipes/lentil-confetti-salad/',note:'Make a chilled grain-and-lentil salad for portable lunches. Check dressing ingredients.'},
 {id:'ricebowl',name:'Southwestern rice bowl',type:'Lunch or dinner',ingredients:['brown rice','mixed vegetables','beans or tofu','salsa','olive oil'],tags:['vegetarian','vegan'],allergens:['soy'],time:25,source:'NIH MedlinePlus / Food Hero',url:'https://medlineplus.gov/recipes/rice-bowl-southwestern-style/',note:'Use beans or tofu with salsa, or add a preferred protein; prepare toppings separately.'}
];
export function selectRecipes(preferences=''){
 const p=preferences.toLowerCase(),vegan=/\bvegan\b|végane|vegano/.test(p),veg=vegan||/vegetarian|vegetariano|végétarien/.test(p),dairy=vegan||/no dairy|lactose|dairy allergy|sin lácteos|sans lait/.test(p),soy=/no soy|soy allergy|allergic to soy/.test(p);
 return recipeLibrary.filter(r=>(!veg||r.tags.includes('vegetarian'))&&(!vegan||r.tags.includes('vegan'))&&(!dairy||!r.allergens.includes('dairy'))&&(!soy||!r.allergens.includes('soy')));
}
export function menuForDay(date,preferences='',choices={}){
 const r=selectRecipes(preferences).filter(x=>choices[x.id]!==false),n=new Date(date+'T12:00:00').getDay(),m=r.filter(x=>x.type!=='Breakfast');
 return {breakfast:r.find(x=>x.type==='Breakfast')?.name||'Breakfast you enjoy',lunch:m.length?m[n%m.length].name:'Choose a satisfying lunch',dinner:m.length?m[(n+1)%m.length].name:'Choose a satisfying dinner'};
}
export function milestones(goals){
 const flags=categories(goals.join(' ')),out=[];
 for(const goal of goals.slice(0,8)){let steps=['Define a measurable next step','Complete one focused action each week','Review progress and revise the next step'];const f=categories(goal);
 if(f.study)steps=['List courses and due dates','Complete practice and review sessions weekly','Audit grades and adjust weak topics'];
 else if(f.strength){const bench=/bench/i.test(goal);steps=bench?['Record a comfortable working bench-press load and technique with a spotter','Practice presses consistently across the week; log clean reps and recovery','Review progress toward the stated target with a qualified coach, without chasing maximal attempts']:['Learn movements and log current working loads','Repeat manageable sessions with good form','Review performance, recovery, and progress with a coach']}
 else if(f.recovery)steps=['Set a consistent sleep and wake routine','Keep rest days and track how you feel','Review energy and speak with a clinician about health concerns'];
 else if(f.meal)steps=['Choose satisfying foods and prepare a grocery list','Prep a few meals twice a week','Review convenience, variety and appetite'];
 else if(/career|job|work|business|internship/i.test(goal))steps=['Identify the role or skill you want and list the requirements','Schedule one application, portfolio, or skill-building action each week','Review outcomes and refine your next action'];
 out.push({goal,steps});
 }return out;
}
export function wholeDay({cardio,trainingMinutes=50,date,events=[],tasks=[],split={},goals=[],priorities=[],start='07:00',end='22:00',earliest='00:00',wantsFitness=true,edits={}}){
 const weekday=new Date(date+'T12:00:00').getDay(),f=categories(goals.join(' ')),busy=events.filter(e=>e.start&&e.end).map(({date,weekdays,start,end})=>({...(date?{date}:{weekdays}),start,end})),blocks=[],unplaced=[];
 const later=(a,b)=>a>b?a:b,earlier=(a,b)=>a<b?a:b;
 function add(title,minutes,kind,preferred=null,windowEnd=null,id=null){
 const key=kind+':'+(id||title);
 if(Object.hasOwn(edits,key))return;
 const item={title,minutes,kind,id,key};let slot=null;let options={from:date,through:date,dayStart:start,dayEnd:end,earliestTime:earliest,busy,durationMinutes:minutes,bufferMinutes:5,stepMinutes:15};
 try{if(preferred&&later(later(start,preferred),earliest)<earlier(end,windowEnd||end))slot=findSlot({...options,dayStart:later(start,preferred),dayEnd:earlier(end,windowEnd||end),earliestTime:later(earliest,preferred)});if(!slot&&!['meal','routine'].includes(kind))slot=findSlot(options)}catch{}
 if(slot){blocks.push({...item,...slot});busy.push(slot)}else unplaced.push(item);
 }
 const morningEnd='11:00';add('morning',20,'routine',start,morningEnd);add('breakfast',30,'meal',start,morningEnd);add('lunch',35,'meal','11:30','15:00');add('dinner',40,'meal','17:00','21:00');
 const due=tasks.filter(t=>!t.done).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'));for(const item of due.slice(0,2))add(item.title,Math.min(item.minutes||45,90),'study','09:00','18:00',item.id);
 for(const [i,title] of priorities.filter(Boolean).slice(0,4).entries())add(title,30,'priority',null,null,'daily-'+i+'-'+title);
 if(f.study&&!due.length)add('study',50,'study','09:00','18:00');
 const easy=cardioAt(split,weekday,cardio);
 if(wantsFitness&&split[weekday]&&!/rest|off|recover/i.test(split[weekday]))add(split[weekday],trainingMinutes,'training','15:00','20:00');else add(easy||'recovery',easy?20:25,easy?'cardio':'recovery','15:00','20:00');
 if([0,3].includes(weekday))add('mealprep',60,'prep','10:00','19:00');
 if(!f.study&&goals.length)add('goalwork',45,'priority','09:00','18:00');
 const last=Number(end.slice(0,2))*60+Number(end.slice(3))-45;
 if(last>=0)add('winddown',30,'routine',String(Math.floor(last/60)).padStart(2,'0')+':'+String(last%60).padStart(2,'0'),end);
 return {blocks:blocks.sort((a,b)=>a.start.localeCompare(b.start)),unplaced};
}

