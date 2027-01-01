import {macros,reference,rankTraining} from './nutrition.js';
import {recipeLibrary} from './coach.js?v=44e9b77';
const units=new Set('cup cups tbsp tsp oz slices slice clove cloves stalk leaves can'.split(' '));
function parseMeasure(entry){
 const [amount,...rest]=entry.split(' ');
 const unit=units.has(rest[0])?rest.shift():'';
 return {amount:Number(amount),unit,name:rest.join(' ')}
}
export function quantity({amount,unit},count=1){
 const n=amount*count,whole=Math.floor(n);
 const fraction=['','¼','½','¾'][Math.round((n-whole)*4)];
 const u=unit.replace(/s$/,'');
 return (whole||'')+fraction+(unit?' '+(unit==='leaves'?(n===1?'leaf':'leaves'):u+(n>1&&['cup','slice','clove','stalk','can'].includes(u)?'s':'')):'')
}
function dish(row){
 const [id,name,time,flags,flavor,list,...steps]=row.split('|');
 const measures=list.split(',').map(parseMeasure);
 const ingredients=measures.map(m=>m.name);
 const allergens=flags.includes('D')?['dairy']:[];
 if(/tofu|soy sauce|miso/.test(list))allergens.push('soy');
 if(/sourdough|flour|spaghetti|oats|granola|waffle|bagel|fusilli|bun|flatbread|ramen|breadcrumbs|soy sauce|oat milk/.test(list))allergens.push('gluten','wheat');
 if(/eggs?|mayonnaise|waffles/.test(list))allergens.push('egg');
 if(/tahini|sesame/.test(list))allergens.push('sesame');
 if(/salmon|tuna/.test(list))allergens.push('fish');
 if(/shrimp/.test(list))allergens.push('shellfish','seafood');
 if(/pesto/.test(list))allergens.push('nuts');
 const rest={oats:'6 hr chill',chia:'4 hr chill'}[id];
 return {id,name,time:+time,rest,flavor,measures,ingredients,steps,allergens,
  type:flags.includes('B')?'Breakfast':'Lunch or dinner',
  tags:flags.includes('V')?['vegetarian','vegan']:flags.includes('v')?['vegetarian']:[],
  url:recipeLibrary.find(x=>x.id===id)?.url}
}
export const dishes=[
 "oats|Apple & berry overnight oats|5|BvD|sweet creamy|0.5 cup rolled oats,0.5 cup milk,0.25 cup plain yogurt,0.5 apple,0.5 cup berries,0.25 tsp cinnamon|Stir oats, milk, yogurt and cinnamon in a jar, scraping the bottom to break up dry pockets.|Grate in the apple. Cover and refrigerate for at least 6 hours.|Loosen with a splash of milk if needed. Crush half the berries into a sauce and spoon the rest over the top.",
 "chicken|Golden chicken & rice|20||savory protein|4 oz cooked chicken,1 cup cooked rice,0.5 cup peas,1 carrot,1 clove garlic,1 tsp olive oil,0.5 tsp smoked paprika,0.5 lemon|Dice the carrot finely. Sauté in oil over medium heat for 5 minutes until tender at the edges.|Stir in minced garlic and paprika for 30 seconds. Add shredded chicken, rice, peas and 2 tbsp water.|Cover and cook for 5–7 minutes, stirring occasionally, until the center reaches 165°F. Squeeze lemon over the pan.",
 "lentil|Lentil confetti salad|12|V|fresh tangy|0.75 cup cooked lentils,0.5 cup cooked brown rice,0.5 cup tomatoes,0.25 onion,1 stalk celery,2 tbsp olives,1 tbsp olive oil,0.5 lemon|Drain the lentils. Finely dice the tomatoes, onion, celery and olives.|Whisk lemon juice and oil in a bowl. Let the onion sit in the dressing for 5 minutes to soften its bite.|Fold in chilled rice, lentils and the remaining vegetables. Toss until the grains look glossy.",
 "ricebowl|Southwestern lime rice|12|V|Mexican spicy|1 cup cooked brown rice,0.75 cup black beans,0.5 cup corn,0.25 cup salsa,0.5 lime,1 tsp olive oil|Drain the beans. Heat oil in a wide skillet over medium-high heat and brown the corn for 3 minutes.|Add cooked beans, rice and 2 tbsp water. Cover and steam until hot throughout, 165°F for leftovers.|Fluff with a fork. Add the lime zest and juice, then spoon the salsa down the center.",
 "tacos|Smoky egg & salsa tacos|12|Bv|spicy savory Mexican|2 eggs,2 corn tortillas,2 tbsp salsa,0.25 tsp smoked paprika,0.5 lime,1 tsp olive oil|Warm tortillas in a dry pan for 30 seconds per side and wrap in a towel.|Beat eggs with paprika. Add oil to the pan over medium-low heat and fold eggs slowly until fully set.|Divide between tortillas. Spoon on salsa and squeeze lime over the filling just before serving.",
 "toast|Chili lime avocado toast|7|BV|spicy fresh savory|0.5 avocado,2 slices sourdough,0.5 lime,0.25 tsp chili flakes,1 tsp olive oil|Toast the bread until the edges are deep gold and the center is crisp.|Mash avocado with lime juice and a pinch of salt, leaving some chunks.|Spread on warm toast. Rub chili flakes between your fingers over the top and finish with oil.",
 "yogurt|Berry crunch Greek yogurt|4|BvD|sweet creamy protein|1 cup Greek yogurt,0.5 cup berries,0.25 cup granola,1 tsp honey,0.25 tsp cinnamon|Crush half the berries against the bowl with a fork until juicy.|Stir cinnamon and honey into yogurt. Fold through the crushed berries once for a ripple.|Scatter the remaining berries and granola over the top just before eating.",
 "smooth|Frozen berry & banana bowl|6|BV|sweet fresh creamy|1 frozen banana,1 cup frozen berries,2 tbsp rolled oats,0.25 tsp cinnamon|Toast oats in a dry skillet over medium heat for 2 minutes, stirring until fragrant.|Blend sliced frozen banana, berries and 2 tbsp water. Stop to scrape the sides and pulse until thick.|Spoon into a chilled bowl. Finish with cinnamon and toasted oats.",
 "pancakes|Cinnamon banana pancakes|15|Bv|sweet cozy protein|1 banana,2 eggs,0.5 cup rolled oats,0.5 tsp cinnamon,0.5 cup berries,1 tsp olive oil|Blend oats into flour. Add banana, eggs and cinnamon, blend smooth and rest for 3 minutes.|Brush a nonstick skillet with oil over medium-low heat. Pour small rounds, about 2 tbsp each.|Cook 2–3 minutes until edges set. Flip and cook until the centers are fully cooked, about 2 minutes more. Top with berries.",
 "steak|Chipotle steak tacos|15||spicy smoky beef Mexican protein|4 oz cooked steak,3 corn tortillas,0.5 lime,0.25 onion,0.25 tsp chipotle powder,2 tbsp salsa|Mince onion and toss with half the lime juice. Set aside while you warm the tortillas in a dry skillet.|Slice steak thinly across the grain. Toss with chipotle, remaining lime and a splash of water in the pan. Reheat leftovers to 165°F.|Fill warm tortillas and top with the quick-pickled onion and salsa.",
 "pasta|Garlic pomodoro spaghetti|20|V|Italian savory cozy|3 oz spaghetti,1 cup tomatoes,1 tbsp olive oil,2 cloves garlic,6 leaves basil|Boil dry semolina spaghetti in salted water following the package time. Reserve a small cup of pasta water.|Meanwhile, soften sliced garlic in oil over low heat for 1 minute. Add chopped tomatoes and simmer 8 minutes, crushing with a spoon.|Toss drained pasta in the sauce for 1 minute, adding pasta water a spoonful at a time until silky. Tear basil over the top.",
 "curry|Golden coconut chickpeas|18|V|spicy creamy Indian cozy|1 cup chickpeas,0.5 cup coconut milk,2 tsp curry powder,1 clove garlic,0.5 cup tomatoes,0.5 lime|Heat a spoonful of coconut milk over medium heat. Stir in minced garlic and curry powder for 30 seconds.|Add drained cooked chickpeas, diced tomatoes and remaining coconut milk. Simmer uncovered for 12 minutes.|Crush a few chickpeas against the pan to thicken the sauce. Finish with lime juice off the heat.",
 "salmon|Lemon pepper salmon bowl|10||fresh savory fish protein|4 oz cooked salmon,1 cup cooked rice,0.5 lemon,0.25 tsp pepper,0.5 cucumber,1 tbsp olive oil|Whisk oil with lemon zest, juice and pepper until cloudy.|Slice cucumber thinly and toss with half the dressing. Flake cooked salmon and check for bones.|Layer fresh warm rice, cucumber and salmon. Spoon over the remaining dressing.",
 "wrap|Chili lemon chicken wrap|10|D|fresh spicy creamy Mediterranean protein|4 oz cooked chicken,1 flour tortilla,2 tbsp Greek yogurt,1 clove garlic,0.5 lemon,0.25 tsp chili flakes,0.5 cucumber|Stir grated garlic, chili flakes and lemon zest into yogurt. Add a squeeze of lemon.|Warm the tortilla for 20 seconds in a skillet. Spread with sauce, leaving an inch clear at the edges.|Layer sliced chicken and cucumber sticks across the lower third. Fold the sides in, roll tightly and toast seam down for 1 minute.",
 "noodles|Chili garlic rice noodles|15|V|spicy tangy Asian|3 oz rice noodles,2 cloves garlic,0.5 lime,0.5 tsp chili flakes,1 cup mixed vegetables,1 tbsp olive oil|Soak or cook noodles as directed on the package. Drain while still springy.|Stir-fry vegetables in oil over medium-high heat for 4 minutes. Add minced garlic and chili for the final 30 seconds.|Add noodles and 2 tbsp water. Toss until glossy and finish with lime juice.",
 "potato|Rosemary potato skillet|25|V|savory smoky cozy|2 potatoes,1 tsp rosemary,1 clove garlic,1 tbsp olive oil,0.5 tsp smoked paprika|Cut potatoes into half-inch cubes. Cover with water, bring to a boil and simmer until just fork tender, about 7 minutes.|Drain and let steam escape for 2 minutes. Heat oil in a wide skillet and arrange potatoes in one layer.|Brown for 8 minutes, turning only when crusted. Add chopped rosemary, minced garlic and paprika for the last minute.",
 "waffle|Strawberry yogurt waffles|10|BvD|sweet creamy|2 frozen waffles,0.5 cup strawberries,0.25 cup Greek yogurt,1 tsp honey,0.5 lemon|Slice the berries. Toss with honey and a little lemon zest and let stand for 5 minutes.|Toast waffles following the packet directions until hot and crisp. Set on a rack so the bottoms stay dry.|Spread yogurt across the waffles and spoon over the berries and their juices.",
 "french|Vanilla French toast|15|BvD|sweet cozy|2 slices sourdough,1 egg,0.25 cup milk,0.5 tsp vanilla,1 tsp butter,0.5 cup berries|Whisk egg, milk and vanilla in a shallow dish until no streaks remain. Dip each slice for 15 seconds per side.|Melt butter over medium-low heat. Cook the slices 3–4 minutes per side until golden and the centers reach 160°F.|Transfer to a plate. Warm berries in the same pan until juicy and spoon over the toast.",
 "omelet|Spinach feta omelet|12|BvD|savory protein Greek|3 eggs,1 cup spinach,2 tbsp feta,1 tsp olive oil,0.25 tsp pepper|Heat oil in a small nonstick pan. Wilt spinach over medium heat for 1 minute and move to a plate.|Beat eggs with pepper. Pour into the pan over medium-low heat and lift the edges to let uncooked egg run beneath.|When fully set, scatter spinach and crumbled feta over half. Fold and slide onto a warm plate.",
 "chia|Blueberry coconut chia|5|BV|sweet creamy|3 tbsp chia seeds,0.75 cup oat milk,0.5 cup blueberries,1 tbsp coconut flakes,1 tsp maple syrup|Whisk chia, oat milk and maple syrup in a jar. Wait 5 minutes and whisk again to prevent clumps.|Cover and refrigerate for at least 4 hours until spoonable. Stir in a little more oat milk if too thick.|Mash half the berries into the pudding and top with the rest and coconut flakes.",
 "bagel|Salmon & dill bagel|8|BD|fresh savory fish protein|1 bagel,3 oz cooked salmon,2 tbsp cream cheese,0.25 cucumber,1 tsp dill,0.5 lemon|Split and toast the bagel until the cut sides are golden.|Mix chopped dill, lemon zest and cream cheese. Slice cucumber into thin rounds and flake the salmon.|Spread both halves with the dill mixture, layer cucumber and salmon, and add a squeeze of lemon.",
 "porridge|Caramelized banana oats|14|BV|sweet cozy|0.5 cup rolled oats,1 cup oat milk,1 banana,1 tsp maple syrup,0.25 tsp cinnamon|Simmer oats with oat milk and cinnamon over medium-low heat, stirring for 6–8 minutes until creamy.|Halve the banana lengthwise. Place cut side down in a nonstick pan with maple syrup and cook over medium heat until amber, about 2 minutes.|Pour the oats into a bowl. Lift the banana onto the oats and scrape over the warm syrup.",
 "shak|Paprika shakshuka|25|Bv|spicy savory|2 eggs,1 cup crushed tomatoes,0.5 bell pepper,0.25 onion,1 tsp smoked paprika,1 tsp olive oil|Dice onion and pepper. Soften in a small skillet with oil over medium heat for 5–6 minutes.|Add paprika and tomatoes. Simmer uncovered for 8 minutes until a spoon leaves a trail.|Make a well for each egg. Crack them in, cover and cook on low until whites and yolks are firm, about 7–10 minutes.",
 "muesli|Apple berry muesli|8|BV|fresh sweet|0.5 cup rolled oats,0.5 cup oat milk,0.5 apple,0.5 cup berries,1 tbsp pumpkin seeds|Soak oats in oat milk for 5 minutes while you prepare the toppings.|Grate the apple with its skin on. Toast pumpkin seeds in a dry skillet over medium heat until they start popping.|Fold apple into the oats and top with berries and the toasted seeds.",
 "pesto|Basil pesto fusilli|18|D|Italian creamy|3 oz fusilli,2 tbsp basil pesto,0.5 cup cherry tomatoes,1 tbsp Parmesan,0.5 lemon|Boil fusilli in salted water until just tender, following the package timing. Reserve half a cup of cooking water before draining.|Halve the tomatoes. In a bowl, loosen pesto with 2 tbsp cooking water.|Toss hot pasta and tomatoes with the sauce off the heat. Finish with lemon zest and grated Parmesan.",
 "soup|Tomato basil soup|22|V|Italian cozy|1 cup crushed tomatoes,0.75 cup vegetable broth,0.25 onion,1 clove garlic,1 tbsp olive oil,6 leaves basil|Finely dice onion. Cook in oil over medium-low heat for 5 minutes until translucent. Stir in minced garlic for 30 seconds.|Pour in tomatoes and broth. Bring to a gentle simmer and cook uncovered for 12 minutes.|Turn off the heat. Add basil and use an immersion blender with its head submerged until smooth, or leave chunky.",
 "burrito|Chicken & black bean burrito|15||Mexican savory protein|1 flour tortilla,3 oz cooked chicken,0.5 cup black beans,0.5 cup cooked rice,2 tbsp salsa,0.5 lime|Heat drained cooked beans, shredded chicken, rice and salsa together in a skillet until the filling reaches 165°F.|Squeeze in lime. Warm the large tortilla in a dry pan until pliable, then spoon filling just below the middle.|Fold in the sides and roll away from you. Toast seam down for 1–2 minutes until sealed.",
 "tuna|Dill pickle tuna melt|15|D|fish savory protein|1 can tuna,1 tbsp mayonnaise,1 pickle,2 slices sourdough,1 slice cheddar,1 tsp butter|Drain a small can of tuna thoroughly. Flake with mayonnaise and finely chopped pickle.|Sandwich tuna and cheese between the bread slices. Butter the outer faces lightly.|Cook in a covered skillet over medium-low heat for 3–4 minutes per side until crisp with melted cheese.",
 "falafel|Falafel & cucumber plate|20|V|Mediterranean fresh|4 cooked vegan falafel,0.5 cucumber,0.5 cup tomatoes,2 tbsp tahini,0.5 lemon,1 tbsp parsley|Heat ready-made falafel according to package directions until crisp outside and hot inside.|Whisk tahini with lemon juice. Add cold water a teaspoon at a time until it pours easily.|Dice cucumber and tomatoes and toss with chopped parsley. Nestle falafel on top and drizzle with tahini.",
 "shrimp|Lime shrimp tacos|18||fresh spicy seafood protein|5 oz raw peeled shrimp,3 corn tortillas,1 cup cabbage,1 lime,0.5 tsp smoked paprika,1 tsp olive oil|Shred cabbage and toss with half the lime juice. Warm tortillas in a dry skillet and cover with a towel.|Pat thawed shrimp dry. Toss with paprika and oil, then sear over medium-high heat for about 2 minutes per side until pearly and opaque throughout.|Divide slaw and shrimp among tortillas. Finish with the remaining lime.",
 "burger|Crisp onion cheeseburger|20|D|beef savory protein|5 oz ground beef,1 burger bun,1 slice cheddar,0.25 onion,1 pickle,1 tsp mustard|Slice onion and pickle. Toast the bun cut side down in a hot skillet, then set aside.|Press beef into a thin patty. Cook over medium-high heat for about 3–5 minutes per side, checking the center reaches 160°F with a thermometer.|Lay cheese on top and cover briefly to melt. Spread mustard on the bun and stack the patty, onion and pickle.",
 "pizza|Tomato mozzarella flatbread|18|vD|Italian savory|1 flatbread,0.25 cup crushed tomatoes,2 oz mozzarella,6 leaves basil,1 tsp olive oil|Heat oven to 425°F. Pat sliced mozzarella dry. Place flatbread on a baking sheet.|Spread tomatoes thinly, leaving a bare rim. Scatter mozzarella with gaps so steam can escape.|Bake 8–12 minutes until the edges crisp and cheese bubbles. Add fresh basil and a drizzle of oil before cutting.",
 "greek|Greek village salad|12|vD|fresh tangy Mediterranean|1 cup tomatoes,0.5 cucumber,0.25 onion,2 tbsp olives,2 oz feta,1 tbsp olive oil,1 tsp red wine vinegar,0.5 tsp oregano|Cut tomatoes into wedges and cucumber into thick half moons. Slice onion paper thin.|Toss vegetables with olives, vinegar and oil. Let sit for 5 minutes so the tomato juices mingle with the dressing.|Set a slab of feta on top and sprinkle with oregano. Spoon the dressing from the bottom over the cheese.",
 "ramen|Ginger miso ramen|18|v|Asian cozy savory|3 oz ramen noodles,2 cups vegetable broth,1 tbsp miso,1 tsp ginger,1 cup spinach,1 egg|Boil the egg for 11 minutes until firm, cool under running water, peel and halve.|Meanwhile bring broth and grated ginger to a simmer. Add noodles and cook per package directions, adding spinach in the final minute.|Turn off heat. Dissolve miso in a ladle of broth and stir back in. Top with the egg halves.",
 "risotto|Browned mushroom risotto|35|D|Italian creamy|0.5 cup arborio rice,1 cup mushrooms,2 cups vegetable broth,0.25 onion,1 tbsp butter,2 tbsp Parmesan|Warm broth in a small pot. Brown sliced mushrooms in half the butter in a wide pan for 5 minutes. Remove mushrooms.|Soften minced onion in remaining butter. Stir in dry rice for 1 minute. Add warm broth half a cup at a time, stirring until nearly absorbed between additions.|After 18–22 minutes the rice should be creamy with a slight bite. Add hot water if needed. Fold in mushrooms and Parmesan off the heat.",
 "hummus|Lemon tahini hummus|10|V|Mediterranean creamy|1 cup chickpeas,2 tbsp tahini,0.5 lemon,1 clove garlic,1 tsp olive oil,0.5 cucumber|Drain and rinse cooked chickpeas. Blend tahini, lemon juice and garlic in a food processor for 30 seconds.|Add chickpeas and blend for 2 minutes, adding cold water a spoonful at a time until fluffy.|Swoop into a shallow bowl, drizzle with oil and serve with thick cucumber slices.",
 "chili|Smoky beef & bean chili|30||spicy beef cozy protein|4 oz ground beef,0.5 cup kidney beans,0.75 cup crushed tomatoes,0.25 onion,1 tsp chili powder,0.5 tsp cumin|Brown beef and diced onion in a saucepan over medium heat for 6–8 minutes, breaking up clumps. Cook beef to 160°F.|Stir in cumin and chili powder for 30 seconds. Add drained canned beans, tomatoes and a splash of water.|Simmer uncovered for 15 minutes, stirring occasionally. Mash a spoonful of beans against the pan to thicken.",
 "potato2|Sweet potato with lime beans|16|V|smoky Mexican|1 sweet potato,0.75 cup black beans,0.25 cup salsa,0.5 lime,0.25 tsp cumin|Scrub the potato and pierce several times. Microwave on a plate for 5–9 minutes, turning halfway, until tender. Rest for 2 minutes.|Warm cooked beans with salsa and cumin in a small pan, stirring until bubbling.|Split the potato carefully to release steam, fluff the center with a fork and spoon in beans. Finish with lime.",
 "tofu|Crispy sesame tofu|22|V|Asian savory protein|6 oz firm tofu,1 tbsp cornstarch,1 tbsp sesame oil,1 tbsp soy sauce,1 tsp maple syrup,1 tsp sesame seeds|Pat drained tofu dry, cut into inch cubes and toss lightly with cornstarch.|Heat oil in a wide nonstick pan over medium heat. Brown tofu in a single layer for 10–12 minutes, turning when each face is crisp.|Mix soy sauce, maple syrup and a spoonful of water. Lower heat, add sauce and toss for 30 seconds until coated. Sprinkle with sesame.",
 "meatball|Basil marinara meatballs|30||Italian beef savory protein|5 oz ground beef,1 tbsp breadcrumbs,1 clove garlic,1 cup crushed tomatoes,1 tsp olive oil,6 leaves basil|Mix beef gently with breadcrumbs and grated garlic. Roll into four even balls and wash hands after handling raw meat.|Brown in oil over medium heat for 5 minutes, turning to color each side. Add tomatoes and reduce to a simmer.|Cover for 12–15 minutes, turning halfway. Check the centers reach 160°F with a thermometer. Tear basil over the sauce."
].map(dish);

