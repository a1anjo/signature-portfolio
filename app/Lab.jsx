'use client'

import {useRef, useState} from 'react'
import {Modal} from './shared'
import LabScreen from './LabScreens'
import {useCMS} from './cms-context'
import {localAllowed} from './cms-data'

function SiteLink({entry, children, ...props}) {
  return <a href={entry.url} target="_blank" rel="noopener noreferrer"
    aria-label={'Open '+entry.title+' in a new tab'} {...props}>
    {children}
  </a>
}

const number = n => String(n).padStart(2,'0')

function Window({entry}) {
  return <span className="lab-window">
    <span className="lab-bar"><i/><i/><i/><span>{entry.title}</span></span>
    {entry.image?<img src={entry.image} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<LabScreen id={entry.id}/>}
  </span>
}

function ProjectView({entries,index, close, move}) {
  const entry = entries[index]
  const demo = entry.id==='night'&&!entry.image
  return <Modal label={entry.title} close={close} step={move}>
    <article className="lab-detail" key={entry.id}>
      <div className="lab-view">
        {demo ? <LabScreen id={entry.id} interactive/> : <Window entry={entry}/>}
      </div>
      <div className="lab-caption" aria-live="polite">
        <small>{entry.kind}{entry.kind==='Product' && ' · Interface concept'}</small>
        <h3>{entry.title}</h3>
        <p>{entry.body}</p>
        {entry.url && <SiteLink className="lab-open" entry={entry}>Open ↗</SiteLink>}
      </div>
    </article>
  </Modal>
}

// Measure the arc in fractions of the stage width. Hit targets don't move when
// a preview lifts, so skimming across the windows never chases a moving edge.
function position(i, selected,count) {
  const depth = (i-selected+count)%count
  const t = count===1?0:i/(count-1)*2-1
  return {
    '--depth':depth, '--rank':count-depth, '--arc-rank':count-i,
    '--rest-x':(depth*2.15-6)+'cqw', '--rest-y':(-Math.sin(depth*Math.PI/count)*2.6)+'cqw',
    '--rest-tilt':(-3+depth*1.6)+'deg',
    '--arc-x':(t*35.8)+'cqw','--arc-y':(3+t*t*5.3)+'cqw',
    '--arc-tilt':(t*9)+'deg',
    '--bubble-shift':i===0?'13.85cqw':i===count-1?'-13.85cqw':'0cqw',
    '--hit-left':(i===0?1:50+(t-1/Math.max(1,count-1))*35.8)+'%',
    '--hit-right':(i===count-1?1:50-(t+1/Math.max(1,count-1))*35.8)+'%'
  }
}

