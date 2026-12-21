'use client'

import { useEffect, useRef, useState } from 'react'
import { Lightbox, links, Pill, resume, email, linkedin } from './shared'
import {useCMS} from './cms-context'
import {itemById,navLinks,localAllowed} from './cms-data'
import StarryNight from './StarryNight'
import SignatureMark from './SignatureMark'

const mix = (a,b,t) => a + (b-a)*t
const easeInOut = t => t*t*(3-2*t)

// Four resting places frame the copy. During a turn the prints shrink to pass
// above and below the text. On phones the two rows slide in opposite directions.
function printLayout(ring, cards) {
  const copy = ring.querySelector('.community-text')
  const {clientWidth:w, clientHeight:h}=ring
  const width = cards[0].offsetWidth
  const center = copy.offsetTop + copy.offsetHeight/2
  const half = copy.offsetHeight/2
  const phone = window.innerWidth < 800
  const room = Math.min(center-parseFloat(getComputedStyle(ring).paddingTop),h-center)
  const outside = phone ? width*.58 : w/2-width*.6
  const inside = phone ? outside : Math.min(outside, Math.max(copy.offsetWidth/2+width*.59+12, outside-width*.48))
  const y = phone ? half + width*.73 + 16 : Math.min(room-width*.76, Math.max(width*.67,130))
  const upper = phone ? y : (room+half)/2
  const farScale = phone ? 1 : Math.min(.84,(room-half-22)/(width*1.44))
  const stops=[[-outside,-y],[inside,-y],[outside,y],[-inside,y]]
  return position=>{
    cards.forEach((card,i)=>{
      const phase = ((i+position)%4+4)%4
      const a = Math.floor(phase), b = (a+1)%4
      const t = phase-a, arc = Math.sin(Math.PI*t)
      const shift = easeInOut(t)
      let scale = 1
      let x = mix(stops[a][0],stops[b][0],shift)
      let dy = mix(stops[a][1],stops[b][1],shift)
      if(a%2===0) {
        const lift = easeInOut(Math.min(1,arc*2.1))
        dy = mix(dy,(a===0?-1:1)*upper,lift)
        scale = mix(1,farScale,lift)
      } else if(phone) {
        // Cross the centre line beyond the edge of the phone.
        const exit = easeInOut(Math.min(1,Math.min(t,1-t)*2.55))
        x = mix(x,Math.sign(x)*(w/2+width*.68),exit)
        dy = mix(stops[a][1],stops[b][1],easeInOut(Math.max(0,Math.min(1,(t-.4)*5))))
      } else {
        x = mix(x,Math.sign(x)*outside,arc)
      }
      card.style.transform='translate3d('+x.toFixed(2)+'px,'+(center+dy).toFixed(2)+'px,0) translate(-50%,-50%) scale('+scale.toFixed(3)+')'
    })
  }
}

