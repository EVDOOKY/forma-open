// Monday first. A different rotation runs on alternate weeks.
const menus={
 upper:['berrytoast shawarma miso','pancakes chicken crispytofu','shak chipotle rose','bagel hotcrunch steak','yogurt burrito steakfries','brulee shrimp greenmelt','steakegg birriawrap salmon'],
 lower:['brulee chicken rose','berrytoast hotcrunch steakfries','bagel burrito miso','pancakes shawarma crispytofu','steakegg chipotle miso','yogurt birriawrap greenmelt','waffle burrito salmon'],
 recovery:['yogurt wrap salmon','steakegg tuna chili','bagel shrimp steak','yogurt greenmelt salmon','shak steak chipotle','pancakes falafel burger','omelet burrito miso']
};
export function dayType(s,date){
 const wd=new Date(date+'T12:00:00').getDay(),label=s.days?.[date]?.gymTitle||s.split?.[wd]||'Recovery';
 if(/rest|recover|off|walk|cardio|yoga|run|mobility|cycling|swim/i.test(label))return 'recovery';
 return /legs|lower|full body/i.test(label)?'lower':'upper';
}
export function pairing(s,date){
 const day=Math.floor(Date.parse(date+'T00:00:00Z')/86400000);
 const index=((day+3)%7+7)%7,week=Math.floor((day+3)/7);
 const used=new Set();
 let result;
 for(let i=0;i<=index;i++){
  const k=new Date((day-index+i)*86400000).toISOString().slice(0,10);
  const choices=menus[dayType(s,k)],offset=(i+(week%2===0?0:3))%7;
  const ranked=choices.slice(offset).concat(choices.slice(0,offset)).map(row=>row.split(' '));
  result=ranked[0].map((_,slot)=>{
   const candidates=ranked.map(r=>r[slot]);
   const pick=candidates.find(id=>!used.has(id))||candidates[0];
   used.add(pick);return pick;
  });
 }
 return result;
}
export function cardioAt(split,wd,mode){
 if(!['walk','bike'].includes(mode))return '';
 const rest=[1,2,3,4,5,6,0].filter(i=>!split[i]||/rest|off|recover/i.test(split[i]));
 if(rest.length===7||![rest[0],rest[Math.floor(rest.length/2)]].includes(wd))return '';
 return mode==='bike'?'Easy cycling':'Brisk walk';
}
