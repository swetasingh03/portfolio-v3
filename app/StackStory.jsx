'use client'
import { useEffect, useRef } from 'react'
import { github, linkedin } from './content'

export function StackStory({ layers }) {
  const root = useRef(null)
  const canvas = useRef(null)

  useEffect(() => {
    let stop
    let cancelled = false
    import('./stackScene')
      .then(({ startStack }) => startStack(canvas.current, root.current, () => cancelled))
      .then((end) => {
        if (cancelled) end?.()
        else stop = end
      })
      .catch((e) => {
        // No WebGL: show each panel on its own flat colour with the still avatar.
        console.warn('3D scene unavailable', e)
        root.current?.classList.add('flat')
      })
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])

  return (
    <section className="story" ref={root}>
      <div className="story-stage" aria-hidden="true">
        <div className="flood flood-apricot" />
        <div className="flood flood-wine" />
        <img className="story-still" src="/sweta-avatar.webp" width="1280" height="1920" alt="" fetchPriority="high" />
        <canvas ref={canvas} />
      </div>
      <div className="story-text">
        <div className="wrap panel hero light">
          <div>
            <h1><small>Hi, I’m</small> Sweta Singh</h1>
            <p className="hero-role">Full-stack developer</p>
            <p className="hero-line">I build web products from the interface down to the database. Shipping professionally since 2022.</p>
            <div className="actions">
              <a className="button" href="#work">See my work</a>
              <a className="button quiet" href="#contact">Get in touch</a>
            </div>
          </div>
        </div>
        <div className="wrap panel about light" id="about">
          <div>
            <h2>I turn messy requirements into something people can use.</h2>
            <p>I work closely with clients, from the first conversation about what they need to the release. <span className="long">I care about code the next developer can follow, and about the person on the other side of the screen.</span></p>
            <p>I’ve mentored four junior developers, led five-person cross-functional teams and run more than 25 technical interviews. <span className="long">I also contribute to the React Native community.</span></p>
            <p>B.Com, Delhi University. Based in Noida, India.</p>
            <p className="about-links">
              <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={github} target="_blank" rel="noreferrer">GitHub</a>
            </p>
          </div>
        </div>
        {layers.map((l, i) => (
          <div className="wrap panel layer" key={l.name} id={i ? undefined : 'skills'}>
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
