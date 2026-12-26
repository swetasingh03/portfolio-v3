'use client'
import { useEffect, useRef } from 'react'
import { github, linkedin } from './content'

export function GalaxyStory({ children }) {
  const root = useRef(null)
  const canvas = useRef(null)

  useEffect(() => {
    let stop
    let cancelled = false
    import('./galaxyScene')
      .then(({ startGalaxy }) => startGalaxy(canvas.current, root.current, () => cancelled))
      .then((end) => {
        if (cancelled) end?.()
        else stop = end
      })
      .catch((e) => {
        // No WebGL: show each panel on its own flat colour with the still photo.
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
        <div className="flood" />
        <div className="story-still"><img src="/sweta-portrait.webp" width="848" height="1080" alt="Sweta Singh, freelance MERN stack and Next.js developer in India" fetchPriority="high" /></div>
        <canvas ref={canvas} />
      </div>
      <div className="story-text">
        <div className="wrap panel hero light">
          <div>
            <p className="hello">Hello, I’m</p>
            <h1>Sweta Singh <span className="hero-role spectrum">Freelance MERN stack developer</span></h1>
            <p className="hero-line">I build web apps with React, Next.js and Node.js. 4.5+ years of experience, based in India.</p>
            <div className="actions">
              <a className="button" href="#contact">Hire me</a>
              <a className="button quiet" href="#work">See my work</a>
            </div>
          </div>
          <p className="hero-foot"><span>Worked with</span> <b>Isynbus Technologies</b> <b>Virtuzo Infosystems</b></p>
        </div>
        <div className="wrap panel about light" id="about">
          <div>
            <h2>I turn <span className="spectrum">messy requirements</span> into products <span className="spectrum">people can use.</span></h2>
            <p>I’m a freelance full-stack developer, and I work with clients from the first conversation about what they need to the release. <span className="long">I care about code the next developer can follow, and about the person on the other side of the screen.</span></p>
            <dl>
              {[['12', 'products worked on'], ['25+', 'technical interviews joined'], ['4', 'junior developers mentored']].map(([n, l]) => (
                <div key={l}><dt>{l}</dt><dd>{n}</dd></div>
              ))}
            </dl>
            <p className="long">I also contribute to the React Native community. B.Com, Delhi University, 2023. Based in Noida, near Delhi, and working remotely.</p>
            <p className="about-links">
              <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={github} target="_blank" rel="noreferrer">GitHub</a>
            </p>
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}