export function Community(){
  const c=useCMS(), b=c.beyond, prints=b.prints.map(item=>({...itemById(c,item.id),...item,src:item.image||itemById(c,item.id)?.src}));
  const ring=useRef(null)
  const [index,setIndex]=useState(null)
  useEffect(()=>{
    const el=ring.current, cards=Array.from(el.querySelectorAll('.orbit-card'))
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    let draw=printLayout(el,cards), position=0, turn=null, drag=null, moved=false
    let visible=false, frame=0
    function spin(time){
      if(!turn)return
      const t=Math.min(1,Math.max(0,(time-turn.start)/turn.duration))
      position=mix(turn.from,turn.to,easeInOut(t))
      draw(position)
      if(t<1)frame=requestAnimationFrame(spin)
      else {turn=null;delete el.dataset.turning}
    }
    function settle(to){
      cancelAnimationFrame(frame)
      if(motion.matches || document.hidden || !visible || position===to){
        turn=null
        delete el.dataset.turning
        draw(position=to)
        return
      }
      el.dataset.turning="true"
      turn={from:position,to,start:performance.now(),duration:Math.min(720,260+Math.abs(to-position)*400)}
      frame=requestAnimationFrame(spin)
    }
    function rotate(direction){
      settle(Math.round(turn?.to??position)+direction)
    }
    function measure(){
      draw=printLayout(el,cards)
      draw(position)
    }
    function sync(){
      if(turn && (motion.matches || !visible || document.hidden))settle(turn.to)
    }
    const size=new ResizeObserver(measure)
    size.observe(el);size.observe(el.querySelector('.community-text'));size.observe(cards[0])
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;el.toggleAttribute('data-visible',visible);sync()})
    observer.observe(el)
    const down=e=>{
      if(e.target.closest('a')||e.button!==0||!e.isPrimary)return
      moved=false
      drag={x:e.clientX,y:e.clientY,position,id:e.pointerId}
    }
    const move=e=>{
      if(!drag||drag.id!==e.pointerId)return
      const dx=e.clientX-drag.x
      if(!moved){
        if(Math.abs(dx)<6 || Math.abs(dx)<Math.abs(e.clientY-drag.y))return
        moved=true
        el.dataset.dragging="true"
        cancelAnimationFrame(frame);turn=null;delete el.dataset.turning
        el.setPointerCapture(e.pointerId)
      }
      position=drag.position+dx/Math.min(420,el.clientWidth*.49)
      draw(position)
    }
    const up=e=>{
      if(!drag||drag.id!==e.pointerId)return
      const start=Math.round(drag.position)
      drag=null
      delete el.dataset.dragging
      if(moved){
        const distance=position-start
        settle(start+Math.sign(distance)*Math.floor(Math.abs(distance)+.73))
      }
    }
    const click=e=>{if(moved&&e.detail){e.stopPropagation();e.preventDefault()}moved=false}
    function key(e){
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return
      e.preventDefault()
      rotate(e.key==='ArrowLeft'?-1:1)
    }
    const listeners=new AbortController()
    const opts={signal:listeners.signal}
    el.addEventListener('pointerdown',down,opts);el.addEventListener('pointermove',move,opts)
    window.addEventListener('pointerup',up,opts);window.addEventListener('pointercancel',up,opts)
    el.addEventListener('click',click,{...opts,capture:true});el.addEventListener('keydown',key,opts)
    motion.addEventListener('change',sync,opts);document.addEventListener('visibilitychange',sync,opts)
    measure()
    el.dataset.ready="true"
    return ()=>{
      listeners.abort();cancelAnimationFrame(frame);size.disconnect();observer.disconnect()
    }
  },[])
  return <section id="beyond" className="community relative overflow-hidden">
    <div ref={ring} className="orbit relative grid place-items-center" role="group" tabIndex={0} aria-label="Beyond work. Drag or use the arrow keys to turn the ring.">
      <div className="community-text text-center relative">
        <h2 className="big">{b.title.split("\n").map((word,i)=><span key={i}>{i>0&&<br/>}{word}</span>)}</h2>
        <p>{b.copy}</p>
        {c.pages.play&&<Pill href="/play/">{b.linkLabel}</Pill>}
      </div>
      {prints.map((photo,i)=><button key={photo.id} type="button" onClick={()=>setIndex(i)}
          className="orbit-card absolute" aria-haspopup="dialog" aria-label={photo.caption}
          style={{'--tilt':photo.tilt+'deg','--tape':photo.tape+'deg','--drift-delay':(-i*2.5)+'s'}}>
        <span className="instant-print">
          <span className="print-crop"><img loading="lazy" src={photo.src} alt="" draggable={false}/></span>
          <span className="print-note serif">{photo.caption}</span>
        </span>
      </button>)}
    </div>
    <Lightbox items={prints} index={index} setIndex={setIndex}/>
  </section>
}

