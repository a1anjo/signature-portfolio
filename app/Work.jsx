'use client'

import {Fragment,useEffect,useRef,useState,useMemo} from 'react'
import {Lightbox} from './shared'
import SelectedWork from './SelectedWork'
import {useCMS} from './cms-context'
import {displayItems} from './cms-data'

function Words({ text }) {
  return text.split(' ').map((word, i) => <Fragment key={i}>
    {i > 0 && ' '}<span data-word="">{word}</span>
  </Fragment>)
}

// Track distance along the text, including line wraps. Only the words near the
// moving band need a gradient. All other words keep a solid foreground colour.
function useReadingHighlight(section) {
  useEffect(() => {
    const track = section.current
    if(!track)return
    const page = track.firstElementChild
    const copy = page.querySelector('.story-copy')
    const words = Array.from(copy.querySelectorAll('[data-word]'))
    const staticText = matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)')
    let frame = 0, length = 0, em = 0, distance = 0, viewport = 0
    let positions = [], cursor = null, lastTime = 0, pinned = false
    function paint(now) {
      frame = 0
      if (staticText.matches || !length) return
      const box = track.getBoundingClientRect()
      // On compact layouts, read through the naturally scrolling copy.
      // The final word fills by the time the last line reaches mid-screen.
      const lead = viewport * (pinned ? .45 : .88)
      const top = pinned ? box.top : copy.getBoundingClientRect().top
      const range = pinned ? distance + lead : copy.offsetHeight + viewport * .48
      const progress = Math.min(1, Math.max(0, (lead - top) / Math.max(1, range)))
      const radius = em * 1.75
      // Smooth the jumps from a notched mouse wheel without changing native scroll.
      const target = (length + 2 * radius) * progress - radius
      const dt = Math.min(32, now - lastTime)
      lastTime = now
      if (cursor === null || Math.abs(target - cursor) < .4 || box.top > viewport || box.bottom < 0) {
        cursor = target
      } else {
        cursor += (target - cursor) * (1 - Math.exp(-dt / 80))
        schedule()
      }
      for (const cell of positions) {
        const x = cursor - cell.start
        const state = x > cell.width + radius ? 'read' : x < -radius ? 'waiting' : 'active'
        if (state !== cell.state) {
          cell.el.dataset.word = state
          cell.state = state
        }
        if (state !== 'active') continue
        cell.el.style.setProperty('--cursor',x.toFixed(2)+'px')
      }
    }
    function schedule() {
      if (!frame && !staticText.matches) frame = requestAnimationFrame(paint)
    }
    function measure() {
      if (staticText.matches) {
        track.removeAttribute('data-motion')
        return
      }
      em = parseFloat(getComputedStyle(copy).fontSize)
      pinned = getComputedStyle(page).position === 'sticky'
      viewport = window.innerHeight
      distance = Math.max(1, track.offsetHeight - page.offsetHeight)
      cursor = null
      length = 0
      positions = words.map(el => {
        const width = el.offsetWidth
        const start = length
        length += width + em * .19
        return { el, width, start }
      })
      track.dataset.motion = 'on'
      schedule()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    observer.observe(copy)
    document.fonts.addEventListener('loadingdone', measure)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure, { passive: true })
    staticText.addEventListener('change', measure)
    measure()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      staticText.removeEventListener('change', measure)
      document.fonts.removeEventListener('loadingdone', measure)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
    }
  }, [section])
}

export default function Work(){
  const c=useCMS(), story=c.story.paragraphs
  const items=useMemo(()=>displayItems(c),[c])
  const section=useRef(null)
  const [index,setIndex]=useState(null)
  const returnTo=useRef('#about')
  useReadingHighlight(section)
  useEffect(()=>{
    function read(){
      returnTo.current='#about'
      const i=c.sections.selectedWork?items.findIndex(t=>location.hash==='#work/'+t.id):-1
      setIndex(i<0?null:i)
    }
    read()
    window.addEventListener('hashchange',read)
    return()=>window.removeEventListener('hashchange',read)
  },[items,c.sections.selectedWork])
  function select(i){
    setIndex(i)
    history.replaceState(null,'',i===null?returnTo.current:'#work/'+items[i].id)
  }
  return <>
    {c.sections.story&&<div id="about">
      <section className="statement" id="work" ref={section} aria-labelledby="work-label">
        <div className="reading-page">
          <h2 id="work-label">{c.story.title}</h2>
          <div className="story-copy">{story.map((paragraph,i)=><p key={i}><Words text={paragraph}/></p>)}</div>
        </div>
      </section>
    </div>}
    {c.sections.selectedWork&&items.length>0&&c.selectedWork.slides.some(s=>s.visible&&items.some(x=>x.id===s.id))&&<SelectedWork items={items} dialogOpen={index!==null} open={project=>{
      returnTo.current='#selected-work'
      select(items.indexOf(project))
    }}/>}
    <Lightbox items={items} index={index} setIndex={select}/>
  </>
}
