'use client'

import { useEffect, useRef } from 'react'

// The marks are JavaScript — the same lines of type in the blue and gold skies.
const script = [
  'const home={city:"Kottayam",state:"Kerala",lat:9.59,lon:76.52};',
  'const artist="Alan Joseph";const night=new Date();',
  'const stars=sky.map(({x,y,r})=>({x:x*width,y:y*height,r}));',
  'const tau=Math.PI*2;const moon={phase:"crescent",light:"#ffe38f"};',
  'function spiral(t,r){return [r*Math.cos(t),r*Math.sin(t)]}',
  'const wind=Math.sin(time/30);const blue=brush.mix(indigo,iris,.48);',
  'for(let j=0;j<rows;j++){const y=(j+.5)/rows;paintHills(y,wind)}',
  'const light=Math.max(0,1-Math.hypot(x-mouse.x,y-mouse.y)/radius);',
  'const stroke=sky.getImageData(0,0,cols,rows).data;',
  'function glow(x,y){return moonlight(x,y)+starlight(x,y)}',
  'const color=lerp(nightBlue,butterYellow,light);sky.fillText(code,x,y);',
  'const village=windows.filter(w=>w.lit);village.forEach(drawWindow);',
  'const hills=points.map(p=>p.y+Math.sin(tau*p.x)*.12);',
  'ctx.beginPath();ctx.arc(star.x,star.y,star.r,0,tau);ctx.fill();',
  'const horizon=height*.82;const clouds=layers.map(layer=>layer.flow);',
  'const path=new Path2D();path.moveTo(x,y);path.bezierCurveTo(a,b,c,d,e,f);',
].join('')

const ramp = [[10,10,17],[20,14,65],[57,34,182],[89,83,255],[108,167,255],[167,219,255],[246,248,255]]
const clamp = x => Math.min(1,Math.max(0,x))

// Sample the painting just on load and resize. The colour map and its
// warm counterpart stay in place as the JavaScript travels through them.
function makeSky(photo,base,lit,width,height) {
  const pixelRatio = Math.min(window.devicePixelRatio || 1,2,3200/width)
  const size = Math.max(4.25,Math.min(10,width/140))
  const cols = Math.ceil(width/(size*.60))
  const rows = Math.ceil(height/(size*.98))
  const sample = document.createElement('canvas')
  sample.width = Math.min(cols*3,1200)
  sample.height = Math.min(rows*4,400)
  const {width:sw,height:sh}=sample
  const small = sample.getContext('2d')
  const crop = clamp((850-width)/380)
  const inset = photo.naturalWidth*.074*crop
  small.imageSmoothingQuality = 'high'
  small.drawImage(photo,inset,0,photo.naturalWidth-inset,photo.naturalHeight,0,0,sw,sh)
  const photoData = small.getImageData(0,0,sw,sh)
  const cool = photoData.data
  const sun = small.createImageData(sw,sh)
  // Let the two streams meet in a dark part of each row rather than
  // introducing a visible dividing line down the central spiral.
  const joins = Array.from({length:rows},(_,j)=>{
    const y = Math.floor((j+.5)*sh/rows)
    let min=Infinity, split=.5
    for(let i=Math.floor(sw*.38); i<sw*.63; i++){
      let cost=80*Math.abs(i/sw-.5)
      for(let k=-5;k<=5;k++)cost+=cool[(y*sw+i+k)*4+1]/11
      if(cost<min){min=cost;split=i/sw}
    }
    return split
  })
  const star = [255,214,99]
  for (let p=0;p<cool.length;p+=4) {
    const red=cool[p], green=cool[p+1], blue=cool[p+2]
    const light = (.19*red+.51*green+.30*blue)
    const t = clamp((light-20)/185)
    const a = t*(ramp.length-1)
    const dark = ramp[Math.floor(a)], bright = ramp[Math.ceil(a)]
    const fraction = a%1
    const warm = clamp((red-blue+1)/95)*clamp((red-100)/90)
    for(let channel=0;channel<3;channel++){
      const ink = dark[channel]+(bright[channel]-dark[channel])*fraction
      cool[p+channel] = ink+(star[channel]-ink)*warm
    }
    sun.data[p] = 255
    sun.data[p+1] = 197+39*t
    sun.data[p+2] = 45+69*t
    sun.data[p+3] = 255*clamp((light-22)/59)
  }

  const amber = document.createElement('canvas')
  amber.width=sw
  amber.height=sh
  small.putImageData(photoData,0,0)
  amber.getContext('2d').putImageData(sun,0,0)

  // Rasterise a few repeating lines once. Move the sampling window by a
  // fractional number of pixels each frame, keeping the letterforms crisp.
  const w = Math.round(width*pixelRatio)
  const line = Math.max(1,Math.round(height*pixelRatio/rows))
  const h = line*rows
  const cell = w/cols
  const tape = document.createElement('canvas')
  tape.width = w*2
  tape.height = line*8
  const type = tape.getContext('2d')
  type.font = 'bold '+line+'px "SFMono-Regular",Consolas,"Liberation Mono",monospace'
  type.fillStyle = 'white'
  type.scale(cell/type.measureText('0').width,1)
  const source = script.repeat(Math.ceil(cols/script.length)+1)
  for(let j=0;j<8;j++){
    const start = (j*157)%script.length
    const text = source.slice(start,start+cols)
    type.fillText(text+text,0,(j+.79)*line)
  }

  base.width = lit.width = w
  base.height = lit.height = h
  const ink = base.getContext('2d')
  const gold = lit.getContext('2d')
  const bands = joins.map((ratio,j)=>({
    split:Math.round(w*ratio),
    offset:Math.floor((j*53+j*j*1.37)%cols)*cell,
    speed:cell*(1.78+.6*Math.sin(j*1.43)+.38*Math.sin(j*.46)),
    src:(j%8)*line,
    dest:j*line
  }))

  function tint(ctx,palette,halo){
    ctx.globalCompositeOperation='source-in'
    ctx.drawImage(palette,0,0,w,h)
    ctx.globalCompositeOperation='destination-over'
    ctx.globalAlpha=halo
    ctx.drawImage(palette,0,0,w,h)
    ctx.globalAlpha=1
    ctx.globalCompositeOperation='source-over'
  }

  return (time,highlight)=>{
    ink.clearRect(0,0,w,h)
    for(const {split,offset,speed,src,dest} of bands){
      const shift=time*speed%w
      const left=(offset+w-shift)%w
      const right=(offset+split+shift)%w
      ink.drawImage(tape,left,src,split,line,0,dest,split,line)
      ink.drawImage(tape,right,src,w-split,line,split,dest,w-split,line)
    }
    // Tint both layers from the exact same text mask so the pointer
    // changes the colour without doubling or displacing the characters.
    if(highlight){
      gold.globalCompositeOperation='copy'
      gold.drawImage(base,0,0)
      tint(gold,amber,.11)
    }
    tint(ink,sample,.24+.1*crop)
  }
}

