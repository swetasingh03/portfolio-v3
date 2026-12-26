'use client'
import { useEffect, useRef } from 'react'
import { Orbit } from './Orbit'
import { Skill } from './skills'

// Cards pile up as you scroll: each one tips back as the next arrives.
export function ProjectDeck({ projects }) {
  const root = useRef(null)

  useEffect(() => {
    const cards = [...root.current.children]
    const mode = matchMedia('(min-width: 900px) and (min-height: 810px) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    const update = () => {
      frame = 0
      cards.forEach((slot, i) => {
        const card = slot.firstElementChild
        if (!mode.matches) return card.removeAttribute('style')
        const next = cards[i + 1]
        const height = slot.offsetHeight
        const covered = next ? 1 - Math.min(1, Math.max(0, (next.getBoundingClientRect().top - slot.getBoundingClientRect().top) / height)) : 0
        const arriving = Math.min(1, Math.max(0, slot.getBoundingClientRect().top / innerHeight))
        card.style.setProperty('--covered', covered.toFixed(3))
        card.style.setProperty('--arriving', arriving.toFixed(3))
      })
    }
    const queue = () => { frame ||= requestAnimationFrame(update) }
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    update()
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
    }
  }, [])

  return (
    <div className="deck wrap" ref={root}>
      {projects.map((p) => (
        <div className="deck-slot" key={p.name}>
          <article className={`card ${p.tone}`}>
            <div className="card-text">
              <h3>{p.name}</h3>
              <p className="card-kind">{p.kind}</p>
              <p>{p.text}</p>
              <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="card-tools">{p.tools.map((t) => <Skill key={t} name={t} />)}</div>
              <a className="button" href={p.url} target="_blank" rel="noreferrer">{p.demo ? 'Open the demo' : `Visit ${p.name}`}</a>
            </div>
            <div className="card-media">
              <div className="planet">
                <i className="planet-disc" />
                <Orbit />
                <img className={p.cut ? 'cut' : undefined} src={p.image} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
                <Orbit front />
              </div>
            </div>
          </article>
        </div>
      ))}
    </div>
  )
}