const words=r=>[r.name,r.flavor,...r.ingredients].join(' ').toLowerCase();
export function allowed(s){
 const p=[s.preferences,s.brief,s.craving].filter(Boolean).join(' ').toLowerCase();
 const avoid=(s.avoid||'').toLowerCase().split(/[,;\n]/).map(x=>x.trim()).filter(Boolean);
 for(const m of p.matchAll(/\b(?:no|without|avoid|hate|allergic to)\s+([a-z]+)/g))avoid.push(m[1]);
 if(/dairy.free|lactose|vegan|no dairy|dairy allergy/.test(p))avoid.push('yogurt','dairy');
 if(/soy.free/.test(p))avoid.push('soy','tofu');
 if(/egg.free/.test(p))avoid.push('egg');
 if(/gluten.free|no gluten|celiac|wheat/.test(p))avoid.push('sourdough','flour','spaghetti','oats','granola');
 if(/vegetarian|végétarien|vegan|végane|no meat/.test(p))avoid.push('meat');

 return dishes.filter(r=>{
  if(s.mealChoices?.[r.id]===false)return false;
  if(/vegan|végane/.test(p)&&!r.tags.includes('vegan'))return false;
  if(avoid.includes('meat')&&!r.tags.includes('vegetarian'))return false;
  const text=words(r)+' '+r.allergens.join(' ');
  return !avoid.some(x=>x==='milk'?r.allergens.includes('dairy')||text.includes('milk'):x==='fish'?/salmon|fish|tuna/.test(text):text.includes(x.replace(/s$/,'')))
 })
}
export const slots=['breakfast','lunch','dinner'];
const fits=(r,slot)=>(slot==='breakfast')===(r.type==='Breakfast');
export function menu(s,date,pool=allowed(s)){
 const day=Math.floor(Date.parse(date+'T00:00:00Z')/86400000),out={};
 for(const slot of slots){
  let choices=pool.filter(r=>fits(r,slot));
  const logged=s.days?.[date]?.foodLog?.[slot];
  if(logged?.id&&dishes.some(r=>r.id===logged.id)){out[slot]=dishes.find(r=>r.id===logged.id);continue}
  const id=s.picks?.[date+':'+slot];
  const pinned=choices.find(r=>r.id===id);
  if(s.trainingMeals){
   const ranked=rankTraining(choices,reference(s.nutrition));
   const best=ranked.filter(r=>macros(r)[1]>=25);
   choices=(best.length>=2?best:ranked).slice(0,slot==='breakfast'?4:7);
   if(slot==='dinner'&&choices.length>1)choices=choices.filter(r=>r!==out.lunch);
  }
  const index=slot==='breakfast'?day:day*2+(slot==='dinner'?1:0);
  const offset=((index%choices.length)+choices.length)%choices.length;
  out[slot]=pinned||choices[offset]
 }
 return out
}
export function swap(s,date,slot){
 if(s.days?.[date]?.foodLog?.[slot])return null;
 const pool=allowed(s),current=menu(s,date,pool),key=date+':'+slot,old=current[slot];
 const other=slot==='dinner'?current.lunch:current.dinner;
 const prompt=(s.craving||'').toLowerCase(),limit=prompt.match(/(\d+)\s*(?:m|min|minutes?)\b/);
 const candidates=pool.filter(r=>fits(r,slot)&&r!==old&&(!limit||(!r.rest&&r.time<=+limit[1])));
 if(!candidates.length)return null;
 const history=s.recent?.[key]||[],likes=s.likes||[],skip=s.skips||{};
 const profile=[s.preferences,s.brief,...(s.goals||[])].join(' ').toLowerCase();
 const prefs=profile.split(/[^a-z]+/).filter(x=>x.length>3);
 const protein=/strength|muscle|bulk|protein|bench/.test(profile);
 const score=r=>{
  const text=words(r),tokens=prompt.split(/[^a-z]+/).filter(x=>x.length>2);
  const match=Math.min(4,tokens.filter(x=>text.includes(x)).length);
  const affinity=likes.map(id=>dishes.find(x=>x.id===id)).filter(Boolean).reduce((n,x)=>n+x.ingredients.filter(i=>r.ingredients.includes(i)).length,0);
  const personal=Math.min(6,prefs.filter(x=>text.includes(x)).length*2)+(protein&&macros(r)[1]>=25?3:0);
  return personal+(s.trainingMeals?Math.min(40,macros(r)[1]):0)+(/high protein/i.test(prompt)?Math.min(50,macros(r)[1]):0)+match*30+(likes.includes(r.id)?8:0)+Math.min(5,affinity)-Math.min(12,3*(skip[r.id]||0))-(r===other?80:0)-(history.includes(r.id)?200-history.indexOf(r.id):0)-r.time*(/fast|quick/.test(prompt)?.7:.04)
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