export default function StarryNight({preview=false}){
  const surface = useRef(null)
  useEffect(()=>{
    const art = surface.current
    const photo = art.querySelector('img')
    const [base,lit] = art.querySelectorAll('canvas')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame=0, resizeFrame=0, last=0, x=0, y=0, tx=0, ty=0
    let draw, visible=false, animation=0, previous=0, seconds=0, warmUntil=0
    function step(now){
      animation=requestAnimationFrame(step)
      if(previous && now-previous<1000/30-1)return
      if(previous)seconds+=Math.min(80,now-previous)/1000
      previous=now
      draw(seconds,art.hasAttribute('data-lit') || now<warmUntil || art.matches(':focus-visible'))
    }
    function sync(){
      if(draw && visible && !document.hidden && !reduced.matches){
        if(!animation)animation=requestAnimationFrame(step)
      } else {
        cancelAnimationFrame(animation)
        animation=previous=0
        if(draw && reduced.matches)draw(seconds,true)
      }
    }
    function render(){
      resizeFrame=0
      if(!photo.naturalWidth || !art.clientWidth || !art.clientHeight) return
      draw=makeSky(photo,base,lit,art.clientWidth,art.clientHeight)
      draw(seconds,true)
      art.dataset.ready=''
      sync()
    }
    function resize(){
      if(!resizeFrame)resizeFrame=requestAnimationFrame(render)
    }
    function follow(time){
      frame=0
      const f = reduced.matches ? 1 : 1-Math.exp(-Math.max(1,time-last)/43)
      last = time
      x+=(tx-x)*f
      y+=(ty-y)*f
      lit.style.setProperty('--x',x.toFixed(2)+'px')
      lit.style.setProperty('--y',y.toFixed(2)+'px')
      if(Math.abs(tx-x)+Math.abs(ty-y)>.2)frame=requestAnimationFrame(follow)
    }
    function move(event){
      const rect=art.getBoundingClientRect()
      tx=event.clientX-rect.left
      ty=event.clientY-rect.top
      if(!art.hasAttribute('data-lit')){
        x=tx
        y=ty
        art.dataset.lit=''
        if(draw)draw(seconds,true)
      }
      if(!frame)frame=requestAnimationFrame(follow)
    }
    function leave(){
      if(art.hasAttribute('data-lit'))warmUntil=performance.now()+540
      art.removeAttribute('data-lit')
    }
    function release(event){
      if(event.pointerType!=='mouse')leave()
    }
    const visibility = new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting
      art.toggleAttribute('data-visible',visible)
      if(!visible)leave()
      sync()
    })
    visibility.observe(art)
    document.addEventListener('visibilitychange',sync)
    reduced.addEventListener('change',sync)
    const observer = new ResizeObserver(resize)
    observer.observe(art)
    photo.addEventListener('load',resize)
    art.addEventListener('pointerenter',move)
    art.addEventListener('pointermove',move)
    art.addEventListener('pointerleave',leave)
    art.addEventListener('pointercancel',leave)
    art.addEventListener('pointerup',release)
    window.addEventListener('blur',leave)
    return ()=>{
      cancelAnimationFrame(frame)
      cancelAnimationFrame(resizeFrame)
      observer.disconnect()
      visibility.disconnect()
      cancelAnimationFrame(animation)
      document.removeEventListener('visibilitychange',sync)
      reduced.removeEventListener('change',sync)
      photo.removeEventListener('load',resize)
      art.removeEventListener('pointerenter',move)
      art.removeEventListener('pointermove',move)
      art.removeEventListener('pointerleave',leave)
      art.removeEventListener('pointercancel',leave)
      art.removeEventListener('pointerup',release)
      window.removeEventListener('blur',leave)
    }
  },[])
  const Frame = preview ? 'div' : 'a'
  return <Frame className="starry" ref={surface} href={preview ? undefined : '#home'} aria-label={preview ? 'Starry Night in code' : 'Back to top'}>
    <img src="/media/art/starry-night.webp" loading="lazy" alt="A starry sky over a village, drawn with lines of code" draggable="false"/>
    <canvas aria-hidden="true"/>
    <canvas aria-hidden="true" className="starlight"/>
  </Frame>
}
