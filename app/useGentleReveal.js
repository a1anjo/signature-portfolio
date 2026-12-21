'use client'
import {useEffect} from 'react'

// Reveal an already readable block once, as it enters the viewport.
// No sticky scrolling, and no movement when reduced motion is requested.
export default function useGentleReveal(ref){
  useEffect(()=>{
    const node=ref.current
    if(!node || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){
        node.dataset.entered='true'
        observer.disconnect()
      }
    },{threshold:.1})
    observer.observe(node)
    return()=>observer.disconnect()
  },[ref])
}
