import {recipeLibrary,selectRecipes,menuForDay} from './coach.js?v=44e9b77';
const add=(id,name,time,flavor,ingredients,note,flags='')=>({
 id,name,time,flavor,ingredients:ingredients.split(', '),note,type:flags.includes('B')?'Breakfast':'Lunch or dinner',source:'Forma · 1 serving',
 tags:flags.includes('V')?['vegetarian','vegan']:flags.includes('v')?['vegetarian']:[],
 allergens:flags.includes('D')?['dairy']:[]
});
export const dishes=[...recipeLibrary,
 add('tacos','Smoky egg & salsa tacos',12,'spicy savory Mexican', 'eggs, corn tortillas, salsa, smoked paprika, lime','Warm 2 tortillas in a dry pan. Scramble 2 eggs with smoked paprika until set. Spoon into tortillas with 2 tbsp salsa and a squeeze of lime.','Bv'),
 add('toast','Chili lime avocado toast',7,'spicy fresh savory','avocado, sourdough, lime, chili flakes, olive oil','Toast 2 slices of sourdough. Mash half an avocado with lime and a pinch of salt. Spread thickly and finish with chili flakes and olive oil.','BV'),
 add('yogurt','Berry crunch Greek yogurt',4,'sweet creamy protein','plain yogurt, berries, granola, honey, cinnamon','Swirl cinnamon and 1 tsp honey through 1 cup plain Greek yogurt. Crush half a cup of berries lightly and layer on top with a handful of crunchy granola.','BvD'),
 add('smooth','Frozen berry & banana bowl',6,'sweet fresh creamy','banana, frozen berries, rolled oats, cinnamon','Blend a frozen banana, a cup of frozen berries and a splash of water until thick. Top with 2 tbsp toasted oats and cinnamon.','BV'),
 add('pancakes','Cinnamon banana pancakes',15,'sweet cozy protein','banana, eggs, rolled oats, cinnamon, berries','Blend a banana, 2 eggs, half a cup of oats and cinnamon. Cook small rounds on a nonstick pan over medium heat until set through, flipping once. Top with berries.','Bv'),
 add('steak','Chipotle steak tacos',15,'spicy smoky beef Mexican protein','cooked steak, corn tortillas, lime, onion, chipotle powder, salsa','Slice 4 oz cooked steak across the grain and warm through with chipotle and lime juice. Toast 3 tortillas, fill with steak and finish with diced onion and salsa.'),
 add('pasta','Garlic pomodoro spaghetti',20,'Italian savory cozy','spaghetti, tomatoes, olive oil, garlic, basil','Boil 3 oz dry semolina spaghetti. Gently sauté 2 sliced garlic cloves in olive oil. Add 1 cup chopped tomatoes and simmer 8 minutes. Toss with pasta, basil and a splash of pasta water.','V'),
 add('curry','Golden coconut chickpea curry',18,'spicy creamy Indian cozy','chickpeas, coconut milk, curry powder, garlic, tomatoes, lime','Bloom 2 tsp curry powder and minced garlic in a spoonful of coconut milk. Add 1 cup drained cooked chickpeas, half a cup each of coconut milk and diced tomatoes. Simmer 12 minutes. Finish with lime.','V'),
 add('salmon','Lemon pepper salmon bowl',10,'fresh savory fish protein','cooked salmon, rice, lemon, pepper, cucumber, olive oil','Flake 4 oz cooked salmon over a cup of cooked rice. Add sliced cucumber. Whisk lemon juice with olive oil, cracked black pepper and zest, then drizzle over the bowl.'),
 add('wrap','Chili lemon chicken wrap',10,'fresh spicy creamy Mediterranean protein','chicken, flour tortilla, plain yogurt, garlic, lemon, chili flakes, cucumber','Mix 2 tbsp Greek yogurt with lemon zest, chili flakes and a little grated garlic. Spread on a warm tortilla, layer with 4 oz cooked sliced chicken and crunchy cucumber, roll and toast seam down.','D'),
 add('noodles','Chili garlic rice noodles',15,'spicy tangy Asian','rice noodles, garlic, lime, chili flakes, mixed vegetables, olive oil','Prepare 3 oz rice noodles according to the package. Sauté a cup of vegetables in oil, add garlic and chili flakes, then toss in the noodles with lime juice and a little cooking water.','V'),
 add('potato','Crispy rosemary potato skillet',22,'savory smoky cozy','potatoes, rosemary, garlic, olive oil, smoked paprika','Dice 2 potatoes small. Simmer until fork tender and drain well. Crisp in a wide skillet with olive oil for 8 minutes, adding rosemary, paprika and garlic in the final minute.','V')
];
const baseFlavors={oats:'sweet creamy',chicken:'savory protein',lentil:'fresh tangy',ricebowl:'Mexican spicy'};
const words=r=>[r.name,r.flavor||baseFlavors[r.id],...r.ingredients].join(' ').toLowerCase();
export function allowed(s){
 const p=[s.preferences,s.brief,s.craving].filter(Boolean).join(' ').toLowerCase();
 const avoid=(s.avoid||'').toLowerCase().split(/[,;\n]/).map(x=>x.trim()).filter(Boolean);
 for(const m of p.matchAll(/\b(?:no|without|avoid|hate|allergic to)\s+([a-z]+)/g))avoid.push(m[1]);
 if(/dairy.free|lactose|vegan|no dairy|dairy allergy/.test(p))avoid.push('yogurt','dairy');
 if(/soy.free/.test(p))avoid.push('soy','tofu');
 if(/egg.free/.test(p))avoid.push('egg');
 if(/gluten.free|no gluten|celiac|wheat/.test(p))avoid.push('sourdough','flour','spaghetti','oats','granola');
 if(/vegetarian|végétarien|vegan|végane|no meat/.test(p))avoid.push('meat');
 const base=selectRecipes(p);
 return dishes.filter(r=>{
  if(s.mealChoices?.[r.id]===false||recipeLibrary.includes(r)&&!base.includes(r))return false;
  if(/vegan|végane/.test(p)&&!r.tags.includes('vegan'))return false;
  if(avoid.includes('meat')&&!r.tags.includes('vegetarian'))return false;
  const text=words(r)+' '+r.allergens.join(' ');
  return !avoid.some(x=>x==='milk'?r.allergens.includes('dairy')||text.includes('milk'):x==='fish'?/salmon|fish/.test(text):text.includes(x.replace(/s$/,'')))
 })
}
export const slots=['breakfast','lunch','dinner'];
const fits=(r,slot)=>(slot==='breakfast')===(r.type==='Breakfast');
export function menu(s,date,pool=allowed(s)){
 const base=menuForDay(date,(s.preferences||'')+' '+s.brief,s.mealChoices),out={};
 for(const slot of slots){
  const choices=pool.filter(r=>fits(r,slot)),id=s.picks?.[date+':'+slot];
  out[slot]=choices.find(r=>r.id===id)||choices.find(r=>r.name===base[slot])||choices.find(r=>r!==out.lunch)||choices[0]
 }
 return out
}
export function swap(s,date,slot){
 const pool=allowed(s),current=menu(s,date,pool),key=date+':'+slot,old=current[slot];
 const other=slot==='dinner'?current.lunch:current.dinner;
 const prompt=(s.craving||'').toLowerCase(),limit=prompt.match(/(\d+)\s*(?:m|min|minutes?)\b/);
 const candidates=pool.filter(r=>fits(r,slot)&&r!==old&&(!limit||r.time<=+limit[1]));
 if(!candidates.length)return null;
 const history=s.recent?.[key]||[],likes=s.likes||[],skip=s.skips||{};
 const profile=[s.preferences,s.brief,...(s.goals||[])].join(' ').toLowerCase();
 const prefs=profile.split(/[^a-z]+/).filter(x=>x.length>3);
 const protein=/strength|muscle|bulk|protein|bench/.test(profile);
 const score=r=>{
  const text=words(r),tokens=prompt.split(/[^a-z]+/).filter(x=>x.length>2);
  const match=Math.min(4,tokens.filter(x=>text.includes(x)).length);
  const affinity=likes.map(id=>dishes.find(x=>x.id===id)).filter(Boolean).reduce((n,x)=>n+x.ingredients.filter(i=>r.ingredients.includes(i)).length,0);
  const personal=Math.min(6,prefs.filter(x=>text.includes(x)).length*2)+(protein&&text.includes('protein')?3:0);
  return personal+match*30+(likes.includes(r.id)?8:0)+Math.min(5,affinity)-Math.min(12,3*(skip[r.id]||0))-(r===other?80:0)-(history.includes(r.id)?200-history.indexOf(r.id):0)-r.time*(/fast|quick/.test(prompt)?.7:.04)
 };
 candidates.sort((a,b)=>score(b)-score(a));
 const next=candidates[0];
 (s.picks??={})[key]=next.id;
 if(old){
  (s.skips??={})[old.id]=(skip[old.id]||0)+1;
  (s.recent??={})[key]=[old.id,...history.filter(id=>id!==old.id)].slice(0,10)
 }
 return next
}
