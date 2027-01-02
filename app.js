import {dayType} from './fuel.js?v=bb1';
import {macros,measureData,totals,reference,logMeal} from './nutrition.js';
import {quantity,dishes,allowed,menu,slots,swap} from './meals.js?v=bb1';
import {shift,stepsFor,route,opening} from './guide.js?v=bb1';
import {dayKey,uid,parseBrief,planDay,categories,recipes,importICS} from './core.js';
import {recipeLibrary,buildProfile,wholeDay,milestones,selectRecipes,menuForDay,sources} from './coach.js?v=bb1';
import {training,plans,session,detail,preview} from './training.js?v=bb1';
const $=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hostedGoogleClientId=location.origin==='https://evdooky.github.io'?'561339873856-5h20pbaaj9u4dakpj843uhv01kni7mj4.apps.googleusercontent.com':'';
const fresh=()=>({blueprint:null,mealChoices:{},language:0,brief:'',preferences:'',goals:[],events:[],tasks:[],split:{},days:{},start:'07:00',end:'22:00',clientId:'',canvasOrigin:'',unparsed:[]});
const demo=new URLSearchParams(location.search).get('demo')==='bodybuilding';
const storage=()=>demo?sessionStorage:localStorage;
const storageKey=demo?'forma-training-preview-v1':'forma-open-v1';
let s=fresh();
if(demo){
 const split=plans['Upper / Lower / Pull / Push / Legs · 5 days'];
 Object.assign(s,{welcomed:true,brief:'I train 5 days a week.',gear:'G',growth:true,cardio:'off',pairMeals:true,split:Object.fromEntries(split.map((x,i)=>[(i+1)%7,x||'Recovery']))});
}
try{s={...s,...JSON.parse(storage().getItem(storageKey)||'{}')}}catch{}
let view=demo?'training':'today',date=dayKey(),notice='',googleToken='',canvasToken='',autoSync=null,canvasSync=null;
const t=(a,b=a,c=a)=>[a,b,c][s.language]||a;
const words=()=>({roadmap:t('Blueprint','Plan de vida','Feuille de route'),training:t('Training','Entrenamiento','Entraînement'),morning:t('Morning routine','Rutina matutina','Routine du matin'),breakfast:t('Breakfast','Desayuno','Petit-déjeuner'),lunch:t('Lunch','Almuerzo','Déjeuner'),dinner:t('Dinner','Cena','Dîner'),goalwork:t('Work on a long-term goal','Trabaja en una meta','Travail sur un objectif'),today:t('Today','Hoy','Aujourd’hui'),week:t('Schedule','Horario','Agenda'),goals:t('Goals','Objetivos','Objectifs'),tasks:t('Assignments','Tareas','Devoirs'),meals:t('Meals','Comidas','Repas'),settings:t('Settings','Ajustes','Paramètres'),study:t('Focused study','Estudio concentrado','Étude concentrée'),winddown:t('Evening wind-down','Relajación nocturna','Retour au calme'),mealprep:t('Meal preparation','Preparar comidas','Préparer les repas'),recovery:t('Easy recovery walk','Caminata de recuperación','Marche de récupération'),save:t('Save','Guardar','Enregistrer'),add:t('Add','Añadir','Ajouter'),remove:t('Remove','Eliminar','Supprimer')});
const persist=()=>{try{storage().setItem(storageKey,JSON.stringify(s))}catch{notice=t('Local storage unavailable. Export your data before closing.','Almacenamiento no disponible. Exporta tus datos.','Stockage indisponible. Exportez vos données.')}};
const day=()=>s.days[date]??(s.days[date]={priorities:[],checks:{},sleep:'',steps:'',energy:'',lift:'',planned:false});
const blockTitle=b=>{const m=['breakfast','lunch','dinner'].includes(b.title)?foodNames(b.date||date):null;return esc((words()[b.title]||b.title)+(m?' · '+m[b.title]:''))};
const dayEvents=()=>s.events.filter(e=>e.date===date||!e.date&&e.weekdays?.includes(new Date(date+'T12:00:00').getDay()));
const list=(a,empty)=>a.length?a.join(''):'<div class="empty">'+esc(empty)+'</div>';
const panel=(title,content,cls='')=>'<section class="panel '+cls+'"><h2>'+esc(title)+'</h2>'+content+'</section>';
const label=(title,id,type='text',value='',extra='')=>'<label>'+esc(title)+'<input id="'+id+'" type="'+type+'" value="'+esc(value)+'" '+extra+'></label>';
const button=(id,title,secondary=false)=>'<button id="'+id+'" type="button" '+(secondary?'class="secondary"':'')+'>'+esc(title)+'</button>';
const icons={
 today:'M3 10 12 3l9 7v11H3Z M9 21v-7h6v7',
 goals:'M12 2a10 10 0 1 0 .01 0M12 7a5 5 0 1 0 .01 0M12 12h.1',
 week:'M3 5h18v16H3ZM7 3v4m10-4v4M3 10h18M7 15h3',
 training:'M2 9v6m3-9v12m0-6h14m0-6v12m3-9v6',
 meals:'M4 3v6q3 4 6 0V3M7 3v18M19 21V3q-6 4-4 11h4',
 tasks:'M4 5l2 2 3-4m3 3h9M4 12l2 2 3-4m3 3h9M4 19l2 2 3-4m3 3h9',
 settings:'M3 7h4m5 0h9M3 17h10m5 0h3M9.5 4.5a2.5 2.5 0 1 0 .01 0M15.5 14.5a2.5 2.5 0 1 0 .01 0'
};
function syncLabels(){
 const w=words();$('local').textContent=t('Local data • private','Datos locales • privados','Données locales • privées');
 $('language').value=s.language;document.documentElement.lang=['en','es','fr'][s.language];
 $('nav').innerHTML=['today','goals','week','training','meals','tasks','settings'].map(k=>'<button data-view="'+k+'" class="'+(k===view?'active':'')+'"><svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'+esc(w[k])+'</button>').join('');
 $('heading').textContent=w[view];$('dateLabel').textContent=new Intl.DateTimeFormat(['en','es','fr'][s.language],{weekday:'long',month:'long',day:'numeric',year:'numeric'}).format(new Date(date+'T12:00:00'));
 $('setupButton').textContent=t('Personalize','Personalizar','Personnaliser');
 $('setupTitle').textContent=t('Tell me about the life you want to build.','Imagina tu vida ideal.','Imaginez votre vie idéale.');
 $('setupHelp').textContent=t('Include goals, class or work hours, and time you want to keep free. Saving replaces your goals and original schedule. Matching goals keep their progress.','Describe tu semana para renovar metas y horarios.','Décrivez votre semaine pour revoir vos objectifs et horaires.');
 $('briefLabel').textContent=t('Your life, in your own words','Tu vida, en tus palabras','Votre vie, avec vos mots');
 $('brief').placeholder='I want to earn strong grades, improve my strength and build a consistent routine. I have class Tue Thu 1:30 PM–2:50 PM. I can train 3 days a week, have gym access and like chicken, rice and oats. I wake up at 7am and go to bed at 10pm.';
 $('startLabel').textContent=t('Day starts','Inicio del día','Début de journée');$('endLabel').textContent=t('Day ends','Fin del día','Fin de journée');
 $('preferencesLabel').textContent=t('Food preferences, allergies, equipment and schedule constraints','Preferencias, alergias, equipo y restricciones','Préférences alimentaires, allergies, équipement et contraintes');$('preferences').placeholder=t('Optional: vegetarian, no dairy, access to gym, evening classes…','Opcional: vegetariano, sin lácteos, gimnasio…','Facultatif : végétarien, sans lait, salle de sport…');
 $('privacy').textContent=t('Runs locally. Imported text stays on this device; no AI service receives your profile.','Los datos permanecen en este dispositivo.','Les données restent sur cet appareil.');
 $('saveSetup').textContent=t('Build my week','Crear mi plan','Créer mon plan');$('cancelSetup').textContent=t('Explore first','Explorar primero','Explorer d’abord');
}
let filter='all',draft='',review=null;
const locale=()=>['en','es','fr'][s.language];
const fmt=(key,opt)=>new Intl.DateTimeFormat(locale(),opt).format(new Date(key+'T12:00:00'));
const clock=x=>((+x.slice(0,2)%12)||12)+x.slice(2)+(+x.slice(0,2)<12?' AM':' PM');
const kinds={cardio:'↗',fixed:'◆',routine:'◐',meal:'◒',prep:'◒',recovery:'☼',training:'↗',priority:'◎',study:'▤'};
const category=k=>({cardio:'Cardio',fixed:'Calendar',routine:'Routine',meal:'Meal',prep:'Meal prep',recovery:'Recovery',training:'Training',priority:'Focus',study:'Study'}[k]||k);
const go=(key,title)=>'<button type="button" class="secondary small" data-go="'+key+'">'+esc(title)+' ↗</button>';
const fold=(name,body)=>'<details><summary>'+esc(name)+'</summary>'+body+'</details>';
function readTime(id){
 const input=$(id),m=input.value.trim().match(/^(0?[1-9]|1[0-2])(?::([0-5]\d))?\s*(am|pm)$/i);
 if(!m){input.setCustomValidity('Enter a time like 3:15 PM');input.reportValidity();return null}
 input.setCustomValidity('');
 return String(+m[1]%12+(m[3].toUpperCase()==='PM'?12:0)).padStart(2,'0')+':'+(m[2]||'00')
}
for(const id of ['start','end','blockStart','blockEnd'])$(id).addEventListener('input',()=>$(id).setCustomValidity(''));
const doneFor=(x,d)=>!!(d.checks?.[x.key]||d.checks?.[x.start+'|'+x.title]);
const progress=(n,total)=>'<progress value="'+n+'" max="'+Math.max(total,1)+'"></progress>';
function nextStep(i){
 const goal=s.goals[i],steps=stepsFor(goal,s),j=steps.findIndex((_,j)=>!s.milestones?.[i+'-'+j]);
 return {goal,steps,j,action:steps[j]||'Review your goal and set a new target'}
}
function weekStrip(){
 const first=shift(date,-((new Date(date+'T12:00:00').getDay()+6)%7));
 return '<div class="weekstrip">'+Array.from({length:7},(_,i)=>{
 const k=shift(first,i),x=route(s,k);
 return '<button class="'+(k===date?'picked':'')+'" data-pick="'+k+'" aria-pressed="'+(k===date)+'"><small>'+fmt(k,{weekday:'short'})+'</small><strong>'+Number(k.slice(-2))+'</strong>'+progress(x.done,x.rows.length)+'</button>'
 }).join('')+'</div>'
}
function insightPreview(){
 if(!review?.goals.length)return '';
 const from=date<dayKey()?dayKey():date;
 const slot=opening({...s,events:[...s.events,...review.events],goals:[...s.goals,...review.goals],tasks:[...s.tasks,...review.tasks]},from,from===dayKey()?new Date().toTimeString().slice(0,5):'00:00');
 return '<small>'+(slot?'20 minutes free · '+fmt(slot.date,{weekday:'short',month:'short',day:'numeric'})+' at '+clock(slot.start):'Your next seven days are full. Move a block to make space.')+'</small>'
}
function composer(){
 return '<section class="panel compose"><h2>'+t('What’s on your mind?','¿Qué tienes en mente?','À quoi pensez-vous ?')+'</h2><textarea id="idea" aria-label="Goal or commitment" rows="3" placeholder="I want to learn guitar. I work Fridays 9am–2pm.">'+esc(draft)+'</textarea><div class="actions">'+button('suggest',t('Plan this','Planificar','Planifier'))+button('newBlock',t('+ Add time','+ Añadir hora','+ Ajouter une heure'),true)+'</div>'+
 (review?'<div class="proposal">'+insightPreview()+review.events.map(x=>'<strong>'+esc(x.title)+' · '+(x.weekdays||[]).map(i=>fmt(shift('2024-01-07',i),{weekday:'short'})).join(', ')+' · '+clock(x.start)+' – '+clock(x.end)+'</strong>').join('')+review.goals.map(g=>'<div><strong>'+esc(g)+'</strong><p>'+esc(stepsFor(g)[0])+'</p></div>').join('')+review.tasks.map(a=>'<p>'+esc(a.title)+' · '+esc(a.due)+'</p>').join('')+review.unparsed.map(x=>'<p class="danger">Check the time for '+esc(x)+'. Try “Mon 09:00–11:00 Class”.</p>').join('')+(review.goals.length||review.events.length||review.tasks.length?button('acceptIdea','Add to my plan'):'')+'</div>':'')+'</section>'
}
const pantry=['rolled oats','plain yogurt','milk','berries','apple','chicken','rice','tomatoes','peppers','carrots','peas','onion','garlic','lentils','brown rice','pepper','celery','olives','Italian dressing','mixed vegetables','beans or tofu','salsa','olive oil'];
function ingredient(name){
 const i=pantry.indexOf(name);
 return i<0?'':'<span aria-hidden="true" class="ingredient" style="background-position:'+i%5*25+'% '+Math.floor(i/5)*25+'%"></span>'
}
function photo(name,cls){
 const dish=dishes.find(r=>r.name===name);
 return dish?'<img class="'+cls+'" src="./images/'+dish.image+'.webp" alt="" loading="lazy" decoding="async" width="762" height="506">':''
}
let undoMeal=null,feedback='';
function foodNames(key){
 const plan=menu(s,key);
 return Object.fromEntries(slots.map(k=>[k,plan[k]?.name||'Choose a meal']))
}
function swapButton(key,k){
 return '<button class="secondary swap" data-swapmeal="'+key+':'+k+'" aria-label="Something else for '+k+' on '+key+'">↻ '+t('Something else','Otra opción','Autre idée')+'</button>'
}
let kitchenTab='Plan',bookFilter='All',query='',reading=null,portions=1;
const duration=r=>r.time+' min'+(r.rest?' + '+r.rest:'');
const picked=(a,b)=>' aria-pressed="'+(a===b)+'"';
function macroLine(values){
 const [cal,p,c,f]=values.map(Math.round);
 return '<span class="macroLine"><b>'+p+' g protein</b> · '+c+' g carbs · '+f+' g fat · '+cal+' kcal</span>'
}
function nutrientDetail(r,n){
 return macroLine(macros(r,n))+'<details><summary>Ingredient estimates · '+n+' serving'+(n>1?'s':'')+'</summary>'+r.measures.map(m=>{
  const {grams,url,values}=measureData(m);
  return '<p><a href="'+url+'" target="_blank" rel="noopener">'+esc(m.name)+' ↗</a> · '+Math.round(grams*n)+(m.name==='oat milk'?' ml':' g')+' · '+Math.round(values[0]*n)+' kcal</p>'
 }).join('')+'</details>'
}
function profileFields(){
 const p=s.nutrition||{age:s.blueprint?.age};
 const select=(title,id,values)=>'<label>'+title+'<select id="'+id+'">'+values.map(([v,name])=>'<option value="'+v+'" '+(String(p[id])===v?'selected':'')+'>'+name+'</option>').join('')+'</select></label>';
 return '<details id="nutritionProfile"><summary>Personalize training meals</summary><p class="muted">Optional estimates for healthy adult lifters 19+. For younger athletes, use a sports dietitian for personal targets. Skip these formulas during pregnancy or breastfeeding.</p><div class="profileFields">'+
 label('Age in years','age','number',p.age??'')+select('Units','units',[['us','lb / inches'],['metric','kg / cm']])+label('Weight','weight','number',p.weight??'','step="any"')+label('Height · total inches or cm','height','number',p.height??'','step="any"')+
 select('Energy equation','sex',[['','Choose'],['male','Male'],['female','Female']])+select('Usual daily activity','activity',[['','Choose'],['0','Inactive'],['1','Low active'],['2','Active'],['3','Very active']])+
 '</div><div id="profileError" role="alert"></div><div class="actions">'+button('saveNutrition','Save profile')+button('clearNutrition','Clear profile',true)+'</div><small>Stored in this browser and included in backups.</small></details>'
}
function nutritionPanel(plan){
 const d=day(),{planned,eaten}=totals(d,plan,s.servings,date),ref=reference(s.nutrition);
 const stats=['Energy','Protein','Carbs','Fat'].map((name,i)=>'<div><small>'+name+'</small><strong>'+Math.round(eaten[i])+' '+(i?'g':'kcal')+'</strong><small>'+Math.round(planned[i])+' planned</small></div>').join('');
 const log=Object.entries(d.foodLog||{}).map(([k,x])=>'<div class="line"><div class="grow">'+esc(x.name)+' × '+esc(x.count)+macroLine(x.values)+'</div><button class="secondary small" data-unlog="'+esc(k)+'">Remove</button></div>').join('');
 return '<section class="nutrition"><div class="actions"><h2>Food log</h2><button class="secondary small" id="trainingMeals" aria-pressed="'+!!s.trainingMeals+'">'+(s.trainingMeals?'✓ ':'')+'Protein focus</button></div><div class="macroStats">'+stats+'</div>'+
 (ref?'<p class="muted">Adult lifting reference · About '+Math.round(ref.energy)+' kcal for maintenance · '+Math.round(ref.low)+'–'+Math.round(ref.high)+' g protein/day · '+Math.round(ref.mealLow)+'–'+Math.round(ref.mealHigh)+' g per meal</p>':'')+
 '<small>Estimates for '+fmt(date,{month:'short',day:'numeric'})+'. Three planned meals may cover only part of your day. Protein focus changes unassigned meals. Timeline checkoffs log one serving. Choose your portion below.</small>'+
 '<div class="nutritionTools">'+profileFields()+fold('Logged food & extras',log+label('Food or snack','extraName')+'<div class="profileFields">'+['Calories','Protein (g)','Carbs (g)','Fat (g)'].map((x,i)=>label(x,'extra'+i,'number','','min="0" step="any"')).join('')+'</div>'+button('saveExtra','Log extra',true))+
 fold('Sources & assumptions','<p>Approximate weights and representative foods from <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noopener">USDA FoodData Central, SR Legacy</a> and the Oatly Original label. Open a recipe for each ingredient source. Brands, portions and cooking methods vary.</p><p><a href="https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/equations-estimate-energy-requirement.html" target="_blank" rel="noopener">Adult maintenance equations</a> use age, sex, height, weight and activity. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6680710/" target="_blank" rel="noopener">Off-season bodybuilding review</a> informs the protein ranges. Protein focus rotates dishes by protein, using the adult per-meal range and roughly a quarter of maintenance energy as a ranking preference when available. This is not a complete diet prescription.</p>')+'</div></section>'
}
function foodCard(r,slot){
 const key=date+':'+slot;
 if(!r)return '<article class="dish"><h3>'+words()[slot]+'</h3><p>No match. Review exclusions or recipe choices.</p></article>';
 const like=s.likes?.includes(r.id),logged=day().foodLog?.[slot],count=slot?(s.servings?.[key]||1):1;
 const actions=logged?'<button class="secondary small" data-unlog="'+slot+'">✓ Logged × '+logged.count+' · Undo</button>':'<div class="actions">'+swapButton(date,slot)+'<div class="portionLog"><select aria-label="Servings eaten for '+slot+'" id="ate'+slot+'">'+[.5,1,1.5,2,3,4,5,6].map(n=>'<option value="'+n+'" '+(n===1?'selected':'')+'>'+n+'×</option>').join('')+'</select><button class="secondary small" data-logmeal="'+slot+'">Log eaten</button></div></div>';
 return '<article class="dish"><button class="cover secondary" data-slot="'+(slot||'')+'" data-read="'+r.id+'">'+photo(r.name,'dishCover')+'<span class="meta">'+(slot?words()[slot]:r.type)+' · '+duration(r)+'</span><strong>'+esc(r.name)+'</strong>'+macroLine(macros(r,count))+(count>1?'<small>For '+count+' servings</small>':'')+'</button><button class="heart secondary" aria-label="Favorite '+esc(r.name)+'" aria-pressed="'+!!like+'" data-like="'+r.id+'">'+(like?'♥':'♡')+'</button>'+(slot?actions:'')+(slot&&feedback===key?mealFeedback():'')+'</article>'
}
function bookResults(){
 const terms=query.trim().toLowerCase().split(/\s+/);
 const pool=allowed(s).filter(r=>terms.every(q=>[r.name,r.flavor,...r.ingredients].join(' ').toLowerCase().includes(q))&&({
 All:true,'New recipes':r.featured,Breakfast:r.type==='Breakfast',Mains:r.type!=='Breakfast','≤ 15 min':!r.rest&&r.time<=15,'25 g+ protein':macros(r)[1]>=25,Favorites:s.likes?.includes(r.id),Vegetarian:r.tags.includes('vegetarian')
 })[bookFilter]);
 return pool.length?pool.map(r=>foodCard(r)).join(''):'<p>No matches. Try another search or filter.</p>'
}
function recipeBody(r){
 const pair=r.type==='Breakfast'?['breakfast']:['lunch','dinner'];
 return '<button class="secondary closeBook" aria-label="Close recipe" id="closeBook">×</button>'+photo(r.name,'dishCover')+'<div class="reading"><small>'+(r.featured?'Serving suggestion pictured · ':'')+duration(r)+' · '+r.type+'</small><h2>'+esc(r.name)+'</h2><div id="recipeNutrition">'+nutrientDetail(r,portions)+'</div><div class="actions"><h3>Ingredients</h3><label><select aria-label="Servings" id="portions">'+[1,2,3,4,5,6].map(n=>'<option value="'+n+'" '+(n===portions?'selected':'')+'>'+n+(n===1?' serving':' servings')+'</option>').join('')+'</select></label></div><ul id="measures">'+measures(r)+'</ul><h3>Method</h3><ol>'+r.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><small>Use a larger pan or cook in batches for extra servings. Check labels for allergens.</small>'+(r.url?'<a href="'+r.url+'" target="_blank" rel="noopener">Related recipe ↗</a>':'')+'<div class="actions"><input type="date" aria-label="Meal date" id="serveDate" value="'+date+'">'+pair.map(k=>'<button data-serve="'+k+'">Set '+words()[k].toLowerCase()+'</button>').join('')+'<button class="secondary" id="logRecipeExtra">Log as extra</button></div></div>'
}
const measures=r=>r.measures.map(m=>'<li><span>'+esc(m.name)+'</span><strong>'+esc(quantity(m,portions))+'</strong></li>').join('');
$('cook').onchange=e=>{if(e.target.id==='portions'){portions=+e.target.value;$('measures').innerHTML=measures(reading);$('recipeNutrition').innerHTML=nutrientDetail(reading,portions)}};
$('cook').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='closeBook')return $('cook').close();
 if(b.id==='logRecipeExtra'&&$('serveDate').value){
  date=$('serveDate').value;$('cook').close();
  change(()=>{logMeal(day(),uid(),reading,portions);kitchenTab='Plan';notice='Logged '+reading.name+' × '+portions});
  return
 }
 if(b.dataset.serve&&$('serveDate').value){
  const k=b.dataset.serve;
  if(s.days?.[$('serveDate').value]?.foodLog?.[k]){b.textContent='Already logged · undo first';return}
  date=$('serveDate').value;
  $('cook').close();
  change(()=>{(s.picks??={})[date+':'+k]=reading.id;(s.servings??={})[date+':'+k]=portions;kitchenTab='Plan';feedback='';undoMeal=null});
  window.scrollTo?.(0,0)
 }
};
function mealFeedback(){
 return '<div class="mealFeedback" role="status">'+esc(mealMessage)+(undoMeal?' <button class="secondary small" id="undoMeal">Undo</button>':'')+'</div>'
}
let mealMessage='';
function fuelSummary(){
 const type=dayType(s,date),lift=route(s,date).rows.find(b=>b.kind==='training'||b.kind==='cardio');
 const heading=type==='lower'?'Legs & full body':type==='upper'?'Upper body':'Recovery';
 const tip=type==='recovery'?'Keep regular meals on recovery days.':"Pair carbs and protein after lifting. Add a snack if there’s a long gap between meals.";
 return '<strong>'+heading+' · '+(lift?clock(lift.start)+' – '+clock(lift.end):type==='recovery'?'Rest':'No workout scheduled')+'</strong><p>'+tip+'</p>'
}
function gymFood(){
 if(!s.pairMeals)return '';
 const plan=menu(s,date);
 return '<details class="panel fuelList" open><summary>Today’s meals</summary>'+fuelSummary()+slots.map(slot=>{
  const r=plan[slot];if(!r)return '<p>'+words()[slot]+' · Review food preferences</p>';
  const [kcal,protein,carbs]=macros(r,s.servings?.[date+':'+slot]||1).map(Math.round);
  return '<button class="secondary" data-read="'+r.id+'" data-slot="'+slot+'"><small>'+words()[slot]+'</small><strong>'+esc(r.name)+'</strong><small>≈ '+kcal+' kcal · '+protein+' g protein · '+carbs+' g carbs</small></button>'
 }).join('')+'<button class="secondary small" id="gymFood">Swap meals & view groceries ↗</button></details>'
}

