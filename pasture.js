(()=>{
const c=document.querySelector('#pasture'),ctx=c.getContext('2d'),sprite=new Image(),{sin,cos,PI,random,hypot}=Math
const moo=$('#moo'),hint=$('#cow-hint')
const tips=['Moo! Peek at\nQiance’s Resume!','Graze in Research\n& Publications!','Leave me a moo\nin Notes!','Meet my human\nin About Me!','My favorite dates?\nCheck Calendar!','Fancy a snow day?\nTry Settings!']
let chat=0,tip=Math.floor(random()*3),half,sound,folders,met=opts('metCow'),nextHint=6000
function speak(text){
 if(!text&&++chat%3)text=tips[tip++%tips.length]
 if(!text){
  const lines={Clear:document.body.classList.contains('night')?['Moo-n!','Stars!']:['Sunny!','Warm fur!'],Overcast:['Cloudy!','Ah, shade!'],Rain:['Wet ears!','Mud bath!'],Snow:['Brrr!','Snow day!']}[document.body.dataset.weather]
  text=lines[(chat/3-1)%2]
 }
 folders=$('#folders').getBoundingClientRect()
 hint.lastChild.data=text
 hint.inert=!!met
 half=hint.classList.toggle('tip',text.includes('\n'))?80:44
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
sprite.src='assets/holstein.webp?v=7'
// Cropped columns from head-on to rear. The other side shares the same poses.
const columns=[0,84,190,344,534,734,928,1104,1242,1326]
let idleAt=0,rest=1
function idle(t){
 if(!idleAt)idleAt=t+(rest?1200:0)
 const pace=rest===1?85:62,i=Math.floor((t-idleAt)/pace)
 if(i>=[6,23,13][rest]){
  idleAt=t+(rest?2200+random()*3100:650+random()*700)
  rest=rest===1?2:1
 }
 redraw=Math.min(redraw,t<idleAt?idleAt:idleAt+(rest===1&&i>=8&&i<15?15:i+1)*pace)
 if(t<idleAt)return 14
 // Land from the nearest gait pose, then glance around or flick the tail.
 if(!rest)return i<2?24+2*Math.floor(frame/3)+i:32+i
 return rest===1?38+Math.min(i,8,22-i):47+i
}
// Flower beds use ground position, stem height and variety. Grass has no flower head.
const places=[[.115,.799,19,1],[.23,.665,31,2],[.365,.83,23,0],[.436,.61,15,1],[.636,.78,34,3],[.745,.62,20,1],[.88,.87,27,2],[.946,.714,15,0],[.062,.57,26,3],[.565,.675,18,0],
[.186,.88],[.303,.742],[.535,.87],[.681,.68],[.836,.76]]
const blooms=[[11,1.4,'#fffdf1','#e89712'],[6,2.8,'#ffcf32','#ae5c12'],[5,3.5,'#ff5842','#44272a'],[7,1.9,'#c6b1ff','#ffdf77']]
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x))
let W,H,bg,tray,redraw=0,fields=[],x,y,angle=0,frame=0,eat=0,last=0,target,auto=false,pause=0,prev=-1
// Wallpaper cross-sections, back to front. Each pair is a hollow and its nearer ridge.
const hills=[
[411,410,422,436,439,451,448,443,450,479,475,487,473,441,421,414,425,452,456,449,438,446],
[436,457,481,495,473,461,458,454,461,491,533,566,574,473,442,426,438,456,474,453,450,454],
[419,432,458,474,454,470,469,467,478,503,502,529,557,506,465,439,450,462,458,455,462,466],
[493,515,533,553,565,570,562,559,566,587,593,638,614,580,558,539,521,515,513,528,544,568],
[464,480,502,524,540,535,526,524,539,569,609,605,576,546,520,498,483,476,478,490,509,534],
[493,505,527,555,578,605,630,650,636,619,626,633,621,613,599,583,577,580,650,646,633,617],
[522,534,552,586,577,578,606,634,649,661,666,665,667,674,676,675,672,662,641,617,598,587]]
let masks,unit,margin,z,outside=false
function height(i,X){
 if(i===7)return 715*unit
 const q=clamp(((X-W/2)/bg+.5)*20.9,0,20.99),j=Math.floor(q),r=hills[i]
 return unit*(r[j]+(r[j+1]-r[j])*(q-j))
}
function surface(X,Z){
 const d=Math.max(0,(Z/unit-435)/40),i=Math.floor(d)
 if(i>=7)return Z
 const a=height(i,X)
 return a+(height(i+1,X)-a)*(d-i)
}
// Pick the frontmost ground under the pointer, skipping hidden slopes.
function depth(X,Y){
 let front=715*unit
 if(Y>=front)return Y
 for(let i=6;i>=0;i--){
  const back=height(i,X)
  if(Y>=back)return unit*(435+40*(i+(Y-back)/(front-back)))
  front=back
 }
 return 435*unit
}
function floorAt(X){return Math.min(H-16,tray.top-8+Math.max(0,Math.abs(X-W/2)-tray.width/2-margin))}
function limit(X,Y){
 X=clamp(X,margin,W-margin)
 return [X,depth(X,Math.min(Y,floorAt(X)))]
}
function resize(){
hint.hidden=true
let u=W?x/W:.49,v=H?y/H:.783
W=innerWidth;H=innerHeight;bg=Math.max(W,H*1672/940)
unit=H/940;margin=clamp(H*.087,44,128)
masks=[2,4,6].map(i=>{
 const path=new Path2D()
 path.moveTo(0,0)
 hills[i].forEach((v,j)=>path.lineTo((j/20.9-.5)*bg+W/2,v*unit))
 path.lineTo(W,0);path.closePath()
 return path
})
redraw=0;tray=dock.getBoundingClientRect();document.body.style.backgroundSize=bg+'px '+H+'px'
const d=Math.min(devicePixelRatio,2);c.width=W*d;c.height=H*d;ctx.setTransform(d,0,0,d,0,0)
fields=places.flatMap(([u,v,h,type],i)=>{let [a,b]=limit(u*W,v*H);return W<640&&[0,3,6,7,10,12,13].includes(i)?[]:[{x:a,y:surface(a,b),z:b,g:!h,h,type,i,until:fields.find(f=>f.i===i)?.until||0}]})
target=[x,z]=limit(u*W,v*H);y=surface(x,z)
}
resize();addEventListener('resize',resize)
document.documentElement.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')outside=true})
document.documentElement.addEventListener('pointerenter',()=>outside=false)
function aim(e){
if(!win.hidden||e.target===moo||e.target===hint||e.target.closest('nav,header,section,#popup')||e.pointerType==='touch'&&e.type!=='pointerup')return
if(auto){auto=false;pause=0}
const hit=fields.find(o=>{
let s=scale(o),dy=(o.y-e.clientY)/s
return o.until<performance.now()&&Math.abs(e.clientX-o.x)<18*s&&dy>-6&&dy<(o.h||19)+8})
target=hit?[hit.x,hit.z]:limit(e.clientX,e.clientY)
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
function scale(o){return clamp(H/830,.72,1.55)*(.64+1.15*(o.z/H-.49))}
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
const roam=outside||!win.hidden
if(auto!==roam){auto=roam;pause=t+650;if(auto)target=[x,z]}
if(auto&&t>pause&&hypot(target[0]-x,target[1]-z)<=2){target=limit(random()*W,(.55+random()*.36)*H);pause=t+650}
let size=clamp(H*.083,49,127)*clamp(.46+(z/H-.49)*1.83,.43,1.28),dx=target[0]-x,dy=target[1]-z,dist=hypot(dx,dy),moving=dist>2&&!eat&&prefs.motion
if(!win.hidden||!pop.hidden){
 if(!hint.hidden)hint.hidden=true
}else if(hint.hidden&&t>=nextHint)speak(met?null:'click me')
if(!moving&&!eat&&t<redraw&&(!prefs.motion||idleAt))return
redraw=moving||eat?0:Math.min(...fields.map(o=>o.until>t?o.until:Infinity))
if(moving){
rest=idleAt=0
let turn=Math.atan2(dy*2,dx)-angle
turn=Math.atan2(sin(turn),cos(turn));angle+=clamp(turn,-5.4*dt,5.4*dt)
// Limit the projected stride on steep descents.
const rise=surface(x+dx/dist,z+dy/dist)-y
const v=Math.min(dist*dt*10,dt*size*(auto?.66:1.48)*clamp(1.45-Math.abs(turn),0,1)/Math.max(1,hypot(dx/dist,rise)))
x+=v*dx/dist;z=Math.min(floorAt(x),z+v*dy/dist)
y=surface(x,z);frame=(frame+v/size*16)%14
if(auto&&dist-v<=2)pause=t+2200+random()*3600
}
if(!hint.hidden){
 const dir=cos(angle),head=x+size*.5*dir,top=y-size*.74-19
 const pad=half+6,clearance=half===80?70:56
 let side=head<2*pad?1:head>W-2*pad||dir<0?-1:1,left=head+side*half,base=top
 if(left+pad>folders.left&&top-clearance<folders.bottom){
  if(folders.left>W/2){side=-1;left=Math.min(head-half,folders.left-pad)}
  else{base=folders.bottom+clearance;left=x+side*(size*.6+pad)}
 }
 hint.style.setProperty('--side',side)
 hint.style.translate=(clamp(left,pad,W-pad)-half)+'px '+(base-(half===80?56:48))+'px'
}
ctx.clearRect(0,0,W,H)
for(const o of fields){
plant(o,t)
let u=x+(o.g?.405:0)*size*cos(angle),v=z+(o.g?.07:0)*size*sin(angle)
if(moving&&o.until<t&&Math.abs(o.x-u)<size*(o.g?.18:.345)&&Math.abs(o.z-v)<Math.max(8,size*.155)){
o.until=t+(o.g?26000:14000);if(o.g){eat=t;pause=t+4250}else sticker(o)}
}
if(!prefs.motion)eat=0
if(eat||!prefs.motion){rest=1;idleAt=0}
let k=moving?Math.floor(frame):eat||!prefs.motion?14:idle(t)
if(eat){let elapsed=(t-eat)/1000;k=14+clamp(Math.floor(Math.min(elapsed,2.3-elapsed)*17),0,7);if(k===21)k+=Math.floor((1+sin(elapsed*16))*1.1);if(elapsed>=2.3)eat=0}
const facing=4-Math.round(Math.asin(sin(angle))*8/PI),sx=columns[facing],sw=columns[facing+1]-sx,u=size/132
const ridge=z<515*unit?0:z<595*unit?1:z<675*unit?2:-1
const hidden=ridge<0?0:Math.max(0,y-height(2*ridge+2,x))
moo.style.visibility=hint.style.visibility=hidden>size*.72?'hidden':''
moo.style.transform=`translate(${x}px,${y-hidden}px) scale(${Math.max(.44,size*(.45+.91*Math.abs(cos(angle)))/100)},${Math.max(.63,size/100)*(1-hidden/size)}) translate(-50%,-100%)`
const draw=()=>{
 if(cos(angle)<0)ctx.scale(-1,1)
 ctx.drawImage(sprite,sx,k*121,sw,121,-sw*u/2,7*u-.872*size,sw*u,121*u)
}
ctx.save()
if(ridge>=0)ctx.clip(masks[ridge])
ctx.translate(x,y)
const slope=(surface(x+size*.4,z)-surface(x-size*.4,z))/(size*.8)
ctx.rotate(Math.atan(slope)*cos(angle)**2)
ctx.save();ctx.transform(1,0,-1.06,.16,0,0)
ctx.globalAlpha=.38;ctx.filter='brightness(0) blur(1.6px)';draw();ctx.restore()
draw();ctx.restore()
}
requestAnimationFrame(tick)
})()
