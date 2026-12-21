'use client'

import { useEffect, useRef } from 'react'
import { makeRenderer, sceneAt } from './earthProjection'

const position = (x,y) => 'translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)'
const bound = (n,lo,hi) => Math.max(lo, Math.min(hi,n))

export default function Globe() {
  const root = useRef(null)
  useEffect(() => {
    const art = root.current
    const stage = art.parentElement
    const track = stage.parentElement
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const surface = art.querySelector('canvas')
    const label = art.querySelector('.earth-tag')
    let frame = 0, last = 0, progress = null, previous = null
    let width, height, render, halfWidth, halfHeight, onscreen = false

    function update(time) {
      frame = 0
      const top = track.getBoundingClientRect().top
      const target = motion.matches ? 1 : bound((innerHeight*.95-top)/(innerHeight*.84),0,1)
      const dt = Math.max(1,Math.min(60,time-last))
      last = time
      if (progress===null || motion.matches || Math.abs(target-progress)<.004 || top>innerHeight || top< -stage.offsetHeight) {
        progress = target
      } else {
        progress += (target-progress)*(1-Math.exp(-dt/125))
        schedule()
      }
      if(!render)return
      const rounded=Math.round(progress*125)/125
      if(rounded===previous)return
      previous=rounded
      const scene = sceneAt(rounded,width,height)
      render(scene)
      // Centre the single label on the projected point, keeping it upright.
      label.style.opacity = 1
      const x = bound(scene.india.x,halfWidth+8,width-halfWidth-8)
      const y = bound(scene.india.y,halfHeight+6,height-halfHeight-6)
      label.style.transform = position(x,y)+' translate(-50%,-50%)'

    }

    function schedule(){
      if(!frame && onscreen)frame = requestAnimationFrame(update)
    }
    function measure() {
      const nextWidth = art.clientWidth
      const nextHeight = art.clientHeight
      if(!nextWidth || !nextHeight) return
      if (width!==nextWidth || height!==nextHeight) {
        width = nextWidth
        height = nextHeight
        render = makeRenderer(surface,width,height)
      }
      halfWidth = label.offsetWidth/2
      halfHeight = label.offsetHeight/2
      previous = progress = null
      schedule()
    }
    // Render only when close to the viewport and stop completely at rest.
    const size = new ResizeObserver(measure)
    const visible = new IntersectionObserver(([entry])=>{
      onscreen=entry.isIntersecting
      if(onscreen) {
        measure()
      } else {
        if(frame)cancelAnimationFrame(frame)
        frame = 0
      }
    },{rootMargin:'45% 0px'})
    size.observe(stage)
    size.observe(art)
    size.observe(label)
    visible.observe(track)
    motion.addEventListener('change',measure)
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',measure)
    return () => {
      cancelAnimationFrame(frame)
      size.disconnect()
      visible.disconnect()
      motion.removeEventListener('change',measure)
      window.removeEventListener('scroll',schedule)
      window.removeEventListener('resize',measure)
    }
  },[])

  return <div className="earth" ref={root} role="img" aria-label="Rotating globe showing India">
    <canvas/>
    <span className="earth-tag" aria-hidden="true">
      <svg viewBox="0 0 20 20" className="location-pin" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M10 .5a7.25 7.25 0 0 0-7.25 7.25c0 4.9 6.53 11.23 6.81 11.5a.63.63 0 0 0 .88 0c.28-.27 6.81-6.6 6.81-11.5A7.25 7.25 0 0 0 10 .5Zm0 4.25a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"/>
      </svg>
      India
    </span>
  </div>
}
