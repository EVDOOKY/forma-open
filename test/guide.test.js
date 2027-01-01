import test from 'node:test';
import assert from 'node:assert/strict';
import {route,opening,shift,stepsFor} from '../guide.js';
const date='2027-01-01';
const fresh=()=>({start:'07:00',end:'22:00',days:{},events:[],tasks:[],goals:[],split:{}});
test('starts immediately and protects fixed time and moved blocks',()=>{
 const s=fresh();assert.ok(route(s,date).rows.length>=5);
 s.events.push({id:'a',weekdays:[5],start:'08:00',end:'14:00',title:'Work'});
 s.days[date]={edits:{'meal:breakfast':{title:'Early',kind:'meal',start:'07:00',end:'07:30'},'routine:morning':{hidden:true}},checks:{'meal:breakfast':true}};
 const {rows,done}=route(s,date);assert.equal(done,1);assert.equal(rows.filter(x=>x.key==='meal:breakfast').length,1);
 assert.ok(!rows.some(x=>x.title==='morning'));
 assert.ok(rows.every((r,i)=>!i||rows[i-1].end<=r.start));
});
test('books across dates with room between blocks',()=>{
 const s=fresh();s.events.push({id:'a',date,start:s.start,end:s.end});
 const x=opening(s,date,'12:00');assert.equal(x.date,shift(date,1));
 assert.ok(route(s,x.date).rows.every(y=>y.end<=x.start||y.start>=x.end));
 assert.match(stepsFor('get a job')[0],/opening/);
});
test('a booked goal does not duplicate its suggested block',()=>{
 const s=fresh();s.goals=['get a job'];
 assert.ok(route(s,date).rows.some(x=>x.goal===s.goals[0]));
 s.events.push({date,id:'a',goal:s.goals[0],step:0,start:'13:00',end:'13:20',title:'Save an opening'});
 assert.equal(route(s,date).rows.filter(x=>x.goal===s.goals[0]).length,1);
});
