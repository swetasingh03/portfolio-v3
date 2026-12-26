'use client'
import { useEffect, useRef } from 'react'

export function StackStory({ layers }) {
  const root = useRef(null)
  const canvas = useRef(null)

  useEffect(() => {
    let stop
    let cancelled = false
    import('./stackScene')
      .then(({ startStack }) => {
        if (cancelled) return
        stop = startStack(canvas.current, root.current)
      })
      .catch(() => canvas.current?.remove()) // No WebGL: the text still tells the whole story.
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])

  return (
    <section className="story" ref={root}>
      <div className="story-stage" aria-hidden="true">
        <canvas ref={canvas} />
      </div>
      <div className="story-text">
        <div className="wrap panel hero">
          <div>
            <h1>Sweta Singh</h1>
            <p className="hero-role">Full-stack developer</p>
            <p className="hero-line">I build web products from the interface down to the database. Shipping professionally since 2022.</p>
            <div className="actions">
              <a className="button" href="#work">See my work</a>
              <a className="button quiet" href="#contact">Get in touch</a>
            </div>
          </div>
        </div>
        {layers.map((l) => (
          <div className="wrap panel layer" key={l.name}>
            <div>
              <h2>{l.name}</h2>
              <p>{l.text}</p>
              <ul>{l.tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
