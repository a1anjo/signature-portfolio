'use client'
import { useEffect, useRef, useState } from 'react'
import { Lightbox } from '../shared'
import { Art } from '../Art'
import {useCMS} from '../cms-context'
import {itemById} from '../cms-data'

const mod=(n,b)=>(n%b+b)%b

function geometry(w,h,N){
  const [size,gap,x,y]=w<600?[168,24,32,39]:w<900?[232,36,-196,-37]:w<1700?[320,52,-508,-141]:[400,64,-784,-233]
  const factor=Math.max(1,Math.max(w,h)/((N-1)*(size+gap)))
  return {size:size*factor,step:(size+gap)*factor,x:x*factor,y:y*factor}
}

// Positions use a single continuous camera in CSS pixels. Each DOM node wraps
// only outside the viewport, so the image under the pointer never gets replaced.
function useWall(surface,track,paused,N){
  const controller=useRef(null)
  const blocked=useRef(false)
  useEffect(()=>{blocked.current=paused},[paused])
  useEffect(()=>{
    const stage=surface.current, wall=track.current, cells=Array.from(wall.children)
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    let box, origin, raf, last=0, dx=0, dy=0, vx=0, vy=0, drag=null, moved=false, stopUntil=0
    let oldCol, oldRow
    const setBounds=()=>{
      box=stage.getBoundingClientRect()
      origin=geometry(box.width,box.height,N)
      wall.style.setProperty('--tile',origin.size+'px')
      oldCol=oldRow=undefined
      render()
    }
    function render(){
      const {step,size,x,y}=origin
      const col=Math.floor((size+x+dx)/step),row=Math.floor((size+y+dy)/step)
      const tx=x+dx-col*step,ty=y+dy-row*step
      if(col!==oldCol||row!==oldRow){
        cells.forEach((cell,i)=>{
          cell.style.left=mod((i%N)+col,N)*step+'px'
          cell.style.top=mod(Math.floor(i/N)+row,N)*step+'px'
        })
        oldCol=col;oldRow=row
      }
      wall.style.transform='translate3d('+tx+'px,'+ty+'px,0)'
    }
    function tick(t){
      const dt=Math.max(0,Math.min(.045,(t-last)*.001))
      last=t
      if(!blocked.current&&!drag&&!document.hidden){
        const drift=!motion.matches&&t>stopUntil
        if(drift||Math.abs(vx)+Math.abs(vy)>.12){
          dx+=dt*(vx-(drift?12:0));dy+=dt*(vy-(drift?6:0))
          const damping=Math.exp(-dt*4.9)
          vx*=damping;vy*=damping
          render()
        }
      }
      raf=requestAnimationFrame(tick)
    }
    function down(e){
      if(e.button!==0||drag||blocked.current)return
      moved=false
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp}
      vx=vy=0
      stage.classList.add('dragging')
    }
    function move(e){
      if(!drag||e.pointerId!==drag.id)return
      const x=e.clientX-drag.x,y=e.clientY-drag.y
      if(!moved&&Math.hypot(x,y)<5)return
      if(!moved){moved=true;stage.setPointerCapture(e.pointerId)}
      const dt=Math.max(8,e.timeStamp-drag.t)
      vx=.5*vx+500*x/dt;vy=.5*vy+500*y/dt
      dx+=x;dy+=y
      drag.x=e.clientX;drag.y=e.clientY;drag.t=e.timeStamp
      render()
    }
    function up(e){
      if(!drag||e.pointerId!==drag.id)return
      if(e.timeStamp-drag.t>100||motion.matches){vx=0;vy=0}
      drag=null;stopUntil=performance.now()+1200
      stage.classList.remove('dragging')
    }
    function click(e){
      if(moved&&e.detail>0){e.preventDefault();e.stopPropagation()}
      moved=false
    }
    function pan(x,y){
      if(motion.matches){dx+=x;dy+=y;render()}
      else{vx=Math.max(-3000,Math.min(3000,vx+x*4.8));vy=Math.max(-3000,Math.min(3000,vy+y*4.8))}
      stopUntil=performance.now()+1400
    }
    function wheel(e){
      if(blocked.current||e.ctrlKey)return
      e.preventDefault()
      const mult=e.deltaMode?16:1
      if(e.shiftKey&&!e.deltaX)pan(-e.deltaY*mult,0)
      else pan(-e.deltaX*mult,-e.deltaY*mult)
    }
    function key(e){
      if(blocked.current || e.target.closest('dialog'))return
      const direction={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key]
      if(direction){
        e.preventDefault();pan(direction[0]*origin.step,direction[1]*origin.step)
      }
      if(e.key==='Enter'&&e.target===stage){
        const nearest=cells.map(cell=>{
          const b=cell.getBoundingClientRect()
          return [Math.hypot(b.left+b.width/2-box.width/2,b.top+b.height/2-box.height/2),cell]
        }).sort((a,b)=>a[0]-b[0])[0]
        nearest[1].click()
      }
    }
    function focus(e){
      if(e.target===stage||!e.target.matches(':focus-visible'))return
      const b=e.target.getBoundingClientRect()
      if(b.left<0||b.right>box.width||b.top<80||b.bottom>box.height-80){
        dx+=box.width/2-b.left-b.width/2;dy+=box.height/2-b.top-b.height/2
        vx=vy=0;render()
      }
      stopUntil=performance.now()+4500
    }
    controller.current=()=>{
      vx=vy=dx=dy=0
      stopUntil=performance.now()+1100
      render()
    }
    setBounds()
    wall.style.visibility='visible'
    raf=requestAnimationFrame(tick)
    const handlers=[
      [stage,'pointerdown',down],[stage,'pointermove',move],[window,'pointerup',up],
      [window,'pointercancel',up],[stage,'click',click,true],[stage,'wheel',wheel,{passive:false}],
      [window,'keydown',key],[window,'resize',setBounds],[stage,'focusin',focus]
    ]
    handlers.forEach(([el,...args])=>el.addEventListener(...args))
    return ()=>{cancelAnimationFrame(raf);handlers.forEach(([el,...args])=>el.removeEventListener(...args))}
  },[surface,track,N])
  return controller
}

export default function Gallery(){
  const c=useCMS()
  const items=c.gallery.ids.map(id=>itemById(c,id)).filter(x=>x?.visible)
  return items.length?<Wall items={items} title={c.gallery.title}/>:<main className="play-page" style={{padding:"140px 5vw"}}><h1>{c.gallery.title}</h1><p>No gallery items are currently visible.</p></main>
}
function Wall({items,title}){
  const N=Math.max(2,Math.ceil(Math.sqrt(items.length)))
  const order=Array.from({length:N*N},(_,i)=>items[i%items.length])
  const [active,setActive]=useState(null)
  const stage=useRef(null),track=useRef(null)
  useWall(stage,track,active!=null,N)
  return <main className="play-page fixed inset-0 overflow-hidden bg-white">
    <h1 className="sr-only">{title}</h1>
    <div ref={stage} className="gallery-stage absolute inset-0" role="group" tabIndex={0}
      aria-label="Wall of work. Drag, scroll or use the arrow keys to move it, and choose a piece to open it.">
      <div className="gallery-track" ref={track}>
        {order.map((item,i)=><button key={i} className="wall-tile" aria-label={item.title+', '+item.kind} onClick={()=>setActive(i)}>
          <Art key={item.id} item={item}/>
        </button>)}
      </div>
    </div>
    <Lightbox items={order} index={active} setIndex={setActive}/>
  </main>
}
