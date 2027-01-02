import {cardioAt} from './fuel.js?v=bb1';
import {cues} from './form.js?v=growth1';
// Pattern, primary and secondary regions, working range, and exercise variants.
// Equipment: H bodyweight, D dumbbells, G gym.
const catalog=`
Horizontal press|Chest|Front delts,Triceps|8–12
D bench Dumbbell bench press|Plant your feet and keep shoulder blades against the pad. Lower the bells beside your chest, then press up without bouncing.
G barbell Barbell bench press|Use a spotter and correctly set safeties. Keep wrists stacked over elbows. Lower to your chest under control and press up and slightly back.
D incline Incline dumbbell press|Set the bench at a low incline. Keep shoulder blades against the pad. Lower the dumbbells beside your upper chest, then press up without clashing them.
G chestpress Machine chest press|Set the handles around mid-chest. Keep your back on the pad and press forward, then return slowly.
H pushup Incline push-up|Use a stable elevated surface. Keep a straight line from head to heels and bring your chest toward the edge. Push away evenly.
H floor Standard push-up|Brace your trunk, lower your chest between your hands and press the floor away. Elevate your hands if your hips sag.
D floorpress Dumbbell floor press|Lie with knees bent and feet flat. Lower until upper arms gently touch the floor, then press up.
Horizontal pull|Upper back|Lats,Biceps,Rear delts|8–12
D row Supported dumbbell row|Brace one hand on a bench. Keep your torso still, draw your elbow toward your hip and lower slowly. Repeat on the other side.
D bent Two-dumbbell row|Hinge with soft knees and a long spine. Pull toward your lower ribs without lifting your torso.
G cable Seated cable row|Sit upright with arms extended. Pull the handle toward your ribs, then reach forward without rocking.
G pad Chest-supported machine row|Adjust the pad so your chest stays supported. Pull both elbows back and release slowly.
H self Self-resisted row|Sit tall. Hold one wrist with the other hand. Pull the elbow back while the other hand provides gentle resistance both ways. Switch sides.
H towel Seated towel row hold|Sit with knees bent and a towel around the soles of both feet. Keep feet down. Gently pull the ends toward your waist against steady leg pressure. Breathe throughout.
Vertical pull|Lats|Biceps,Upper back|8–12
G pulldown Lat pulldown|Secure your thighs under the pad. Pull the bar toward your upper chest with elbows pointing down. Return without swinging.
G chin Assisted chin-up|Set the assistance before stepping on. Use a comfortable underhand grip, pull elbows down, then lower smoothly. Dismount carefully.
G neutral Neutral-grip pulldown|Face palms inward on parallel handles. Pull elbows toward your sides and control the reach overhead.
Overhead press|Front delts|Side delts,Triceps|8–12
D press Seated dumbbell shoulder press|Sit against a backrest. Begin at shoulder height, keep ribs down and press overhead through a comfortable range.
D standing Standing dumbbell press|Brace your trunk and keep knees soft. Press from shoulders overhead without leaning back or using leg drive.
G shoulder Machine shoulder press|Adjust the seat so handles start around ear level. Keep your back supported and press up smoothly.
Shoulder abduction|Side delts|Front delts|12–15
D lateral Dumbbell lateral raise|With soft elbows, raise the weights slightly forward of your sides to a comfortable height. Lower without swinging.
G latcable Cable lateral raise|Use a low pulley. Lead with your elbow and lift out to the side without shrugging. Repeat on both sides.
D seatedraise Seated lateral raise|Sit tall with weights at your sides. Lead with your elbows and pause briefly below shoulder height.
Rear shoulder|Rear delts|Upper back|12–15
H bandrow Prone W raise|Lie face down with elbows bent in a W. Lift arms slightly while keeping your neck relaxed, then lower.
H proneT Prone T raise|Lie face down with arms out and thumbs up. Lift your arms a few inches without arching your back.
D fly Reverse dumbbell fly|Hinge and keep elbows soft. Open arms out to the sides without jerking your torso.
G reverse Reverse pec deck|Face the pad with handles at shoulder level. Draw arms apart, keeping elbows softly bent.
Elbow flexion|Biceps|Forearms|10–15
D curl Dumbbell curl|Keep elbows by your ribs. Turn palms upward as you curl and lower without swinging.
D hammer Hammer curl|Keep palms facing each other, wrists straight and upper arms still. Lift and lower under control.
G cablecurl Cable curl|Stand facing a low pulley. Keep elbows at your sides and curl the handle toward your shoulders.
Elbow extension|Triceps||10–15
G vpress V-bar triceps pressdown|Set the pulley high. Keep elbows against your ribs and wrists straight. Push the V-bar down to your thighs, then bend your elbows without letting them drift forward.
G rope Rope pressdown|Use a high pulley. Keep elbows next to your sides and extend your arms. Return without moving the shoulders.
G bar Straight-bar pressdown|Grip a high cable bar overhand. Extend your elbows toward your thighs and return slowly.
D kick Dumbbell kickback|Brace your torso and hold your upper arm by your side. Straighten the elbow without swinging, then bend it slowly.
D lying Lying dumbbell extension|Lie on a bench holding light dumbbells above your shoulders. Bend elbows to lower weights beside your head, then straighten.
Squat|Quads|Glutes|8–12
D squat Goblet squat|Hold one weight near your chest. Keep feet planted and bend knees and hips together. Stand by pushing through your whole foot.
G legpress Leg press|Set the stops and keep hips on the pad. Bend knees only as far as your pelvis stays still. Press without snapping the knees straight.
G hack Hack squat|Set safety stops. Keep your back supported and heels planted. Lower under control and push the platform away.
H bodySquat Bodyweight squat|Stand comfortably with feet planted. Sit between your hips, knees tracking over toes, then stand tall.
H chair Chair squat|Use a stable chair against a wall. Lower slowly to touch the seat and stand without rocking.
Hip hinge|Hamstrings|Glutes|8–12
D hinge Dumbbell Romanian deadlift|Soften knees and move hips back with weights near your legs. Stop before your spine rounds and drive hips forward.
D stagger Staggered dumbbell Romanian deadlift|Place one foot slightly behind as a kickstand. Push hips back, keeping most weight on the front foot. Repeat both sides.
G pullthrough Cable pull-through|Face away from a low rope attachment. Step forward with rope between legs. Hinge back, then stand by squeezing your glutes.
H good Bodyweight good morning|Keep hands across your chest. Soften knees, push hips back with a neutral spine, then stand.
H wall Wall hip hinge|Stand a short step in front of a wall facing away. Reach hips back to tap it without bending your spine, then stand.
Single-leg squat|Quads|Glutes|8–12
D bulgarian Dumbbell Bulgarian split squat|Rest your back foot on a low bench. Keep the front foot flat, descend under control and push through the front leg. Match reps on both sides.
D walk Dumbbell walking lunge|Hold dumbbells at your sides. Step forward onto a flat foot. Lower the rear knee, drive through the lead leg and step through. Count reps per side.
H lunge Reverse lunge|Step back and lower both knees in a comfortable range. Push through the front foot to return. Alternate sides.
H split Static split squat|Take a stable split stance, lower straight down and push through the front foot. Repeat both sides.
D dsplit Dumbbell split squat|Hold weights by your sides in a staggered stance. Lower with control while keeping the front heel down. Switch sides.
Hip extension|Glutes|Hamstrings|10–15
H bridge Glute bridge|Lie with feet flat. Press through your heels and lift hips until your torso lines up with your thighs. Avoid arching.
H pausebridge Paused glute bridge|Lift your hips from the floor with feet planted. Hold the top for two breaths, then lower slowly.
G hipbar Barbell hip thrust|Brace the bench against a fixed support. Pad the bar across the hip crease. Set your shoulder blades on the edge and drive through both feet. Stop when your torso and thighs align.
G thrust Hip thrust machine|Position the pad across your hips as directed by the machine. Push through your feet, keeping your ribs down. Lower smoothly.
Knee flexion|Hamstrings||10–15
G seatedcurl Seated leg curl|Align knees with the pivot. Secure your thighs and curl your heels down and back. Return slowly.
G pronecurl Lying leg curl|Align knees with the pivot and place the roller above your heels. Curl without lifting your hips off the pad.
Ankle extension|Calves||12–20
H calf Standing calf raise|Hold a stable support. Rise onto the balls of both feet, pause and lower slowly.
H onecalf Single-leg calf raise|Hold a support, lift one foot and raise the other heel slowly. Use both feet if needed. Repeat both sides.
G machinecalf Standing calf machine|Set the shoulder pads and stops. Keep knees soft, raise your heels and lower under control.
Trunk stability|Abs||8–12
H plank Forearm plank|Place elbows below shoulders. Keep ribs and pelvis aligned, breathe normally and stop before your hips sag.
H deadbug Dead bug|Lie on your back with knees bent above hips. Extend the opposite arm and leg without arching, then alternate.
`.trim();
const groups={},moves={};
let group,primary,assist,range;
for(const line of catalog.split('\n')){
 const [head,a,b,c]=line.split('|');
 if(c){group=head;primary=a;assist=b;range=c;groups[group]=[];continue}
 const [gear,id,...name]=head.split(' ');
 groups[group].push(id);
 moves[id]={id,gear,name:name.join(' '),group,cue:a,primary,assist:assist?assist.split(','):[],range};
}
const hybrid='Upper / Lower / Pull / Push / Legs · 5 days';
const phul='Power + hypertrophy · 4 days';
export const plans={
 [hybrid]:['Upper strength','Lower strength','','Pull','Push volume','Legs volume',''],
 [phul]:['Upper strength','Lower strength','','Upper volume','Lower volume','',''],
 'Full body · 2 days':['Full body A','','','Full body B','','',''],
 'Full body · 3 days':['Full body A','','Full body B','','Full body C','',''],
 'Push / Pull / Legs · 3 days':['Push','','Pull','','Legs','',''],
 'Upper / Lower · 4 days':['Upper A','Lower A','','Upper B','Lower B','',''],
 'PPL + Upper / Lower · 5 days':['Push','Pull','Legs','','Upper B','Lower B','']
};
const routines={
 push:'bench press lateral rope',pull:'pulldown row fly curl',legs:'squat hinge lunge calf',
 upper:'bench row press pulldown curl rope',upperB:'cable chestpress neutral lateral reverse hammer',
 lower:'squat hinge lunge calf plank',lowerB:'legpress thrust seatedcurl split calf deadbug',
 full:'squat bench row bridge plank',fullB:'hinge press pulldown lunge pushup',fullC:'legpress cable bench seatedcurl lateral deadbug',
};
const home={push:'pushup plank',pull:'self bandrow deadbug',legs:'bodySquat good lunge calf',upper:'pushup self bandrow plank',upperB:'self floor proneT deadbug',lower:'bodySquat good split calf plank',lowerB:'lunge bridge wall calf deadbug',full:'bodySquat pushup self bridge plank',fullB:'good self floor lunge deadbug',fullC:'chair pushup self pausebridge proneT'};
function key(label){
 if(!label||/off|rest|recover|descanso|repos|cardio|walk|yoga|mobility|run|swim|cycling/i.test(label))return '';
 const b=/\bb\b/i.test(label)?'B':'';
 return /push|chest|triceps/i.test(label)?'push':/pull|back|biceps/i.test(label)?'pull':/legs/i.test(label)?'legs':/lower/i.test(label)?'lower'+b:/upper/i.test(label)?'upper'+b:/\bc\b/i.test(label)?'fullC':'full'+b
}
const equip=s=>s.gear||(s.blueprint?.equipment==='home'?'H':'G');
const fits=(x,gear)=>gear==='G'||x.gear==='H'||x.gear===gear;
const tutorials={
 "machinecalf": "MAMzF7iZNkc",
 "pronecurl": "SbSNUXPRkc8",
 "seatedcurl": "_2Kd0d-JEUM",
 "bench": "AduT4Eq-iP0",
 "barbell": "CayG6UYqL8g",
 "incline": "oZVCBM9f8Eo",
 "chestpress": "pLofEAcfsO8",
 "pushup": "yAbg3_pJKvw",
 "floor": "WDIpL0pjun0",
 "floorpress": "T0Y3OBF1bNI",
 "row": "Ccs4xNjkxdA",
 "bent": "6gvmcqr226U",
 "cable": "lJoozxC0Rns",
 "pad": "kBiaTHyKH0Y",
 "towel": "WB7jIOz6i7g",
 "pulldown": "JGeRYIZdojU",
 "chin": "bs02BThv4Lc",
 "neutral": "E1FK9APxk54",
 "press": "rO_iEImwHyo",
 "standing": "6eDlfTDb7Po",
 "shoulder": "Gkk-6q7Rq-s",
 "lateral": "PzsMitRdI_8",
 "latcable": "epjuphvl0is",
 "seatedraise": "xDrYB81QXmY",
 "bandrow": "tl9GV1DjwYs",
 "proneT": "DQOdVlhZQAk",
 "fly": "unjx98CZqbQ",
 "reverse": "R63UajjKfnM",
 "curl": "mwMcJtuGbE0",
 "hammer": "BRVDS6HVR9Q",
 "cablecurl": "GNlopToAZyg",
 "vpress": "k4Rl9WksA5o",
 "rope": "fvIVljEvqYY",
 "bar": "8JBHlaS7Dkk",
 "kick": "ol_34Vwh510",
 "lying": "KQFC959hyug",
 "squat": "9W5KAqHfDe8",
 "legpress": "q4W4_VJbKW0",
 "hack": "scs5XcsZuc8",
 "bodySquat": "vm1iZ16jJ3k",
 "chair": "rvpC9QkTc3Y",
 "hinge": "hQgFixeXdZo",
 "stagger": "NX0LeQlXZe4",
 "pullthrough": "4oZ_0_bQcOg",
 "good": "GL-BGzvJAgQ",
 "wall": "seMtcXDB3uQ",
 "bulgarian": "p0ZwhGPfJe8",
 "walk": "I_rMQRrwseI",
 "lunge": "xrPteyQLGAo",
 "split": "REflwhg0jNs",
 "dsplit": "yAsy-VHC9VM",
 "bridge": "tqp5XQPpTxY",
 "pausebridge": "U8vs8YrwEbI",
 "hipbar": "Zp26q4BY5HE",
 "thrust": "UlljOYPM57U",
 "calf": "Wh8EXjjr6JU",
 "onecalf": "IphGZ8OlfYg",
 "plank": "s6coxb732BA",
 "deadbug": "bxn9FBrt4-A"
};
const loops={barbell:'barbell-bench-press',pulldown:'lat-pull-down',hinge:'dumbbell-romanian-deadlift'};
export const clips=tutorials;
function video(x){
 const code=tutorials[x.id];
 if(!code)return '<p class="noFilm">Technique guide · No matching video for this variation.</p>';
 const link='<a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v='+code+'">Watch '+x.name+' tutorial on YouTube ↗</a>';
 const tutorial='<iframe title="'+x.name+' technique tutorial" src="https://www.youtube-nocookie.com/embed/'+code+'?playsinline=1&rel=0" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
 const slug=loops[x.id];
 if(!slug)return '<div class="film">'+tutorial+link+'</div>';
 const path='namnq/workout-free-videos@v2.2.0/media/video/'+slug+'.mp4';
 const url='https://cdn.jsdelivr.net/gh/'+path;
 const alt='https://raw.githubusercontent.com/'+path.replace('@','/');
 return '<div class="film"><video id="repVideo" aria-label="'+x.name+' demonstration" muted loop controls playsinline preload="auto" src="'+url+'" data-alt="'+alt+'"></video><div class="actions"><button data-rate="0.5" aria-pressed="false">½ speed</button><button data-rate="1" aria-pressed="true">1×</button><button id="replayRep">Replay</button></div><small id="filmStatus" role="status"></small><small>Illustrative loop · <a target="_blank" rel="noopener" href="https://github.com/namnq/workout-free-videos">Workout Free Videos · CC0</a></small><details><summary>Instructor tutorial</summary>'+tutorial+'</details>'+link+'</div>'
}
const isolation=new Set(['lateral','latcable','seatedraise','curl','hammer','cablecurl','rope','bar','vpress','reverse','seatedcurl','pronecurl','machinecalf']);
function target(x,j){
 if(x.timed||x.primary==='Abs')return 'Hold form';
 if(isolation.has(x.id))return j===x.logs.length-1?'0–1 left':'1–2 left';
 return '1–2 left'
}