function mealPanel(){
 const tabs='<div class="kbar"><div class="ktabs">'+['Plan','Recipes','Groceries'].map(x=>'<button class="secondary" data-kitchen="'+x+'"'+picked(kitchenTab,x)+'>'+x+'</button>').join('')+'</div><button class="secondary small" id="tasteBtn">Preferences</button></div>';
 const preferences='<div id="tasteOptions" hidden>'+'<div class="taste"><label>What sounds good?<input id="craving" placeholder="Spicy chicken, under 20 min" value="'+esc(s.craving)+'"></label><label>Leave out<input id="avoid" placeholder="Mushrooms, dairy" value="'+esc(s.avoid)+'"></label>'+'<label>Maximum cooking time<select id="prepLimit">'+[0,15,25,40,60].map(n=>'<option value="'+n+'" '+(n===(s.prepLimit||0)?'selected':'')+'>'+(n?n+' minutes':'Any duration')+'</option>').join('')+'</select></label><label><input type="checkbox" id="pantryFirst" '+(s.pantryFirst?'checked':'')+'> Favor pantry staples for meal swaps</label>'+button('saveTaste','Apply',true)+'</div><div class="flavors">'+['Spicy','Fresh','Creamy','Sweet','High protein','Quick'].map(x=>'<button class="secondary small" data-flavor="'+x+'" aria-pressed="'+(s.craving===x)+'">'+x+'</button>').join('')+'</div><small>Used for your next swap. Check ingredients and labels for allergens.</small>'+fold('Manage recipe choices',dishes.map(r=>'<label class="milestone"><input type="checkbox" data-mealchoice="'+r.id+'" '+(s.mealChoices?.[r.id]===false?'':'checked')+'>'+esc(r.name)+'</label>').join(''))+'</div>';
 const pool=allowed(s),plan=menu(s,date,pool);
 const days='<div class="foodDates"><button class="secondary" id="prev" aria-label="Previous day">‹</button>'+weekStrip()+'<button class="secondary" id="next" aria-label="Next day">›</button></div>';
 let body;
 if(kitchenTab==='Plan'){
  body=days+(s.pairMeals?'<section class="panel">'+fuelSummary()+'</section>':'')+'<div class="actions"><button id="newRecipes">Explore 12 new recipes</button><small>Hot honey chicken · Steak burritos · French toast</small></div>'+nutritionPanel(plan)+'<div class="foodGrid">'+slots.map(k=>foodCard(plan[k],k)).join('')+'</div><div class="actions"><button class="secondary" data-kitchen="Recipes">Browse '+pool.length+' recipes ↗</button>'+button('backToday','Today',true)+'</div>'
 }else if(kitchenTab==='Recipes'){
  body='<input id="searchBook" type="search" aria-label="Search recipes" placeholder="Search by dish, ingredient or flavor" value="'+esc(query)+'"><div class="flavors">'+['All','New recipes','Breakfast','Mains','≤ 15 min','25 g+ protein','Vegetarian','Favorites'].map(x=>'<button class="secondary small" data-bookfilter="'+x+'"'+picked(bookFilter,x)+'>'+x+'</button>').join('')+'</div><div class="foodGrid" id="matches">'+bookResults()+'</div>'
 }else{
  const totals=new Map();
  for(let i=0;i<7;i++){
   const day=shift(date,i);
   for(const [slot,r] of Object.entries(menu(s,day,pool))){
    if(!r)continue;
    const count=s.servings?.[day+':'+slot]||1;
    for(const m of r.measures){
     const key=m.name+'|'+m.unit.replace(/s$/,'');
     const prior=totals.get(key);
     totals.set(key,{...m,amount:(prior?.amount||0)+m.amount*count})
    }
   }
  }
  const shopping=[...totals.values()].sort((a,b)=>a.name.localeCompare(b.name));
  body='<div class="actions"><h2>'+fmt(date,{month:'short',day:'numeric'})+' – '+fmt(shift(date,6),{month:'short',day:'numeric'})+'</h2>'+button('backToday','Start today',true)+'</div>'+panel('Shopping & preparation','<p class="muted">Seven days from the selected date. Quantities include your saved servings.</p><div class="shopping">'+list(shopping.map(({name:x,...m})=>'<label class="milestone"><input type="checkbox" data-grocery="'+esc(x)+'" '+(s.grocery?.[x]?'checked':'')+'>'+ingredient(x)+esc(x)+'<small>'+esc(quantity(m))+'</small></label>'),'Select a recipe first.')+'</div><div class="recipe"><h3>Prep routine</h3><p>Sunday: make the first batch, portion into shallow containers, refrigerate or freeze. Wednesday: refresh ingredients and prepare another batch. Use refrigerated leftovers within 3–4 days. Refrigerate promptly, within two hours.</p><a href="'+sources.storage+'" target="_blank" rel="noopener">USDA food-safety guidance</a></div><label>Meal notes<textarea id="mealNote" rows="5">'+esc(s.mealNote||'')+'</textarea></label>'+button('saveMeal',words().save))
 }
 return '<div class="kitchen">'+tabs+preferences+body+'<small>Photos show serving ideas. <a href="https://github.com/EVDOOKY/forma-open/blob/main/PHOTOS.md" target="_blank" rel="noopener">Photo credits</a></small></div>'
}
function commitments(){return panel(t('Commitments','Compromisos fijos','Engagements fixes'),list(s.events.map(e=>'<div class="line"><span class="time">'+esc(clock(e.start)+'–'+clock(e.end))+'</span><div class="grow">'+esc(e.title)+'<div class="muted">'+esc(e.date||e.weekdays?.map(n=>new Intl.DateTimeFormat(['en','es','fr'][s.language],{weekday:'short'}).format(new Date(2024,0,7+n))).join(', '))+' · '+esc(e.source)+'</div></div><button class="secondary small" data-remove-event="'+esc(e.id)+'">'+words().remove+'</button></div>'),t('No commitments.','Sin compromisos.','Aucun engagement.')))}
function timeline(){
 const meals=foodNames(date);
 const {rows,done,unplaced}=route(s,date),d=day(),now=new Date().toTimeString().slice(0,5),today=date===dayKey(),pct=rows.length?Math.round(done*100/rows.length):0;
 const next=rows.find(b=>!doneFor(b,d)&&(!today||b.end>now));
 if(!['all','open'].includes(filter)&&!rows.some(b=>b.kind===filter))filter='all';
 const shown=rows.filter(b=>filter==='all'||filter==='open'&&!doneFor(b,d)||b.kind===filter);
 const title=b=>b.kind==='meal'&&!b.custom?esc(words()[b.title]+' · '+meals[b.title]):b.title==='goalwork'&&s.goals.length?esc(nextStep(0).action):b.kind==='fixed'||b.id||b.custom?esc(b.title):blockTitle(b);
 const lead=next?title(next):done===rows.length?'Day complete':'Time to wrap up';
 const hero='<div class="lead"><div class="ring" style="--angle:'+pct*3.6+'deg"><strong>'+pct+'%</strong></div><div><span class="eyebrow">'+(next?(today&&next.start<=now?'Now':'Up next')+' · '+clock(next.start):fmt(date,{weekday:'long'}))+'</span><h2>'+lead+'</h2><p>'+done+' of '+rows.length+' complete'+(next?.goal?' · '+esc(next.goal):'')+'</p></div>'+(next?'<button class="quick" data-tick="'+esc(next.key)+'" aria-label="Complete next block">✓</button>':'')+'</div>';
 const nav='<div class="actions dates">'+button('prev','‹',true).replace('<button','<button aria-label="Previous day"')+label('','selectDate','date',date,'aria-label="Schedule date" min="1000-01-01" max="9999-12-20"')+button('next','›',true).replace('<button','<button aria-label="Next day"')+button('backToday',words().today,true)+'</div>';
 const line=b=>{const on=doneFor(b,d),over=rows.some(x=>x!==b&&b.start<x.end&&b.end>x.start);
 return '<div class="slot '+(on?'checked ':'')+(next===b?'current':'')+'"><time>'+clock(b.start)+'</time><span class="glyph '+esc(b.kind)+'">'+((b.kind==='meal'&&!b.custom&&photo(meals[b.title],'dishIcon'))||kinds[b.kind])+'</span><button class="slotInfo" data-edit="'+esc(b.key)+'"><strong>'+title(b)+'</strong><small>'+clock(b.end)+' · '+esc(category(b.kind))+(over?' · Overlap':'')+'</small></button><button aria-label="Toggle '+esc(b.title)+'" aria-pressed="'+on+'" class="tick" data-tick="'+esc(b.key)+'">'+(on?'✓':'')+'</button>'+(b.kind==='meal'&&!b.custom&&!on?'<div class="slotSwap">'+swapButton(date,b.title)+(feedback===date+':'+b.title?mealFeedback():'')+'</div>':'')+'</div>'};
 const select='<select id="filter" aria-label="Filter timeline">'+['all','open',...new Set(rows.map(x=>x.kind))].map(k=>'<option value="'+esc(k)+'" '+(filter===k?'selected':'')+'>'+({all:'All blocks',open:'Remaining'}[k]||esc(category(k)))+'</option>').join('')+'</select>';
 const free=[];
 let cursor=today&&now>s.start?now:s.start;
 for(const block of [...rows,{start:s.end,end:s.end}]){
  const until=block.start<s.end?block.start:s.end;
  if(cursor<until)free.push(clock(cursor)+'–'+clock(until));
  if(block.end>cursor)cursor=block.end;
 }
 const schedule='<section class="panel agenda">'+nav+weekStrip()+'<div class="actions"><h2>'+t('Timeline','Horario','Agenda')+'</h2>'+select+'</div><div>'+list(shown.map(line),'No blocks in this view.')+'</div>'+Object.values(d.edits||{}).filter(b=>b.deferred).map(b=>'<p>Deferred today · '+esc(displayName(b))+' · No remaining window fits.</p>').join('')+(free.length?fold('Free time · '+free.length+' opening'+(free.length===1?'':'s'),free.map(range=>'<p>'+range+'</p>').join('')):'')+button('newTime','+ Add a block',true)+(unplaced.length?fold('Couldn’t fit · '+unplaced.length,unplaced.map(x=>'<p>'+title(x)+'</p>').join('')):'')+(Object.values(d.edits||{}).some(x=>!x.goal)?button('resetDay','Restore suggested times',true):'')+'</section>';
 const log=fold('Daily check-in',label('Sleep (hours)','sleep','number',d.sleep,'min="0" max="24" step=".25"')+label('Steps','steps','number',d.steps,'min="0"')+label('Energy 1–5','energy','number',d.energy,'min="1" max="5"')+label('Training notes','lift','text',d.lift)+button('saveMetrics',words().save));
 const goal=s.goals.findIndex((_,i)=>nextStep(i).j>=0),due=s.tasks.filter(x=>!x.done).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'))[0];
 const insight=unplaced.length?'A tight day. Move one flexible block to make space for '+blockTitle(unplaced[0])+'.':due?'Next assignment · '+esc(due.title)+' '+esc(due.due):goal>=0?esc(nextStep(goal).action):'Choose one thing you’d like to make time for.';
 const focus=panel(t('Your next step','Siguiente paso','Prochaine étape'),'<p>'+insight+'</p>'+go(due?'tasks':'goals',due?'Assignments':'Goals')+fold('Today’s priorities','<textarea id="dailyPriorities" rows="3" placeholder="One per line, up to four">'+esc(d.priorities.join('\n'))+'</textarea>'+button('generate','Update day'))+log);
 const wins=rows.filter(b=>['priority','study','training'].includes(b.kind)||b.goal).slice(0,3);
 const focusAction=today&&next&&!s.timer?'<div class="focusAction"><select aria-label="Focus duration" id="focusLength"><option value="10">10 min</option><option selected value="25">25 min</option><option value="50">50 min</option></select><button id="startFocus" data-title="'+esc(displayName(next))+'">Start focus</button></div>':'';
 return hero+(next?.kind==='training'?go('training','Open workout'):'')+focusAction+undoControl()+(today?'<div class="actions">'+(next?button('jumpNext','Show next block',true):'')+button('rescueDay','Replan my day',true)+'</div>':'')+(today&&wins.length?'<section class="wins" aria-label="Today’s wins"><h2>Today’s wins</h2><div>'+wins.map(b=>'<button data-tick="'+esc(b.key)+'" aria-pressed="'+doneFor(b,d)+'"><span aria-hidden="true">'+(doneFor(b,d)?'✓':'○')+'</span>'+title(b)+'</button>').join('')+'</div></section>':'')+'<div class="dashboard">'+schedule+'<div class="stack">'+(view==='week'?composer()+commitments():s.goals.length?(today?insightCard():'')+focus+weeklyReview()+composer():composer()+focus+weeklyReview())+'</div></div>'
}
import {findSlot} from './slots.js';

