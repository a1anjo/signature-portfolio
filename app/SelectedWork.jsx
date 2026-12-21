'use client'

import {useEffect,useRef,useState} from 'react'
import {Art} from './Art'

import {useCMS} from './cms-context'
const interval=4400

// Every replacement shares a fixed baseline. The outgoing and incoming words
// overlap without affecting the grid or pushing the artwork around.
function Roll({value,previous,revision,className='',delay=0,render=v=>v}){
  const changing=previous!=null&&previous!==value
  return <span className={'kinetic-roll '+className} aria-hidden="true" style={{'--roll-delay':delay+'ms'}}>
    {changing&&<span key={'old-'+revision} className="kinetic-out">{render(previous)}</span>}
    <span key={'new-'+revision} className={changing?'kinetic-in':'kinetic-still'}>{render(value)}</span>
  </span>
}
function verbLine(word){return <>I <em>{word}</em></>}

export default function SelectedWork({items,open,dialogOpen}){
  const c=useCMS(), slides=c.selectedWork.slides.filter(s=>s.visible&&items.some(x=>x.id===s.id))
  const section=useRef(null)
  const [position,setPosition]=useState({current:0,previous:null,revision:0})
  const [visible,setVisible]=useState(false)
  const [autoplay,setAutoplay]=useState(true)
  const [reduced,setReduced]=useState(false)
  const [artHover,setArtHover]=useState(false)
  const [keyboardFocus,setKeyboardFocus]=useState(false)
  const {current,previous,revision}=position
  const slide=slides[current]
  const old=previous===null?null:slides[previous]
  const project=items.find(item=>item.id===slide.id)
  const oldProject=old&&items.find(item=>item.id===old.id)
  const moving=old!==null&&!reduced
  const playing=visible&&autoplay&&revision<slides.length-1&&!reduced&&!dialogOpen&&!artHover&&!keyboardFocus

  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion=()=>{setReduced(motion.matches);if(motion.matches)setAutoplay(false)}
    syncMotion()
    motion.addEventListener('change',syncMotion)
    let inView=false
    const syncView=()=>setVisible(inView&&!document.hidden)
    const observer=new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting
      if(inView)section.current.dataset.entered='true'
      syncView()
    },{threshold:.4})
    observer.observe(section.current)
    document.addEventListener('visibilitychange',syncView)
    return()=>{
      observer.disconnect()
      motion.removeEventListener('change',syncMotion)
      document.removeEventListener('visibilitychange',syncView)
    }
  },[])
  useEffect(()=>{
    if(!playing)return
    const timer=setTimeout(()=>setPosition(p=>({previous:p.current,current:(p.current+1)%slides.length,revision:p.revision+1})),interval)
    return()=>clearTimeout(timer)
  },[playing,current])

  function choose(i){
    setAutoplay(false)
    if(i===current)return
    setPosition(p=>({current:i,previous:p.current,revision:p.revision+1}))
  }
  function inspect(e){
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    open(project)
  }
  const link={href:'#work/'+project.id,'aria-haspopup':'dialog',onClick:inspect}

  return <section className="selected-work kinetic-work" id="selected-work" ref={section} aria-labelledby="case-studies-title"
    onFocusCapture={e=>setKeyboardFocus(e.target.matches(':focus-visible'))}
    onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setKeyboardFocus(false)}}>
    <h2 id="case-studies-title">{c.selectedWork.title}</h2>
    <div className="kinetic-stage">
      <p className="sr-only" aria-live="off">I {slide.verb} {slide.noun} {slide.who} {slide.ending}</p>
      <Roll className="kinetic-first" value={slide.verb} previous={moving?old.verb:null} revision={revision} render={verbLine}/>
      <div className="kinetic-middle">
        <Roll className="kinetic-noun" value={slide.noun} previous={moving?old.noun:null} revision={revision} delay={60}/>
        <a className="kinetic-art" {...link} aria-label={'Open '+project.title+' case study'}
          onPointerEnter={e=>{if(e.pointerType==='mouse')setArtHover(true)}} onPointerLeave={()=>setArtHover(false)}>
          <div className="kinetic-picture" key={'art-'+revision}>
            {moving&&oldProject&&<div className="kinetic-art-out" aria-hidden="true"><Art item={oldProject}/></div>}
            <div className={moving?'kinetic-art-in':'kinetic-art-current'}><Art item={project}/></div>
          </div>
        </a>
        <Roll className="kinetic-who" value={slide.who} previous={moving?old.who:null} revision={revision} delay={105}/>
      </div>
      <Roll className="kinetic-last" value={slide.ending} previous={moving?old.ending:null} revision={revision} delay={160}/>
    </div>
    <div className="kinetic-details">
      <div className="kinetic-caption" key={'caption-'+revision}>
        <p className="kinetic-meta"><strong>{slide.name}</strong><span>{slide.tags}</span></p>
        <p className="kinetic-result">{slide.result}</p>
      </div>
      <div className="kinetic-case-actions">
        <button type="button" className="kinetic-step" aria-label="Previous case study" onClick={()=>choose((current+slides.length-1)%slides.length)}>‹</button>
        <a className="kinetic-case-link" {...link} aria-label={'View '+project.title+' case study'}>{c.selectedWork.caseLabel}</a>
        <button type="button" className="kinetic-step" aria-label="Next case study" onClick={()=>choose((current+1)%slides.length)}>›</button>
      </div>
    </div>
  </section>
}