const specialty={
 'Upper strength':'barbell:4 row:3 press:3 pulldown:3 curl:2 vpress:2',
 'Lower strength':'hack:4 hinge:3 legpress:2 seatedcurl:3 machinecalf:3',
 'Upper volume':'bench:3 incline:3 cable:3 neutral:3 lateral:3 hammer:2 vpress:2',
 'Lower volume':'legpress:3 hipbar:3 walk:2 pronecurl:3 machinecalf:3',
 'Push volume':'barbell:3 incline:3 press:2 lateral:4 vpress:3',
 'Legs volume':'legpress:3 bulgarian:2 hipbar:3 pronecurl:3 machinecalf:3'
};
const growth={
 push:'barbell:4 incline:2 press:3 lateral:3 vpress:3',
 pull:'pulldown:4 row:3 fly:3 curl:3 hammer:2',
 legs:'hack:3 hinge:3 bulgarian:2 seatedcurl:2 machinecalf:3',
 upper:'barbell:4 row:3 pulldown:3 press:2 lateral:3 vpress:2',
 upperB:'barbell:4 cable:3 neutral:3 lateral:3 hammer:2 vpress:2',
 lower:'hack:4 hinge:3 bulgarian:2 seatedcurl:2 machinecalf:3',
 lowerB:'legpress:3 hipbar:3 pronecurl:3 walk:2 machinecalf:3 deadbug:2',
 full:'barbell:3 squat:3 row:3 hinge:3 lateral:2',
 fullB:'legpress:3 bench:3 pulldown:3 hipbar:2 seatedcurl:2 curl:2',
 fullC:'barbell:3 cable:3 hack:3 hinge:3 press:2 vpress:2'
};
const compound=['Horizontal press','Horizontal pull','Vertical pull','Overhead press','Squat','Hip hinge','Single-leg squat','Hip extension'];
export function recommendation(s){
 const text=[s.brief,...(s.goals||[])].join(' ');
 const n=Number(text.match(/(?:train|lift|work out|gym)\s*(?:for\s*)?([2-6])\s*(?:days|times)/i)?.[1])||Object.values(s.split).filter(x=>key(x)).length||3;
 return n>=5?hybrid:n===4?phul:n===3?'Full body · 3 days':'Full body · 2 days'
}
export function preview(name,gear,cardio){
 const schedule=plans[name];
 if(!schedule)return 'Your current weekdays stay in place.';
 const state={split:Object.fromEntries(schedule.map((x,i)=>[(i+1)%7,x])),gear,growth:true,days:{}};
 const source=name===hybrid?'<a href="https://jeffnippard.com/products/the-bodybuilding-transformation-system" target="_blank" rel="noopener">Jeff Nippard · hybrid structure ↗</a>':name===phul?'<a href="https://www.muscleandstrength.com/sites/default/files/workouts/powerhypertrophy_0.pdf" target="_blank" rel="noopener">Brandon Campbell · PHUL structure ↗</a>':'';
 return (source?'<p>FORMA exercise selection and sets. Split inspired by '+source+'</p>':'')+schedule.map((label,i)=>{
 const l=session(state,'2027-01-'+String(i+4).padStart(2,'0')).list;
 return '<div class="previewDay"><b>'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]+'</b><div>'+(label||cardioAt(state.split,(i+1)%7,cardio)&&cardioAt(state.split,(i+1)%7,cardio)+' · 20 min'||'Recovery')+(l.length?' · '+l.reduce((n,m)=>n+m.logs.length,0)+' sets<small>'+l.map(m=>m.name+' '+m.logs.length+' × '+m.range).join(' · ')+'</small>':'')+'</div></div>'
 }).join('')
}
function selector(s,gear){
 const best=recommendation(s),current=Object.keys(plans).find(n=>plans[n].every((x,i)=>(x||'Recovery')===(s.split[(i+1)%7]||'Recovery')));
 const selected=s.growth?current||'keep':best,options=Object.keys(plans).map(n=>opt(n,n,n===selected)).join('');
 return '<section class="panel program"><small class="eyebrow">Bodybuilding · Recommended split</small><h2>'+best+'</h2><p>'+(
 best===hybrid?'Heavy upper and lower days first, then pull, push and legs. Gym bench work falls on Monday and Friday.':best===phul?'Heavy upper and lower work on Monday and Tuesday. Higher reps on Thursday and Friday.':'Full body keeps each major movement in the rotation across a short week.')+'</p><label>Compare schedules<select id="gymPlan">'+options+opt('keep','Keep current schedule',selected==='keep')+'</select></label><label>Equipment<select id="gymGear">'+Object.entries(gearName).map(([id,n])=>opt(id,n,id===gear)).join('')+'</select></label><label>Optional cardio<select id="gymCardio">'+opt('off','Weights only',!s.cardio||s.cardio==='off')+opt('walk','Brisk walk · 20 min',s.cardio==='walk')+opt('bike','Easy cycling · 20 min',s.cardio==='bike')+'</select></label><label class="milestone"><input type="checkbox" id="gymMeals" '+(s.pairMeals!==false?'checked':'')+'> Pair meals with training days</label><details><summary>Preview all seven days</summary><div id="weekPreview">'+preview(selected,gear,s.cardio)+'</div></details><p>Apply to unlogged days. Gym includes free weights and machines.</p><div class="actions"><button id="gymApply">Apply bodybuilding plan</button><button class="secondary" id="editSplit">Edit weekdays</button></div></section>'
}
function progression(x,prior){
 if(!prior||x.timed)return '';
 const top=Number(x.range.split('–')[1]);
 const reached=prior.length>=x.logs.length&&prior.every(l=>l.done&&Number(l.reps)>=top);
 return '<p class="liftTarget">'+(reached?'Top of range reached. If every rep was strict, add the smallest available increment and restart at the low end.':'Keep your last clean load. Beat the previous session by one strict rep across all sets.')+'</p>'
}

