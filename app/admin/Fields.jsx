'use client'
import {useState} from 'react'
import {request,origin} from '../content'
const media=/^(image|src|logo|brandImage|signatureImage|portrait|resumePdf|artImage)$/
const names={src:'Cover image',resumePdf:'Résumé PDF',accent:'Italic line',ids:'Gallery order',who:'Connector',first:'First line',second:'Second line',prints:'Photo prints',cvBadge:'Résumé badge',quickReplies:'Search replies'}
const label=k=>names[k]||k.replace(/([A-Z])/g,' $1').replace(/^./,c=>c.toUpperCase())
const hide=['accessibleTitle','portraitCaption','context']
const newId=()=>'custom-'+crypto.randomUUID().slice(0,12)
function make(k,a,c){
 const id=newId()
 if(k==='catalog')return {id,title:'New project',kind:'Project',caption:'',body:'',src:'',logo:'',visible:true}
 if(k==='slides')return {id:c.catalog.find(x=>!a.some(y=>y.id===x.id))?.id||c.catalog[0].id,name:'New project',verb:'build',noun:'products',who:'for',ending:'people.',tags:'',result:'',visible:true}
 if(k==='ids')return c.catalog.find(x=>!a.includes(x.id))?.id||c.catalog[0].id
 if(k==='paragraphs'||k==='tags')return ''
 const item=structuredClone(a[a.length-1])
 if(typeof item==='string')return ''
 if(item.id)item.id=id
 for(const key in item)if(typeof item[key]==='string'&&key!=='id')item[key]=''
 if(item.entries)item.entries=[make('entries',item.entries,c)]
 if('title'in item)item.title='New entry'
 if('label'in item)item.label='New link'
 if('visible'in item)item.visible=true
 return item
}
function Asset({k,value,set,ctx}){
 const pdf=k==='resumePdf'
 async function upload(e){
  const file=e.target.files[0];e.target.value=''
  if(!file)return
  const ext={'image/png':'png','image/webp':'webp','image/jpeg':'jpg','image/avif':'avif','application/pdf':'pdf'}[file.type]
  if(!ext||pdf!==(ext==='pdf')||file.size>5242880)return ctx.warn('Choose a supported file up to 5 MB.')
  ctx.lock(true)
  try{
   const path='portfolio-media/'+crypto.randomUUID()+'.'+ext
   await request('/storage/v1/object/'+path,{token:ctx.token,upload:file})
   set(origin+'/storage/v1/object/public/'+path)
   ctx.warn('Uploaded. Publish to update the page.')
  }catch(e){ctx.warn(e.message)}finally{ctx.lock(false)}
 }
 return <div className="asset">
 {value&&!pdf&&/^(https:\/\/|\/[^/])/.test(value)&&<img src={value} alt={label(k)}/>}
 <label>{label(k)}<input value={value} placeholder="Paste a URL or upload" onChange={e=>set(e.target.value)}/></label>
 <label className="pick">Upload {pdf?'PDF':'image'}<input type="file" accept={pdf?'application/pdf':'image/jpeg,image/png,image/webp,image/avif'} onChange={upload}/></label>
 </div>
}
export function Field({k,value:v,set,ctx,parent}){
 const [search,filter]=useState('')
 const c=ctx.doc
 if(k==='project'||k==='idsItem'||(k==='id'&&['slides','prints'].includes(parent)))
 return <label>{k==='project'?'Linked project':'Portfolio item'}<select value={v} onChange={e=>set(e.target.value)}>
 {k==='project'&&<option value="">None</option>}{c.catalog.map(x=><option key={x.id} value={x.id}>{x.title||x.caption||x.id}</option>)}</select></label>
 if(k==='id'||hide.includes(k)||(parent==='hero'&&k==='position'))return null
 if(Array.isArray(v)){
  const fixed=['cards','prints'].includes(k)
  function move(i,j){const a=v.slice();a.splice(j,0,...a.splice(i,1));set(a)}
  return <div className="stack"><div className="row"><b>{label(k)} · {v.length}</b>
  {!fixed&&<button onClick={()=>{filter('');set([...v,make(k,v,c)])}}>+ Add</button>}</div>
  {v.length>8&&<input placeholder="Filter items" aria-label="Filter items" value={search} onChange={e=>filter(e.target.value)}/>}
  {v.map((x,i)=>{
   const title=typeof x==='string'?(k==='ids'?c.catalog.find(p=>p.id===x)?.title:x):x.title||x.question||x.label||x.name||x.caption||x.first||x.answer||x.id
   if(v.length>8&&search&&!String(title).toLowerCase().includes(search.toLowerCase()))return null
   return <details key={i}><summary>{i+1}　{String(title||'New item').slice(0,72)}</summary>
   <div className="inside"><div className="row"><button disabled={!i} onClick={()=>move(i,i-1)}>↑ Up</button><button disabled={i===v.length-1} onClick={()=>move(i,i+1)}>↓ Down</button>
   {!fixed&&v.length>1&&<button className="remove" onClick={()=>{
    if(!confirm('Remove this item from the draft?'))return
    if(k==='catalog')ctx.remove(x.id)
    else set(v.filter((_,j)=>j!==i))
   }}>Remove</button>}</div>
   <Field k={k+'Item'} parent={k} value={x} ctx={ctx} set={val=>set(v.map((old,j)=>i===j?val:old))}/></div></details>
  })}</div>
 }
 if(v&&typeof v==='object')return <div className="stack">{Object.entries(v).map(([name,val])=><Field key={name} k={name} parent={k.endsWith('Item')?parent:k} value={val} ctx={ctx} set={next=>set({...v,[name]:next})}/>)}</div>
 if(media.test(k))return <Asset k={k} value={v||''} set={set} ctx={ctx}/>
 if(typeof v==='boolean')return <label className="toggle">{label(k)}<input type="checkbox" checked={v} onChange={e=>set(e.target.checked)}/></label>
 if(typeof v==='number')return <label>{label(k)}<input type="number" value={v} onChange={e=>set(Number(e.target.value))}/></label>
 const multi=/body|answer|copy|summary|paragraph|heading|title|description|contactHeading/i.test(k)||String(v).length>90
 const props={value:v??'',onChange:e=>set(e.target.value)}
 return <label>{label(k.replace(/Item$/,''))}{multi?<textarea rows={Math.min(10,Math.max(2,Math.ceil(String(v).length/60)))} {...props}/>:<input {...props}/>}</label>
}