export default function Lab() {
  const c=useCMS(), entries=c.lab.entries.filter(e=>e.visible).map(e=>({...e,url:localAllowed(c,e.url)?e.url:""}));
  return entries.length?<LabBody entries={entries} lab={c.lab}/>:null
}
function LabBody({entries,lab}) {
  const count=entries.length,wrap=n=>(n+count)%count
  const [selected,select] = useState(0)
  const [hover,highlight] = useState(null)
  const [spread,expand] = useState(false)
  const [open,setOpen] = useState(false)
  const touch = useRef(null)
  const suppressTap = useRef(false)
  const index = hover ?? selected
  const cue = useRef(null)

  // Move just the label. The link itself stays still under the pointer.
  function follow(e) {
    const badge = cue.current
    if(e.pointerType!=='mouse' || !e.target.closest('a[data-lab-site]')) {
      badge.hidden=true
      return
    }
    const rect = e.currentTarget.getBoundingClientRect()
    badge.hidden=false
    const x = Math.min(e.clientX-rect.left+13,rect.width-badge.offsetWidth-6)
    badge.style.transform='translate3d('+x+'px,'+(e.clientY-rect.top+12)+'px,0)'
  }

  function reset() {
    if(cue.current)cue.current.hidden=true
    expand(false)
    highlight(null)
  }
  function inspect(i) {
    reset()
    select(i)
    setOpen(true)
  }
  function move(delta) {
    const next = wrap(selected+delta)
    select(next)
    highlight(spread ? next : null)
  }
  function point(e,i) {
    if(e.pointerType==='mouse' && !open && window.matchMedia('(min-width:900px) and (hover:hover) and (pointer:fine)').matches) {
      expand(true)
      highlight(i)
    }
  }
  function keys(e) {
    if (open || !['ArrowRight','ArrowLeft'].includes(e.key)) return
    e.preventDefault()
    const next = wrap(index + (e.key==='ArrowRight'?1:-1))
    select(next)
    highlight(spread ? next : null)
    if(e.target.closest('.lab-index')) {
      e.currentTarget.querySelectorAll('.lab-index li')[next].querySelector('a,button').focus({preventScroll:true})
    }
  }
  function start(e) {
    suppressTap.current=false
    if(e.pointerType==='mouse')return
    reset()
    touch.current=[e.clientX,e.clientY]
  }
  function end(e) {
    if(!touch.current) return
    const [x,y]=touch.current
    touch.current=null
    const dx=e.clientX-x
    if(Math.abs(dx)>32 && Math.abs(dx)>Math.abs(e.clientY-y)){
      suppressTap.current=true
      move(dx<0?1:-1)
    }
  }

  return <section id="lab" className="lab" aria-labelledby="lab-title">
    <header>
      <p className="lab-eyebrow"><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M5 1h10v2h-1v5h1v2h1v2h2v2h1v4H1v-4h1v-2h2v-2h1V8h1V3H5zM8 3v6H7v2H6v1h8v-1h-1V9h-1V3zM6 14v2h2v-2zm5-1v2h2v-2z"/></svg>{lab.eyebrow}</p>
      <h2 className="big" id="lab-title">{lab.title.endsWith(".")?<>{lab.title.slice(0,-1)}<span>.</span></>:lab.title}</h2>
    </header>
    <div className={'lab-panel'+(spread?' spread':'')+(hover!=null?' inspecting':'')}
      onPointerEnter={e=>point(e,null)} onPointerMove={follow} onPointerLeave={reset} onKeyDown={keys}
      onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))reset()}}>
      <div className="lab-stage" onPointerDown={start} onPointerUp={end} onPointerCancel={()=>{touch.current=null}}>
        <div className="lab-status" aria-live="polite" aria-atomic="true">
          <span><i/>{entries[index].kind}<span className="sr-only">{' · '+entries[index].title}</span></span>
          <span><b>{number(index+1)}</b> / {number(count)}</span>
        </div>
        {entries[selected].url && <SiteLink className="lab-open lab-touch" entry={entries[selected]}
          onClick={e=>{if(suppressTap.current)e.preventDefault()}}>Open ↗</SiteLink>}
        <div className="lab-windows">
          {entries.map((entry,i)=>(
            <div className={'lab-slot'+(i===index?' current':'')} key={entry.id} style={position(i,selected,count)}>
              <div className="lab-float" aria-hidden="true">
                <Window entry={entry}/>
                {i===hover && <div className="lab-tip">
                  <strong>{entry.title}</strong><span>{entry.note}</span><b className="lab-open">{entry.url?'Open ↗':'Preview'}</b>
                </div>}
              </div>
              {entry.url ?
                <SiteLink className="lab-hit" entry={entry} tabIndex={-1} data-lab-site="" draggable={false}
                  onPointerEnter={e=>point(e,i)} onPointerLeave={()=>highlight(null)}
                  onClick={e=>{if(suppressTap.current)e.preventDefault()}}/> :
                <button type="button" className="lab-hit" tabIndex={-1} aria-label={'View '+entry.title}
                  onPointerEnter={e=>point(e,i)} onPointerLeave={()=>highlight(null)}
                  onClick={()=>{if(!suppressTap.current)inspect(i)}}/>}
            </div>
          ))}
        </div>
        {[-1,1].map(d=><button key={d} type="button" className={'lab-arrow '+(d===1?'next':'prev')}
          aria-label={d===1?'Next project':'Previous project'}
          onClick={()=>{if(!suppressTap.current)move(d)}}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
        </button>)}
      </div>
      <ul className="lab-index">
        {entries.map((entry,i)=><li key={entry.id}
          onPointerEnter={e=>point(e,i)} onPointerLeave={()=>highlight(null)}
          onFocus={e=>{if(e.target.matches(':focus-visible')){select(i);highlight(null)}}}
          data-current={i===index?'true':undefined}>
          {entry.url ? <>
            <SiteLink entry={entry} data-lab-site="">
              <strong>{entry.title}<span aria-hidden="true">↗</span></strong>
            </SiteLink>
            <button type="button" className="lab-summary" onClick={()=>inspect(i)} aria-haspopup="dialog"
              aria-label={'Preview '+entry.title+' · '+entry.caption}>{entry.caption}</button>
          </> :
            <button type="button" onClick={()=>inspect(i)} aria-haspopup="dialog">
              <strong>{entry.title}</strong>
              <span className="lab-summary">{entry.caption}</span>
            </button>}
        </li>)}
      </ul>
      <span className="lab-open lab-cue" ref={cue} aria-hidden="true" hidden>Open ↗</span>
    </div>
    {open && <ProjectView entries={entries} index={selected} close={()=>setOpen(false)} move={move}/>}
  </section>
}
