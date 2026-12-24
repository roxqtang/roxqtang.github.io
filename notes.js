// Public project coordinates only. Never put a server key in this file.
const endpoint='https://shymlgheexslhsypbzlh.supabase.co',publishable='sb_publishable_bRfu31UZoWPS9tXESOJWrg_U6EJ3jle'
let auth,session,letters=null,expiry,version=0
const noteBox=panes.Notes
const draftKey='qiance-note',authKey='sb-'+new URL(endpoint,location.href).hostname.split('.')[0]+'-auth-token'
let draft={}
try{draft=JSON.parse(sessionStorage.getItem(draftKey))||{}}catch{}
function stash(){try{sessionStorage.setItem(draftKey,JSON.stringify(draft))}catch{}}
async function request(method,payload,token){
  if(!endpoint)throw Error('Not connected')
  const res=await fetch(endpoint+'/functions/v1/notes',{method,body:JSON.stringify(payload),cache:'no-store',signal:AbortSignal.timeout(12000),headers:{apikey:publishable,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})}})
  if(!res.ok)throw Error('Request failed')
  return res.json()
}
function notesView(){
 $('#title').textContent=letters===null?'Leave a note for Qiance':'Inbox'
 if(letters!==null){if(!noteBox.querySelector('.reader'))inbox();return}
 if(noteBox.querySelector('form'))return
 noteBox.innerHTML='<form><h2>Leave a note for Qiance</h2><div class="buttons"><input name="sender" maxlength="80" placeholder="Name (optional)" aria-label="Name"><input type="email" name="email" maxlength="254" aria-label="Email" placeholder="Email (optional)"></div><small>Add your email if you’d like a reply. Only Qiance can read your message.</small><textarea name="message" maxlength="4000" required aria-label="Message" placeholder="Write a message…"></textarea><div role="status"></div><div class="buttons"><button type="reset">Clear draft</button><button type="submit" class="primary">'+icon('send')+' Send to Qiance</button></div></form>'
 const f=noteBox.querySelector('form'),status=f.querySelector('[role=status]'),send=f.querySelector('[type=submit]')
 const offline='Inbox unavailable. You can email <a href="mailto:'+mail+'">'+mail+'</a>.'
 if(!endpoint){status.innerHTML=offline;send.disabled=true}
 for(const k of ['sender','email','message'])f.elements[k].value=draft[k]||''
 f.oninput=()=>{draft=Object.fromEntries(new FormData(f));stash();if(endpoint)status.textContent=''}
 f.onreset=()=>{draft={};stash();status.innerHTML=endpoint?'':offline}
 f.onsubmit=async e=>{
   e.preventDefault();if(!endpoint||send.disabled)return
   if(!draft.message?.trim()){status.textContent='Write a message before sending.';return}
   draft.id??=crypto.randomUUID();stash()
   const {id,sender,email,message}=draft
   for(const el of f.elements)el.disabled=true
   status.textContent='Sending…'
   try{
     const r=await request('POST',{id,name:sender.trim(),email:email.trim(),message})
     if(!r.saved)throw Error()
     f.reset();status.textContent='Your note has been submitted.';send.textContent='Send to Qiance'
   }catch{status.innerHTML='Delivery unconfirmed. Your draft is here. <a href="mailto:'+mail+'">Email Qiance</a>';send.textContent='Try again'}
   finally{for(const el of f.elements)el.disabled=false}
 }
}
function clearInbox(){
 version++;clearTimeout(expiry);session=null;letters=null;noteBox.replaceChildren()
 if(current==='Notes')notesView()
}
function ownerControl(msg=''){
 let a=$('#auth');if(!a)return
 if(!endpoint){a.textContent='Inbox connection pending.';return}
 a.innerHTML='<button class="primary">'+(session?'Sign out':'Sign in with GitHub')+'</button> '+esc(msg)
 a.firstChild.onclick=async()=>{
   if(session){
     clearInbox();a.textContent='Signing out…'
     try{await auth.auth.signOut({scope:'local'})}
     catch{}finally{sessionStorage.removeItem(authKey);ownerControl()}
     return
   }
   try{await client();const {error}=await auth.auth.signInWithOAuth({provider:'github',options:{redirectTo:location.origin+location.pathname}});if(error)throw error}
   catch{ownerControl('Sign-in unavailable.')}
 }
}
async function client(){
 if(auth)return auth
 const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2.57.4?bundle')
 auth=createClient(endpoint,publishable,{auth:{flowType:'pkce',storageKey:authKey,storage:sessionStorage,autoRefreshToken:false,detectSessionInUrl:false}})
 return auth
}
async function loadInbox(){
 const v=++version
 try{
   const code=new URLSearchParams(location.search).get('code')
   if(!code){
     const saved=JSON.parse(sessionStorage.getItem(authKey))
     if(!saved||saved.expires_at*1000<=Date.now()){
       sessionStorage.removeItem(authKey);clearInbox();ownerControl();return
     }
   }
   await client()
   if(code){history.replaceState({},'',location.pathname);const {error}=await auth.auth.exchangeCodeForSession(code);if(error)throw error}
   const {data}=await auth.auth.getSession()
   if(v!==version)return
   if(!data.session){clearInbox();ownerControl();if(code){show('Settings');ownerControl('Sign-in was not completed.')}return}
   const items=await request('GET',undefined,data.session.access_token)
   if(v!==version)return
   session=data.session;letters=items;noteBox.replaceChildren();clearTimeout(expiry)
   expiry=setTimeout(()=>{sessionStorage.removeItem(authKey);clearInbox();ownerControl('Session expired.')},Math.max(0,session.expires_at*1000-Date.now()))
   ownerControl();if(code||current==='Notes')show('Notes')
 }catch{if(v===version){clearInbox();if(!session)show('Settings');ownerControl('Inbox access unavailable.')}}
}
function inbox(){
 noteBox.innerHTML='<aside><h3>Inbox</h3>'+B('refresh','Refresh')+'</aside><div class="reader">Select a note</div>'
 let side=noteBox.firstChild,r=side.nextSibling;side.querySelector('button').onclick=loadInbox
 if(!letters.length)side.append('No messages yet.')
 for(const item of letters){
   let b=document.createElement('button');side.append(b)
   const sent=new Date(item.created_at).toLocaleString('en-US',{dateStyle:'medium',timeStyle:'short'})
   function label(){b.textContent=(item.seen?'':'● ')+(item.name||'Anonymous')+' · '+item.message.slice(0,32);const stamp=document.createElement('small');stamp.textContent=sent;stamp.style.display='block';b.append(stamp)}
   label();b.onclick=async()=>{
     const pos=side.scrollTop;r.classList.add('active');r.innerHTML='<button>‹ Inbox</button><h2>'+esc(item.name||'Anonymous')+'</h2><small>'+sent+' '+esc(item.email)+'</small><hr>'+esc(item.message)
     r.firstChild.onclick=()=>{r.classList.remove('active');side.scrollTop=pos}
     if(!item.seen)try{await request('PATCH',{id:item.id},session.access_token);item.seen=true;label()}catch{clearInbox()}
   }
 }
}
if(endpoint){
 const query=new URLSearchParams(location.search)
 if(query.has('error')){history.replaceState({},'',location.pathname);show('Settings');ownerControl('Sign-in was cancelled.')}
 else if(query.has('code'))loadInbox()
 else try{if(sessionStorage.getItem(authKey))loadInbox()}catch{}
 addEventListener('pagehide',()=>{if(session){clearInbox();ownerControl()}else version++})
 addEventListener('pageshow',e=>{if(e.persisted&&sessionStorage.getItem(authKey))loadInbox()})
}