function Answer({item,c}){return <>{item.answer}{item.url&&localAllowed(c,item.url)&&<> <a href={item.url}>{item.linkLabel||"Read more"}</a>.</>}</>}
function reply(query,c){
 const term=query.trim().toLowerCase()
 const found=c.faq.quickReplies.find(x=>x.keywords.split('|').some(word=>word.trim()&&term.includes(word.trim().toLowerCase())))
 if(found)return found.url&&localAllowed(c,found.url)?<a href={found.url}>{found.answer}</a>:found.answer
 const questions=c.faq.questions
 const words=term.match(/[a-z0-9]+/g)||[]
 const result=questions.map(q=>({q,score:words.filter(w=>w.length>2&&(q.question+' '+q.answer).toLowerCase().includes(w)).length})).sort((a,b)=>b.score-a.score)[0]
 if(result?.score)return <Answer item={result.q} c={c}/>
 return <>I haven’t covered that here. <a href={'mailto:'+c.navigation.email+'?subject='+encodeURIComponent(query)}>Ask me by email</a>.</>
}
export function SmallTalk(){
  const c=useCMS(),faq=c.faq
  const [active,setActive]=useState(null)
  const [value,setValue]=useState('')
  const [query,setQuery]=useState('')
  return <section id="questions" className="talk split">
    <div><h2 className="big">{faq.title}</h2><p>{faq.intro}</p></div>
    <div className="questions">
      {faq.questions.map((item,i)=><div key={i} className="qa">
        <button aria-expanded={active===i} aria-controls={'answer'+i} onClick={()=>setActive(active===i?null:i)}>
          {item.question}<span aria-hidden="true">{active===i?'−':'+'}</span>
        </button>
        <div className="reply" id={'answer'+i} hidden={active!==i}><Answer item={item} c={c}/></div>
      </div>)}
      <form onSubmit={e=>{e.preventDefault();if(value.trim()){setQuery(value.trim());setActive(null)}}} className="ask flex items-center">
        <img width="28" height="28" src={faq.image} alt=""/>
        <input value={value} aria-label="Search the portfolio FAQ" onChange={e=>setValue(e.target.value)} placeholder={faq.placeholder} maxLength={280}/>
        <button type="submit" disabled={!value.trim()} aria-label="Ask"><img src="/media/icons/arrow.svg" width="16" alt=""/></button>
      </form>
      <div role="status">{query && <div className="reply cloud-reply">{reply(query,c)}</div>}</div>
    </div>
  </section>
}

function clocks(footer){
  const now=new Date()
  return [[footer.city,footer.timezone]].map(([city,timeZone])=>{
    const parts=new Intl.DateTimeFormat('en-GB',{timeZone,hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'shortOffset'}).formatToParts(now)
    const part=t=>parts.find(p=>p.type===t).value
    const day=+part('hour')>=7 && +part('hour')<19
    return <li key={city}><img alt="" src={'/media/icons/'+(day?'sun':'moon')+'.svg'}/><span>{city}</span><time>{part('hour')}:{part('minute')}</time><span>{part('timeZoneName')}</span></li>
  })
}

export function Footer(){
  const c=useCMS(), f=c.footer, links=navLinks(c)
  const [times,setTimes]=useState([])
  useEffect(()=>{
    setTimes(clocks(f))
    const handle=setInterval(()=>setTimes(clocks(f)),15000)
    return ()=>clearInterval(handle)
  },[])
  return <footer className="relative overflow-hidden" id="contact">
    <div className="split">
      <div>
        <h2 className="sr-only">{c.resume.name}</h2>
        {f.signatureImage?<img className="footer-ink" src={f.signatureImage} alt=""/>:<SignatureMark className="footer-ink" decorative/>}
        <p className="footer-signoff serif">{f.signoff}</p>
        <div className="social flex flex-wrap">
          {f.socials.map(({label,url})=><a href={url} rel="noreferrer" target="_blank" key={label}>{["linkedin","github","email"].includes(label.toLowerCase())&&<img width="16" height="16" alt="" src={'/media/icons/'+label.toLowerCase()+'.svg'}/>}{label}</a>)}
          {c.pages.resume&&<a href="/resume/">Résumé</a>}
        </div>
      </div>
      <div className="footlinks flex justify-between">
        <nav aria-label="Footer" className="flex flex-col">{links.map(([label,url])=><a href={url} key={label}>{label}</a>)}</nav>
        <ul>{times}</ul>
      </div>
    </div>
    {c.sections.footerArt&&(f.artImage?<img className="cms-footer-art" src={f.artImage} alt="Artwork"/>:<StarryNight/>)}
  </footer>
}
