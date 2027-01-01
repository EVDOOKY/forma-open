// Original, schematic two-position movement illustrations. Not a medical atlas.
const poses={
 prone:[[[98,89],[83,91],[53,92],[32,99],[16,105],[70,101],[90,109]],[[98,86],[83,88],[53,92],[32,99],[16,105],[65,76],[86,69]]],
 squat:[[[60,12],[60,28],[60,56],[60,82],[51,107],[69,38],[77,42]],[[49,30],[50,46],[46,72],[76,75],[70,107],[64,52],[79,54]]],
 hinge:[[[58,12],[58,28],[58,57],[57,82],[57,107],[69,43],[69,60]],[[94,40],[79,45],[48,57],[55,83],[57,107],[76,62],[77,83]]],
 bench:[[[91,67],[78,69],[44,69],[27,86],[40,107],[78,42],[79,21]],[[91,67],[78,69],[44,69],[27,86],[40,107],[62,68],[62,45]]],
 pushup:[[[98,36],[86,43],[50,60],[30,82],[15,92],[87,70],[87,94]],[[99,67],[85,69],[50,74],[30,83],[15,92],[62,79],[87,94]]],
 row:[[[93,28],[79,39],[48,53],[58,80],[54,107],[76,62],[77,83]],[[93,28],[79,39],[48,53],[58,80],[54,107],[55,42],[69,64]]],
 press:[[[60,12],[60,28],[60,56],[60,82],[60,107],[80,44],[81,23]],[[60,12],[60,28],[60,56],[60,82],[60,107],[70,9],[67,-5]]],
 raise:[[[60,12],[60,28],[60,56],[60,82],[60,107],[64,46],[65,65]],[[60,12],[60,28],[60,56],[60,82],[60,107],[82,31],[101,32]]],
 lunge:[[[61,12],[61,28],[61,56],[61,82],[61,107],[70,42],[67,59]],[[61,29],[61,45],[61,68],[82,81],[83,107],[70,60],[68,76]]],
 plank:[[[98,64],[86,71],[49,78],[33,86],[16,92],[86,94],[104,94]],[[98,64],[86,71],[49,78],[33,86],[16,92],[86,94],[104,94]]],
 bridge:[[[99,84],[86,87],[52,88],[28,64],[18,98],[67,93],[46,94]],[[99,84],[86,87],[57,57],[28,64],[18,98],[67,91],[46,94]]],
 curl:[[[60,12],[60,28],[60,56],[60,82],[60,107],[70,49],[70,67]],[[60,12],[60,28],[60,56],[60,82],[60,107],[70,49],[85,26]]],
 calf:[[[60,12],[60,28],[60,56],[60,82],[60,107],[70,44],[70,59]],[[60,6],[60,22],[60,50],[60,76],[60,101],[70,38],[70,53]]]
};
function drawPose(ctx,p,primary,ox,pose){
 ctx.save();ctx.translate(ox,19);ctx.lineCap='round';ctx.lineJoin='round';
 const [head,shoulder,hip,knee,foot,elbow,hand]=p;
 const line=(a,b,w,color)=>{ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()};
 const accent='#b7e8d4',steel='#8895a5',dim='#415263';const body=primary==='core'||primary==='back'||primary==='chest'?accent:steel;
 line([7,114],[112,114],1,'#738091');
 if(pose==='bench'){line([32,78],[102,78],4,dim);line([50,80],[50,111],3,dim);line([92,80],[92,111],3,dim)}
 if(pose==='pushup')line([77,97],[111,97],3,dim);
 line(hip,knee,15,primary==='legs'?accent:steel);line(knee,foot,10,primary==='legs'?accent:steel);line(foot,[foot[0]+12,Math.min(foot[1],111)],5,steel);
 if(pose==='lunge'){line(hip,[42,91],10,dim);line([42,91],[21,108],7,dim)}
 line(shoulder,hip,22,body);line(head,shoulder,7,steel);
 line(shoulder,elbow,10,primary==='arms'?accent:steel);line(elbow,hand,7,primary==='arms'?accent:steel);
 ctx.fillStyle='#c5cfd7';ctx.beginPath();ctx.arc(head[0],head[1],9,0,Math.PI*2);ctx.fill();
 if(['bench','curl','press','row','hinge','raise','squat'].includes(pose)){line([hand[0]-7,hand[1]],[hand[0]+7,hand[1]],3,'#d0d9e2');line([hand[0]-7,hand[1]-4],[hand[0]-7,hand[1]+4],3,'#aebdca');line([hand[0]+7,hand[1]-4],[hand[0]+7,hand[1]+4],3,'#aebdca')}
 for(const point of [shoulder,hip,knee,elbow]){ctx.fillStyle='#273544';ctx.beginPath();ctx.arc(point[0],point[1],2.8,0,Math.PI*2);ctx.fill()}
 ctx.restore();
}
export function paintMovements(root=document){
 for(const c of root.querySelectorAll('canvas[data-pose]')){
 const p=poses[c.dataset.pose];if(!p)continue;const ctx=c.getContext('2d');if(!ctx)continue;ctx.clearRect(0,0,260,156);
 ctx.fillStyle='#141b25';ctx.fillRect(0,0,260,156);ctx.fillStyle='#9aabba';ctx.font='10px system-ui';ctx.textAlign='center';ctx.fillText('START',62,12);ctx.fillText(c.dataset.pose==='plank'?'HOLD':'FINISH',194,12);
 ctx.strokeStyle='#567078';ctx.beginPath();ctx.moveTo(121,76);ctx.lineTo(138,76);ctx.lineTo(133,71);ctx.moveTo(138,76);ctx.lineTo(133,81);ctx.stroke();
 drawPose(ctx,p[0],c.dataset.muscle,3,c.dataset.pose);drawPose(ctx,p[1],c.dataset.muscle,137,c.dataset.pose);
 }
}
