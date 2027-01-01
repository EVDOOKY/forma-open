// USDA SR Legacy, April 2018. Estimated grams per recipe unit, FDC ID, kcal, protein, carbohydrate, fat per 100 g.
const table={
"rolled oats":[81.0, 173904, 379.0, 13.15, 67.7, 6.52],
"milk":[244.0, 171267, 50.0, 3.3, 4.8, 1.98],
"plain yogurt":[245.0, 171284, 61.0, 3.47, 4.66, 3.25],
"apple":[182.0, 171688, 52.0, 0.26, 13.81, 0.17],
"berries":[148.0, 171711, 57.0, 0.74, 14.49, 0.33],
"cinnamon":[2.6, 171320, 247.0, 3.99, 80.59, 1.24],
"cooked chicken":[28.35, 171477, 165.0, 31.02, 0.0, 3.57],
"cooked rice":[158.0, 168878, 130.0, 2.69, 28.17, 0.28],
"peas":[160.0, 170102, 84.0, 5.36, 15.63, 0.22],
"carrot":[61.0, 170393, 41.0, 0.93, 9.58, 0.24],
"garlic":[3.0, 169230, 149.0, 6.36, 33.06, 0.5],
"olive oil":[4.5, 171413, 884.0, 0.0, 0.0, 100.0],
"smoked paprika":[2.3, 171329, 282.0, 14.14, 53.99, 12.89],
"lemon":[58.0, 167746, 29.0, 1.1, 9.32, 0.3],
"cooked lentils":[198.0, 175254, 114.0, 9.02, 19.54, 0.38],
"cooked brown rice":[195.0, 169704, 123.0, 2.74, 25.58, 0.97],
"tomatoes":[180.0, 170457, 18.0, 0.88, 3.89, 0.2],
"onion":[110.0, 170000, 40.0, 1.1, 9.34, 0.1],
"celery":[40.0, 169988, 14.0, 0.69, 2.97, 0.17],
"olives":[8.0, 169094, 116.0, 0.84, 6.04, 10.9],
"black beans":[172.0, 175237, 132.0, 8.86, 23.71, 0.54],
"corn":[164.0, 168525, 96.0, 3.41, 20.98, 1.5],
"salsa":[260.0, 174524, 29.0, 1.52, 6.64, 0.17],
"lime":[67.0, 168155, 30.0, 0.7, 10.54, 0.2],
"eggs":[50.0, 171287, 143.0, 12.56, 0.72, 9.51],
"corn tortillas":[26.0, 175036, 218.0, 5.7, 44.64, 2.85],
"avocado":[150.0, 171705, 160.0, 2.0, 8.53, 14.66],
"sourdough":[45.0, 172675, 272.0, 10.75, 51.88, 2.42],
"chili flakes":[1.8, 170932, 318.0, 12.01, 56.63, 17.27],
"Greek yogurt":[245.0, 170894, 59.0, 10.19, 3.6, 0.39],
"granola":[110.0, 171646, 489.0, 13.67, 53.88, 24.31],
"honey":[7.0, 169640, 304.0, 0.3, 82.4, 0.0],
"frozen banana":[118.0, 173944, 89.0, 1.09, 22.84, 0.33],
"frozen berries":[155.0, 173950, 51.0, 0.42, 12.17, 0.64],
"banana":[118.0, 173944, 89.0, 1.09, 22.84, 0.33],
"cooked steak":[28.35, 173050, 165.0, 30.78, 0.0, 4.68],
"chipotle powder":[2.7, 171319, 282.0, 13.46, 49.7, 14.28],
"spaghetti":[28.35, 169736, 371.0, 13.04, 74.67, 1.51],
"basil":[0.5, 172232, 23.0, 3.15, 2.65, 0.64],
"chickpeas":[164.0, 173799, 164.0, 8.86, 27.42, 2.59],
"coconut milk":[226.0, 170173, 197.0, 2.02, 2.81, 21.33],
"curry powder":[2.0, 170924, 325.0, 14.29, 55.83, 14.01],
"cooked salmon":[28.35, 175168, 206.0, 22.1, 0.0, 12.35],
"pepper":[2.3, 170931, 251.0, 10.39, 63.95, 3.26],
"cucumber":[300.0, 168409, 15.0, 0.65, 3.63, 0.11],
"flour tortilla":[65.0, 167535, 297.0, 8.01, 49.27, 7.58],
"rice noodles":[28.35, 169742, 364.0, 5.95, 80.18, 0.56],
"mixed vegetables":[160.0, 170142, 60.0, 2.86, 13.09, 0.15],
"potatoes":[173.0, 170026, 77.0, 2.05, 17.49, 0.09],
"rosemary":[1.2, 171333, 331.0, 4.88, 64.06, 15.22],
"frozen waffles":[35.0, 175038, 285.0, 6.47, 42.98, 9.7],
"strawberries":[152.0, 167762, 32.0, 0.67, 7.68, 0.3],
"egg":[50.0, 171287, 143.0, 12.56, 0.72, 9.51],
"vanilla":[4.2, 173471, 288.0, 0.06, 12.65, 0.06],
"butter":[4.7, 173410, 717.0, 0.85, 0.06, 81.11],
"spinach":[30.0, 168462, 23.0, 2.86, 3.63, 0.39],
"feta":[9.4, 173420, 265.0, 14.21, 3.88, 21.49],
"chia seeds":[12.0, 170554, 486.0, 16.54, 42.12, 30.74],
"blueberries":[148.0, 171711, 57.0, 0.74, 14.49, 0.33],
"coconut flakes":[5.0, 170170, 660.0, 6.88, 23.65, 64.53],
"maple syrup":[6.7, 169661, 260.0, 0.04, 67.04, 0.06],
"bagel":[100.0, 174899, 264.0, 10.56, 52.38, 1.32],
"cream cheese":[14.5, 173418, 350.0, 6.15, 5.52, 34.44],
"dill":[1.0, 172233, 43.0, 3.46, 7.02, 1.12],
"crushed tomatoes":[242.0, 170501, 32.0, 1.64, 7.29, 0.28],
"bell pepper":[119.0, 170108, 26.0, 0.99, 6.03, 0.3],
"pumpkin seeds":[8.0, 170556, 559.0, 30.23, 10.71, 49.05],
"fusilli":[28.35, 169736, 371.0, 13.04, 74.67, 1.51],
"basil pesto":[16.0, 171579, 418.0, 9.83, 10.09, 37.6],
"cherry tomatoes":[149.0, 170457, 18.0, 0.88, 3.89, 0.2],
"Parmesan":[5.0, 171247, 420.0, 28.42, 13.91, 27.84],
"vegetable broth":[240.0, 171583, 5.0, 0.24, 0.93, 0.07],
"tuna":[113.0, 173709, 86.0, 19.44, 0.0, 0.96],
"mayonnaise":[14.0, 171009, 680.0, 0.96, 0.57, 74.85],
"pickle":[35.0, 168558, 12.0, 0.5, 2.41, 0.3],
"cheddar":[28.0, 170899, 410.0, 24.25, 2.13, 33.82],
"cooked vegan falafel":[25.0, 172455, 333.0, 13.31, 31.84, 17.8],
"tahini":[15.0, 168604, 592.0, 17.4, 21.5, 53.01],
"parsley":[4.0, 170416, 36.0, 2.97, 6.33, 0.79],
"raw peeled shrimp":[28.35, 174210, 71.0, 13.61, 0.91, 1.01],
"cabbage":[89.0, 169975, 25.0, 1.28, 5.8, 0.1],
"ground beef":[28.35, 174030, 176.0, 20.0, 0.0, 10.0],
"burger bun":[57.0, 172796, 279.0, 9.77, 50.12, 3.91],
"mustard":[5.0, 172234, 60.0, 3.74, 5.83, 3.34],
"flatbread":[90.0, 174915, 275.0, 9.1, 55.7, 1.2],
"mozzarella":[28.35, 170845, 299.0, 22.17, 2.4, 22.14],
"red wine vinegar":[5.0, 172240, 19.0, 0.04, 0.27, 0.0],
"oregano":[1.0, 171328, 265.0, 9.0, 68.92, 4.28],
"ramen noodles":[28.35, 171177, 440.0, 10.17, 60.26, 17.59],
"miso":[17.0, 172442, 198.0, 12.79, 25.37, 6.01],
"ginger":[2.0, 169231, 80.0, 1.82, 17.77, 0.75],
"arborio rice":[185.0, 168931, 358.0, 6.5, 79.15, 0.52],
"mushrooms":[70.0, 169251, 22.0, 3.09, 3.26, 0.34],
"kidney beans":[177.0, 175242, 127.0, 8.67, 22.8, 0.5],
"chili powder":[2.7, 171319, 282.0, 13.46, 49.7, 14.28],
"cumin":[2.1, 170923, 375.0, 17.81, 44.24, 22.27],
"sweet potato":[150.0, 168482, 86.0, 1.57, 20.12, 0.05],
"firm tofu":[28.35, 172475, 144.0, 17.27, 2.78, 8.72],
"cornstarch":[8.0, 169698, 381.0, 0.26, 91.27, 0.05],
"sesame oil":[13.6, 171016, 884.0, 0.0, 0.0, 100.0],
"soy sauce":[16.0, 174277, 53.0, 8.14, 4.93, 0.57],
"sesame seeds":[3.0, 170150, 573.0, 17.73, 23.45, 49.67],
"breadcrumbs":[7.0, 174928, 395.0, 13.35, 71.98, 5.3],
};
// Oatly Original US carton per 240 ml. SR Legacy does not include oat milk.
export const oatLabel='https://www.oatly.com/en-us/products/oatmilk/oatmilk-32-oz';
export function measureData({name,unit,amount}){
 if(name==='oat milk')return {grams:240*amount,url:oatLabel,values:[120,3,16,5].map(n=>n*amount)};
 const [g,id,...values]=table[name];
 const grams=amount*(unit==='oz'?28.3495:unit==='tbsp'&&['rolled oats','salsa','Greek yogurt'].includes(name)?g/16:unit==='tbsp'&&['olive oil','butter'].includes(name)?g*3:g);
 return {grams,url:'https://fdc.nal.usda.gov/food-details/'+id+'/nutrients',values:values.map(n=>n*grams/100)}
}
export const sum=rows=>rows.reduce((a,row)=>a.map((n,i)=>n+row[i]),[0,0,0,0]);
const cache=new WeakMap();
export function macros(dish,servings=1){
 if(!cache.has(dish))cache.set(dish,sum(dish.measures.map(m=>measureData(m).values)));
 return cache.get(dish).map(n=>n*servings)
}
// Health Canada DRI adult EER. Coefficients by sex and activity, ages 19+.
const eer={
 male:[[753.07,10.83,6.50,14.10],[581.47,10.83,8.30,14.94],[1004.82,10.83,6.52,15.91],[-517.88,10.83,15.61,19.11]],
 female:[[584.90,7.01,5.72,11.71],[575.77,7.01,6.60,12.14],[710.25,7.01,6.54,12.34],[511.83,7.01,9.07,12.56]]
};
export function reference(p={}){
 const {age,weight,height,units,sex,activity}=p;
 const kg=weight*(units==='us'?.45359237:1),cm=height*(units==='us'?2.54:1);
 if(!Number.isInteger(age)||age<19||age>110||!['us','metric'].includes(units)||!['male','female'].includes(sex)||!Number.isInteger(activity)||activity<0||activity>3||!(kg>=30&&kg<=350&&cm>=100&&cm<=250))return null;
 const [a,b,c,d]=eer[sex][activity],energy=a-b*age+c*cm+d*kg;
 if(energy<=0)return null;
 return {energy,low:1.6*kg,high:2.2*kg,mealLow:.4*kg,mealHigh:.55*kg}
}
export function rankTraining(pool,ref){
 const score=r=>{
  const [kcal,protein]=macros(r);
  if(!ref)return protein;
  const distance=Math.max(0,ref.mealLow-protein,protein-ref.mealHigh);
  return -distance-Math.abs(kcal/ref.energy-.25)*30
 };
 return [...pool].sort((a,b)=>score(b)-score(a))
}
export function logMeal(day,slot,dish,count){
 const log=day.foodLog??={};
 if(!dish){delete log[slot];return}
 log[slot]={id:dish.id,name:dish.name,count,values:macros(dish,count)}
}
export function totals(day,plan,counts,date){
 const planned=sum(Object.entries(plan).filter(([,r])=>r).map(([slot,r])=>macros(r,counts?.[date+':'+slot]||1)));
 const eaten=sum(Object.values(day.foodLog||{}).map(x=>x.values));
 return {planned,eaten}
}
