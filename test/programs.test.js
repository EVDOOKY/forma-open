import assert from 'node:assert/strict';
import {plans,session,preview,recommendation} from '../training.js';
import {menu,swap,allowed} from '../meals.js';
import {shift,route} from '../guide.js';
const base='2027-01-04';
for(const [name,p] of Object.entries(plans)){
 const s={pairMeals:true,cardio:'bike',gear:'G',growth:true,goals:[],tasks:[],events:[],days:{},start:'07:00',end:'22:00',split:Object.fromEntries(p.map((x,i)=>[(i+1)%7,x||'Recovery']))};
 let cardio=0;
 for(let i=0;i<7;i++){
  const date=shift(base,i),{rows}=route(s,date),l=session(s,date).list;
  const m=menu(s,date);
  assert(m.breakfast&&m.lunch&&m.dinner&&m.lunch!==m.dinner);
  assert.equal(rows.some(x=>x.kind==='training'),!!l.length);
  if(rows.some(x=>x.kind==='cardio')){assert(!l.length);cardio++}
  const next=swap(s,date,'lunch');assert.equal(menu(s,date).lunch.id,next.id);
  const veg={...s,preferences:'vegan'};
  assert(Object.values(menu(veg,date)).every(x=>allowed(veg).includes(x)));
  assert(!route({...s,cardio:'off'},date).rows.some(x=>x.kind==='cardio'));
 }
 assert.equal(cardio,2);
 assert(preview(name,'G','bike').includes('Easy cycling'));
 if(name===recommendation({...s,brief:'I train 5 days a week'})){
 assert.equal(session(s,base).list[0].range,'5–8');
 assert.equal(session(s,shift(base,4)).list[0].range,'8–10');
 }
}
