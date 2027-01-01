import test from 'node:test';
import assert from 'node:assert/strict';
import {menu,swap,allowed,dishes} from '../meals.js';
const date='2027-01-01';
test('a targeted swap keeps every other slot intact',()=>{
 const s={craving:'spicy chicken under 20 min'},before=menu(s,date),tomorrow=menu(s,'2027-01-02');
 const r=swap(s,date,'lunch');assert.equal(r.id,'wrap');
 assert.equal(menu(s,date).breakfast,before.breakfast);
 assert.equal(menu(s,date).dinner,before.dinner);
 assert.deepEqual(menu(s,'2027-01-02'),tomorrow);
 assert.equal(menu(JSON.parse(JSON.stringify(s)),date).lunch,r);
});
test('rerolls exhaust new options first and honor exclusions',()=>{
 const s={avoid:'eggs, dairy',preferences:'vegan',mealChoices:{toast:false}};
 assert.ok(allowed(s).every(r=>r.tags.includes('vegan')&&r.id!=='toast'));
 assert.equal(swap(s,date,'breakfast'),null);
 const t={},ids=new Set([menu(t,date).breakfast.id]);
 for(let n=0;n<5;n++)ids.add(swap(t,date,'breakfast').id);
 assert.equal(ids.size,6);
 assert.equal(dishes.length,16)
});
test('favorites influence the next pick and time limits are respected',()=>{
 assert.equal(swap({likes:['pancakes']},date,'breakfast').id,'pancakes');
 assert.equal(swap({craving:'under 3 minutes'},date,'dinner'),null)
})
