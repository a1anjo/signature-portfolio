'use client'
import {useState,useEffect} from 'react'
import {Field} from './Fields'
import {origin,ready,request,readSite} from '../content'
import './studio.css'
const sections={hero:'Introduction',story:'My story',catalog:'Projects & photos',selectedWork:'Selected work',expertise:'Expertise',lab:'The Lab',beyond:'Beyond work',gallery:'Play gallery',resume:'Résumé',faq:'Small talk',navigation:'Navigation & contact',footer:'Footer',sections:'Section visibility',pages:'Page visibility'}
const tips={catalog:'Add projects and photos here. Feature them in Selected work or Play gallery.',hero:'Use a wide portrait with the face near the middle. Line breaks control the desktop headline.',navigation:'Upload a PDF here to change your résumé download.',selectedWork:'Each slide links to an item in Projects & photos.',pages:'Hiding a page removes it from view. All published content remains public.',gallery:'Use the item selectors to arrange your gallery.'}
const draft='portfolio.draft',session='studio.access'
function validate(doc){
 try{new Intl.DateTimeFormat('en',{timeZone:doc.footer.timezone})}catch{throw Error('Enter a valid time zone in Footer, such as Asia/Kolkata.')}
 if(!doc.hero.portrait||!doc.hero.heading.trim())throw Error('Add a portrait and headline.')
 function walk(o){
  for(const [k,v] of Object.entries(o)){
   if(v&&typeof v==='object')walk(v)
   if(typeof v==='string'&&v&&/^(url|linkedin|github|logo|src|image|portrait|signatureImage|artImage|resumePdf|brandImage)$/.test(k)&&! /^(https:\/\/|mailto:|tel:|\/(?![\/\\])|#)/i.test(v))throw Error('Check '+k+' — use an HTTPS link or a path starting with /.')
  }
 }
 walk(doc)
}
export default function Studio(){
 const [token,auth]=useState(''),[email,mail]=useState(''),[busy,lock]=useState(false),[message,warn]=useState(''),[active,select]=useState('hero')
 const [live,baseline]=useState(null),[doc,change]=useState(null),[rev,version]=useState(0)
 const dirty=doc!==live
 async function google(){
  lock(true);warn('')
  try{
   const encode=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
   const verifier=encode(crypto.getRandomValues(new Uint8Array(48)))
   const challenge=encode(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)))
   sessionStorage.setItem('studio.pkce',verifier)
   const params=new URLSearchParams({provider:'google',redirect_to:location.origin+'/admin/',code_challenge:challenge,code_challenge_method:'s256',prompt:'select_account'})
   location.assign(origin+'/auth/v1/authorize?'+params)
  }catch{warn('Enable browser storage and try again.');lock(false)}
 }
 async function enter(t){
  lock(true)
  try{
   if(await request('/rest/v1/rpc/portfolio_owner',{token:t,body:{}})!==true)throw Error('Only the verified portfolio owner can edit.')
   const row=await readSite()
   let saved
   try{saved=JSON.parse(localStorage.getItem(draft))}catch{}
   const restore=saved?.rev===row.revision&&saved?.doc
   baseline(row.content);change(restore||row.content);version(row.revision)
   warn(restore?'Recovered your draft from this browser.':'')
   auth(t);sessionStorage.setItem(session,t)
  }catch(e){sessionStorage.removeItem(session);warn(e.message)}finally{lock(false)}
 }
 useEffect(()=>{
  const h=new URLSearchParams(location.hash.slice(1))
  const query=new URLSearchParams(location.search)
  const code=query.get('code')
  const error=query.get('error_description')||h.get('error_description')
  if(code||error){
   history.replaceState(null,'',location.pathname)
   const code_verifier=sessionStorage.getItem('studio.pkce')
   sessionStorage.removeItem('studio.pkce')
   if(error){warn(error);return}
   if(!code_verifier){warn('Start sign-in again in this tab.');return}
   lock(true)
   request('/auth/v1/token?grant_type=pkce',{body:{auth_code:code,code_verifier}})
    .then(data=>enter(data.access_token)).catch(e=>{lock(false);warn(e.message)})
   return
  }
  const t=h.get('access_token')||sessionStorage.getItem(session)
  if(location.hash)history.replaceState(null,'',location.pathname)
  if(t)enter(t)
  else if(h.has('error_description'))warn(h.get('error_description'))
 },[])
 useEffect(()=>{
  if(!dirty||!doc)return
  try{localStorage.setItem(draft,JSON.stringify({rev,doc}))}catch{warn('Storage full. This draft cannot be recovered after a refresh.')}
 },[doc,rev,dirty])
 async function login(e){
  e.preventDefault();lock(true)
  try{
   if(email.trim().toLowerCase()!=='alanjosephv29@gmail.com')throw Error('Use the portfolio owner email.')
   await request('/auth/v1/otp?redirect_to='+encodeURIComponent(location.origin+'/admin/'),{body:{email:email.trim().toLowerCase(),create_user:true}})
   warn('Open the sign-in link in your email to continue.')
  }catch(e){warn(e.message)}finally{lock(false)}
 }
 async function publish(){
  lock(true)
  try{
   validate(doc)
   const n=await request('/rest/v1/rpc/publish_portfolio',{token,body:{doc,expected:rev}})
   version(n);baseline(doc);localStorage.removeItem(draft);warn('Published. Refresh the public page to see your changes.')
  }catch(e){warn(e.message+' Your draft is still here.')}finally{lock(false)}
 }
 function remove(id){
  if(doc.beyond.prints.some(p=>p.id===id))return warn('Replace this photo in Beyond work before removing it.')
  const d=structuredClone(doc)
  d.catalog=d.catalog.filter(x=>x.id!==id)
  d.selectedWork.slides=d.selectedWork.slides.filter(x=>x.id!==id)
  d.gallery.ids=d.gallery.ids.filter(x=>x!==id)
  for(const s of d.resume.sections)for(const x of s.entries)if(x.project===id)x.project=''
  change(d);warn('Removed the item and its related links from this draft.')
 }
 if(!token)return <main className="studio gate"><form onSubmit={login}>
 <span className="stamp">AJ　 /　 PORTFOLIO</span><h1>Studio</h1>
 <p>{ready?'Choose the Google account that owns this portfolio.':'Editing is offline until Supabase is connected.'}</p>
 <button type="button" className="primary" disabled={!ready||busy} onClick={google}>Continue with Google</button>
 <details style={{marginTop:20}}><summary style={{cursor:"pointer"}}>Use an email link instead</summary><label style={{marginTop:14}}>Email address<input required autoComplete="email" type="email" value={email} onChange={e=>mail(e.target.value)}/></label>
 <button className="primary" disabled={!ready||busy}>{busy?'Please wait…':'Send sign-in link　↗'}</button></details>
 <p role="status">{message}</p><a href="/">← Back to portfolio</a></form></main>
 return <main className="studio desk">
 <aside><span className="stamp">AJ　 /　 STUDIO</span><nav>{Object.entries(sections).map(([id,title])=><button disabled={busy} key={id} aria-current={active===id} onClick={()=>{select(id);window.scrollTo(0,0)}}>{title}</button>)}</nav>
 <button disabled={busy} onClick={async()=>{sessionStorage.removeItem(session);auth('');warn('');await request('/auth/v1/logout',{token,method:'POST'}).catch(()=>{})}}>Sign out</button></aside>
 <section><header><a href="/" target="_blank" rel="noopener">View site ↗</a><span>{dirty?'Draft':'Live · v'+rev}</span>
 <button disabled={!dirty||busy} onClick={()=>{if(confirm('Discard all unpublished edits?')){change(live);localStorage.removeItem(draft);warn('')}}}>Discard</button>
 <button className="primary" disabled={!dirty||busy} onClick={publish}>{busy?'Working…':'Publish changes'}</button></header>
 <div className="sheet"><div role="status">{message}</div><h1>{sections[active]}</h1>
 <p>{tips[active]||'Edit your content and publish when ready.'} Drafts stay in this browser. Uploads are public immediately, up to 5 MB each.</p>
 <fieldset disabled={busy}><Field key={active} k={active} value={doc[active]} ctx={{doc,token,warn,lock,remove}} set={value=>{
  const d={...doc,[active]:value}
  if(active==='navigation'&&value.resumePdf!==doc.navigation.resumePdf)d.faq={...doc.faq,quickReplies:doc.faq.quickReplies.map(q=>q.url===doc.navigation.resumePdf?{...q,url:value.resumePdf}:q)}
  change(d);warn('')
 }}/></fieldset></div></section></main>
}
