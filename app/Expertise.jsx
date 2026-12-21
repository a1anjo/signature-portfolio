'use client'

import { useEffect, useRef } from 'react'
import ExpertiseArt from './ExpertiseArt'

import {useCMS} from './cms-context'

// Both routes pass through a sticker every 200 units. Splitting at the
// stickers keeps the drawing in sync even where a loop turns back uphill.
const wide = [
  [987, 9], [714, 100, 'C895 17 788 38'],
  [311, 300, 'C513 267 852 277 718 172 S343 215'],
  [523, 500, 'C275 403 485 303'],
  [861, 700, 'C545 609 608 619 718 594 C797 576 865 610'],
  [398, 900, 'C854 786 748 760 624 823 C530 871 487 800 432 827 C405 840 394 869'],
  [677, 1100, 'C414 1034 680 914'],
  [296, 1300, 'C674 1207 560 1188 461 1185 C158 1175 244 985 313 1056 C358 1102 330 1246'],
  [13, 1391, 'C261 1356 161 1394']
]
const narrow = [
  [971, 14], [540, 100, 'C817 17 674 37'],
  [420, 300, 'C310 209 40 245 122 169 C204 100 336 198'],
  [539, 500, 'C527 412 972 365 889 442 C828 491 510 431'],
  [791, 700, 'C569 571 151 588 169 548 C204 498 421 588 598 601 C747 602 860 625'],
  [510, 900, 'C737 767 922 799 762 837 C690 854 518 831'],
  [439, 1100, 'C498 970 131 928 114 1002 C98 1061 348 1026'],
  [435, 1300, 'C525 1197 985 1233 913 1165 C852 1107 716 1217'],
  [29, 1386, 'C277 1344 270 1384']
]

function Ribbon({ route, className }) {
  return <svg className={'expertise-line ' + className} viewBox="0 0 1000 1400"
    preserveAspectRatio="none" aria-hidden="true" fill="none" strokeLinecap="round">
    {route.slice(1).map(([x,y,curve], i) => {
      const d = 'M' + route[i][0] + ' ' + route[i][1] + ' ' + curve + ' ' + x + ' ' + y
      return <g key={i}>
        <path d={d} stroke="var(--trail)"/>
        <path d={d} stroke="var(--violet)" pathLength="1" strokeDasharray="1"
          style={{strokeDashoffset:'var(--gap-' + i + ', 0)'}}/>
      </g>
    })}
  </svg>
}

function useRibbon(track) {
  useEffect(() => {
    const root = track.current
    const nodes = [...root.querySelectorAll('li')]
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    function paint() {
      frame = 0
      const { top, height } = root.getBoundingClientRect()
      const cursor = reduced.matches ? 1400 : (innerHeight * .8 - top) / height * 1400
      for (let i = 0; i <= nodes.length; i++) {
        const from = i ? i * 200 - 100 : 0
        const to = i === nodes.length ? 1400 : i * 200 + 100
        const progress = Math.min(1, Math.max(0, (cursor - from) / (to - from)))
        const gap = '--gap-' + i
        const value = String(1 - progress)
        if (root.style.getPropertyValue(gap) !== value) root.style.setProperty(gap, value)
        if (nodes[i]) nodes[i].classList.toggle('reached', cursor >= to - 7)
      }
      root.classList.add('drawing')
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const observer = new IntersectionObserver(([entry]) => {
      root.classList.toggle('in-view', entry.isIntersecting)
      if (entry.isIntersecting) {
        window.addEventListener('scroll', schedule, { passive: true })
        schedule()
      } else {
        window.removeEventListener('scroll', schedule)
      }
    }, {rootMargin:'160px'})
    observer.observe(root)
    window.addEventListener('resize', schedule)
    reduced.addEventListener('change', schedule)
    paint()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scroll', schedule)
      reduced.removeEventListener('change', schedule)
    }
  }, [track])
}

export default function Expertise(){
  const {expertise}=useCMS()
  const track = useRef(null)
  useRibbon(track)
  return <section id="what-i-do" className="expertise" aria-labelledby="expertise-title">
    <header>
      <p>{expertise.eyebrow}</p>
      <h2 className="big" id="expertise-title">{expertise.title.split("\n").map((word,i)=><span key={i}>{i>0&&<br/>}{word}</span>)}</h2>
    </header>
    <div className="expertise-track" ref={track}>
      <Ribbon route={wide} className="wide-line"/>
      <Ribbon route={narrow} className="narrow-line"/>
      <i className="ribbon-cap start" aria-hidden="true"/>
      <ol>
        {expertise.cards.map(({first,second,copy,image},i) => (
          <li key={first} style={{'--x':wide[i+1][0]/10+'%', '--phone-x':narrow[i+1][0]/10+'%', top:wide[i+1][1]/14+'%'}}>
            <h3>
              <span>{first}</span>{' '}
              <span className="expertise-sticker" aria-hidden="true">{image?<img src={image} alt="" style={{width:"100%",height:"100%",objectFit:"contain"}}/>:<ExpertiseArt index={i}/>}</span>
              {second && <span>{second}</span>}
            </h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
      <i className="ribbon-cap end" aria-hidden="true"/>
    </div>
  </section>
}