function weekCoverage(state,from,now){
 const days=Array.from({length:7},(_,i)=>shift(from,i));
 const busy=[],covered=new Map(),pending=[];
 for(const key of days){
  for(const b of route(state,key).rows){
   busy.push({date:key,start:b.start,end:b.end});
   if(b.goal&&state.goals.includes(b.goal)&&!state.milestones?.[state.goals.indexOf(b.goal)+'-'+b.step]&&!doneFor(b,state.days[key]||{})&&(key!==from||b.end>now)){
    const list=covered.get(b.goal)||[];
    list.push(key+' · '+clock(b.start)+'–'+clock(b.end));
    covered.set(b.goal,list);
   }
  }
 }
 for(const [i,goal] of state.goals.entries()){
  const step=stepsFor(goal,state).findIndex((_,j)=>!state.milestones?.[i+'-'+j]);
  if(step<0||covered.has(goal))continue;
  const slot=findSlot({from,through:days[6],dayStart:state.start,dayEnd:state.end,earliestTime:now,busy,durationMinutes:20,bufferMinutes:5});
  if(slot)busy.push(slot);
  pending.push({goal,step,title:stepsFor(goal,state)[step],slot});
 }
 return {covered,pending};
}

function goalInsight(){
 const today=dayKey();
 if(!s.goals.length)return null;
 const {pending}=weekCoverage(s,today,new Date().toTimeString().slice(0,5));
 return pending.find(item=>{
  const key=JSON.stringify([item.goal,item.title]);
  return item.slot&&!(s.insightPrefs?.[key]>=today);
 });
}
function insightCard(){
 const item=goalInsight();
 if(!item)return '';
 const {goal,title,slot}=item;
 return panel('One opportunity','<strong>'+esc(goal)+'</strong><p>No upcoming session for this goal in the next seven days. Reserve 20 minutes for '+esc(title)+' on '+fmt(slot.date,{weekday:'long',month:'short',day:'numeric'})+' at '+clock(slot.start)+'.</p><div class="actions">'+button('insightAccept','Book session')+button('insightEdit','Edit milestone',true)+button('insightLater','Tomorrow',true)+button('insightDismiss','Dismiss',true)+'</div>');
}
function pulse(pattern){
 if(s.haptics&&navigator.vibrate)navigator.vibrate(pattern);
}
function weeklyReview(){
 const days=Array.from({length:7},(_,i)=>shift(dayKey(),i-6));
 const counts=days.map(k=>Object.values(s.days[k]?.checks||{}).filter(Boolean).length);
 const peak=Math.max(1,...counts),total=counts.reduce((a,b)=>a+b,0);
 const trend=counts.map((n,i)=>'<div><b>'+n+'</b><i style="height:'+Math.round(48*n/peak)+'px"></i><small>'+fmt(days[i],{weekday:'short'})+'</small></div>').join('');
 const minutes=(s.sessions||[]).filter(x=>days.includes(x.day)).reduce((sum,x)=>sum+x.minutes,0);
 const due=s.tasks.filter(x=>!x.done&&x.due&&x.due<=shift(dayKey(),2)).sort((a,b)=>a.due.localeCompare(b.due))[0];
 const tip=due?'<p>'+esc(due.title)+' · due '+esc(due.due)+'</p>'+go('tasks','Review deadline'):!s.goals.length?go('goals','Add your first goal'):go('goals','Check your next 7 days');
 return panel('Last 7 days','<p>'+total+' blocks completed · '+minutes+' focus min</p><div class="trend">'+trend+'</div>'+tip);
}
function editSteps(i,steps){
 return fold('Edit milestones',steps.map((title,j)=>'<label>Step '+(j+1)+'<input maxlength="160" id="step'+i+'_'+j+'" value="'+esc(title)+'"></label>').join('')+'<button data-save-steps="'+i+'">Save milestones</button>');
}
function saveSteps(i){
 const steps=[0,1,2].map(j=>$('step'+i+'_'+j).value.trim());
 if(steps.some(x=>!x))return alert('Give each step a name.');
 const g=s.goals[i];
 change(()=>{
  s.customSteps={...s.customSteps,[g]:steps};
  for(const x of s.events)if(x.goal===g&&x.source==='goal'&&x.date>=dayKey()&&!s.days[x.date]?.checks?.['fixed:'+x.id])x.title=steps[x.step];
  notice='Milestones saved.';
 });
}
function focusStrip(){
 const f=s.timer;
 if(!f)return '';
 return '<section class="panel focusBar"><div><small>Focus · '+f.minutes+' min</small><h2>'+esc(f.title)+'</h2></div><strong id="countdown" role="timer"></strong>'+button('pauseFocus',f.end?'Pause':'Resume',true)+button('stopFocus','Cancel',true)+'</section>';
}
function remaining(){return Math.max(0,s.timer.end?s.timer.end-Date.now():s.timer.left)}
function tickFocus(){
 if(!s.timer||!$('countdown'))return;
 const n=Math.ceil(remaining()/1000);
 $('countdown').textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
 if(!n){
  const f=s.timer;
  (s.sessions??=[]).push({day:dayKey(new Date(f.end||Date.now())),minutes:f.minutes});
  delete s.timer;persist();pulse([18,60,18]);
  const bar=$('countdown').parentElement;
  bar.setAttribute('role','status');bar.textContent='Session complete · '+f.minutes+' minutes logged. Take a break.';bar.insertAdjacentHTML('beforeend',button('dismissSession','Done',true));
 }
}
setInterval(tickFocus,500);
function startFocus(){
 const minutes=Number($('focusLength').value);
 s.timer={title:$('startFocus').dataset.title,minutes,end:Date.now()+60000*minutes};
 persist();render();pulse(10);
}
function previewBrief(){
 const form=$('onboarding');
 if(!form.reportValidity())return;const start=readTime('start'),end=readTime('end');if(!start||!end)return;if(start>=end){$('start').closest('details').open=true;$('end').setCustomValidity('End must be after start');return $('end').reportValidity()}
 const p=buildProfile($('brief').value,{start,end,preferences:$('preferences').value});
 const lines=[...p.goals,...p.events.map(x=>x.title+' · '+clock(x.start)+'–'+clock(x.end)),...p.tasks.map(x=>x.title),...p.unparsed.map(x=>'Review · '+x)];
 $('previewPlan').innerHTML='<h3>Your plan · '+clock(p.start)+'–'+clock(p.end)+'</h3>'+lines.map(x=>'<p>'+esc(x)+'</p>').join('');
}

