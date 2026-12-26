import { GalaxyStory } from '../GalaxyStory'
import { ProjectDeck } from '../ProjectDeck'
import { ContactForm } from '../ContactForm'
import { Skill, skillGroups } from '../skills'
import { services } from '../services'
import { email, featured, github, jobs, linkedin, more, phone } from '../content'

export default function Portfolio() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <header className="nav">
        <a className="nav-name" href="#top">Sweta Singh</a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a className="wide-only" href="#skills">Skills</a>
          <a className="wide-only" href="#services">Services</a>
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
              <p>Frontend, backend, databases and cloud</p>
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

        <section id="services" className="services">
          <div className="wrap">
            <div className="work-head">
              <h2>Software and apps <span className="spectrum">I can build for you</span></h2>
              <p>I work with companies, startups, agencies and individuals. I handle the whole product and choose the technology that suits it.</p>
            </div>
            <dl className="service-list">
              {services.map((s) => (
                <div key={s.name}><dt>{s.name}</dt><dd>{s.text}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section id="work" className="work">
          <div className="wrap work-head">
            <h2>SaaS, CRM and web app projects <span className="spectrum">I’ve helped build</span></h2>
            <p>Twelve products across sports, real estate, e-commerce, education and data dashboards, plus three demo projects of my own. Eight in detail, seven more below.</p>
          </div>
          <ProjectDeck projects={featured} />
          <div className="wrap more">
            <h3>More software projects</h3>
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
            <h2>Software development experience</h2>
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
              <h2>Hire a software developer</h2>
              <p>Anyone can hire me, for a single project or to join a team. I build web apps, mobile apps, SaaS and CRM, and work remotely from India. A few lines about what you need is plenty to start.</p>
              <address>
                <a className="contact-mail" href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a>
                <a className="contact-mail" href={`mailto:${email}`}>{email}</a>
              </address>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="wrap foot">
        <span>Sweta Singh, software developer in Noida, India</span>
        <span>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={github} target="_blank" rel="noreferrer">GitHub</a>
          <a href="#top">Back to top</a>
        </span>
      </footer>
    </>
  )
}
