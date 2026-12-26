'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

// Keeps a demo's data in this browser. Starts as null so the server and first client render match.
export function useStore(key, seed) {
  const [state, setState] = useState(null)
  useEffect(() => {
    let saved = null
    try { saved = JSON.parse(localStorage.getItem(key)) } catch {}
    setState(saved ?? seed())
  }, [key, seed])
  useEffect(() => {
    if (!state) return
    try { localStorage.setItem(key, JSON.stringify(state)) } catch {}
  }, [key, state])
  return [state, setState, useCallback(() => setState(seed()), [seed])]
}

export function useToast() {
  const [text, setText] = useState('')
  const timer = useRef(0)
  const say = useCallback((t) => {
    clearTimeout(timer.current)
    setText(t)
    timer.current = setTimeout(() => setText(''), 4000)
  }, [])
  useEffect(() => () => clearTimeout(timer.current), [])
  return [<div key="toast" className="toast" role="status">{text}</div>, say]
}

export const DemoBar = ({ onReset }) => (
  <div className="demo-bar">
    <span>Demo project by Sweta Singh. Sample data, saved only in this browser.</span>
    <button type="button" onClick={onReset}>Reset sample data</button>
    <a href="/#work">Back to portfolio</a>
  </div>
)

export function Dialog({ title, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.showModal() }, [])
  return (
    <dialog ref={ref} aria-label={title} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="dialog-head"><h2>{title}</h2><button type="button" className="close" aria-label="Close" onClick={() => ref.current.close()}><X className="icon" /></button></div>
      {children}
    </dialog>
  )
}

export const Choice = ({ label, options, value, onChange }) => (
  <div className="choice" role="group" aria-label={label}>
    {Object.entries(options).map(([k, name]) => <button key={k} type="button" aria-pressed={value === k} onClick={() => onChange(k)}>{name}</button>)}
  </div>
)

// On narrow screens the details sit below the list, so bring them into view after a choice.
export function showBelow(selector, width) {
  if (!matchMedia(`(max-width: ${width}px)`).matches) return
  requestAnimationFrame(() => document.querySelector(selector)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }))
}

export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true } catch { return false }
}