export function session(s,date){
 const day=s.days[date]||{},weekday=new Date(date+'T12:00:00').getDay();
 const label=day.gymTitle||s.split[weekday]||'Recovery',gear=day.gymGear||equip(s);
 const db={...routines,pull:'row fly curl deadbug',upper:'bench row press lateral curl kick',upperB:'bent floorpress seatedraise proneT hammer lying',lowerB:'squat bridge stagger dsplit calf deadbug',fullB:'hinge press row lunge pushup',fullC:'squat bent bench stagger lateral deadbug'};
 const program=day.gymGrowth??(day.gymOrder?false:s.growth);
 const scheme=gear==='G'&&(Object.hasOwn(specialty,label)?specialty[label]:growth[key(label)]);
 const targets=scheme?Object.fromEntries(scheme.split(' ').map(t=>t.split(':'))):{};
 const bases=day.gymOrder||(scheme?Object.keys(targets):null)||((gear==='H'?home:gear==='D'?db:routines)[key(label)]||'').split(' ').filter(Boolean);
 const list=bases.map(base=>{
  const move=moves[base],pool=groups[move.group].map(i=>moves[i]).filter(x=>fits(x,gear));
  const original=pool.find(x=>x.id===base)||pool[0];
  if(!original)return null;
  const x=pool.find(x=>x.id===day.replacements?.[base])||original;
  const timed=['plank','towel'].includes(x.id);
  const big=compound.includes(x.group),heavy=(/strength/i.test(label)&&['barbell','hack','row','hinge'].includes(x.id))||(!/volume/i.test(label)&&x.id==='barbell'&&['upper','push','full'].includes(key(label)));
  const range=timed?'15–30 sec':program&&heavy?'5–8':program&&x.id==='barbell'?'8–10':x.range;
  const count=program?Number(targets[base]||3):2;
  return {...x,base,pool,timed,range,rest:big?'2–3 min':'90–120 sec',logs:day.lifts?.[x.id]||Array.from({length:count},()=>({}))}
 }).filter(Boolean);
 return {label,gear,list,bases}
}
const shapes=[
 ['Front delts','M17 37Q28 34 32 49L29 56 20 51Z','M17 37Q28 34 32 49L29 56 20 51Z','Rear delts'],
 ['Side delts','M23 37Q37 38 34 58L29 55Q31 45 23 37Z'],
 ['Chest','M1 41Q10 34 19 39L25 53Q15 62 2 56Z','M1 26L12 35 22 38 8 57 1 67Z','Upper back'],
 ['Biceps','M24 53Q35 53 34 70L30 78Q22 69 24 53Z','M24 53Q35 53 34 70L30 78Q22 69 24 53Z','Triceps'],
 ['Forearms','M30 79L36 71Q43 84 42 99L38 100Z'],
 ['Trunk','M11 59L24 54 17 85 18 94 9 89Z','M23 49L20 72 10 86 6 64Z','Lats'],
 ['Abs','M1 59L10 60 10 69 1 68ZM1 70L10 71 9 79 1 78ZM1 80L9 81 6 94 1 97Z','M1 63L6 68 11 90 1 86Z','Spine'],
 ['Hip','M1 99L16 89 20 99 12 112Z','M1 90Q20 84 21 104Q19 115 2 109Z','Glutes'],
 ['Quads','M2 102L17 92Q27 112 16 137L11 140Q3 134 2 102Z','M3 111Q15 116 21 107L16 140 10 138Z','Hamstrings'],
 ['Shins','M10 147L17 143Q23 153 15 181L11 181Z','M9 146L17 143Q25 159 14 175L10 165Z','Calves']
];
export function anatomy(x){
 const figure=(back,center)=>{
 const half='<path fill="#344049" d="M0 23L7 23 9 31 26 37Q37 40 36 62L38 73Q44 79 44 99L47 109 41 114 36 103 34 97 24 74 21 65 17 83Q27 102 17 141Q23 156 16 181L21 189 9 189 8 175 6 153 7 139 0 109Z"/>'+shapes.map(([n,p,q,m])=>{
 const name=back?m||n:n;
 const color=name===x.primary?'#6ce2b5':x.assist.includes(name)?'#f3bf78':'#53616d';
 return '<path stroke="#131b22" stroke-width=".85" fill="'+color+'" d="'+(back?q||p:p)+'"/>'
 }).join('');
 return '<g transform="translate('+center+' 3)"><ellipse cy="14" rx="10" ry="13" fill="#52606d"/>'+half+'<g transform="scale(-1 1)">'+half+'</g><text y="205" fill="#c2cbd4" text-anchor="middle" font-size="8">'+(back?'BACK':'FRONT')+'</text></g>'
 };
 return '<svg class="muscleMap" viewBox="0 0 230 214" role="img" aria-label="Primary: '+x.primary+'. Assisting: '+x.assist.join(', ')+'">'+figure(false,58)+figure(true,172)+'</svg>'
}
const gearName={G:'Gym',H:'Bodyweight',D:'Dumbbells'};
const opt=(v,t,on)=>'<option value="'+v+'" '+(on?'selected':'')+'>'+t+'</option>';
export function training(s,date,esc,fmt,shift,fuelPanel=''){
 const {label,gear,list}=session(s,date),days=[1,2,3,4,5,6,0],start=shift(date,-((new Date(date+'T12:00:00').getDay()+6)%7));
 const logs=list.flatMap(x=>x.logs),done=logs.filter(l=>l.done).length;
 const calendar=days.map((wd,i)=>{
  const k=shift(start,i),t=s.days[k]?.gymTitle||cardioAt(s.split,wd,s.cardio)||s.split[wd]||'Rest';
  return '<button class="secondary" data-pick="'+k+'" aria-pressed="'+(date===k)+'">'+fmt(k,{weekday:'short'})+' '+Number(k.slice(-2))+'<small>'+esc(t)+'</small></button>'
 }).join('');
 const settings=selector(s,equip(s)),easy=cardioAt(s.split,new Date(date+'T12:00:00').getDay(),s.cardio);
 const cards=list.map((x,i)=>{
 const historyDates=Object.keys(s.days).filter(k=>k<date&&s.days[k].lifts?.[x.id]?.some(l=>l.done)).sort();
 const previous=historyDates.filter(k=>s.days[k].gymTitle===label).pop()||historyDates.at(-1);
 const history=previous?s.days[previous].lifts[x.id].filter(l=>l.done).map(l=>[l.load,l.reps&&l.reps+(x.timed?'s':' reps')].filter(Boolean).join(' × ')||'✓').join(' · '):s.days[date]?.workoutLog?.[x.base];
 const swap=x.pool.filter(y=>!list.some(z=>z.id===y.id&&z.id!==x.id));
 const sets=x.logs.map((l,j)=>'<div class="setLine"><span>'+(j+1)+'</span><input aria-label="'+x.name+' set '+(j+1)+' load with unit" placeholder="'+(x.gear==='H'?'Bodyweight':'lb or kg')+'" data-lift="'+x.id+'" data-index="'+j+'" data-field="load" maxlength="18" value="'+esc(l.load)+'"><input aria-label="'+x.name+' set '+(j+1)+(x.timed?' seconds':' reps')+'" inputmode="numeric" placeholder="'+(x.timed?'Sec':'Reps')+'" data-lift="'+x.id+'" data-index="'+j+'" data-field="reps" maxlength="4" value="'+esc(l.reps)+'"><small class="effort">'+target(x,j)+'</small><input type="checkbox" aria-label="Complete '+x.name+' set '+(j+1)+'" data-lift="'+x.id+'" data-index="'+j+'" data-field="done" '+(l.done?'checked':'')+'></div>').join('');
 return '<article class="panel lift"><button class="secondary liftName" data-anatomy="'+x.id+'"><strong>'+x.name+'</strong><small>'+x.primary+' · '+(clips[x.id]?'▶ Watch form':'Technique')+' & anatomy ↗</small></button><p>'+x.logs.length+' sets × '+x.range+' · Rest '+x.rest+'</p>'+progression(x,previous&&s.days[previous].gymTitle===label&&s.days[previous].lifts[x.id])+(history?'<small>Last log · '+esc(history)+'</small>':'')+'<label>Replace · '+x.group+'<select data-replace="'+x.base+'">'+swap.map(y=>opt(y.id,y.name+(clips[y.id]?' · Video':''),y.id===x.id)).join('')+'</select></label>'+sets+'<div class="actions">'+(x.logs.length<6?'<button class="secondary small" data-more="'+x.id+'">+ Set</button>':'')+(x.logs.length>1?'<button class="secondary small" data-less="'+x.id+'">− Set</button>':'')+'</div></article>'
 }).join('');
 return '<div class="gym"><div class="actions"><button class="secondary" id="gymPrev" aria-label="Previous week">‹</button><button class="secondary" id="backToday">Today</button><button class="secondary" id="gymNext" aria-label="Next week">›</button></div><div class="liftDays">'+calendar+fuelPanel+'</div>'+(s.growth?'<details><summary>Compare splits & equipment</summary>'+settings+'</details>':settings)+'<section class="panel"><div class="actions"><h2>'+esc(label)+'</h2><span>'+fmt(date,{month:'short',day:'numeric'})+' · '+gearName[gear]+'</span></div>'+(list.length?'<p id="setCount">'+done+' / '+logs.length+' sets complete</p><progress id="setProgress" max="'+logs.length+'" value="'+done+'"></progress><details><summary>Warm-up, effort and progression</summary><p>Ramp up with lighter sets before your first heavy lift. Log working sets only. “1–2 left” means you could do one or two more strict reps. On the final set of marked isolation lifts, stop with 0–1 left. No forced reps. Once every set hits the top of its range with control, increase the load by the smallest available step. Use safeties and a spotter for bench. Stop for pain or loss of control.</p></details>':(/off|rest|recover|descanso|repos/i.test(label)?(easy?'<p>'+easy+' · 20 minutes at a conversational pace. Keep the effort easy.</p>':'<p>Recovery day. Select a lifting day above to review your workout.</p>'):'<p>Follow your scheduled activity. No lifting session is assigned.</p>'))+'</section><div class="liftGrid">'+cards+'</div><details><summary>Training research</summary><p>With comparable weekly volume, split and full-body routines produced similar average results. Swaps keep the pattern, but loads are specific to the exercise.</p><a href="https://pubmed.ncbi.nlm.nih.gov/38595233/">Split research</a> · <a href="https://acsm.org/resistance-training-guidelines-update-2026/">ACSM guidance for adults</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/38970765/">Effort and growth</a></details></div>'
}
export function detail(id){
 const x=moves[id];
 return '<button id="closeLift" class="secondary" autofocus>Close</button><h2>'+x.name+'</h2><small>'+x.group+'</small>'+video(x)+'<h3>Execution</h3>'+cues(x)+'<h3>Muscle map</h3>'+anatomy(x)+'<p><b style="color:#6ce2b5">Primary</b> · '+x.primary+'</p>'+(x.assist.length?'<p><b style="color:#f3bf78">Assists</b> · '+x.assist.join(', ')+'</p>':'')+'<small>Muscle map is schematic. It does not measure activation.</small>'
}
