'use client'
import {useEffect,useRef,useState} from 'react'
import {ExpCount} from './Journey'
import {AvatarCanvas} from './AvatarFilm'
const roles=['Full-stack developer','Digital product engineer','AI & automation builder']
const specialties=[
 ['Full-stack development','Web products that work beautifully','Responsive websites, SaaS platforms, e-commerce and custom business applications — from the interface to the database.',['React','Next.js','JavaScript','Node.js','Express','MongoDB','PostgreSQL','MySQL']],
 ['AI & automation','Make everyday workflows smarter','AI-assisted features, connected services, API integrations and automated processes designed around real business needs.',['AI integrations','REST APIs','Workflow automation','Webhooks']],
 ['Mobile & custom software','Connected experiences on every screen','Mobile product planning, admin panels, CRM, role-based dashboards, secure access and payment workflows.',['Android / iOS','Dashboards','Authentication','Stripe','AWS S3']]
]
export function AvatarHero(){
 const stage=useRef(null),look=useRef([0,0]),[role,setRole]=useState(0)
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=setInterval(()=>setRole(r=>(r+1)%roles.length),3400);return()=>clearInterval(t)},[])
 useEffect(()=>{const move=e=>{const b=stage.current?.getBoundingClientRect();if(!b)return;look.current=[Math.max(-1,Math.min(1,(e.clientX-b.left-b.width/2)/(b.width*.65))),Math.max(-1,Math.min(1,(e.clientY-b.top-b.height*.38)/(b.height*.6)))]};const reset=()=>{look.current=[0,0]};window.addEventListener('pointermove',move);document.addEventListener('pointerleave',reset);return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',reset)}},[])
 return <section id="home" className="avatar-hero">
  <div className="avatar-stage" ref={stage}><div className="avatar-halo"/><div className="avatar-orbit-ring"/><div className="avatar-orbit-ring second"/><AvatarCanvas hero lookRef={look} className="live-avatar"/></div>
  <div className="avatar-name"><span className="availability"><span/> Available for projects</span><p>Hey, I’m</p><h1>Sweta<br/><em>Singh.</em></h1><div className="avatar-social"><a href="https://github.com/swetasingh03" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/sweta-singh-0b91781bb/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div>
  <div className="avatar-position"><span className="avatar-role-label">I’m a</span><h2 key={role}>{roles[role]}<i>.</i></h2><p>Building digital experiences with purpose, from the first idea to launch.</p><a className="btn" href="#work">See my work ↗</a><a className="avatar-contact" href="#contact">Let’s work together ↗</a></div>
  <div className="avatar-footer"><div><b><ExpCount/></b><span> years building digital products</span></div><button onClick={()=>window.dispatchEvent(new Event('sweta-intro-replay'))}>▶ Replay my story</button><a href="#about">Discover more ↓</a></div>
 </section>
}
export function AvatarAbout(){const [active,setActive]=useState(0);return <section id="about" className="avatar-about"><div className="section-heading"><span className="tag">Behind the work</span><h2>Ideas into <i>reality.</i></h2><p>I write code, design solutions and solve real problems. Here’s what I bring to a project.</p></div><div className="avatar-about-grid"><div className="workstation-stage"><div className="workstation-glow"/><img src="/sweta-workstation.webp" alt="Sweta’s illustrated avatar working at her developer workstation" loading="lazy"/></div><div className="specialties">{specialties.map(([name,subtitle,description,tools],i)=><article key={name} className={active===i?'specialty active':'specialty'}><button aria-expanded={active===i} aria-controls={'specialty-'+i} onClick={()=>setActive(active===i?-1:i)}><span><b>{name}</b><small>{subtitle}</small></span><span className="specialty-toggle">{active===i?'−':'+'}</span></button><div id={'specialty-'+i} hidden={active!==i} className="specialty-detail"><p>{description}</p><div className="pill-list">{tools.map(x=><span key={x}>{x}</span>)}</div></div></article>)}</div></div></section>}