function weeklyPanel(){
 const {covered,pending}=weekCoverage(s,dayKey(),new Date().toTimeString().slice(0,5));
 const booked=pending.filter(x=>x.slot);
 return panel('Next 7 days', '<p>One session per active goal · '+covered.size+' covered</p>'+
 [...covered].map(([g,times])=>fold(g+' · '+times.length+' scheduled',times.map(x=>'<p>'+x+'</p>').join(''))).join('')+
 pending.map(({goal,title,slot})=>'<p><strong>'+esc(goal)+'</strong><br>'+esc(title)+'<br>'+(slot?slot.date+' · '+clock(slot.start)+'–'+clock(slot.end):'Deferred · no remaining day with a free 20-minute window')+'</p>').join('')+
 (booked.length?button('coverWeek','Book '+booked.length+' open session'+(booked.length===1?'':'s')):''));
}

function rescue(state,key,now){
 const d=state.days[key]||{},rows=route(state,key).rows;
 const missed=rows.filter(b=>['study','priority','training','prep'].includes(b.kind)&&b.end<=now&&!doneFor(b,d)&&(!d.edits?.[b.key]||d.edits[b.key].replanned));
 const busy=rows.filter(b=>!missed.includes(b)).map(({start,end})=>({date:key,start,end}));
 return missed.map(b=>{
  const slot=findSlot({from:key,through:key,dayStart:state.start,dayEnd:state.end,earliestTime:now,busy,durationMinutes:b.minutes,bufferMinutes:5});
  if(slot)busy.push(slot);
  return {b,slot};
 });
}
let undoPlan;
function applyPlan(fn){
 const before=JSON.stringify(s);
 fn();
 day();undoPlan={before,after:JSON.stringify(s)};
 persist();render();
}
function undoControl(){
 return undoPlan?.after===JSON.stringify(s)?button('undoPlan','Undo schedule changes',true):'';
}

