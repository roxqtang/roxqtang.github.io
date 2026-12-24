(()=>{
const c=document.querySelector('#pasture'),ctx=c.getContext('2d'),sprite=new Image(),{sin,cos,PI,random,hypot}=Math
sprite.src='assets/holstein.webp'
const places=[[.12,.79],[.23,.665],[.365,.83],[.436,.61],[.636,.78],[.745,.62],[.88,.85],[.95,.716],[.062,.57],[.565,.675],[.186,.88,1],[.303,.742,1],[.535,.87,1],[.681,.68,1],[.836,.76,1]]
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x)),skyline=[.427,.43,.455,.47,.468,.461,.497,.51,.518,.47,.44,.433,.454,.481,.479,.457,.468];
let W,H,bg,fields=[],x,y,angle=PI/8,frame=0,eat=0,last=0,target,auto=false,pause=0,prev=-1
function topAt(X){let s=clamp(((X-W/2)/bg+.5)*16,0,15.99),i=Math.floor(s);return H*(skyline[i]+(skyline[i+1]-skyline[i])*(s-i)+.033)}
function limit(X,Y){let margin=Math.min(82,H*.081);X=clamp(X,margin,W-margin);let floor=H-(Math.abs(X-W/2)<Math.min(W*.5,320)?Math.min(100,H*.125):16);return [X,clamp(Y,topAt(X),floor)]}
function resize(){
W=innerWidth;H=innerHeight;bg=Math.max(W,H*1672/940)
const d=Math.min(devicePixelRatio,2);c.width=W*d;c.height=H*d;ctx.setTransform(d,0,0,d,0,0)
fields=places.flatMap(([u,v,g],i)=>{let [a,b]=limit(u*W,v*H);return W<640&&[0,3,6,7,10,12,13].includes(i)?[]:[{x:a,y:b,g,i,until:0}]})
target=[x,y]=limit(.49*W,.783*H);eat=0
}
resize();addEventListener('resize',resize)
function aim(e){
if(!win.hidden||e.target.closest('nav,header,section,#popup')||e.pointerType==='touch'&&e.type!=='pointerup')return
target=limit(e.clientX,e.clientY)
}
addEventListener('pointermove',aim);addEventListener('pointerup',aim)
function sticker(o){
if(!prefs.stickers)return
let p=document.createElement('span'),r=random(),n=1+Math.floor(random()*(work.length-1))
prev=prev<0?Math.floor(random()*work.length):(prev+n)%work.length
if(r<.6||r>=.9)p.textContent=r<.6?work[prev][0]:'Welcome!'
else p.innerHTML='<img alt="" src="assets/'+(r<.75?'garden':'camera')+'.webp">'
p.style.left=clamp(o.x,100,W-100)+'px';p.style.top=o.y-26+'px';p.style.setProperty('--tilt',random()*20-10+'deg')
document.querySelector('#stickers').append(p);setTimeout(()=>p.remove(),2000)
}
function ellipse(a,b,w,h,color,angle=0){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(a,b,w,h,angle,0,2*PI);ctx.fill()}
function plant(o,now){
ctx.save();ctx.translate(o.x,o.y);let s=clamp(H/830,.72,1.55)*(.64+1.15*(o.y/H-.49));ctx.scale(s,s)
ellipse(5,0,14,2,'#122d145e');for(let j=-9;j<=9;j++){
let a=j/9,dx=9*a,h=(o.g&&now>o.until?19:5)*(1+.29*sin(j*17+o.i)-.44*a*a),bend=dx*(.9+.5*sin(j*3))+3*sin(j+o.i)
ctx.fillStyle=['#92b334','#567820','#bbd953','#486e17','#deec77'][(j+9)%5]
ctx.beginPath();ctx.moveTo(dx-1,0);ctx.quadraticCurveTo(dx,-h*.7,dx+bend,-h);ctx.quadraticCurveTo(dx+2,-h*.55,dx+1,0);ctx.fill()}
if(!o.g&&now>o.until)for(let k=0;k<3;k++){
ctx.save();ctx.translate([1,-8,9][k],0);if(k)ctx.scale(.63,.63)
ctx.fillStyle='#3b6725';ctx.fillRect(-.7,-15,1.4,15);ctx.translate(0,-14);ctx.rotate(o.i);for(let j=0;j<10;j++){ctx.rotate(.6283);ellipse(0,-4,1.39,3.17,o.i%3===1?'#ffe345':'#fffdf0')}ellipse(0,0,2.75,2.75,'#f5a113');ctx.restore()}
ctx.restore()
}
function tick(t){
requestAnimationFrame(tick);if(t-last<32)return
let dt=Math.min((t-last)/1000,.066);last=t
if(auto===win.hidden){auto=!win.hidden;target=[x,y];pause=t+650}
if(auto&&t>pause&&hypot(target[0]-x,target[1]-y)<3){target=limit(random()*W,(.55+random()*.36)*H);pause=t+4200+random()*5800}
let size=clamp(H*.083,49,127)*clamp(.46+(y/H-.49)*1.83,.43,1.28),dx=target[0]-x,dy=target[1]-y,dist=hypot(dx,dy),moving=dist>2&&!eat&&prefs.motion
if(moving){
let turn=Math.atan2(dy*2,dx)-angle
turn=Math.atan2(sin(turn),cos(turn));angle+=clamp(turn,-5.4*dt,5.4*dt)
let v=Math.min(dist,dt*size*(auto?.66:1.48)*clamp(1.45-Math.abs(turn),0,1))
;[x,y]=limit(x+v*dx/dist,y+v*dy/dist);frame=(frame+v/size*16)%14
}
ctx.clearRect(0,0,W,H)
for(const o of fields){
plant(o,t)
let u=x+(o.g?.5:0)*size*cos(angle),v=y+(o.g?.145:0)*size*sin(angle)
if(moving&&o.until<t&&Math.abs(o.x-u)<size*(o.g?.28:.38)&&Math.abs(o.y-v)<Math.max(8,size*.155)){
o.until=t+(o.g?26000:14000);if(o.g){eat=t;pause=t+4250}else sticker(o)}
}
let k=moving?Math.floor(frame):14
if(eat){let elapsed=(t-eat)/1000;k=14+clamp(Math.floor(Math.min(elapsed,2.3-elapsed)*17),0,7);if(k===21)k+=Math.floor((1+sin(elapsed*16))*1.1);if(elapsed>=2.3)eat=0}
// Screen Y increases toward the viewer. The rendered yaw rows turn away.
const facing=(16-Math.round(angle/PI*8)%16)%16,w=size*216/132
ctx.save();ctx.translate(x,y);ctx.filter='blur(2px)';ellipse(size*.26,-1,size*.61,size*.066,'#14251177');ellipse(0,0,size*.31,size*.04,'#0b190790');ctx.restore()
if(sprite.naturalWidth)ctx.drawImage(sprite,k*216,facing*132,216,132,x-w/2,y-.872*size,w,size)
}
requestAnimationFrame(tick)
})()
