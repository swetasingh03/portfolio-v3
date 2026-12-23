'use client'
import {useState} from 'react'
const email='swetasingh03052000@gmail.com'
export function Header(){
 const [open,set]=useState(false)
 return <header onKeyDown={e=>{if(e.key==='Escape')set(false)}}>
 <a href="#" onClick={()=>set(false)}><strong>Sweta Singh<i>.</i></strong></a>
 <nav id="navigation" className={open?'show':''}>{['Journey','Services','Work','Mobile','Process','Contact'].map(n=><a key={n} href={'#'+(n==='Solutions'?'technologies':n.toLowerCase())} onClick={()=>set(false)}>{n}</a>)}</nav>
 <a className="btn" href="#contact" onClick={()=>set(false)}>Start a project ↗</a>
 <button className="menu" aria-controls="navigation" aria-expanded={open} onClick={()=>set(!open)}>{open?'Close ×':'Menu ☰'}</button></header>
}
export function Contact(){
 const [status,set]=useState('')
 async function submit(e){
 e.preventDefault()
 const form=e.currentTarget, data=Object.fromEntries(new FormData(form))
 if(!data.name.trim()||!data.message.trim())return set('Please enter your name and a short project description.')
 set('Sending…')
 try{
 const response=await fetch('https://formsubmit.co/ajax/'+email,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...data,_replyto:data.email,_subject:'Portfolio project inquiry'}),signal:AbortSignal.timeout(15000)})
 const reply=await response.json()
 if(!response.ok||String(reply.success)!=='true'||/activat|confirm your email/i.test(reply.message||''))throw Error()
 form.reset();set('Thank you! Your inquiry was submitted.')
 }catch{set('Submission could not be confirmed. Your details are still here. Please email me directly.')}
 }
 return <section id="contact" className="skills"><article><small>Available for projects</small><h2>Let’s talk about<br/>your <em>project.</em></h2>
 <p>Share your goals, timeline and any existing website. I’ll review the brief and reply with questions, scope and next steps.</p>
 <a href={'mailto:'+email}>{email} ↗</a></article>
 <form onSubmit={submit}>
 <label>Name<input required autoComplete="name" name="name" maxLength="100" placeholder="Your name"/></label>
 <label>Email<input required type="email" name="email" autoComplete="email" placeholder="you@company.com"/></label>
 <label>Company<input name="company" autoComplete="organization" placeholder="Company name"/></label><label>Phone<input name="phone" type="tel" autoComplete="tel" placeholder="Phone (optional)"/></label><label>Timeline<input name="timeline" placeholder="Expected launch date"/></label><label>Project type<select name="service">{['Website development','Android / iOS app','AI / workflow automation','CRM / admin panel','Custom software','Existing product','API or payments','Agency support','Hiring or contract','Other'].map(t=><option key={t}>{t}</option>)}</select></label>
 <label>Budget (optional)<input name="budget" placeholder="Amount and currency" maxLength="60"/></label>
 <label className="wide">Project brief<textarea required name="message" rows="5" maxLength="4000" placeholder="What do you want to build or improve?"/></label>
 <div className="wide">Your details go to Sweta via FormSubmit. Please leave out passwords and confidential information.</div>
 <button className="btn wide" disabled={status==='Sending…'}>Send inquiry ↗</button>
 <div className="wide" role="status">{status}</div></form></section>
}

