'use client'
import {useEffect,useRef,useState} from 'react'
import {ExpCount} from './Journey'

const specialties=[
 ['Full-stack development','Web products that work beautifully','Responsive websites, SaaS platforms, e-commerce and custom business applications — from the interface to the database.',['React','Next.js','JavaScript','Node.js','Express','MongoDB','PostgreSQL','MySQL']],
 ['AI & automation','Make everyday workflows smarter','AI-assisted features, connected services, API integrations and automated processes designed around real business needs.',['AI integrations','REST APIs','Workflow automation','Webhooks']],
 ['Mobile & custom software','Connected experiences on every screen','Mobile product planning, admin panels, CRM, role-based dashboards, secure access and payment workflows.',['Android / iOS','Dashboards','Authentication','Stripe','AWS S3']]
]

// Perspective-projected paths, with rotation around three-dimensional axes.
function SpatialMotion({pointer}){
 const ref=useRef(null)
 useEffect(()=>{
  const canvas=ref.current,ctx=canvas.getContext('2d');if(!ctx)return
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let width=0,height=0,frame=0,visible=true,last=0,elapsed=0,px=0,py=0
  const resize=()=>{const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);width=r.width;height=r.height;canvas.width=Math.max(1,width*dpr);canvas.height=Math.max(1,height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);render()}
  function render(){
   if(!width||!height)return
   ctx.clearRect(0,0,width,height)
   const r=Math.min(width,height)*.39,cx=width*.5,cy=height*.49
   px+=(pointer.current[0]-px)*.06;py+=(pointer.current[1]-py)*.06
   const yaw=elapsed*.16+px*.22,pitch=-.43+py*.14
   const project=([x,y,z])=>{const xx=x*Math.cos(yaw)+z*Math.sin(yaw),zz=-x*Math.sin(yaw)+z*Math.cos(yaw),yy=y*Math.cos(pitch)-zz*Math.sin(pitch),depth=y*Math.sin(pitch)+zz*Math.cos(pitch),pers=width*1.8/(width*1.8-depth);return [cx+xx*pers,cy+yy*pers,depth]}
   for(let k=0;k<4;k++){
    const a=k*Math.PI/4,spin=elapsed*(.14+k*.025)+k*1.63,rad=r*(1+k*.025)
    const sampled=Array.from({length:129},(_,j)=>{const t=j*Math.PI/64;return project([Math.cos(t)*rad,Math.sin(t)*rad*Math.cos(a),Math.sin(t)*rad*Math.sin(a)])})
    for(let j=1;j<sampled.length;j++){const p=sampled[j-1],q=sampled[j];ctx.strokeStyle='rgba(190,235,194,'+(0.12+Math.max(0,p[2]/r)*.24)+')';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke()}
    const p=project([Math.cos(spin)*rad,Math.sin(spin)*rad*Math.cos(a),Math.sin(spin)*rad*Math.sin(a)])
    ctx.fillStyle='#d1ffaa';ctx.shadowColor='#bdfb94';ctx.shadowBlur=13;ctx.beginPath();ctx.arc(p[0],p[1],2.8,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0
   }
  }
  const loop=t=>{if(!visible||reduced.matches)return;if(last)elapsed+=Math.min((t-last)/1000,.06);last=t;render();frame=requestAnimationFrame(loop)}
  const ro=new ResizeObserver(resize);ro.observe(canvas)
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;cancelAnimationFrame(frame);last=0;if(visible&&!reduced.matches)frame=requestAnimationFrame(loop);else render()});io.observe(canvas)
  const change=()=>{cancelAnimationFrame(frame);last=0;if(!reduced.matches&&visible)frame=requestAnimationFrame(loop);else render()};reduced.addEventListener('change',change)
  resize();return()=>{cancelAnimationFrame(frame);ro.disconnect();io.disconnect();reduced.removeEventListener('change',change)}
 },[pointer])
 return <canvas className="spatial-orbits" ref={ref} aria-hidden="true"/>
}

