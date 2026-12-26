import { GalaxyStory } from './GalaxyStory'
import { ProjectDeck } from './ProjectDeck'
import { ContactForm } from './ContactForm'
import { Skill, skillGroups } from './skills'
import { email, featured, github, jobs, linkedin, more } from './content'

export default function Portfolio() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <header className="nav">
        <a className="nav-name" href="#top">Sweta Singh</a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a className="wide-only" href="#skills">Skills</a>
          <a href="#work">Work</a>
          <a className="wide-only" href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="top">
        <GalaxyStory>
          <div className="panel skills-intro" id="skills">
            <div>
              <h2>Technical skills</h2>
              <p>Everything I build with</p>
            </div>
          </div>
          <div className="wrap panel skills-grid">
            {skillGroups.map((g) => (
              <section className="skill-group" key={g.name}>
                <div className="glyph" aria-hidden="true" />
                <h3>{g.name}</h3>
                <ul>{g.items.map((n) => <li key={n}><Skill name={n} /></li>)}</ul>
              </section>
            ))}
          </div>
        </GalaxyStory>

        <section id="work" className="work">
          <div className="wrap work-head">
            <h2>Products <span className="spectrum">I’ve helped build</span></h2>
            <p>Twelve products across sports, property, commerce, education and data dashboards. Five in detail, seven more below.</p>
          </div>
          <ProjectDeck projects={featured} />
          <div className="wrap more">
            <h3>More projects</h3>
            <ul>
              {more.map((p) => (
                <li key={p.name}>
                  <a href={p.url} target="_blank" rel="noreferrer">
                    <strong>{p.name}</strong>
                    <span>{p.text}</span>
                    <em>Open site</em>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience" className="experience">
          <div className="wrap">
            <h2>Experience</h2>
            {jobs.map((j) => (
              <article key={j.when} className="job">
                <div>
                  <h3>{j.role}</h3>
                  <p className="job-company">{j.company}</p>
                  <p className="job-when">{j.when}</p>
                </div>
                <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap contact-grid">
            <div>
              <h2>Tell me what you’re building</h2>
              <p>I’m available for freelance and contract work. A few lines about the project and your timeline is plenty to start.</p>
              <a className="contact-mail" href={`mailto:${email}`}>{email}</a>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="wrap foot">
        <span>Sweta Singh, Noida, India</span>
        <span>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={github} target="_blank" rel="noreferrer">GitHub</a>
          <a href="#top">Back to top</a>
        </span>
      </footer>
    </>
  )
}
