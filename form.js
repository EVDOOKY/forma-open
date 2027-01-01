// Side elevation unless marked front. Points: head, shoulder, hip, knee, ankle, elbow, grip.
const stand='61 24 59 39 58 76 59 103 59 130',seat='46 29 45 44 45 83 75 83 75 114',supine='32 79 47 80 86 80 110 86 109 119',bent='86 47 75 57 43 76 56 102 54 130';
const poses={};
function pair(ids,a,b,rig='',note=''){
 for(const id of ids.split(' '))poses[id]={a,b,rig,note}
}
pair('bench barbell',supine+' 48 56 48 33',supine+' 62 89 62 66','bench','Lower toward the lower half of your chest. Press back toward the shoulder line.')
pair('floorpress','32 115 47 116 86 116 108 95 122 124 48 92 48 69','32 115 47 116 86 116 108 95 122 124 64 123 64 100','ground')
pair('chestpress',seat+' 30 62 51 54',seat+' 69 48 92 50','seatlever')
pair('pushup','100 39 88 50 60 77 40 99 21 122 89 73 90 96','110 76 96 80 59 98 35 110 12 122 74 82 90 96','box')
pair('floor','106 74 92 82 55 98 29 110 6 122 92 105 92 128','116 112 100 114 60 118 32 120 5 122 79 104 92 128','ground')
pair('row bent',bent+' 76 81 76 103',bent+' 53 49 56 72','', 'Keep the ribs fixed. Drive the elbow behind you, then reach down slowly.')
pair('cable','45 52 43 67 43 106 76 99 108 108 67 72 90 77','45 52 43 67 43 106 76 99 108 108 23 79 45 84','lowrow')
pair('pad',seat+' 68 48 91 52',seat+' 25 58 48 60','pad')
pair('self',seat+' 68 48 91 52',seat+' 25 58 48 60','seat','The other hand resists the moving wrist.')
pair('towel','45 52 43 67 43 106 76 99 108 108 36 89 58 88','45 52 43 67 43 106 76 99 108 108 36 89 58 88','towel','Hold tension without leaning back.')
pair('pulldown neutral','51 63 50 78 50 116 79 116 79 140 54 55 58 32','51 63 50 78 50 116 79 116 79 140 47 101 65 86','high')
pair('chin','66 62 65 77 63 112 65 135 41 140 65 54 65 31','67 20 61 36 59 72 63 98 43 118 51 57 65 31','assist')
pair('press shoulder','49 59 48 74 48 112 78 112 78 139 64 90 64 67','49 59 48 74 48 112 78 112 78 139 49 51 50 28','highseat')
pair('standing','60 53 59 67 59 100 59 122 59 144 76 82 76 59','60 53 59 67 59 100 59 122 59 144 60 44 60 21')
pair('lateral latcable','66 26 76 42 73 81 76 105 76 131 82 65 83 88','66 26 76 42 73 81 76 105 76 131 99 42 121 46','front')
pair('seatedraise','66 26 76 42 73 81 76 95 76 121 82 65 83 88','66 26 76 42 73 81 76 95 76 121 99 42 121 46','frontseat')
pair('fly reverse','66 38 76 55 73 88 79 108 79 131 83 77 85 99','66 38 76 55 73 88 79 108 79 131 99 55 121 58','front','Overhead arm path. For dumbbells, hinge first and hold that torso angle. For the machine, sit facing the pad.')
pair('bandrow proneT','103 110 88 111 48 111 26 112 5 114 76 119 96 122','103 110 88 111 48 111 26 112 5 114 76 104 96 100','prone','Start shows the arm shape from above. End shows the small lift from the side.')
pair('curl hammer cablecurl',stand+' 61 62 66 85',stand+' 61 62 74 43')
pair('bar rope',stand+' 63 62 84 52',stand+' 63 62 67 85','down')
pair('kick',bent+' 53 64 54 87',bent+' 53 64 31 71')
pair('lying',supine+' 42 57 39 34',supine+' 42 57 20 64','bench')
pair('squat bodySquat chair hack',stand+' 71 58 70 36','63 54 55 67 34 99 66 104 57 131 68 86 68 63')
pair('legpress','23 65 32 78 57 104 59 71 89 77 23 98 45 105','23 65 32 78 57 104 78 78 101 55 23 98 45 105','sled')
pair('hinge stagger',stand+' 61 62 66 85',bent+' 75 80 73 103')
pair('good wall',stand+' 71 58 64 43',bent+' 89 74 72 62')
pair('pullthrough',stand+' 59 62 54 84',bent+' 56 71 35 83','low')
pair('lunge split dsplit','70 23 69 39 68 76 84 101 93 130 70 62 70 85','70 49 67 64 60 101 92 101 93 130 67 87 68 110','split')
pair('bridge pausebridge','20 117 35 118 75 118 98 96 116 122 58 121 81 122','20 117 35 118 65 92 97 93 114 122 58 121 81 122','ground')
pair('thrust','18 84 32 88 52 120 82 110 106 131 36 110 55 118','18 84 32 88 70 90 101 93 104 127 49 104 70 91','thrust')
pair('seatedcurl',seat+' 36 66 51 83',seat+' 36 66 51 83','curlseat')
pair('pronecurl','22 83 37 84 76 84 102 85 129 88 25 102 42 112','22 83 37 84 76 84 102 85 101 57 25 102 42 112','pronecurl')
pair('calf onecalf machinecalf',stand+' 70 59 92 57','61 17 59 32 58 69 59 96 59 123 73 51 92 57','calf')
pair('plank','113 90 98 98 58 108 31 115 7 122 98 121 121 121','113 90 98 98 58 108 31 115 7 122 98 121 121 121','ground','Maintain one line from shoulder to heel while breathing.')
pair('deadbug','48 115 63 116 99 116 99 87 128 87 63 93 63 70','48 115 63 116 99 116 111 91 137 107 41 110 19 104','ground','Extend the opposite arm and leg together. Reset before switching sides.')
const line=(a,b,w,c)=>'<path d="M'+a+' L'+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
const dot=(p,r,c)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="'+c+'"/>';
const gray='#566675',light='#c6d5dd',gold='#ffbd65',green='#6ce2b5';
function frame(x,pos,end){
 const id=x.id,rig=poses[id].rig,v=pos.split(' ').map(Number);
 const [h,s,p,k,a,e,w]=Array.from({length:7},(_,i)=>v.slice(i*2,i*2+2));
 if(id==='seatedcurl'&&!end)a.splice(0,2,106,84);
 const bar=(u,v,t=5)=>line(u,v,t,gray);
 let bg=bar([5,146],[136,146],1),fg='';
 if(rig==='bench'||rig==='pronecurl')bg+=bar([16,91],[96,91],8)+bar([24,96],[24,123])+bar([84,96],[84,123])+bar([10,124],[125,124],2);
 if(['ground','prone','box'].includes(rig))bg+=bar([2,130],[137,130],2);
 if(rig==='box')bg+=bar([78,100],[111,100],7)+bar([89,100],[89,129]);
 if(['seat','seatlever','highseat','curlseat','pad','high','frontseat'].includes(rig))bg+=bar([p[0]-12,p[1]+8],[p[0]+22,p[1]+8],7)+bar([p[0],p[1]+9],[p[0],144]);
 if(id==='reverse')bg+=bar([47,98],[85,98],7)+bar([66,98],[66,138]);
 if(rig==='pad')bg+=bar([56,43],[56,76],8);
 if(id==='chair')bg+=bar([10,108],[48,108],7)+bar([20,108],[20,136]);
 if(id==='wall')bg+=bar([34,35],[34,135]);
 if(rig==='split'||id==='stagger'||id==='onecalf'){
 const foot=rig==='split'?(id==='lunge'&&!end?[54,130]:[13,129]):id==='onecalf'?[40,110]:[31,130];
 const knee=rig==='split'?(end?[40,127]:id==='lunge'?[56,103]:[40,98]):[44,104];
 bg+=line(p,knee,10,gray)+line(knee,foot,8,gray)+line(foot,[foot[0]+9,foot[1]+4],5,gray)
 }
 if(rig==='sled')bg+=bar([17,72],[48,112],9)+bar([77,98],[123,24],3)+line([a[0]-6,a[1]-13],[a[0]+17,a[1]+6],7,gold)+dot([a[0]+12,a[1]-12],8,gold);
 if(rig==='thrust')bg+=bar([12,97],[40,97],9)+bar([24,98],[24,135])+line([111,133],p,5,gold)+dot(p,9,gold);
 if(rig==='calf')bg+=bar([94,42],[94,135],3)+bar([30,136],[102,136],2);
 if(id==='machinecalf'||id==='hack')bg+=line([s[0]-18,s[1]-2],[s[0]+6,s[1]-2],7,gold)+dot([s[0]-17,s[1]-2],9,gold);
 if(rig==='towel')bg+=line(w,a,3,green);
 if(rig==='assist')bg+=bar([37,31],[98,31])+line([k[0]-9,k[1]+6],[k[0]+12,k[1]+6],6,gold);
 const anchor=({cable:[119,109],cablecurl:[116,136],pulldown:[59,9],neutral:[59,9],rope:[92,11],bar:[92,11],pullthrough:[12,133],latcable:[46,139]})[id];
 if(anchor){
 const side=anchor[0]<55?8:129;
 bg+=line(w,anchor,1.8,gold)+line(anchor,[side,anchor[1]],2,gray)+dot(anchor,4,gold)+bar([side,12],[side,139],2);
 for(let j=0;j<4;j++)bg+=line([side-5,121+j*5-(end?14:0)],[side+5,121+j*5-(end?14:0)],3,gold);
 fg+=dot(w,4,gold)
 }
 if(['seatedcurl','pronecurl'].includes(id))fg+=line(k,a,3,gold)+dot(a,7,gold);
 if(['chestpress','shoulder','pad','reverse'].includes(id))bg+=line([id==='pad'?110:15,112],w,4,gold)+dot(w,6,gold);
 if(id==='fly'||id==='reverse'||id==='bandrow'||id==='proneT'){
  const prone=id==='bandrow'||id==='proneT',machine=id==='reverse';
  const root=[69,61],hip=[69,98];
  const elbow=prone?[102,65]:end?[99,62]:[83,40];
  const hand=id==='bandrow'?[111,43]:prone?[126,65]:end?[124,60]:[88,21];
  let canvas=prone?bar([25,7],[25,137],1)+bar([113,7],[113,137],1):'';
  for(const sign of [-1,1]){
   const mirror=([xx,yy])=>[69+sign*(xx-69),yy];
   const endPoint=mirror(hand);
   canvas+=line(hip,mirror([81,132]),11,gray)+line(root,mirror([87,61]),14,light);
   if(machine)canvas+=line(mirror([126,20]),endPoint,3,gold);
   canvas+=line(mirror([84,61]),mirror(elbow),9,green)+line(mirror(elbow),endPoint,7,green)+dot(endPoint,prone?4:7,prone?light:gold);
   if(end&&!prone)canvas+='<path d="M'+mirror([91,21])+' Q'+mirror([115,25])+' '+mirror([123,48])+'" fill="none" stroke="white" stroke-dasharray="3 3"/>';
  }
  canvas+=line(root,hip,22,light)+dot([69,44],11,light);
  if(!prone||!end)return canvas;
 }
 const arm=line(s,e,9,green)+line(e,w,7,green)+dot(w,4,light);
 if(rig.startsWith('front')&&id!=='latcable')bg+='<g transform="translate(132 0) scale(-1 1)">'+arm+line(s,p,15,light)+line(p,k,11,light)+line(k,a,8,light)+(x.gear==='D'?dot(w,7,gold):'')+'</g>';
 if(id==='latcable')bg+=line([56,42],[55,81],15,light)+line([55,81],[54,131],9,light);
 const body=(rig.startsWith('front')?line([66,s[1]],[66,p[1]],21,light):'')+line(h,s,8,light)+dot(h,9,light)+line(s,p,16,light)+line(p,k,12,light)+line(k,a,9,light)+line(a,[a[0]+(rig==='pronecurl'?-8:8),a[1]+(end&&rig==='calf'?12:4)],5,light)+arm;
 if(x.gear==='D'||id==='barbell')fg+=dot(w,id==='barbell'?12:7,gold)+dot(w,id==='barbell'?7:3,'#49382b')+dot(w,1.6,gold);
 let arrow='';
 if(end&&!(x.id==='towel'||x.id==='plank')){
  const src=poses[id].a.split(' ').map(Number);
  const index=['seatedcurl','pronecurl'].includes(id)?8:['chin','calf','machinecalf','onecalf','thrust','bridge','pausebridge','floor','pushup','good','wall','lunge','split','hack','chair','bodySquat'].includes(id)?4:id==='legpress'?8:12;
  const from=id==='seatedcurl'?[106,84]:src.slice(index,index+2),to=v.slice(index,index+2);
  const dx=to[0]-from[0],dy=to[1]-from[1],len=Math.hypot(dx,dy);
  if(len>14){
   const u=dx/len,t=dy/len;
   const q=(d,b=0)=>[from[0]+d*u-b*t,from[1]+d*t+b*u];
   const tip=q(len-10);
   arrow='<path d="M'+from+' L'+tip+'" stroke="#fff" opacity=".82" stroke-width="1.4" stroke-dasharray="2 3"/>'+line(tip,q(len-14,3),1.4,'#fff')+line(tip,q(len-14,-3),1.4,'#fff');
  }
 }
 return bg+body+fg+arrow;
}
export function diagram(x){
 const p=poses[x.id],hold=x.id==='towel'||x.id==='plank';
 const label=x.id==='barbell'?'Barbell · end view':x.gear==='D'?'Dumbbell':x.gear==='G'?'Machine / cable':'Bodyweight';
 return '<svg class="liftPath" role="img" aria-label="'+x.name+' · '+label+'" viewBox="0 0 300 176"><g transform="translate(3 3)">'+frame(x,p.a,false)+'</g><path stroke="#425361" d="M150 12V155"/><g transform="translate(156 3)">'+frame(x,p.b,true)+'</g><g font-size="8" fill="#dbe5e9" text-anchor="middle"><text x="72" y="167">'+(hold?'BRACE':'START')+'</text><text x="225" y="167">'+(hold?'HOLD':'END POSITION')+'</text></g></svg><small>'+label+(x.gear!=='H'?' · Load or resistance in gold':'')+'</small>'+(p.note?'<p>'+p.note+'</p>':'')
}
const technique={
 'Horizontal press':['Bring shoulder blades gently back against the pad. Stack wrists over elbows.','Lower over roughly two seconds. Keep elbows angled diagonally from your torso.','Drive through both hands. End the set if you bounce, twist or lose wrist position.'],
 'Horizontal pull':['Set the torso angle first. Allow a controlled reach without rounding your lower back.','Lead with your elbows toward the ribs. Pause briefly at the shortest position.','Let the shoulder blades glide forward. If you have to swing, reduce resistance.'],
 'Vertical pull':['Start with an even grip and ribs stacked over hips.','Drive elbows toward your sides. Keep the neck long and avoid pulling behind the head.','Return to an overhead stretch under control without letting the stack slam.'],
 'Overhead press':['Start with forearms vertical. Plant your feet and brace your midsection.','Press up as the shoulder blades rotate naturally. Keep your lower back from arching.','Lower until your elbows are comfortably below your hands. Reset before the next press.'],
 'Shoulder abduction':['Keep a soft bend in the elbows and thumbs neutral.','Lead with elbows slightly forward of your torso. Stop around shoulder level.','Lower for two seconds without letting momentum start the next rep.'],
 'Rear shoulder':['Keep the neck long and chest still. Set a slight bend in the elbows.','Reach wide instead of shrugging. Pause where the upper arm lines up with the torso.','Control the return without letting your ribs flare or shoulders roll forward.'],
 'Elbow flexion':['Keep wrists neutral and upper arms quiet.','Bend the elbow as far as you can without the shoulder drifting forward.','Lower to a comfortable straight arm. End the set before you need hip drive.'],
 'Elbow extension':['Fix the upper arm in the starting position. Keep grip and wrists steady.','Straighten the elbow without snapping it into lockout.','Bend the elbow slowly. Reduce resistance if shoulders start taking over.'],
 'Squat':['Keep pressure across heel, big toe and little toe. Brace before descending.','Track knees over toes. Use the deepest range you can control with heels down and pelvis stable.','Drive through the whole foot. Keep knees tracking in the same direction on the way up.'],
 'Hip hinge':['Unlock your knees and keep that bend nearly constant. Brace around your waist.','Send hips back. Stop where hamstrings feel loaded and the spine is still neutral.','Push the floor away to stand. Finish tall without leaning backward.'],
 'Single-leg squat':['Set feet on two parallel tracks for balance. Start with the weaker side.','Descend until just before the rear knee touches down. Keep the front heel planted.','Stand through your front leg. Match controlled reps on both sides.'],
 'Hip extension':['Set feet so shins are roughly vertical at the top. Keep your chin tucked.','Press through the whole foot and bring hips up until shoulders, hips and knees align.','Pause for a count without arching. Lower under control.'],
 'Knee flexion':['Align knee and machine pivot. Position the roller above the heels.','Pull the heels toward your hips without lifting the pelvis from the pad.','Return slowly toward straight knees without letting the plates touch between reps.'],
 'Ankle extension':['Keep pressure through the ball of the foot, including the base of the big toe.','Rise as high as you can without rolling the ankles outward. Pause for one second.','Lower slowly to a comfortable stretch. Avoid bouncing out of the bottom.'],
 'Trunk stability':['Exhale lightly and bring your ribs down over the pelvis.','Keep breathing while resisting extension of your lower back.','End the set when you lose trunk position or have to hold your breath.']
};
export function cues(x){
 const tips=x.id==='chestpress'?['Keep your head and upper back supported. Set the handles at mid-chest.','Press forward with forearms tracking the handles. Avoid reaching the shoulders off the pad.','Return slowly until your chest stretches without shoulder discomfort.']:['pushup','floor'].includes(x.id)?['Brace from head to heel. Set hands just outside shoulder width.','Lower chest and hips together with elbows angled back.','Push the surface away until your arms straighten and your shoulder blades spread.']:x.id==='towel'?['Loop a sturdy towel securely around both feet.','Pull steadily against your legs without rocking.','Release gradually before resetting.']:technique[x.group];
 return '<p>'+x.cue+'</p><ol class="tech">'+tips.map(t=>'<li>'+t+'</li>').join('')+'</ol>'
}
