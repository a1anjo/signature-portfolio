'use client'

import { Art } from './Art'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export const links = [
  ['Work', '/#selected-work'], ['About', '/#about'],
  ['Lab', '/#lab'], ['Play', '/play/'], ['Résumé', '/resume/']
]
export const email = 'alanjosephv29@gmail.com'
export const linkedin = 'https://www.linkedin.com/in/alanjosephoffl'
export const resume = '/Alan-Joseph-Resume.pdf'

export function Arrow() {
  return <span className="arrow" aria-hidden="true"><img alt="" src="/media/icons/arrow.svg" /><img alt="" src="/media/icons/arrow.svg" /></span>
}

export function Pill({ children, href, onClick, large = false, ...props }) {
  const Tag = href ? 'a' : 'button'
  const outside = href?.startsWith('https:')
  return <Tag {...props} className={'pill-link inline-flex items-center gap-2 ' + (large ? 'book' : '')} href={href} download={href===resume||undefined} onClick={onClick}
    target={outside ? '_blank' : undefined} rel={outside ? 'noopener noreferrer' : undefined}>
    <span>{children}</span><span><Arrow /></span>
  </Tag>
}

// A history restore can bring back an already animated document.
export function PageWash({ dialog = false }) {
  const [pass, setPass] = useState(0)
  useEffect(() => {
    if (dialog) return
    const restore = event => { if (event.persisted) setPass(value => value + 1) }
    window.addEventListener('pageshow', restore)
    return () => window.removeEventListener('pageshow', restore)
  }, [dialog])
  return <div key={pass} aria-hidden="true" className="page-wash"><i/><i/><i/></div>
}

// Use a native modal so focus returns to the tile, and Escape works on every page.
export function Modal({ children, close, step, label }) {
  const node = useRef(null)
  const action = useRef(step)
  useEffect(()=>{action.current = step}, [step])
  useLayoutEffect(() => {
    const dialog = node.current
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    dialog.showModal()

    // A direct case-study URL may open during the initial page reveal.
    // Carry the same sweep into the dialog instead of starting another one.
    const entry = document.querySelector('body > .page-wash i')?.getAnimations?.()[0]
    if (entry) {
      dialog.style.animation = 'none'
      const wash = dialog.querySelector('.page-wash')
      for (const layer of wash.getAnimations({ subtree: true })) layer.currentTime = entry.currentTime
    }
    function onKey(e) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        action.current?.(e.key === 'ArrowLeft' ? -1 : 1)
      }
    }
    dialog.addEventListener('keydown',onKey)
    return () => {
      dialog.removeEventListener('keydown',onKey)
      dialog.close()
      document.documentElement.style.overflow = previous
    }
  }, [])
  return <dialog className="modal" ref={node} aria-label={label} onCancel={close} onClick={e=>{if(e.target===e.currentTarget)close()}}>
    <div className="dialog-body relative">
      <button className="close-modal" onClick={close} aria-label="Close">×</button>
      {children}
      {step && <div className="step-group flex gap-2">
        <button onClick={()=>step(-1)} aria-label="Previous piece">‹</button>
        <button onClick={()=>step(1)} aria-label="Next piece">›</button>
      </div>}
    </div>
    <PageWash dialog />
  </dialog>
}

export function Lightbox({ items, index, setIndex }) {
  if (index == null) return null
  const item=items[index]
  const step = delta=>setIndex((index+delta+items.length)%items.length)
  return <Modal label={item.title} close={()=>setIndex(null)} step={step}>
    <figure className="enlarged" key={item.id}>
      {item.id==='life-10' ? <div className="artwork canvas-frame"><div><img src={item.src} alt={item.title}/></div></div> :
       item.src ? <img className="artwork" src={item.src} alt={item.title} /> :
        <div className="artwork illustration"><Art item={item}/></div>}
      <figcaption aria-live="polite">{item.title}{item.kind && <small>{item.kind}</small>}{item.body && <p>{item.body}</p>}</figcaption>
    </figure>
  </Modal>
}
