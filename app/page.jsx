import { StackStory } from './StackStory'
import { ProjectDeck } from './ProjectDeck'
import { ContactForm } from './ContactForm'
import { email, featured, github, jobs, layers, linkedin, more } from './content'

export default function Portfolio() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <header className="nav">
        <a className="nav-name" href="#top">Sweta Singh</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a className="wide-only" href="#experience">Experience</a>
          <a className="wide-only" href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="top">
        <StackStory layers={layers} />

        <section id="work" className="work">
          <div className="wrap work-head">
            <h2>Products I’ve helped build</h2>
            <p>Ten products across sports, property, commerce and education. Four in detail, six more below.</p>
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
              <article key={j.company} className="job">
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

        <section id="about" className="about">
          <div className="wrap about-grid">
            <img src="/sweta-singh.jpg" width="1000" height="1491" alt="Sweta Singh" loading="lazy" />
            <div>
              <h2>I like turning messy requirements into something people can use.</h2>
              <p>I work closely with clients, from the first conversation about what they need to the release. I care about code the next developer can follow, and about the person on the other side of the screen.</p>
              <p>Along the way I’ve mentored four junior developers, led five-person cross-functional teams and run more than 25 technical interviews. I also contribute to the React Native community.</p>
              <p>I have a B.Com from Delhi University and I’m based in Noida, India.</p>
              <p className="about-links">
                <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a href={github} target="_blank" rel="noreferrer">GitHub</a>
              </p>
            </div>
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