function goalsView(){
 const cards=s.goals.map((g,i)=>{const {steps,j,action}=nextStep(i),n=steps.filter((_,k)=>s.milestones?.[i+'-'+k]).length;
 return '<article class="panel"><div class="actions"><h2>'+esc(g)+'</h2><span>'+n+'/3</span></div>'+progress(n,3)+'<p>'+esc(action)+'</p>'+(j>=0?'<div class="actions"><button data-book="'+i+'">Find time</button><button class="secondary" data-achieve="'+i+'-'+j+'">Done ✓</button></div>':'')+editSteps(i,steps)+fold('All steps',steps.map((x,k)=>'<label class="milestone"><input type="checkbox" data-milestone="'+i+'-'+k+'" '+(s.milestones?.[i+'-'+k]?'checked':'')+'>'+esc(x)+'</label>').join('')+'<button class="secondary small" data-remove-goal="'+i+'">Remove goal</button>')+'</article>'});
 return '<div class="goalsgrid">'+undoControl()+panel('Add a goal','<form id="quickGoal">'+label('What do you want to achieve?','goalInput','text','','required maxlength="180" placeholder="Run my first 5K"')+'<button type="submit">Add goal</button></form>')+weeklyPanel()+cards.join('')+composer()+'</div>'
}
let editing;
function displayName(b){return b.kind==='fixed'||b.id||b.custom?b.title:b.title==='goalwork'&&s.goals.length?nextStep(0).action:words()[b.title]||b.title}
$('cancelTime').onclick=()=>$('timeEditor').close();
$('hideTime').onclick=()=>{ $('timeEditor').close();applyPlan(()=>(day().edits??={})[editing.key]={hidden:true}) };
$('blockDate').oninput=$('blockEnd').oninput=$('blockStart').oninput=()=>$('blockEnd').setCustomValidity('');
$('editTime').onsubmit=e=>{
 e.preventDefault();
 const title=$('blockName').value.trim(),start=readTime('blockStart'),end=readTime('blockEnd');if(!start||!end)return;
 if(!title)return $('blockName').focus();
 if(start>=end){$('blockEnd').setCustomValidity('Choose a later end time');return $('blockEnd').reportValidity()}
 const targetDay=editing?date:$('blockDate').value;
 const conflicts=b=>b.start<end&&start<b.end;
 const clash=route(s,targetDay).rows.find(b=>b.key!==editing?.key&&conflicts(b)&&(b.kind==='fixed'||s.days[targetDay]?.edits?.[b.key]||doneFor(b,s.days[targetDay]||{})));
 const series=editing?.weekdays&&s.events.find(b=>b.id!==editing.id&&conflicts(b)&&(b.date?editing.weekdays.includes(new Date(b.date+'T12:00:00').getDay()):b.weekdays?.some(d=>editing.weekdays.includes(d))));
 const conflict=clash||series;
 if(conflict){
  pulse([20,40,20]);
  $('blockEnd').setCustomValidity('Overlaps '+displayName({...conflict,custom:true})+' ('+clock(conflict.start)+'–'+clock(conflict.end)+'). Choose another time.');
  return $('blockEnd').reportValidity();
 }
 $('timeEditor').close();applyPlan(()=>{
  if(!editing){date=$('blockDate').value;s.events.push({id:uid(),title,start,end,date,source:'manual'});if(view!=='week')view='today'}
  else if(editing.kind==='fixed')Object.assign(s.events.find(x=>x.id===editing.id),{title,start,end});
  else {
   const renamed=title!==displayName(editing);
   (day().edits??={})[editing.key]={...editing,start,end,...(renamed?{title,custom:true}:{})};
  }
  filter='all';notice=''
 })
};
function editableLift(id){
 const d=day(),{list,label,gear,bases}=session(s,date);
 const x=list.find(x=>x.id===id);
 if(!x)return;
 d.gymGrowth??=d.gymOrder?false:!!s.growth;d.gymTitle=label;d.gymGear=gear;d.gymOrder=bases;
 return (d.lifts??={})[id]??=x.logs;
}
function logLift(el){
 const {lift,index,field}=el.dataset;
 if(!lift)return;
 const sets=editableLift(lift);
 if(!sets?.[index])return;
 sets[index][field]=field==='done'?el.checked:el.value;
 persist();
 if(field==='done'){
  const all=session(s,date).list.flatMap(x=>x.logs),n=all.filter(l=>l.done).length;
  $('setProgress').value=n;
  $('setCount').textContent=n+' / '+all.length+' sets complete';
  if(el.checked)pulse(n===all.length?[18,50,18]:12);
 }
}
function startFilm(){
 const v=$('repVideo');if(!v?.play)return;
 const status=$('filmStatus');
 v.muted=true;
 const play=()=>{if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{})};
 v.onplaying=()=>status.textContent='';
 v.onerror=()=>{
  if(v.dataset.alt){const next=v.dataset.alt;delete v.dataset.alt;v.src=next;play();return}
  status.textContent='Video unavailable. Use the execution guide below.';
 };
 if(v.error)v.onerror();else play()
}
$('liftDialog').onclose=()=>{$('liftDialog').querySelectorAll('iframe').forEach(f=>f.remove());const v=$('repVideo');if(v?.pause){v.onerror=null;v.pause();v.removeAttribute('src');v.load()}};
$('liftDialog').onclick=e=>{
 if(e.target.id==='closeLift')return $('liftDialog').close();
 const v=$('repVideo');if(!v)return;
 if(e.target.dataset.rate){
  v.playbackRate=Number(e.target.dataset.rate);
  for(const b of $('liftDialog').querySelectorAll('[data-rate]'))b.setAttribute('aria-pressed',String(b===e.target));
  v.play().catch(()=>{});
 }
 if(e.target.id==='replayRep'){v.currentTime=0;v.play().catch(()=>{})}
};

$('screen').addEventListener('input',e=>{
 if(e.target.dataset.lift)return logLift(e.target);
 if(e.target.id==='searchBook'){query=e.target.value;$('matches').innerHTML=bookResults();return}
 if(['craving','avoid','mealNote'].includes(e.target.id)){s[e.target.id]=e.target.value;if(e.target.id==='mealNote')persist()}
 if(e.target.id==='idea'){draft=e.target.value;review=null;document.querySelector('.proposal')?.remove()}});
