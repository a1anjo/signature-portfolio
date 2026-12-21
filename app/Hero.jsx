'use client'

import {useEffect,useRef} from 'react'
import SignatureMark from './SignatureMark'
import {useCMS} from './cms-context'
import './portrait-hero.css'

export default function Hero(){
  const {hero:h,sections}=useCMS()
  const root=useRef(null)
  useEffect(()=>{
    const section=root.current
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    const fine=matchMedia('(hover: hover) and (pointer: fine)')
    function move(e){
      if(reduced.matches||!fine.matches)return
      const {left,top,width,height}=section.getBoundingClientRect()
      section.style.setProperty('--mx',(((e.clientX-left)/width-.5)*14).toFixed(2)+'px')
      section.style.setProperty('--my',(((e.clientY-top)/height-.5)*10).toFixed(2)+'px')
    }
    function leave(){section.style.setProperty('--mx','0px');section.style.setProperty('--my','0px')}
    section.addEventListener('pointermove',move,{passive:true})
    section.addEventListener('pointerleave',leave)
    return()=>{section.removeEventListener('pointermove',move);section.removeEventListener('pointerleave',leave)}
  },[])
  return <section ref={root} id="home" className="portrait-opening" aria-labelledby="portrait-intro">
    <div className="portrait-atmosphere" aria-hidden="true"/>
    <div className="portrait-opening-image" aria-hidden="false">
      <img src={h.portrait} alt={h.portraitAlt} fetchPriority="high"/>
    </div>
    <div className="portrait-opening-shade" aria-hidden="true"/>
    <div className="portrait-intro">
      <p>{h.role}</p>
      <h1 id="portrait-intro">{h.heading.split('\n').map((line,i)=><span key={i}>{i>0&&<> <br/></>}{line}</span>)} <em>{h.accent}</em></h1>
    </div>
    <div className="portrait-opening-ink">{h.signatureImage?<img style={{width:"100%",aspectRatio:"4/1",objectFit:"contain"}} src={h.signatureImage} alt="Signature"/>:<SignatureMark/>}</div>
    <div className="portrait-opening-bottom">
      {sections.story&&<a href="#about" className="portrait-story-link">{h.storyLink} <span aria-hidden="true">↓</span></a>}
    </div>
  </section>
}
