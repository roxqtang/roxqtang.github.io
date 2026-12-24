(()=>{
const c=document.querySelector('#pasture'),ctx=c.getContext('2d'),sprite=new Image(),{sin,cos,PI,random,hypot}=Math
const moo=$('#moo'),hint=$('#cow-hint')
let sound,folders,met=opts('metCow'),nextHint=6000
function speak(text){
 if(!text){
  const lines={Clear:document.body.classList.contains('night')?['Moo-n!','Stars!']:['Sunny!','Warm fur!'],Overcast:['Cloudy!','Ah, shade!'],Rain:['Wet ears!','Mud bath!'],Snow:['Brrr!','Snow day!']}[document.body.dataset.weather]
  text=lines[0]===hint.lastChild.data?lines[1]:lines[0]
 }
 folders=$('#folders').getBoundingClientRect()
 hint.lastChild.data=text
 hint.inert=!!met
 if(!hint.hidden)hint.getAnimations().forEach(a=>a.currentTime=0)
 hint.hidden=false;redraw=0
 if(met)nextHint=performance.now()+(text==='Welcome!'?9000:16000+random()*8000)
}
hint.onanimationend=()=>hint.hidden=true
moo.onclick=hint.onclick=()=>{
 const first=!met
 if(first){met=true;opts('metCow',true)}
 speak(first?'Welcome!':null)
 sound??=new Audio('assets/moo.mp3');sound.play().catch(()=>{})
}
sprite.src='assets/holstein.webp?v=6'
// Flower beds use ground position, stem height and variety. Grass has no flower head.
const places=[[.115,.799,19,1],[.23,.665,31,2],[.365,.83,23,0],[.436,.61,15,1],[.636,.78,34,3],[.745,.62,20,1],[.88,.87,27,2],[.946,.714,15,0],[.062,.57,26,3],[.565,.675,18,0],
[.186,.88],[.303,.742],[.535,.87],[.681,.68],[.836,.76]]
const blooms=[[11,1.4,'#fffdf1','#e89712'],[6,2.8,'#ffcf32','#ae5c12'],[5,3.5,'#ff5842','#44272a'],[7,1.9,'#c6b1ff','#ffdf77']]
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x)),skyline=[.427,.43,.455,.47,.468,.461,.497,.51,.518,.47,.44,.433,.454,.481,.479,.457,.468];
let W,H,bg,tray,redraw=0,fields=[],x,y,angle=0,frame=0,eat=0,last=0,target,auto=false,pause=0,prev=-1
function topAt(X){let s=clamp(((X-W/2)/bg+.5)*16,0,15.99),i=Math.floor(s);return H*(skyline[i]+(skyline[i+1]-skyline[i])*(s-i)+.033)}
function limit(X,Y){let margin=clamp(H*.087,44,128);X=clamp(X,margin,W-margin)
let edge=Math.max(0,Math.abs(X-W/2)-tray.width/2-margin),floor=Math.min(H-16,tray.top-8+edge)
return [X,clamp(Y,topAt(X),floor)]}
function resize(){
hint.hidden=true
let u=W?x/W:.49,v=H?y/H:.783
W=innerWidth;H=innerHeight;bg=Math.max(W,H*1672/940)
redraw=0;tray=dock.getBoundingClientRect();document.body.style.backgroundSize=bg+'px '+H+'px'
const d=Math.min(devicePixelRatio,2);c.width=W*d;c.height=H*d;ctx.setTransform(d,0,0,d,0,0)
fields=places.flatMap(([u,v,h,type],i)=>{let [a,b]=limit(u*W,v*H);return W<640&&[0,3,6,7,10,12,13].includes(i)?[]:[{x:a,y:b,g:!h,h,type,i,until:fields.find(f=>f.i===i)?.until||0}]})
target=[x,y]=limit(u*W,v*H)
}
resize();addEventListener('resize',resize)
function aim(e){
if(!win.hidden||e.target===moo||e.target===hint||e.target.closest('nav,header,section,#popup')||e.pointerType==='touch'&&e.type!=='pointerup')return
if(auto){auto=false;pause=0}
const hit=fields.find(o=>{
let s=scale(o),dy=(o.y-e.clientY)/s
return o.until<performance.now()&&Math.abs(e.clientX-o.x)<18*s&&dy>-6&&dy<(o.h||19)+8})
target=hit?[hit.x,hit.y]:limit(e.clientX,e.clientY)
}
addEventListener('pointermove',aim);addEventListener('pointerup',aim)
function sticker(o){
if(!prefs.stickers)return
let p=document.createElement('span'),r=random(),n=1+Math.floor(random()*(work.length-1))
if(r<.6)prev=prev<0?Math.floor(random()*work.length):(prev+n)%work.length
if(r<.6||r>=.9)p.textContent=r<.6?work[prev][0]:'Welcome!'
else p.innerHTML='<img alt="" src="assets/'+(r<.75?'garden':'camera')+'.webp">'
p.style.left=clamp(o.x,100,W-100)+'px';p.style.top=o.y-26+'px';p.style.setProperty('--tilt',random()*20-10+'deg')
document.querySelector('#stickers').append(p);setTimeout(()=>p.remove(),2000)
}
function ellipse(a,b,w,h,color,angle=0){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(a,b,w,h,angle,0,2*PI);ctx.fill()}
function scale(o){return clamp(H/830,.72,1.55)*(.64+1.15*(o.y/H-.49))}
function plant(o,now){
ctx.save();ctx.translate(o.x,o.y);let s=scale(o);ctx.scale(s,s)
ellipse(5,0,14,2,'#122d145e');for(let j=-9;j<=9;j++){
let a=j/9,dx=9*a,h=(o.g&&now>o.until?19:5)*(1+.29*sin(j*17+o.i)-.44*a*a),bend=dx*(.9+.5*sin(j*3))+3*sin(j+o.i)
ctx.fillStyle=['#92b334','#567820','#bbd953','#486e17','#deec77'][(j+9)%5]
ctx.beginPath();ctx.moveTo(dx-1,0);ctx.quadraticCurveTo(dx,-h*.7,dx+bend,-h);ctx.quadraticCurveTo(dx+2,-h*.55,dx+1,0);ctx.fill()}
if(o.h&&now>o.until){
let [petals,width,color,center]=blooms[o.type]
for(let k=0;k<(o.type===3?5:o.type===2?2:3);k++){
let dx=[-9,10,0,6,-4][k]+2*sin(o.i+k),h=o.h*(k===o.i%2?1:.54+.21*cos(k*2+o.i))
ctx.beginPath();ctx.moveTo(dx*.44,0);ctx.quadraticCurveTo(dx*.54,-h*.64,dx,-h)
ctx.strokeStyle='#507528';ctx.lineWidth=1.45;ctx.stroke()
ellipse(dx*.65+(k%2?2:-2),-h*.44,1.55,4,k%2?'#acc942':'#779726',k%2?.87:-.9)
ctx.save();ctx.translate(dx,-h);ctx.rotate(.36*sin(o.i+k))
let r=(h/o.h*.62+.42)*(o.type===3?.67:1)
ctx.scale(r,r*(.78+.18*cos(k+o.i)))
for(let j=0;j<petals;j++){ctx.rotate(2*PI/petals);ellipse(0,-4,width,3.5,color)}
ellipse(0,0,2.55,2.5,center);ellipse(-.65,-.8,1.3,.91,'#fff8b070');ctx.restore()
}}
ctx.restore()
}
function tick(t){
requestAnimationFrame(tick);if(t-last<32)return
let dt=Math.min((t-last)/1000,.066);last=t
if(!sprite.complete||!sprite.naturalWidth)return
if(auto===win.hidden){auto=!win.hidden;target=[x,y];pause=t+650}
if(auto&&t>pause&&hypot(target[0]-x,target[1]-y)<3){target=limit(random()*W,(.55+random()*.36)*H);pause=t+650}
let size=clamp(H*.083,49,127)*clamp(.46+(y/H-.49)*1.83,.43,1.28),dx=target[0]-x,dy=target[1]-y,dist=hypot(dx,dy),moving=dist>2&&!eat&&prefs.motion
if(auto||!pop.hidden){
 if(!hint.hidden)hint.hidden=true
}else if(hint.hidden&&t>=nextHint)speak(met?null:'click me')
if(!moving&&!eat&&t<redraw)return
redraw=moving||eat?0:Math.min(...fields.map(o=>o.until>t?o.until:Infinity))
if(moving){
let turn=Math.atan2(dy*2,dx)-angle
turn=Math.atan2(sin(turn),cos(turn));angle+=clamp(turn,-5.4*dt,5.4*dt)
let v=Math.min(dist,dt*size*(auto?.66:1.48)*clamp(1.45-Math.abs(turn),0,1))
;[x,y]=limit(x+v*dx/dist,y+v*dy/dist);frame=(frame+v/size*16)%14
if(auto&&dist-v<=2)pause=t+2200+random()*3600
}
if(!hint.hidden){
 const dir=cos(angle),head=x+size*.5*dir,top=y-size*.74-19
 let side=head<96?1:head>W-96||dir<0?-1:1,left=head+side*46,base=top
 if(left+48>folders.left&&top-56<folders.bottom){
  if(folders.left>W/2){side=-1;left=Math.min(head-46,folders.left-50)}
  else{base=folders.bottom+56;left=clamp(x+side*(size*.6+55),49,W-49)}
 }
 hint.style.setProperty('--side',side)
 hint.style.translate=(left-44)+'px '+(base-48)+'px'
}
ctx.clearRect(0,0,W,H)
for(const o of fields){
plant(o,t)
let u=x+(o.g?.405:0)*size*cos(angle),v=y+(o.g?.07:0)*size*sin(angle)
if(moving&&o.until<t&&Math.abs(o.x-u)<size*(o.g?.18:.345)&&Math.abs(o.y-v)<Math.max(8,size*.155)){
o.until=t+(o.g?26000:14000);if(o.g){eat=t;pause=t+4250}else sticker(o)}
}
let k=moving?Math.floor(frame):14
if(eat){let elapsed=(t-eat)/1000;k=14+clamp(Math.floor(Math.min(elapsed,2.3-elapsed)*17),0,7);if(k===21)k+=Math.floor((1+sin(elapsed*16))*1.1);if(elapsed>=2.3)eat=0}
// Screen Y increases toward the viewer. The rendered yaw rows turn away.
const facing=(16-Math.round(angle/PI*8)%16)%16,w=size*216/132
moo.style.transform=`translate(${x}px,${y}px) scale(${Math.max(.44,size*(.45+.91*Math.abs(cos(angle)))/100)},${Math.max(.63,size/100)}) translate(-50%,-100%)`
const draw=()=>ctx.drawImage(sprite,k*216,facing*132,216,132,x-w/2,y-.872*size,w,size)
ctx.save();ctx.translate(x,y)
ctx.transform(1,0,-1.06,.16,0,0);ctx.translate(-x,-y)
ctx.globalAlpha=.38;ctx.filter='brightness(0) blur(1.6px)';draw();ctx.restore()
draw()
}
requestAnimationFrame(tick)
})()