export function AvatarHero(){
 const stage=useRef(null),pointer=useRef([0,0])
 useEffect(()=>{
  const el=stage.current,reduce=matchMedia('(prefers-reduced-motion: reduce)')
  const move=e=>{if(reduce.matches)return;const r=el.getBoundingClientRect();const x=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/(r.width*.7))),y=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/(r.height*.7)));pointer.current=[x,y];el.style.setProperty('--mx',x);el.style.setProperty('--my',y)}
  const leave=()=>{pointer.current=[0,0];el.style.setProperty('--mx','0');el.style.setProperty('--my','0')}
  el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave)
  return()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave)}
 },[])
 return <section id="home" className="premium-hero">
  <div className="premium-copy">
   <div className="availability"><span/> Available for freelance &amp; contract work</div>
   <p className="premium-name">Hi, I’m Sweta Singh.</p>
   <h1>Building digital<br className="desktop-break"/> products with <em>purpose.</em></h1>
   <p className="premium-intro">Full-stack developer with <b><ExpCount/> years of experience</b>. I build websites, applications and intelligent workflows that help businesses move forward.</p>
   <div className="premium-actions"><a className="btn" href="#work">Explore my work <span>↗</span></a><a className="premium-secondary" href="#contact">Let’s work together <span>↗</span></a></div>
   <div className="premium-proof"><div><b><ExpCount/></b><span>Years experience</span></div><div><b>10</b><span>Featured projects</span></div><div><b>2</b><span>Companies</span></div></div>
  </div>
  <div className="premium-stage" ref={stage}>
   <div className="premium-grid" aria-hidden="true"/><div className="premium-halo" aria-hidden="true"/>
   <SpatialMotion pointer={pointer}/>
   <div className="premium-depth">
    <div className="portrait-podium" aria-hidden="true"><span/><span/><span/></div>
    <img className="premium-avatar" src="/sweta-professional-avatar.webp" alt="Stylized professional 3D portrait of Sweta Singh" fetchPriority="high"/>
    <div className="premium-panel panel-left"><span className="panel-icon">&lt;/&gt;</span><div><b>Full-stack</b><span>Frontend · Backend · Data</span></div></div>
    <div className="premium-panel panel-right"><span className="panel-icon">✳</span><div><b>AI &amp; automation</b><span>Connected workflows</span></div></div>
   </div>
   <div className="premium-stage-footer"><span>BASED IN INDIA · WORKING REMOTELY</span><div><a href="https://github.com/swetasingh03" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/sweta-singh-0b91781bb/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div>
  </div>
 </section>
}

const layers=[['Interface','React · Next.js','⌘'],['Application','Node.js · Express','↔'],['Data & integrations','SQL · MongoDB · APIs','◈']]
export function AvatarAbout(){
 const [active,setActive]=useState(0)
 return <section id="about" className="avatar-about premium-about">
  <div className="section-heading"><span className="tag">About me</span><h2>Curiosity meets <i>engineering.</i></h2><p>I started as an intern, worked across two companies, and now take on freelance projects alongside my professional experience. I turn real business requirements into usable, dependable software.</p></div>
  <div className="avatar-about-grid">
   <div className="architecture-stage" role="img" aria-label="Animated three-dimensional illustration of connected interface, application, and data layers">
    <div className="arch-glow"/><div className="arch-platform">{layers.map(([title,tools,icon],i)=><div className={'arch-layer arch-'+i} key={title}><span className="arch-icon">{icon}</span><div><b>{title}</b><span>{tools}</span></div><i/></div>)}</div><div className="arch-caption">One connected product · from interface to data</div>
   </div>
   <div className="specialties">{specialties.map(([name,subtitle,description,tools],i)=><article key={name} className={active===i?'specialty active':'specialty'}><button aria-expanded={active===i} aria-controls={'specialty-'+i} onClick={()=>setActive(active===i?-1:i)}><span><b>{name}</b><small>{subtitle}</small></span><span className="specialty-toggle">{active===i?'−':'+'}</span></button><div id={'specialty-'+i} hidden={active!==i} className="specialty-detail"><p>{description}</p><div className="pill-list">{tools.map(x=><span key={x}>{x}</span>)}</div></div></article>)}</div>
  </div>
 </section>
}