function appearance(){
 const buttons=(key,values,fallback)=>'<div class="choices">'+values.map(x=>'<button type="button" class="swatch '+x+'" data-'+key+'="'+x+'" aria-pressed="'+((s[key]||fallback)===x)+'">'+x+'</button>').join('')+'</div>';
 return panel(t('Appearance','Apariencia','Apparence'),'<small>'+t('Surface','Fondo','Fond')+'</small>'+buttons('surface',['graphite','midnight','linen'],'graphite')+'<small>'+t('Accent color','Color','Couleur')+'</small>'+buttons('theme',['sage','champagne','sky','apricot','silver','iris','rose'],'sage')+['compact','haptics'].map((x,i)=>'<label class="milestone"><input type="checkbox" data-option="'+x+'" '+(s[x]?'checked':'')+'>'+(['Compact timeline','Haptic feedback where supported'][i])+'</label>').join(''),'wide')
}
function personalize(look){
 $('lookTab').setAttribute('aria-pressed',String(look));
 $('planTab').setAttribute('aria-pressed',String(!look));
 $('lookOptions').hidden=!look;$('onboarding').hidden=look;
 $('lookOptions').innerHTML=look?appearance()+button('closeLook',t('Done','Listo','Terminé')):'';
}
$('lookTab').onclick=()=>personalize(true);
$('planTab').onclick=()=>personalize(false);
function applyLook(el){
 const key=el.dataset.surface?'surface':'theme';
 change(()=>s[key]=el.dataset[key])
}
$('lookOptions').addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el)return;
 if(el.id==='closeLook')return $('setup').close();
 if(el.dataset.theme||el.dataset.surface){applyLook(el);personalize(true)}
});
$('lookOptions').addEventListener('change',e=>{
 const el=e.target;if(el.dataset.option)change(()=>s[el.dataset.option]=el.checked)
});
function recallPanel(){
 const cards=s.recallCards||[];
 const due=cards.filter(c=>c.due<=dayKey()).sort((a,b)=>a.due.localeCompare(b.due));
 const current=due[0];
 const practice=current?'<strong>'+esc(current.question)+'</strong><details><summary>Recall your answer, then reveal</summary><p>'+esc(current.answer)+'</p><div class="actions"><button data-recall="'+esc(current.id)+'" data-result="again">Missed it</button><button data-recall="'+esc(current.id)+'" data-result="remembered">Remembered</button></div></details>':'<p>'+ (cards.length?'Next review · '+esc(cards.map(c=>c.due).sort()[0]):'Save a question from your next exam to practice from memory.')+'</p>';
 return panel('Recall practice',practice+fold('Add a question',label('Question','recallQuestion','text','','maxlength="240"')+label('Answer','recallAnswer','text','','maxlength="600"')+button('saveRecall','Save question')));
}
function render(){
 document.documentElement.dataset.surface=s.surface||'graphite';document.documentElement.dataset.theme=s.theme||'sage';document.documentElement.dataset.compact=String(!!s.compact);document.body.dataset.view=view;
 syncLabels();const w=words(),d=day(),c=categories(s.goals.join(' '));let html='';
 if(view==='today'||view==='week'){html=timeline();
 }else if(view==='training'){
 html=training(s,date,esc,fmt,shift,gymFood());
 }else if(view==='goals'){
 html=goalsView()+'<details id="splitPanel"><summary>Weekly training split</summary>'+
 panel(t('Weekly training split','Rutina semanal','Programme hebdomadaire'),[1,2,3,4,5,6,0].map(n=>label(new Intl.DateTimeFormat(['en','es','fr'][s.language],{weekday:'long'}).format(new Date(2024,0,7+n)), 'split'+n,'text',s.split[n]||'')).join('')+button('saveSplit',w.save))+'</details>';
 }else if(view==='tasks'){
 html='<div class="grid">'+panel(w.tasks,progress(s.tasks.filter(x=>x.done).length,s.tasks.length)+list(s.tasks.map(a=>'<div class="line"><input aria-label="Completed" type="checkbox" data-task="'+esc(a.id)+'" '+(a.done?'checked':'')+'><div class="grow">'+esc(a.title)+'<div class="muted">'+esc(a.due||'—')+' · '+esc(a.minutes)+' min · '+esc(a.source)+'</div></div><button class="secondary small" data-remove-task="'+esc(a.id)+'">'+w.remove+'</button></div>'),t('No assignments.','Sin tareas.','Aucun devoir.')))+panel(t('Add a task','Añadir tarea','Ajouter une tâche'),label(t('Title','Título','Titre'),'taskTitle')+fold('Deadline & duration',label(t('Deadline','Fecha límite','Échéance'),'taskDue','date')+label(t('Estimated minutes','Minutos estimados','Minutes estimées'),'taskMinutes','number','45','min="15" max="180"'))+button('addTask',w.add))+'</div>';
  html+=recallPanel();
 }else if(view==='meals'){
 html=mealPanel();
 }else{
 html='<div class="grid">'+appearance()+panel(t('Google Calendar','Google Calendar','Google Calendar'),'<p class="muted">'+esc(t('Connect your Google account to import calendar events. Read-only access; refreshes while this tab is open.','Conecta tu cuenta de Google para importar eventos. Acceso de solo lectura.','Connectez votre compte Google pour importer des événements. Accès en lecture seule.'))+'</p>'+(hostedGoogleClientId?'':label('OAuth client ID','clientId','text',s.clientId))+button('googleConnect',googleToken?t('Refresh Google Calendar','Actualizar Google Calendar','Actualiser Google Calendar'):t('Connect Google Calendar','Conectar Google Calendar','Connecter Google Calendar'))+button('googleDisconnect',t('Disconnect','Desconectar','Déconnecter'),true))+
 panel('Canvas LMS','<p class="muted">'+esc(t('Use your school’s HTTPS Canvas URL and a personal access token. The token stays in memory; if your school blocks cross-origin requests, use the calendar export below.','Usa la URL HTTPS de Canvas y un token personal. El token no se guarda.','Utilisez l’URL HTTPS Canvas et un jeton personnel. Le jeton n’est pas enregistré.'))+'</p>'+label(t('School Canvas URL','URL de Canvas','URL Canvas'),'canvasOrigin','url',s.canvasOrigin,'placeholder="https://school.instructure.com"')+label(t('Access token','Token de acceso','Jeton d’accès'),'canvasToken','password','','autocomplete="off"')+button('canvasConnect',t('Connect / refresh','Conectar / actualizar','Connecter / actualiser'))+button('canvasDisconnect',t('Disconnect','Desconectar','Déconnecter'),true))+
 panel(t('Calendar file','Archivo de calendario','Fichier calendrier'),'<p class="muted">'+esc(t('Import an .ics export from Apple, Google, Outlook or Canvas. Simple timed events only; recurring, all-day and timezone-specific records may be skipped.','Importa un archivo .ics. Los eventos complejos pueden omitirse.','Importez un fichier .ics. Les événements complexes peuvent être ignorés.'))+'</p><input id="icsFile" type="file" accept=".ics,text/calendar">'+button('icsImport',t('Import events','Importar eventos','Importer les événements')))+
 panel(t('Data and privacy','Datos y privacidad','Données et confidentialité'),'<p class="muted">'+esc(t('Your profile, imported event titles and tasks are stored locally in this browser. No server account, remote AI or automatic background notifications.','Tu perfil y los eventos se guardan localmente.','Votre profil et vos événements sont stockés localement.'))+'</p>'+button('exportData',t('Export JSON backup','Exportar copia JSON','Exporter JSON'))+'<input id="backupFile" type="file" accept=".json">'+button('importData',t('Restore backup','Restaurar copia','Restaurer la sauvegarde'),true))+'</div>';
 }
 $('screen').innerHTML=(demo?'<p class="panel">Demo · Changes stay in this tab. <a href="./?v=bb1">Open my planner ↗</a></p>':'')+focusStrip()+(notice?'<div class="panel status" role="status" style="margin-bottom:14px">'+esc(notice)+'</div>':'')+(s.unparsed?.length?'<div class="panel danger" style="margin-bottom:14px">'+esc(t('Review unrecognized schedule lines: ','Revisa líneas no reconocidas: ','Vérifiez les lignes non reconnues : ')+s.unparsed.join(' / '))+'</div>':'')+html;
 tickFocus();
 document.querySelectorAll('#nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.view===view?'page':'false'));
 if(view==='settings')loadGoogle().catch(()=>{});

}
function change(fn){fn();persist();render()}
function status(msg){notice=msg;render()}
function move(n){const d=new Date(date+'T12:00:00');d.setDate(d.getDate()+n);date=dayKey(d);render()}
$('nav').addEventListener('click',e=>{const target=e.target.closest('[data-view]');if(target){if(target.dataset.view==='today')date=dayKey();filter='all';view=target.dataset.view;window.scrollTo(0,0);notice='';render()}});
$('language').onchange=()=>change(()=>s.language=Number($('language').value));
$('setupButton').onclick=()=>openSetup(true);
function openSetup(look){$('start').setCustomValidity('');$('previewPlan').replaceChildren();$('end').setCustomValidity('');personalize(look);$('brief').value=s.brief;$('preferences').value=s.preferences||'';$('start').value=clock(s.start);$('end').value=clock(s.end);$('setup').showModal()};
$('cancelSetup').onclick=()=>$('setup').close();
$('exampleBrief').onclick=()=>{$('brief').value='I want to get excellent grades, grow stronger, and have more energy. I am 20 and have been lifting for a year. I train 4 days a week. Class Tue Thu 1:30 PM–2:50 PM. Work Fri 9:00 AM–2:00 PM. I like chicken, rice and berries, and have gym access. Wake up at 7am and go to bed at 10pm.'};
$('onboarding').onsubmit=e=>{e.preventDefault();if(!$('brief').value.trim())return $('brief').focus();const start=readTime('start'),end=readTime('end');if(!start||!end)return;if(start>=end){$('start').closest('details').open=true;$('end').setCustomValidity('End must be after start');$('end').reportValidity();return}$('end').setCustomValidity('');const p=buildProfile($('brief').value,{start,end,preferences:$('preferences').value});change(()=>{s.brief=$('brief').value;s.preferences=p.preferences;s.start=p.start;s.end=p.end;const oldGoals=s.goals,oldMarks=s.milestones||{};s.goals=p.goals;s.split=p.split;s.blueprint={...p,events:undefined,tasks:undefined,goals:undefined,preferences:undefined,split:undefined};s.milestones=Object.fromEntries(p.goals.flatMap((g,i)=>[0,1,2].map(j=>[i+'-'+j,!!oldMarks[oldGoals.indexOf(g)+'-'+j]])));s.events=[...s.events.filter(x=>x.source!=='prompt'),...p.events.map(x=>({...x,source:'prompt'})).filter(e=>!s.events.some(x=>x.source!=='prompt'&&x.title===e.title&&x.start===e.start&&x.end===e.end&&String(x.weekdays)===String(e.weekdays)))];s.tasks=[...s.tasks,...p.tasks.filter(e=>!s.tasks.some(x=>x.title===e.title&&x.due===e.due))];s.unparsed=p.unparsed;filter='all';if(view!=='week')view='today';notice=p.unparsed.length?'Check these times · '+p.unparsed.join(', '):'Your week is ready.'});$('setup').close()};

$('end').oninput=()=>$('end').setCustomValidity('');
function download(name,body){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
let googleLoading=null;
function loadGoogle(){if(window.google?.accounts?.oauth2)return Promise.resolve();if(googleLoading)return googleLoading;googleLoading=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.onload=()=>window.google?.accounts?.oauth2?resolve():reject(new Error('Google Identity unavailable'));script.onerror=()=>{script.remove();reject(new Error('Google Identity unavailable'))};document.head.append(script)}).catch(err=>{googleLoading=null;throw err});return googleLoading}
async function googleRefresh(){if(!googleToken)return;let items=[],page='';const from=new Date(),end=new Date();from.setDate(from.getDate()-1);end.setDate(end.getDate()+30);do{const q=new URLSearchParams({timeMin:from.toISOString(),timeMax:end.toISOString(),singleEvents:'true',maxResults:'2500',orderBy:'startTime'});if(page)q.set('pageToken',page);const r=await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events?'+q,{headers:{Authorization:'Bearer '+googleToken}});if(!r.ok)throw Error('Google Calendar '+r.status);const j=await r.json();items.push(...j.items);page=j.nextPageToken}while(page);const incoming=items.flatMap(e=>{if(!e.start?.dateTime||!e.end?.dateTime||e.transparency==='transparent'||e.status==='cancelled')return [];const a=new Date(e.start.dateTime),b=new Date(e.end.dateTime);if(dayKey(a)!==dayKey(b))return [];const start=a.toTimeString().slice(0,5),end=b.toTimeString().slice(0,5);if(start>=end)return [];return [{id:'g-'+e.id,title:e.summary||'Calendar event',date:dayKey(a),start,end,source:'google'}]});change(()=>{s.events=[...s.events.filter(e=>e.source!=='google'),...incoming];notice=t('Google Calendar synced: ','Calendario sincronizado: ','Agenda synchronisé : ')+incoming.length})}
async function connectGoogle(){const clientId=hostedGoogleClientId||$('clientId')?.value.trim()||'';if(!hostedGoogleClientId){s.clientId=clientId;persist()}if(!clientId)return status(t('Enter your OAuth web client ID.','Introduce tu ID OAuth.','Entrez votre ID OAuth.'));if(googleToken){try{await googleRefresh();return}catch{googleToken='';clearInterval(autoSync)}}try{if(!window.google?.accounts?.oauth2)await loadGoogle();google.accounts.oauth2.initTokenClient({client_id:clientId,scope:'https://www.googleapis.com/auth/calendar.readonly',error_callback:err=>status(err.type==='popup_closed'?t('Google connection cancelled.','Conexión cancelada.','Connexion annulée.'):t('Google sign-in could not open. Allow pop-ups and try again.','Permite ventanas emergentes e inténtalo de nuevo.','Autorisez les fenêtres contextuelles et réessayez.')),callback:async response=>{if(!response.access_token)return status(response.error_description||'Google authorization failed.');googleToken=response.access_token;try{await googleRefresh();clearInterval(autoSync);autoSync=setInterval(()=>googleRefresh().catch(()=>{clearInterval(autoSync);googleToken='';status(t('Google access expired. Reconnect in Settings.','Acceso expirado. Reconecta.','Accès expiré. Reconnectez-vous.'))}),300000)}catch(err){googleToken='';status(err.message)}}}).requestAccessToken()}catch(err){status(err.message)}}
async function canvasRefresh(){if(!canvasToken)return;const origin=new URL(s.canvasOrigin).origin;async function all(path){let url=new URL(path,origin),out=[];for(let page=0;url&&page<20;page++){const r=await fetch(url,{headers:{Authorization:'Bearer '+canvasToken},redirect:'error'});if(!r.ok)throw Error('Canvas '+r.status);const j=await r.json();if(!Array.isArray(j))throw Error('Canvas response invalid');out.push(...j);const link=r.headers.get('link')?.match(/<([^>]+)>;\s*rel="next"/);url=link?new URL(link[1]):null;if(url&&url.origin!==origin)throw Error('Unsafe pagination origin')}return out}
 const courses=await all('/api/v1/courses?enrollment_state=active&per_page=100');const tasks=[];for(const course of courses.slice(0,30)){const a=await all('/api/v1/courses/'+encodeURIComponent(course.id)+'/assignments?include[]=submission&per_page=100');for(const x of a){if(!x.due_at||!x.published||x.submission?.submitted_at||['submitted','graded'].includes(x.submission?.workflow_state))continue;tasks.push({id:'c-'+course.id+'-'+x.id,title:course.name+': '+x.name,due:dayKey(new Date(x.due_at)),minutes:45,done:false,source:'canvas'})}}change(()=>{s.tasks=[...s.tasks.filter(x=>x.source!=='canvas'),...tasks.map(x=>({...x,done:s.tasks.find(y=>y.id===x.id)?.done||false}))];notice=t('Canvas assignments synced: ','Tareas sincronizadas: ','Devoirs synchronisés : ')+tasks.length})}
$('screen').addEventListener('change',e=>{const el=e.target;
 if(el.id==='gymPlan'||el.id==='gymGear'||el.id==='gymCardio'){
  $('weekPreview').innerHTML=preview($('gymPlan').value,$('gymGear').value,$('gymCardio').value);
  $('weekPreview').closest('details').open=true;return;
 }
 if(el.dataset.replace){
  const base=el.dataset.replace;
  const x=session(s,date).list.find(x=>x.base===base);
  if(!x?.pool.some(m=>m.id===el.value))return;
  return change(()=>{(day().replacements??={})[base]=el.value;notice='Swapped for this session. Each exercise keeps its own log.'});
 }
 if(el.id==='filter'){filter=el.value;render();return}if(el.dataset.option)return change(()=>s[el.dataset.option]=el.checked);if(el.id==='selectDate'&&el.value&&el.value.length===10&&el.value>='1000-01-01'&&el.value<='9999-12-20'){date=el.value;render()}if(el.dataset.block)change(()=>day().checks[el.dataset.block]=el.checked);if(el.dataset.milestone)change(()=>{s.milestones??={};s.milestones[el.dataset.milestone]=el.checked});if(el.dataset.mealchoice){const offset=$('tasteOptions').querySelector('details').scrollTop;change(()=>{(s.mealChoices??={})[el.dataset.mealchoice]=el.checked});$('tasteOptions').hidden=false;const list=$('tasteOptions').querySelector('details');list.open=true;list.scrollTop=offset;return}if(el.dataset.grocery){s.grocery??={};s.grocery[el.dataset.grocery]=el.checked;persist()}if(el.dataset.task)change(()=>{const task=s.tasks.find(x=>x.id===el.dataset.task);if(task)task.done=el.checked})});
$('screen').addEventListener('submit',e=>{
 if(e.target.id!=='quickGoal')return;
 e.preventDefault();
 const input=$('goalInput'),g=input.value.trim();
 if(!g||s.goals.some(x=>x.toLowerCase()===g.toLowerCase())){
  input.setCustomValidity(g?'Already on your list.':'Enter a goal.');
  input.oninput=()=>input.setCustomValidity('');
  return input.reportValidity();
 }
 change(()=>{s.goals.push(g);notice='Goal added. Edit its milestones or choose Find time.'});
 document.querySelector('.goalsgrid article:last-of-type')?.scrollIntoView({block:'center'});
});
$('screen').addEventListener('click',async e=>{
 const el=e.target.closest('button');if(!el)return;const id=el.id;const val=x=>$(x)?.value?.trim()||'';const w=words();
 const data=el.dataset;
 if(id==='saveRecall'){
  const question=val('recallQuestion'),answer=val('recallAnswer');
  if(!question||!answer)return $(question?'recallAnswer':'recallQuestion').focus();
  return change(()=>{(s.recallCards??=[]).push({id:uid(),question,answer,due:dayKey(),level:0});});
 }
 if(data.recall){
  const card=s.recallCards?.find(c=>c.id===data.recall);
  if(!card)return;
  return change(()=>{
   const intervals=[1,3,7,14,30];
   card.level=data.result==='remembered'?Math.min(card.level+1,intervals.length):0;
   card.due=shift(dayKey(),intervals[Math.max(0,card.level-1)]);
   notice='Review scheduled for '+fmt(card.due,{weekday:'short',month:'short',day:'numeric'});
  });
 }
 if(id==='gymPrev'||id==='gymNext')return move(id==='gymPrev'?-7:7);
 if(id==='gymFood'){view='meals';kitchenTab='Plan';render();window.scrollTo?.(0,0);return}
 if(id==='gymApply'){
  const selected=plans[val('gymPlan')],gear=val('gymGear'),pair=!!$('gymMeals').checked,cardio=val('gymCardio')||'off';
  return change(()=>{
   s.gear=gear;s.pairMeals=pair;s.cardio=cardio;
   if(selected){
    s.growth=true;
    s.split=Object.fromEntries(selected.map((x,i)=>[(i+1)%7,x||'Recovery']));
    s.blueprint={...s.blueprint,wantsFitness:true};
   }
   const missed=Array.from({length:7},(_,i)=>shift(dayKey(),i)).filter(k=>route(s,k).unplaced.some(b=>b.kind==='training'));
   notice=missed.length?'No training window on '+missed.join(', ')+'. Adjust your schedule.':'Training updated. Select any day to see your session.';
  });
 }
 if(data.anatomy){
  $('liftDialog').innerHTML=detail(data.anatomy);$('liftDialog').showModal();$('liftDialog').scrollTop=0;startFilm();return;
 }
 if(data.more||data.less){
  const logs=editableLift(data.more||data.less);
  if(!logs)return;
  if(data.more&&logs.length<6)logs.push({});
  if(data.less&&logs.length>1){
   const last=logs.at(-1);
   if((last.done||last.reps||last.load)&&!confirm('Remove the last logged set?'))return;
   logs.pop();
  }
  persist();render();return;
 }
 if(id==='saveNutrition'){
  const p={age:+val('age'),weight:+val('weight'),height:+val('height'),units:val('units'),sex:val('sex'),activity:val('activity')===''?null:+val('activity')};
  if(!reference(p)){$('profileError').textContent=p.age>0&&p.age<19?'Adult formulas start at 19. You can still track meals without a profile.':'Check every field, including height and weight units.';return}
  return change(()=>{s.nutrition=p;s.trainingMeals=true})
 }
 if(id==='clearNutrition')return change(()=>{delete s.nutrition;s.trainingMeals=false});
 if(id==='trainingMeals')return change(()=>s.trainingMeals=!s.trainingMeals);
 if(data.logmeal||data.unlog)return change(()=>{
  const k=data.logmeal||data.unlog,d=day();
  logMeal(d,k,data.logmeal?menu(s,date)[k]:null,data.logmeal?(+val('ate'+k)||1):1);
  if(slots.includes(k))d.checks['meal:'+k]=!!data.logmeal
 });
 if(id==='saveExtra'){
  const nums=[0,1,2,3].map(i=>val('extra'+i));
  if(!val('extraName')||nums.some(n=>!n||!Number.isFinite(+n)||+n<0)){const missing=!val('extraName')?'extraName':'extra'+nums.findIndex(n=>!n||!Number.isFinite(+n)||+n<0);$(missing).focus();return}
  return change(()=>{(day().foodLog??={})[uid()]={name:val('extraName'),values:nums.map(Number),count:1}})
 }
 if(data.read){reading=dishes.find(x=>x.id===data.read);portions=s.servings?.[date+':'+data.slot]||1;$('cook').innerHTML=recipeBody(reading);$('cook').showModal();$('cook').scrollTop=0;return}
 if(data.kitchen){kitchenTab=data.kitchen;render();window.scrollTo?.(0,0);return}
 if(id==='newRecipes'){query='';bookFilter='New recipes';kitchenTab='Recipes';render();return}
 if(data.bookfilter){if(data.bookfilter==='All')query='';bookFilter=data.bookfilter;render();return}
 if(id==='tasteBtn'){if(!$('tasteOptions').hidden)render();else $('tasteOptions').hidden=false;return}
 if(data.like)return change(()=>{const likes=new Set(s.likes||[]);if(likes.has(data.like))likes.delete(data.like);else likes.add(data.like);s.likes=[...likes]});
 if(id==='saveTaste'||data.flavor)return change(()=>{
  s.craving=data.flavor?(s.craving===data.flavor?'':data.flavor):val('craving');
  s.prepLimit=Number(val('prepLimit'));s.pantryFirst=$('pantryFirst').checked;s.avoid=val('avoid');feedback='';undoMeal=null
 });
 if(id==='undoMeal'&&undoMeal)return change(()=>{
  const {key,pick,skips,recent,count}=undoMeal;(s.servings??={})[key]=count;
  if(pick)s.picks[key]=pick;else delete s.picks[key];
  s.skips=skips;s.recent[key]=recent;feedback='';undoMeal=null
 });
 if(data.swapmeal)return change(()=>{
  const key=data.swapmeal,[when,k]=key.split(':');
  if(view==='meals'){s.craving=val('craving');s.avoid=val('avoid')}
  const previous={key,count:s.servings?.[key]||1,pick:s.picks?.[key],skips:{...s.skips},recent:s.recent?.[key]||[]};
  const next=swap(s,when,k);if(next)(s.servings??={})[key]=1;feedback=key;undoMeal=next?previous:null;
  mealMessage=next?next.name+' · '+next.time+' min':'No other match. Try a longer prep time or review recipe choices.';
 });
 if(el.dataset.theme||el.dataset.surface)return applyLook(el);
 if(el.dataset.saveSteps!==undefined)return saveSteps(+el.dataset.saveSteps);
 if(id==='dismissSession')return render();
 if(id==='startFocus')return startFocus();
 if(id==='pauseFocus')return change(()=>{const f=s.timer;if(f.end){f.left=remaining();f.end=null}else f.end=Date.now()+f.left});
 if(id==='stopFocus')return change(()=>delete s.timer);
 if(el.dataset.go){view=el.dataset.go;notice='';render();return}
 if(el.dataset.pick||id==='backToday'){date=el.dataset.pick||dayKey();filter='all';notice='';render();return}
 if(el.dataset.tick)return change(()=>{
  const b=route(s,date).rows.find(x=>x.key===el.dataset.tick),d=day(),on=!doneFor(b,d);
  delete d.checks[b.start+'|'+b.title];d.checks[b.key]=on;pulse(on?[12,45,18]:8);
  if(b.kind==='meal'&&!b.custom&&slots.includes(b.title))logMeal(d,b.title,on?menu(s,date)[b.title]:null,s.servings?.[date+':'+b.title]||1);
  if(b.kind!=='fixed'&&!b.goal){
   if(on&&!d.edits?.[b.key])(d.edits??={})[b.key]={...b,completionPin:true};
   else if(!on&&d.edits?.[b.key]?.completionPin)delete d.edits[b.key];
  }
  if(b.goal&&b.kind!=='fixed'){
   if(on)(d.edits??={})[b.key]={...b,completionPin:!d.edits?.[b.key]};
   else if(d.edits?.[b.key]?.completionPin)delete d.edits[b.key]
  }
  if(b.goal){const i=s.goals.indexOf(b.goal);if(i>=0)(s.milestones??={})[i+'-'+b.step]=on}
 });
 if(id==='undoPlan'&&undoPlan?.after===JSON.stringify(s))return change(()=>{s=JSON.parse(undoPlan.before);undoPlan=null});
 if(['insightAccept','insightEdit','insightLater','insightDismiss'].includes(id)){
  const item=goalInsight();
  if(!item)return render();
  const {slot,goal,title,step}=item;
  if(id==='insightAccept')return applyPlan(()=>{s.events.push({...slot,goal,title,step,id:uid(),source:'goal'});notice='Booked '+title+' at '+clock(slot.start);});
  if(id==='insightEdit'){view='goals';render();const card=document.querySelector('[data-book="'+s.goals.indexOf(goal)+'"]')?.closest('article');const editor=card?.querySelector('details');if(editor){editor.open=true;editor.querySelector('input,textarea')?.focus()}return}
  return change(()=>{(s.insightPrefs??={})[JSON.stringify([goal,title])]=id==='insightDismiss'?'9999-12-31':dayKey();});
 }
 if(id==='coverWeek'){
  const {pending}=weekCoverage(s,dayKey(),new Date().toTimeString().slice(0,5));
  const additions=pending.filter(x=>x.slot);
  if(!additions.length)return render();
  if(confirm(additions.map(x=>x.goal+' · '+x.slot.date+' '+clock(x.slot.start)).join('\n')+'\nBook these sessions?'))
   applyPlan(()=>{for(const {slot,...item} of additions)s.events.push({...slot,...item,id:uid(),source:'goal'})});
  return;
 }
 if(id==='jumpNext'){
  filter='all';render();
  const next=document.querySelector('.slot.current .slotInfo');
  next?.focus({preventScroll:true});next?.scrollIntoView({block:'center'});return;
 }
 if(id==='rescueDay'&&date===dayKey()){
  const changes=rescue(s,date,new Date().toTimeString().slice(0,5));
  if(!changes.length)return alert('No missed flexible blocks. Your schedule is up to date.');
  applyPlan(()=>{
   const d=day(),edits=d.edits??={};
   const byKey=new Map(changes.map(change=>[change.b.key,change]));
   for(const b of route(s,date).rows){
    if(b.kind==='fixed')continue;
    const change=byKey.get(b.key);
    edits[b.key]=change&&!change.slot?{...b,hidden:true,deferred:true}:change?{...b,...change.slot,replanned:true}:{...b,replanned:d.edits[b.key]?.replanned??!d.edits[b.key]};
   }
   notice=changes.map(({b,slot})=>displayName(b)+(slot?' moved from '+clock(b.start)+' to '+clock(slot.start):' deferred because no window fits today')).join(' · ');
  });
  return;
 }
 if(id==='resetDay')return applyPlan(()=>{const d=day();d.edits=Object.fromEntries(Object.entries(d.edits||{}).filter(([k,x])=>d.checks[k]))});
 if(id==='newTime'||id==='newBlock'||el.dataset.edit){
  editing=route(s,date).rows.find(b=>b.key===el.dataset.edit);
  const b=editing;
  $('blockName').value=b?displayName(b):'';
  $('blockName').readOnly=b?.kind==='meal'&&!b.custom;
  $('blockStart').value=clock(b?.start||'09:00');$('blockEnd').value=clock(b?.end||'10:00');$('blockStart').setCustomValidity('');
  $('blockDate').value=date;$('blockDate').disabled=!!b;
  $('editHeading').textContent=b?.weekdays?'Edit weekly series':b?'Edit block':'Add time';
  $('hideTime').hidden=!b||b.kind==='fixed';
  $('blockEnd').setCustomValidity('');$('timeEditor').showModal();return
 }
 if(id==='suggest'){
  draft=val('idea');if(!draft)return $('idea').focus();
  review=buildProfile(draft.replace(/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)s\b/gi,'$1').replace(/\bi work\b/gi,'Work'),s);
  if(review.goals[0]==='Build a sustainable daily routine'&&(review.events.length||review.tasks.length||review.unparsed.length))review.goals=[];
  render();return
 }
 if(id==='acceptIdea'&&review)return change(()=>{
  s.goals=[...new Set([...s.goals,...review.goals])];
  for(const x of review.events)if(!s.events.some(y=>y.title===x.title&&y.start===x.start&&y.end===x.end&&String(x.weekdays)===String(y.weekdays)))s.events.push({...x,source:'manual'});
  for(const x of review.tasks)if(!s.tasks.some(y=>y.title===x.title&&y.due===x.due))s.tasks.push(x);
  if(review.wantsFitness&&!s.blueprint?.wantsFitness){
   if(!Object.values(s.split).some(x=>x&&!/recovery/i.test(x)))s.split=review.split;
   s.blueprint={...s.blueprint,wantsFitness:true,equipment:review.equipment};
  }
  filter='all';view=view==='week'||review.events.length?'week':review.goals.length?'goals':'week';draft=review.unparsed.join('\n');review=null;notice='Plan updated.';
 });
 if(el.dataset.achieve)return change(()=>(s.milestones??={})[el.dataset.achieve]=true);
 if(el.dataset.book!==undefined){
  const {goal,j,action}=nextStep(+el.dataset.book),from=date<dayKey()?dayKey():date;
  const now=new Date().toTimeString().slice(0,5);
  const existing=Array.from({length:7},(_,i)=>shift(from,i)).flatMap(k=>route(s,k).rows.map(b=>({...b,date:k}))).find(x=>x.goal===goal&&x.step===j&&(x.date>dayKey()||x.end>now));
  const slot=existing||opening(s,from,from===dayKey()?new Date().toTimeString().slice(0,5):'00:00');
  if(!slot)return status('No free 20 minutes this week. Try another date.');
  return change(()=>{
   if(!existing||existing.kind!=='fixed')s.events.push({date:slot.date,start:slot.start,end:slot.end,id:uid(),title:action,source:'goal',goal,step:j});
   view='today';filter='all';date=slot.date;notice='On your timeline · '+clock(slot.start)+' · '+action;
  })
 }
 if(el.dataset.removeGoal!==undefined)return change(()=>{
  const i=+el.dataset.removeGoal,old=s.milestones||{},[goal]=s.goals.splice(i,1);s.milestones={};
  s.goals.forEach((_,n)=>{for(let j=0;j<3;j++)s.milestones[n+'-'+j]=old[(n>=i?n+1:n)+'-'+j]});
  for(const x of s.events)if(x.goal===goal){delete x.goal;delete x.step}
 });
 if(el.dataset.date){date=el.dataset.date;view='today';render();return}
 if(id==='openBlueprint')return openSetup(false);
 if(id==='editSchedule'){view='week';render();return}
 if(id==='editSplit'){view='goals';render();$('splitPanel').open=true;$('splitPanel').scrollIntoView();return}
 if(el.dataset.removeEvent)return applyPlan(()=>s.events=s.events.filter(x=>x.id!==el.dataset.removeEvent));
 if(el.dataset.removeTask)return change(()=>s.tasks=s.tasks.filter(x=>x.id!==el.dataset.removeTask));
 if(id==='prev')return move(-1);if(id==='next')return move(1);
 if(id==='generate')return change(()=>{const d=day();d.priorities=val('dailyPriorities').split('\n').map(x=>x.trim()).filter(Boolean);d.planned=true;d.planTime=date===dayKey()?new Date().toTimeString().slice(0,5):'00:00'});
 if(id==='saveMetrics'){if(['sleep','steps','energy'].some(x=>!$(x).checkValidity()))return ['sleep','steps','energy'].find(x=>!$(x).checkValidity())&&$(['sleep','steps','energy'].find(x=>!$(x).checkValidity())).reportValidity();return change(()=>{for(const k of ['sleep','steps','energy','lift'])day()[k]=val(k)})}
 
 if(id==='saveSplit')return change(()=>{s.blueprint={...s.blueprint,wantsFitness:true};for(let i=0;i<7;i++)s.split[i]=val('split'+i);view='training';notice='Weekly split saved.'});
 if(id==='addEvent'){if(!val('eventTitle')||!val('eventDate')||val('eventStart')>=val('eventEnd'))return status(t('Enter a valid title, date and time range.','Introduce título, fecha y horas válidas.','Saisissez un titre, une date et des heures valides.'));return change(()=>s.events.push({id:uid(),title:val('eventTitle'),date:val('eventDate'),start:val('eventStart'),end:val('eventEnd'),source:'manual'}))}
 if(id==='addTask'&&val('taskTitle'))return change(()=>s.tasks.push({id:uid(),title:val('taskTitle'),due:val('taskDue'),minutes:Math.max(15,Math.min(180,+val('taskMinutes')||45)),done:false,source:'manual'}));
 if(id==='saveMeal')return change(()=>s.mealNote=val('mealNote'));
 if(id==='googleConnect')return connectGoogle();
 if(id==='googleDisconnect'){if(googleToken&&window.google)google.accounts.oauth2.revoke(googleToken,()=>{});clearInterval(autoSync);googleToken='';return change(()=>s.events=s.events.filter(x=>x.source!=='google'))}
 if(id==='canvasConnect'){try{const url=new URL(val('canvasOrigin'));if(url.protocol!=='https:'||url.username||url.password)throw Error('Use an HTTPS Canvas URL.');s.canvasOrigin=url.origin;canvasToken=val('canvasToken')||canvasToken;if(!canvasToken)throw Error('Enter a Canvas access token.');$('canvasToken').value='';persist();await canvasRefresh();clearInterval(canvasSync);canvasSync=setInterval(()=>canvasRefresh().catch(()=>{clearInterval(canvasSync);status('Canvas refresh stopped. Reconnect in Settings.')}),300000)}catch(err){status('Canvas connection failed. Check token / URL or use .ics import. '+err.message)}return}
 if(id==='canvasDisconnect'){clearInterval(canvasSync);canvasToken='';return change(()=>s.tasks=s.tasks.filter(x=>x.source!=='canvas'))}
 if(id==='icsImport'){const f=$('icsFile').files[0];if(!f)return status(t('Select an .ics file.','Selecciona un archivo .ics.','Sélectionnez un fichier .ics.'));if(f.size>5e6)return status('File too large.');const r=importICS(await f.text());return change(()=>{s.events=[...s.events,...r.events.filter(x=>!s.events.some(y=>y.id===x.id))];notice=t('Imported / skipped: ','Importados / omitidos: ','Importés / ignorés : ')+r.events.length+' / '+r.skipped.length})}
 if(id==='exportData')return download('forma-open-backup.json',JSON.stringify(s,null,2));
 if(id==='importData'){const f=$('backupFile').files[0];if(!f)return;try{const data=JSON.parse(await f.text());if(!Array.isArray(data.events)||!Array.isArray(data.tasks)||!Array.isArray(data.goals)||!data.days||typeof data.split!=='object')throw Error('Invalid backup');if(confirm(t('Replace existing local data?','¿Reemplazar los datos locales?','Remplacer les données locales ?')))change(()=>s={...fresh(),...data})}catch{status('Invalid backup file.')}}
});
render();
$('previewBrief').onclick=previewBrief;
$('onboarding').addEventListener('input',()=>{$('end').setCustomValidity('');$('previewPlan').replaceChildren()});
if(!Object.keys(s.days).some(k=>Object.keys(s.days[k].checks||{}).length)&&!s.brief&&!s.goals.length&&!s.events.length&&!s.tasks.length&&!s.welcomed){
 openSetup(false);$('brief').focus();
 $('setup').addEventListener('close',()=>{s.welcomed=true;persist()},{once:true});
}
