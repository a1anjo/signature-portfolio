'use client'

import {useEffect, useLayoutEffect, useRef, useState} from 'react'
import {usePathname} from 'next/navigation'
import {BatSignal, useBatSignal} from './BatSignal'
import {useCMS} from './cms-context'
import {navLinks} from './cms-data'
const logoSource=src=>src==='/media/icons/aj.svg'?"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2036%2028%22%20fill%3D%22%23111%22%3E%0A%3Cpath%20d%3D%22M0%2025%2010%203h8l3%2022h-6l-.5-5H8l-2%205ZM10%2015h4l-.8-8Z%22%20fill-rule%3D%22evenodd%22%2F%3E%0A%3Cpath%20d%3D%22M23%203h13l-3%2015q-1%209-12%207l-.5-5Q26%2021%2027%2017l1.8-9H22Z%22%2F%3E%0A%3C%2Fsvg%3E%0A":src

// Measure the section under the reader, including the pinned story and globe.
// Fragment links may still be in the address bar long after a user scrolls away.
function usePagePosition(header, progress,links) {
  const path = usePathname()
  const [active, setActive] = useState(null)
  useEffect(() => {
    const main = document.querySelector('main')
    const bar = progress.current
    const head = header.current
    if (!main || path?.replace(/\/$/,'')!=='') {
      setActive(links.find(([,url]) => !url.includes('#') && path?.replace(/\/$/, '') === url.replace(/\/$/, ''))?.[1] ?? null)
      return
    }
    const sections = links.filter(([,url]) => url.startsWith('/#'))
      .map(([,url]) => [url, document.getElementById(url.slice(2))])
    let origin = window.scrollY, frame = 0, destination = null
    function update(){
      frame = 0
      const distance = Math.max(1,document.documentElement.scrollHeight - innerHeight)
      const y = Math.min(distance,Math.max(0,scrollY))
      bar.style.transform = 'scaleX(' + (y / distance) + ')'
      const line = innerHeight * .36
      const current = sections.find(([,node]) => {
        const box = node?.getBoundingClientRect()
        return box && box.top <= line && box.bottom > line
      })
      setActive(current?.[0] ?? null)
      // A long fragment jump can outlast a timer, especially on phones.
      // Keep navigation visible until we reach the target or the user intervenes.
      const anchored = current && Math.abs(current[1].getBoundingClientRect().top) < 2
      if (destination || anchored || y < 84 || y < origin - 10) {
        head.removeAttribute('data-away')
        origin = y
        if (destination && (Math.abs(destination.getBoundingClientRect().top) < 2 || y === distance)) destination = null
      } else if (y > origin + 32) {
        head.setAttribute('data-away','')
        origin = y
      } else if (head.hasAttribute('data-away')) {
        origin = Math.max(y,origin)
      } else {
        origin = Math.min(y,origin)
      }
    }
    function schedule(){
      if (!frame) frame = requestAnimationFrame(update)
    }
    function interrupt(){destination = null}
    function reveal(){
      head.removeAttribute('data-away')
      origin = scrollY
    }
    function jump(){
      destination = document.getElementById(location.hash.slice(1))
      reveal()
      schedule()
    }
    function point(event){
      if (event.pointerType === 'mouse' && event.clientY < 32) head.removeAttribute('data-away')
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(main)
    const events = new AbortController()
    const opts = {passive:true,signal:events.signal}
    window.addEventListener('scroll',schedule,opts)
    for(const type of ['wheel','touchstart','pointerdown','keydown']){
      window.addEventListener(type,interrupt,opts)
    }
    window.addEventListener('resize',schedule,opts)
    window.addEventListener('hashchange',jump,opts)
    window.addEventListener('pointermove',point,opts)
    head.addEventListener('focusin',reveal,opts)
    if(location.hash) jump()
    update()
    return () => {
      observer.disconnect()
      events.abort()
      cancelAnimationFrame(frame)
      bar.style.transform = ''
      head.removeAttribute('data-away')
    }
  },[path,header,progress])
  return active
}

function PageLinks({active, close, mobile=false,links}){
  return <nav aria-label="Main" className={mobile ? 'sheet-links' : 'desktop-links'}>
    {links.map(([label, url],i) => <a href={url} key={url} onClick={close}
        aria-current={active === url ? (!url.includes('#') ? 'page' : 'location') : undefined}
        style={{'--order':i}}>
      {mobile ? label : <span className="roll-label"><span>{label}</span><span aria-hidden="true">{label}</span></span>}
    </a>)}
  </nav>
}

function CopyEmail({email}) {
  const [status,setStatus] = useState('Copy email')
  const timer = useRef()
  const address = useRef()
  useEffect(() => () => clearTimeout(timer.current),[])
  async function copy(){
    clearTimeout(timer.current)
    let ok = false
    try {
      await navigator.clipboard.writeText(email)
      ok = true
    } catch {
      // Embedded browsers may disallow clipboard access. Leave a selectable address.
      if (!address.current) return
      address.current.focus()
      address.current.select()
      try { ok = document.execCommand('copy') } catch {}
    }
    if (!address.current) return
    setStatus(ok ? 'Copied!' : 'Select & copy')
    if (ok) timer.current = setTimeout(() => setStatus('Copy email'),2200)
  }
  return <div className="copy-email">
    <input ref={address} readOnly aria-label="Email address" value={email} onFocus={e=>e.target.select()}/>
    <button type="button" onClick={copy} aria-live="polite" data-copied={status==='Copied!' || undefined}>
      <span key={status}>{status}</span>
    </button>
  </div>
}

function Contact(){
  const {navigation:n}=useCMS(),{email,linkedin,resumePdf:resume}=n
  return <div className="contact-content">
    <h2 className="serif">{n.contactHeading.split("\n").map((word,i)=><span key={i}>{i>0&&<br/>}{word}</span>)}</h2>
    <CopyEmail email={email}/>
    <div className="contact-actions">
      <a href={'mailto:'+email}><img src="/media/icons/email.svg" alt=""/>Email me<span aria-hidden="true">↗</span></a>
      <a href={linkedin} target="_blank" rel="noreferrer"><img src="/media/icons/linkedin.svg" alt=""/>LinkedIn<span aria-hidden="true">↗</span></a>
      <a href={resume} download><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><path d="M4 2h8l4 4v12H4zM11 2v5h5M7 10h6M7 14h5"/></svg>Download résumé<span aria-hidden="true">↓</span></a>
    </div>
  </div>
}

function NavDialog({menu,active,setPanel,links}){
  const c=useCMS(),n=c.navigation,resume=n.resumePdf
  const ref = useRef(null)
  const close = () => setPanel(null)
  useLayoutEffect(() => {
    const dialog = ref.current
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    dialog.showModal()
    return () => {
      root.style.overflow = previous
      dialog.close()
    }
  },[])
  useEffect(() => {
    if (!menu) return
    const wide = matchMedia('(min-width:900px)')
    const resize = () => { if(wide.matches) setPanel(null) }
    wide.addEventListener('change',resize)
    return () => wide.removeEventListener('change',resize)
  },[menu,setPanel])
  return <dialog ref={ref} className={'nav-dialog '+(menu?'menu-sheet':'contact-sheet')}
      aria-label={menu?'Navigation':'Get in touch'}
      onCancel={close} onClick={e=>{if(!menu && e.target===e.currentTarget)close()}}>
    <div className="sheet-body">
      <button type="button" className="sheet-close" onClick={close} aria-label={menu?'Close menu':'Close contact panel'}>
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M4 4 16 16M16 4 4 16" stroke="currentColor" strokeWidth="1.8" /></svg>
      </button>
      {menu ? <>
        <a className="sheet-home" href="/" aria-label="Home" onClick={close}><img src={logoSource(n.brandImage)} width="36" height="28" alt=""/></a>
        <PageLinks mobile active={active} close={close} links={links}/>
        <div className="sheet-bottom">
          {c.sections.contact&&<button className="nav-contact" type="button" onClick={()=>setPanel('contact')} aria-haspopup="dialog">{n.contactLabel}</button>}
          <a href={resume} download onClick={close}>Download PDF ↓</a>
        </div>
      </> : <Contact/>}
    </div>
  </dialog>
}

export default function Navigation(){
  const c=useCMS(), n=c.navigation, links=navLinks(c),resume=n.resumePdf
  const [panel,setPanel] = useState(null)
  const header = useRef(null)
  const progress = useRef(null)
  const active = usePagePosition(header,progress,links)
  const bat = useBatSignal()
  return <>
    <div ref={progress} aria-hidden="true" className="read-progress"/>
    <header ref={header} className="site-header fixed inset-x-0 top-0 pointer-events-none flex justify-between items-center">
      <div className="menu flex items-center relative pointer-events-auto">
        <a aria-label="Home" className="brand" href="/" onBlur={bat.reset} onClick={bat.activate}>
          <img width="26" height="22" src={logoSource(n.brandImage)} alt=""/>
        </a>
        <button aria-label="Open menu" className="toggle" type="button" onClick={()=>setPanel('menu')}
            aria-haspopup="dialog" aria-expanded={panel==='menu'}>
          <img width="3" height="11" src="/media/icons/toggle.svg" alt=""/>
        </button>
        <PageLinks active={active} links={links}/>
      </div>
      {c.sections.contact&&<button className="nav-contact" type="button" onClick={()=>setPanel('contact')} aria-haspopup="dialog" aria-expanded={panel==='contact'}>{n.contactLabel}</button>}
    </header>
    {panel && <NavDialog key={panel} menu={panel==='menu'} active={active} setPanel={setPanel} links={links}/>}
    {bat.signal && <BatSignal key={bat.signal.id} origin={bat.signal} onFinish={bat.finish}/>}
    {c.sections.cvBadge&&<a className="award fixed" aria-label="Download Alan Joseph’s résumé (PDF)" href={resume} download>
      <b>CV</b><span>Download</span><strong aria-hidden="true">↓</strong>
    </a>}
  </>
}
