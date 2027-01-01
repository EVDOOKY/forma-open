import test from 'node:test';
import assert from 'node:assert/strict';
import {menu,swap,allowed,dishes} from '../meals.js';
const date='2027-01-01';
test('a targeted swap keeps every other slot intact',()=>{
 const s={craving:'spicy chicken under 20 min'},before=menu(s,date),tomorrow=menu(s,'2027-01-02');
 const r=swap(s,date,'lunch');assert.equal(r.id,'hotcrunch');
 assert.equal(menu(s,date).breakfast,before.breakfast);
 assert.equal(menu(s,date).dinner,before.dinner);
 assert.deepEqual(menu(s,'2027-01-02'),tomorrow);
 assert.equal(menu(JSON.parse(JSON.stringify(s)),date).lunch,r);
});
test('rerolls exhaust new options first and honor exclusions',()=>{
 const s={avoid:'eggs, dairy',preferences:'vegan',mealChoices:{toast:false}};
 assert.ok(allowed(s).every(r=>r.tags.includes('vegan')&&r.id!=='toast'));
 assert.ok(swap(s,date,'breakfast').tags.includes('vegan'));
 assert.equal(swap({...s,mealChoices:Object.fromEntries(dishes.map(x=>[x.id,false]))},date,'breakfast'),null);
 const t={},ids=new Set([menu(t,date).breakfast.id]);
 for(let n=0;n<5;n++)ids.add(swap(t,date,'breakfast').id);
 assert.equal(ids.size,6);
 assert.equal(dishes.length,52)
});
test('favorites influence the next pick and time limits are respected',()=>{
 assert.equal(swap({likes:['pancakes']},date,'breakfast').id,'pancakes');
 assert.equal(swap({craving:'under 3 minutes'},date,'dinner'),null)
})
import {quantity} from '../meals.js';
import {existsSync} from 'node:fs';
test('the entire cookbook is measured, photographed and has ordered instructions',()=>{
 assert.equal(new Set(dishes.map(r=>r.id)).size,dishes.length);
 for(const r of dishes){
  assert.ok(existsSync(new URL('../images/'+r.image+'.webp',import.meta.url)),r.name);
  assert.ok(r.steps.length>=3&&r.steps.every(x=>x.length>20),r.name);
  for(const m of r.measures){
   assert.ok(m.name&&m.amount>0,r.name);
   for(let i=1;i<=6;i++)assert.doesNotMatch(quantity(m,i),/NaN|undefined/);
  }
 }
});
test('weekly rotation, quick swaps and food restrictions',()=>{
 const week=Array.from({length:7},(_,i)=>menu({},'2027-01-0'+(i+1)));
 assert.equal(new Set(week.flatMap(p=>Object.values(p))).size,21);
 assert.ok(allowed({preferences:'vegan'}).every(r=>r.tags.includes('vegan')));
 assert.ok(allowed({preferences:'no dairy, no soy'}).every(r=>!r.allergens.some(a=>['dairy','soy'].includes(a))));
 assert.ok(!swap({craving:'under 10 min'},date,'breakfast').rest)
})

