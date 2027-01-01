import test from 'node:test';
import assert from 'node:assert/strict';
import {dishes,menu,swap} from '../meals.js';
import {reference,totals,macros,logMeal,measureData} from '../nutrition.js';
const date='2027-01-01';
test('all ingredients accounted for and all serving sizes scale',()=>{
 for(const r of dishes){
  for(const m of r.measures){
   const x=measureData(m);
   assert.ok(x.grams>0&&x.url.startsWith('https://')&&x.values.every(n=>Number.isFinite(n)&&n>=0))
  }
  const values=macros(r);
  assert.ok(values[0]>100&&values[1]>0);
  assert.deepEqual(macros(r,3),values.map(x=>x*3))
 }
 const yogurt=unit=>measureData({name:'Greek yogurt',unit,amount:1}).grams;
 assert.equal(yogurt('cup'),16*yogurt('tbsp'));
 assert.equal(Math.round(macros(dishes.find(x=>x.id==='chicken'))[1]),45);
 assert.equal(dishes.find(x=>x.id==='ramen').measures[1].amount,2)
});
test('adult equations and unit conversions, no youth presets',()=>{
 const p={age:30,sex:'female',weight:60,height:165,activity:1,units:'metric'};
 assert.equal(reference(p).energy,2182.87);
 assert.equal(reference(p).low,96);
 assert.equal(reference({...p,age:18}),null);
 assert.equal(reference({...p,activity:null}),null);
 assert.equal(reference({...p,units:'us',weight:60/.45359237,height:165/2.54}).energy,reference(p).energy)
});
test('log locks a meal, snapshots portions and counts extras once',()=>{
 const s={days:{[date]:{}},trainingMeals:true},d=s.days[date],p=menu(s,date);
 assert.ok(Object.values(p).every(r=>macros(r)[1]>=25));
 logMeal(d,'lunch',p.lunch,.5);logMeal(d,'lunch',p.lunch,.5);
 assert.equal(swap(s,date,'lunch'),null);
 assert.deepEqual(totals(d,p,{},date).eaten,macros(p.lunch,.5));
 s.trainingMeals=false;
 assert.equal(menu(s,date).lunch.id,p.lunch.id);
 logMeal(d,'extra',p.dinner,1);logMeal(d,'lunch',null);
 assert.deepEqual(totals(d,p,{},date).eaten,macros(p.dinner))
})
