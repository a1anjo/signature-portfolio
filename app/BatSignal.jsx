'use client'

import { useEffect, useRef, useState } from 'react'
import './bat-signal.css'

// A single leading edge, three scallops and a short ear on each wing.
const wing = 'M220 83 Q215 82 210 85 L198 62 Q196 79 200 96 C176 87 156 54 141 36 L142 27 L132 33 C99 21 48 28 3 12 Q58 46 65 111 C86 92 129 97 137 142 C157 127 187 132 195 164 Q210 158 220 198'

export function BatSignal({ origin, onFinish }) {
  return <div className="bat-signal" aria-hidden="true"
      style={{ '--source': origin.point }} onAnimationEnd={event => {
        if (event.target === event.currentTarget) onFinish()
      }}>
    <div className="signal-beam" />
    <div className="signal-spot">
      <svg viewBox="0 0 440 210" focusable="false">
        <path id="signal-wing" d={wing + ' L221 195 L221 83 Z'} />
        <use href="#signal-wing" transform="translate(440 0) scale(-1 1)" />
      </svg>
    </div>
  </div>
}

export function useBatSignal() {
  const [signal, setSignal] = useState(null)
  const count = useRef(0)
  const started = useRef(0)
  const pending = useRef(null)

  function reset() {
    clearTimeout(pending.current)
    count.current = 0
  }

  useEffect(() => {
    function clear() { reset(); setSignal(null) }
    function escape(event) { if (event.key === 'Escape') clear() }
    window.addEventListener('pagehide', clear)
    document.addEventListener('keydown', escape)
    return () => {
      reset()
      document.removeEventListener('keydown', escape)
      window.removeEventListener('pagehide', clear)
    }
  }, [])

  function activate(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    const logo = event.currentTarget
    clearTimeout(pending.current)
    const now = performance.now()
    if (now - started.current > 3500) count.current = 0
    if (!count.current) started.current = now
    if (++count.current === 5) {
      reset()
      const { left, top, width, height } = logo.getBoundingClientRect()
      setSignal({ id: event.timeStamp, point: (left + width / 2) + 'px ' + (top + height / 2) + 'px' })
      return
    }

    // A short grace period lets a second tap cancel navigation, even on Play.
    // A single Home click on the landing page never needs a document reload.
    const home = location.pathname === logo.pathname
    const atTop = home && !location.hash && window.scrollY === 0
    pending.current = setTimeout(() => {
      reset()
      if (atTop) return
      if (!home) { location.assign(logo.href); return }
      if (location.hash) history.pushState(null, '', location.pathname + location.search)
      window.scrollTo(0, 0)
    }, atTop || count.current > 1 ? 1500 : 360)
  }

  return { activate, reset, signal, finish: () => setSignal(null) }
}
