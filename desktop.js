const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],win=$('#win'),bar=$('#bar'),dock=$('#dock'),pop=$('#popup')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const B=(a,label,aria='',cls='')=>'<button class="'+cls+'" data-do="'+esc(a)+'" '+(aria?'aria-label="'+esc(aria)+'" title="'+esc(aria)+'"':'')+'>'+label+'</button>'
const link=(url,text)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+text+'</a>'
const opts=(k,value)=>{try{if(value!=null)localStorage.setItem(k,JSON.stringify(value));return JSON.parse(localStorage.getItem(k))}catch{return null}}
const prefs=opts('desktop')||{motion:!matchMedia('(prefers-reduced-motion:reduce)').matches,stickers:true,list:false,large:false}
const mobile=()=>innerWidth<=640||matchMedia('(pointer:coarse) and (max-height:600px)').matches
let current='Finder',lastFocus,trail=['Desktop'],index=0,where='Desktop',month=new Date(),file,front,sw=0,since=0,end=0
const panes={}
for(let n of apps){
dock.insertAdjacentHTML('beforeend',B('app:'+n,appIcon(n)+'<span>'+n+'</span>',n))
let p=document.createElement('div');p.id=n;p.className='pane';p.hidden=true;$('#panes').append(p);panes[n]=p}
$('#folders').innerHTML='<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#a4e7ff"/><stop offset="1" stop-color="#50bcf9"/></linearGradient></defs></svg>'+roots.map(n=>B('go:'+n,folder(n)+'<span>'+n+'</span>')).join('')
function menuBar(){
bar.innerHTML=B('menu:Qiance',icon('apple'),'About this desktop')+B('menu:App',win.hidden?'Qiance Tang':current,'','appname')+['File','View','Go','Window','Help'].map(n=>B('menu:'+n,n,'','wide')).join('')+'<i></i>'+B('app:Notes',icon('mail'),'Notes','wide')+B('menu:Network',icon('wifi'),'Network','wide')+B('search',icon('search'),'Search research')+B('app:Settings',icon('control'),'Settings')+B('app:Calendar','<time></time>','Date and time');tickClock()}
function tickClock(){
let t=new Date(),date=(fmt)=>t.toLocaleString('en-US',fmt)
$('time').textContent=date(mobile()?{month:'short',day:'numeric'}:{weekday:'short',month:'short',day:'numeric'})+'  '+date({hour:'numeric',minute:'2-digit'})
all('.dow').forEach(e=>e.textContent=date({weekday:'short'}).toUpperCase());all('.day').forEach(e=>e.textContent=t.getDate())
for(let [c,deg] of [['hour',30*t.getHours()+t.getMinutes()/2],['minute',t.getMinutes()*6],['second',t.getSeconds()*6]])all('.'+c).forEach(e=>e.setAttribute('transform','rotate('+deg+' 50 50)'))
if($('#local'))$('#local').textContent=date({timeStyle:'medium'})
if($('#chrono'))$('#chrono').textContent=duration(sw+(since?Date.now()-since:0))
if(end&&end<Date.now()){end=0;$('#timer').textContent='Time’s up!';dock.lastChild.classList.add('ring')}
if(end)$('#timer').textContent=duration(end-Date.now())
}
function duration(ms){return [Math.floor(ms/60000),Math.floor(ms/1000)%60].map(x=>String(x).padStart(2,'0')).join(':')}
let flight,normalStyle='',minimized=new Set()
function stopFlight(){
 flight?.cancel();flight=null;win.inert=false
}
// Project the lower edge into the Dock before the top edge follows it.
function genie(button,opening){
 const r=win.getBoundingClientRect(),b=button.getBoundingClientRect()
 const x=b.left+b.width/2-r.left,y=b.top+b.height/2-r.top,w=r.width,h=r.height
 const frames=Array.from({length:31},(_,i)=>{
  const t=i/30,top=t*t,bottom=1-(1-t)**2,scale=1-b.width*.62/w
  const a=1-scale*top,d=a/(1-scale*bottom),left=(x-b.width*.31)*top,up=(y-b.height*.31)*top
  const dx=((x-b.width*.31)*bottom*d-left)/h,dy=((h+(y+b.height*.31-h)*bottom)*d-up)/h
  return {transform:'matrix3d('+[a,0,0,0,dx,dy,0,(d-1)/h,0,0,1,0,left,up,0,1]+')',opacity:Math.min(1,(1-t)*7)}
 })
 return win.animate(opening?frames.reverse():frames,{duration:opening?410:480,easing:'cubic-bezier(.35,0,.25,1)'})
}
function show(app){
const entering=win.hidden||win.inert,restore=minimized.delete(app)
stopFlight()
if(win.hidden)lastFocus=document.activeElement
pop.hidden=true;win.hidden=false;current=app;win.dataset.app=app;menuBar()
for(let n of apps)panes[n].hidden=n!==app
let button=dock.children[apps.indexOf(app)];button.classList.add('live');button.classList.remove('ring')
if(prefs.motion&&!restore&&(entering||app!==front))button.animate([{translate:'0 0'},{translate:'0 -10px'},{translate:'0 0'}],{duration:290})
front=app;$('#title').textContent=app;$('#tools').innerHTML=''
if(app==='Finder')finder()
if(app==='Preview')preview()
if(app==='Calendar')calendar()
if(app==='Calculator'&&!panes[app].innerHTML){calculator();panes.Calculator.tabIndex=-1}
if(app==='Settings')settings()
if(app==='Notes')notesView()
if(app==='Clock'&&!panes[app].innerHTML)clockView()
if(entering&&prefs.motion){
 flight=restore?genie(button,true):win.animate([{transform:'scale(.965)',transformOrigin:'center',opacity:0},{transform:'scale(1)',transformOrigin:'center',opacity:1}],{duration:180,easing:'ease-out'})
}
tickClock();if(!win.contains(document.activeElement))(app==='Finder'?$('#content'):app==='Calculator'?panes.Calculator:$('.traffic button')).focus({preventScroll:true})
}
function hide(close){
if(win.hidden||win.inert)return
stopFlight()
if(close){dock.children[apps.indexOf(current)].classList.remove('live')
if(current==='Preview'&&file){file=null;panes.Preview.replaceChildren();show('Finder');return}}
const finish=()=>{win.hidden=true;win.inert=false;menuBar();lastFocus?.focus?.()}
if(!close)minimized.add(current)
if(!prefs.motion||close)return finish()
win.inert=true
flight=genie(dock.children[apps.indexOf(current)],false)
flight.onfinish=()=>{if(win.inert&&flight?.playState==='finished')finish()}
}
function go(n){
if(n!==where){trail=trail.slice(0,index+1);trail.push(n);index++;where=n}
show('Finder')
}
function item(name,action='go:'+name,svg=folder(name)){return B(action,svg+'<span>'+name+'</span>','','item')}
const group=content=>'<div class="items '+(prefs.list?'list':'')+'">'+content+'</div>'
const layoutButton=()=>B('layout',icon(prefs.list?'grid':'list'),'Switch view')
const picture=(n,dir='thumbs')=>'assets/'+dir+'/'+n.toLowerCase().replaceAll(' ','-')+'.webp'
function documentItem(n,project=false){
const paper=project?folder(n,picture(n)):'<img alt="" src="'+picture(n)+(n==='Resume'?'?v=2':'')+'">'
return item(project?n:(n==='Resume'?'Qiance Tang ':'')+n+'.pdf',(project?'go:':'paper:')+n,'<span class="paper">'+paper+'</span>')
}
const about='<article class="profile"><div><img src="assets/qiance.png?v=2" alt="Qiance Tang" width="132" height="132"><div><small>ABOUT ME</small><h1>Qiance Tang</h1><a href="mailto:'+mail+'">'+mail+'</a></div></div><p>'+bio+'</p><p>I received my MS in Computer Science from New York University. I’ve been admitted to a PhD program in Computer Science and Technology.</p></article>'
function detail(w){
const [width,height,alt]=w[10]
return '<article><small>'+w[1]+'</small><h2>'+w[2]+'</h2><p class="authors">'+w[3].replace('Qiance Tang','<b>Qiance Tang</b>')+'</p><div class="buttons">'+B('paper:'+w[0],'Paper '+icon('open'),'','primary')+['Project Page','Dataset','Code'].map((s,i)=>w[7+i]?link(w[7+i],s):'').join('')+'</div><img class="figure" src="'+picture(w[0],'figures')+'" width="'+width+'" height="'+height+'" alt="'+alt+'"><p>'+w[4]+'</p><h3>My contribution</h3><p>'+w[5]+'</p></article>'}
function experienceView(){
 const jump=Object.entries(experience).map(([name,rows])=>B('jump:'+name,name+' <span>'+rows.length+'</span>')).join('')
 const sections=Object.entries(experience).map(([name,rows])=>'<section id="'+name+'"><small>'+name.toUpperCase()+'</small>'+rows.map(([title,date,place,summary])=>{
  const paper=work.find(w=>w[0]===title)
  const more=paper?B('go:'+title,paper[1]+' →','View '+title+' publication'):''
  return '<div class="entry"><div><h2>'+title+'</h2><span>'+date+'</span></div><div class="meta">'+place+more+'</div><p>'+(summary||paper[5])+'</p></div>'
 }).join('')+'</section>').join('')
 return '<article class="experience"><nav aria-label="Jump to experience">'+jump+'</nav>'+sections+'</article>'
}
let lastPage='',savedScroll={}
function finder(){
let body='',w=work.find(a=>a[0]===where)
if($('#content')?.clientHeight)savedScroll[lastPage]=$('#content').scrollTop
lastPage=where
$('#title').textContent=where
$('#tools').innerHTML=B('back',icon('back'),'Back')+B('next',icon('forward'),'Forward')+layoutButton()+B('search',icon('search'),'Find a paper')
$('#tools').children[0].disabled=!index;$('#tools').children[1].disabled=index>=trail.length-1
if(where==='Desktop')body=group(roots.map(n=>item(n)).join(''))
if(where===roots[0])body=about+group(item('Education')+item('Research Experience'))
if(where==='Education')body='<article>'+education.map(([u,d,y,end])=>'<h2>'+u+'</h2><p>'+d+'<br>'+(end?[y,end].map(date=>dateLabel(date,'long')).join(' – '):y)+'</p>').join('')+'</article>'
if(where==='Research Experience')body=experienceView()
if(where===roots[1])body=group(documentItem('Resume'))
if(where===roots[2])body=group(work.map(a=>documentItem(a[0],true)).join(''))
if(w)body=detail(w)
let parent=w?roots[2]:['Education','Research Experience'].includes(where)?roots[0]:where
panes.Finder.innerHTML='<aside><small>Favorites</small>'+['Desktop',...roots].map(n=>B('go:'+n,icon('folder')+n,'',n===parent?'selected':'')).join('')+'<small>Contact</small>'+B('app:Notes',icon('mail')+'Leave a note')+'</aside><div id="content">'+body+'</div>'
$('#content').scrollTop=savedScroll[where]||0
$('#content').tabIndex=0
$('#content').setAttribute('aria-label',where)
$('#tools').children[2].hidden=!$('#content .items')
}
function openPDF(n){
let url=n==='Resume'?resume:work.find(a=>a[0]===n)[6]
if(mobile()){window.open(url,'_blank','noopener');return}
if(file?.url!==url){file={url,n};panes.Preview.innerHTML='<iframe title="'+n+' PDF" src="'+url+'"></iframe>'}
show('Preview')
}
function preview(){
if(!file){
$('#tools').innerHTML=layoutButton()
panes.Preview.innerHTML='<div class="library"><h2>Documents</h2>'+group(['Resume',...work.map(a=>a[0])].map(n=>documentItem(n)).join(''))+'</div>';return}
$('#title').textContent=file.n+'.pdf';$('#tools').innerHTML=link(file.url,'Open Original '+icon('open'))
}
const dateLabel=(date,format='short')=>date.length===4?date:new Date(date).toLocaleDateString('en-US',{month:format,day:date.length===10?'numeric':undefined,year:'numeric',timeZone:'UTC'})
function calendar(){
 const year=month.getFullYear(),m=month.getMonth(),today=new Date()
 const active=milestones.find(([date])=>date.startsWith(year+'-'+String(m+1).padStart(2,'0')))
 const days=range(new Date(year,m+1,0).getDate()).map(i=>{
  const cls=new Date(year,m,i+1).toDateString()===today.toDateString()?'today':''
  return i+1===Number(active?.[0].slice(8))?B('go:'+active[1],i+1,'Open '+active[1],cls+' marked'):'<span class="'+cls+'">'+(i+1)+'</span>'
 })
 const agenda=milestones.map(([date,name,desc],i)=>{
  return B(date.length===4?'go:'+name:'event:'+i,'<span>'+dateLabel(date)+'</span><span><b>'+name+'</b>'+desc+'</span>','', (i<studies.length?'study':'')+(milestones[i]===active?' selected':''))
 })
 $('#title').textContent='Academic Calendar'
 $('#tools').innerHTML=B('month:0','Today')
 panes.Calendar.innerHTML='<div><div class="buttons">'+B('month:-1',icon('back'),'Previous month')+'<h2>'+month.toLocaleString('en-US',{month:'long',year:'numeric'})+'</h2>'+B('month:1',icon('forward'),'Next month')+'</div><div class="days">'+[...'SMTWTFS'].map(d=>'<b>'+d+'</b>').join('')+range(new Date(year,m,1).getDay()).map(()=>'<i></i>').join('')+days.join('')+'</div>'+
 (active?B('go:'+(active[3]?'Education':active[1]),'<b>'+active[1]+' →</b><br>'+(active[3]?active[2].split(' ')[0]+' · '+active[3]:work.find(w=>w[0]===active[1])[2]),'','event-link'):'')+'</div><section><h3>Education</h3>'+agenda.slice(0,studies.length).join('')+'<h3>Papers</h3>'+agenda.slice(studies.length).join('')+'</section>'
 panes.Calendar.scrollTop=0
}
function clockView(){panes.Clock.innerHTML='<svg class="bigclock" viewBox="0 0 100 100">'+dial()+'</svg><h2 id="local"></h2>'+Intl.DateTimeFormat().resolvedOptions().timeZone+'<hr><h3>Stopwatch</h3><h2 id="chrono">00:00</h2>'+B('stopwatch','Start','','primary')+B('reset','Reset')+'<hr><h3>Timer</h3><input type="number" min="1" max="86400" value="60" id="seconds" aria-label="Seconds"> sec '+B('timer','Start','','primary')+B('cancel','Cancel')+'<h3 id="timer" aria-live="polite"></h3>'}
function settings(){
const select=(key,label,values)=>'<label>'+label+'<select data-pref="'+key+'">'+values.map(v=>'<option'+(prefs[key]===v?' selected':'')+'>'+v+'</option>').join('')+'</select></label>'
panes.Settings.innerHTML='<h2>Desktop settings</h2>'+select('appearance','Appearance',['System','Day','Night'])+select('weather','Weather',['Clear','Overcast','Rain','Snow'])+[['motion','Motion & cow activity'],['stickers','Flower stickers'],['large','Large desktop icons'],['list','Finder list view']].map(([k,t])=>'<label>'+t+'<input type="checkbox" data-pref="'+k+'" '+(prefs[k]?'checked':'')+'></label>').join('')+'<hr><h3>Owner access</h3><div id="auth"></div>'
ownerControl()
}
function calculator(){panes.Calculator.innerHTML='<output>0</output><div>'+['AC','±','%','÷',7,8,9,'×',4,5,6,'−',1,2,3,'+',0,'.','='].map(n=>B('calc:'+n,n)).join('')+'</div>'}
let first=null,op,replace=false
function calc(key){
let o=$('output'),s=o.textContent,n=Number(s)
if(key==='AC'||s==='Error'){first=op=null;replace=false;o.textContent='0';return}
if(key==='±'||key==='%'){o.textContent=String(key==='±'?-n:n/100);return}
if(/[0-9.]/.test(key)){if(replace)s='0';replace=false;if(key==='.'&&s.includes('.'))return;if(s.length<13)o.textContent=s==='0'&&key!=='.'?key:s+key;return}
if(first!==null&&(!replace||key==='=')){n={'+':first+n,'−':first-n,'÷':first/n,'×':first*n}[op];o.textContent=Number.isFinite(n)?String(+n.toPrecision(11)):'Error'}
replace=true;first=key==='='?null:n;op=key
}
function popup(el,html){
pop.className='';pop.innerHTML=html;pop.hidden=false;let box=el.getBoundingClientRect()
pop.style.left=Math.max(8,Math.min(innerWidth-pop.offsetWidth-8,box.left))+'px'
}
function menu(n,el){
const menus={
Qiance:[['About Qiance Tang','go:About Me'],['Desktop settings','app:Settings'],['Leave a note','app:Notes']],
App:[[win.hidden?'About Me':'Open '+current,win.hidden?'go:About Me':'app:'+current],['Desktop settings','app:Settings'],['Show desktop','min']],
File:[['New note','app:Notes'],['Open Resume','paper:Resume'],['Search papers','search'],['Close window','close']],
View:[['As icons','icons'],['As list','list'],['Desktop settings','app:Settings']],
Go:['Desktop',...roots].map(n=>[n,'go:'+n]),
Window:[['Minimize','min'],['Zoom','zoom'],...apps.map(n=>[n,'app:'+n])],
Help:[['How to explore','help'],['Contact Qiance','app:Notes']]}
if(n==='Network')return popup(el,'<p>'+icon('wifi')+(navigator.onLine?'Connected':'Offline')+'</p>')
popup(el,menus[n].map(([t,a])=>B(a,t)).join(''))
}
function search(){
popup(bar.children[0],'<input placeholder="Search papers or projects" type="search" aria-label="Search papers"><div></div>')
pop.classList.add('spot');let q=$('#popup input')
q.oninput=()=>{let list=work.filter(w=>w.slice(0,5).join(' ').toLowerCase().includes(q.value.trim().toLowerCase()));q.nextElementSibling.innerHTML=list.map(w=>B('go:'+w[0],icon('folder')+w[0])).join('')||'<p>No matching papers</p>'}
q.onkeydown=e=>{if(e.key==='Enter')$('#popup button')?.click()};q.oninput();q.focus()
}
const systemNight=matchMedia('(prefers-color-scheme:dark)')
function appearance(){
 const dark=prefs.appearance==='Night'||prefs.appearance!=='Day'&&systemNight.matches
 document.body.classList.toggle('night',dark)
 $('meta[name="theme-color"]').content=dark?'#0d192a':'#1766b8'
}
systemNight.onchange=appearance
function applyPrefs(){
appearance()
document.body.dataset.weather=prefs.weather||'Clear'
const sky=$('#weather'),r=Math.random
if(prefs.weather!=='Snow')sky.replaceChildren()
else if(!sky.childElementCount)sky.innerHTML=range(Math.min(96,Math.max(28,Math.round(innerWidth*innerHeight/18000)))).map(()=>`<i style="left:${r()*100}%;--z:${r()};--wind:${r()*100-50}px;animation-delay:-${r()*40}s"></i>`).join('')
document.body.classList.toggle('large',prefs.large)
document.body.classList.toggle('still',!prefs.motion);opts('desktop',prefs)
}
document.onchange=e=>{let k=e.target.dataset.pref;if(k){prefs[k]=e.target.type==='checkbox'?e.target.checked:e.target.value;applyPrefs()}}
function zoom(){
 if(win.inert||mobile())return
 const from=win.getBoundingClientRect()
 stopFlight()
 if(win.classList.toggle('max')){normalStyle=win.style.cssText;win.removeAttribute('style')}
 else win.style.cssText=normalStyle
 const to=win.getBoundingClientRect()
 if(prefs.motion)flight=win.animate([
  {transform:'translate('+(from.x-to.x)+'px,'+(from.y-to.y)+'px) scale('+from.width/to.width+','+from.height/to.height+')'},
  {transform:'none'}
 ],{duration:330,easing:'cubic-bezier(.22,.7,.21,1)'})
}
document.addEventListener('click',e=>{
let el=e.target.closest('[data-do]')
if(!el&&pop.contains(e.target))return
let [a,n]=(el?.dataset.do||'').split(':')
let same=pop.dataset.menu===n&&!pop.hidden;pop.hidden=true;pop.className='';pop.dataset.menu=''
if(a==='menu'){if(!same){pop.dataset.menu=n;menu(n,el)}return}
switch(a){
case 'go':go(n);break
case 'jump':document.getElementById(n).scrollIntoView({block:'start'});break
case 'app':show(n);break
case 'search':search();break
case 'help':popup(bar.children[0],'<h3>Explore the desktop</h3><p>Open a folder or search for a paper. Use the Dock to switch apps. Write to Qiance in Notes.</p><p>Move the pointer or tap a hillside to guide the cow. Look for daisies and tufts of grass.</p>');break
case 'back':case 'next':index+=a==='back'?-1:1;where=trail[index];finder();break
case 'layout':case 'icons':case 'list':prefs.list=a==='layout'?!prefs.list:a==='list';applyPrefs();show(current==='Preview'&&!file?'Preview':'Finder');break
case 'paper':openPDF(n);break
case 'min':case 'close':if(!win.hidden)hide(a==='close');break
case 'zoom':if(!win.hidden)zoom();break
case 'event':month=new Date(milestones[n][0].slice(0,7)+'-01T12:00');calendar();break
case 'month':month=+n?new Date(month.getFullYear(),month.getMonth()+Number(n),1):new Date();calendar();break
case 'calc':calc(n);break
case 'stopwatch':if(since){sw+=Date.now()-since;since=0;el.textContent='Start'}else{since=Date.now();el.textContent='Pause'}tickClock();break
case 'reset':since=sw=0;$('[data-do=stopwatch]').textContent='Start';tickClock();break
case 'timer':if($('#seconds').reportValidity()&&+$('#seconds').value>0){end=Date.now()+$('#seconds').value*1000;tickClock()}break
case 'cancel':end=0;$('#timer').textContent='';break
}
})
document.onkeydown=e=>{
if(e.key==='Escape'){if(!pop.hidden)pop.hidden=true;else hide(false)}
if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();search()}
if(e.key==='Enter'&&document.activeElement.closest('button'))return
if(current==='Calculator'&&!win.hidden&&pop.hidden&&/^(\d|[+./*=\-]|Enter|Backspace)$/.test(e.key)){e.preventDefault();calc(({'/':'÷','-':'−','*':'×',Enter:'=',Backspace:'AC'})[e.key]||e.key)}
}
$('#titlebar').onpointerdown=e=>{
if(flight?.playState==='running'||mobile()||win.classList.contains('max')||e.target.closest('button,a'))return
let dx=e.clientX-win.offsetLeft,dy=e.clientY-win.offsetTop
let h=e.currentTarget;h.setPointerCapture(e.pointerId);h.onpointermove=p=>{
win.style.margin='0';win.style.left=Math.max(0,Math.min(innerWidth-win.offsetWidth,p.clientX-dx))+'px'
win.style.top=Math.max(34,Math.min(innerHeight-win.offsetHeight-5,p.clientY-dy))+'px'
};h.onlostpointercapture=()=>h.onpointermove=null
}
addEventListener('resize',()=>{tickClock();normalStyle='';win.removeAttribute('style')})
$('#titlebar').ondblclick=e=>{if(!e.target.closest('button,a'))zoom()}
applyPrefs();menuBar();setInterval(tickClock,500)
