import assert from 'node:assert/strict';
class Element{constructor(id){Object.assign(this,{id,value:'',innerHTML:'',textContent:'',handlers:{},dataset:{}})}addEventListener(k,v){this.handlers[k]=v}showModal(){throw Error('forced modal')}close(){}click(){this.onclick?.()}setCustomValidity(){}reportValidity(){return true}querySelectorAll(){return []}}
const nodes={},get=id=>nodes[id]??=new Element(id);
globalThis.document={getElementById:get,documentElement:{dataset:{}},body:{dataset:{}},querySelector(){return null}};
globalThis.location={origin:'https://localhost'};globalThis.window={};let saved;
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem(){},setItem(k,v){saved=JSON.parse(v)}}});
await import('../app.js');
const screen=get('screen'),click=(id,dataset={})=>screen.handlers.click({target:{closest(){return {id,dataset}}}});
assert.match(screen.innerHTML,/Timeline/);
get('idea').value='I want to learn guitar.';
await click('suggest');assert.match(screen.innerHTML,/guitar/);await click('acceptIdea');assert.equal(saved.events.length,0);
await click('',{book:'0'});assert.equal(saved.events.length,1);
await click('',{tick:'fixed:'+saved.events[0].id});assert.ok(saved.milestones['0-0']);
for(const view of ['today','goals','week','tasks','training','meals','settings']){get('nav').handlers.click({target:{dataset:{view}}});assert.ok(screen.innerHTML.length>0)}
const nav=view=>get('nav').handlers.click({target:{dataset:{view}}});
nav('week');get('idea').value='I work Fridays 9am–2pm.';await click('suggest');await click('acceptIdea');
await click('',{pick:'2027-01-01'});assert.match(screen.innerHTML,/Commitments/);assert.match(screen.innerHTML,/Timeline/);assert.match(screen.innerHTML,/Toggle Work/);
await click('',{tick:'fixed:'+saved.events.at(-1).id});assert.ok(saved.days['2027-01-01'].checks['fixed:'+saved.events.at(-1).id]);
nav('meals');assert.equal(screen.innerHTML.match(/class="dishCover"/g).length,4);assert.equal(screen.innerHTML.match(/class="menuThumb"/g).length,21);
assert.equal(screen.innerHTML.match(/class="ingredient"/g).length,23);
const original=JSON.stringify(saved.events);
get('setup').showModal=()=>{};get('lookTab').setAttribute=get('planTab').setAttribute=()=>{};
get('setupButton').click();assert.equal(get('onboarding').hidden,true);
for(const dataset of [{surface:'linen'},{theme:'iris'}]) get('lookOptions').handlers.click({target:{closest(){return {dataset}}}});
assert.equal(saved.theme,'iris');assert.equal(saved.surface,'linen');assert.equal(document.documentElement.dataset.surface,'linen');
assert.equal(JSON.stringify(saved.events),original);
get('planTab').click();assert.equal(get('onboarding').hidden,false);
