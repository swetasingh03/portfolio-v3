'use client'
import {useEffect,useRef,useState} from 'react'

const chapters=[
 {period:'The beginning',title:'From learner to builder',role:'Developer internship',desc:'My journey began with an internship, where I learnt how real projects move from an idea to working code. Building interfaces and solving problems became my passion.',tags:['Web fundamentals','Hands-on development','Learning by building'],color:'#84e7db',symbol:'</>'},
 {period:'2022 — 2024',title:'Building real-world products',role:'Software Development Engineer · Virtuzo Infosystems',desc:'I moved into professional software development, working on responsive web experiences, APIs, databases, search-friendly sites and performance improvements.',tags:['Web applications','REST APIs','Database development'],color:'#a8b6ff',symbol:'↗'},
 {period:'July 2024 onwards',title:'Taking products further',role:'MERN Stack Developer · Isynbus Technologies',desc:'My work expanded into full-stack product features, third-party integrations, payment workflows and complex applications, including projects in sports, property and commerce.',tags:['Full-stack products','Integrations','Business workflows'],color:'#d9ff79',symbol:'◇'},
 {period:'Now & next',title:'Independent. Always evolving.',role:'Freelance & client collaboration',desc:'Alongside my professional journey, I work on freelance projects and help founders and agencies turn requirements into useful software. I’m expanding into mobile delivery, AI-powered integrations and workflow automation.',tags:['Freelance projects','End-to-end delivery','AI & automation'],color:'#ffb5cc',symbol:'✳'}
]
function OrbitCanvas(){
 const ref=useRef(null)
 useEffect(()=>{
  const canvas=ref.current,ctx=canvas.getContext('2d');if(!ctx)return
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let width=0,height=0,dpr=1,frame=0,visible=true,start=0,last=0
  const target={x:0,y:0},pointer={x:0,y:0}
  function resize(){const box=canvas.getBoundingClientRect();width=box.width;height=box.height;dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);render(0)}
  function point(lat,lon,r){return [r*Math.cos(lat)*Math.cos(lon),r*Math.sin(lat),r*Math.cos(lat)*Math.sin(lon)]}
  function render(time){
   if(!width||!height)return
   ctx.clearRect(0,0,width,height)
   const cx=width*.5,cy=height*.47,r=Math.min(width,height)*.255,spin=media.matches?0:time*.00025
   pointer.x+=(target.x-pointer.x)*.055;pointer.y+=(target.y-pointer.y)*.055
   const yaw=spin+pointer.x*.35,pitch=-.23+pointer.y*.25
   function project([x,y,z]){const X=x*Math.cos(yaw)+z*Math.sin(yaw), Z=-x*Math.sin(yaw)+z*Math.cos(yaw),Y=y*Math.cos(pitch)-Z*Math.sin(pitch),Z2=y*Math.sin(pitch)+Z*Math.cos(pitch),s=550/(550-Z2);return [cx+X*s,cy+Y*s,Z2]}
   const glow=ctx.createRadialGradient(cx,cy,r*.1,cx,cy,r*1.7);glow.addColorStop(0,'rgba(142,254,220,.14)');glow.addColorStop(.48,'rgba(78,155,186,.065)');glow.addColorStop(1,'rgba(3,9,18,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height)
   for(let i=0;i<86;i++){let x=((Math.sin(i*127.1)*43758.5453)%1+1)%1*width,y=((Math.sin(i*311.7)*43758.5453)%1+1)%1*height;ctx.fillStyle='rgba(182,224,235,'+(0.12+((i%7)/7)*.42)+')';ctx.beginPath();ctx.arc(x,y,i%9===0?1.15:.6,0,Math.PI*2);ctx.fill()}
   function line(points,color,weight){for(let i=1;i<points.length;i++){const a=project(points[i-1]),b=project(points[i]);const near=(a[2]+b[2])*.5/r;ctx.strokeStyle=color+Math.max(.06,.17+near*.36)+')';ctx.lineWidth=weight;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}}
   for(let i=1;i<12;i++){let lat=-Math.PI/2+i*Math.PI/12;line(Array.from({length:97},(_,j)=>point(lat,j*Math.PI/48,r)),'rgba(142,244,212,',.8)}
   for(let i=0;i<16;i++){let lon=i*Math.PI/8;line(Array.from({length:65},(_,j)=>point(-Math.PI/2+j*Math.PI/64,lon,r)),'rgba(142,244,212,',.8)}
   for(let k=0;k<3;k++){let a=k*Math.PI/3+.5;let orbit=Array.from({length:125},(_,j)=>{let t=j*Math.PI/62;return [r*1.54*Math.cos(t),r*1.54*Math.sin(t)*Math.cos(a),r*1.54*Math.sin(t)*Math.sin(a)]});line(orbit,k===1?'rgba(172,183,255,':'rgba(212,255,119,',1.15);let t=spin*(k+1)+k*2.3,p=project([r*1.54*Math.cos(t),r*1.54*Math.sin(t)*Math.cos(a),r*1.54*Math.sin(t)*Math.sin(a)]);ctx.shadowBlur=14;ctx.shadowColor=k===1?'#adafff':'#c8ff7d';ctx.fillStyle=k===1?'#adafff':'#d6ff8a';ctx.beginPath();ctx.arc(p[0],p[1],4,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0}
  }
  function loop(t){if(!visible)return;if(!start)start=t;if(t-last>25){render(t-start);last=t}frame=requestAnimationFrame(loop)}
  const ro=new ResizeObserver(resize);ro.observe(canvas);const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;cancelAnimationFrame(frame);if(visible&&!media.matches)frame=requestAnimationFrame(loop);else render(0)});io.observe(canvas)
  const move=e=>{const b=canvas.getBoundingClientRect();target.x=(e.clientX-b.left)/b.width-.5;target.y=(e.clientY-b.top)/b.height-.5}
  const leave=()=>{target.x=target.y=0}
  const host=canvas.parentElement;host.addEventListener('pointermove',move);host.addEventListener('pointerleave',leave)
  const change=()=>{cancelAnimationFrame(frame);if(!media.matches&&visible)frame=requestAnimationFrame(loop);else render(0)}
  media.addEventListener('change',change);resize();return()=>{cancelAnimationFrame(frame);ro.disconnect();io.disconnect();host.removeEventListener('pointermove',move);host.removeEventListener('pointerleave',leave);media.removeEventListener('change',change)}
 },[])
 return <canvas className="orb-canvas" ref={ref} aria-hidden="true"/>
}
export function ExpCount(){const [years,setYears]=useState(5);useEffect(()=>{const d=new Date();let n=Math.max(5,5+d.getFullYear()-2026-(d.getMonth()<11?1:0));setYears(n)},[]);return <>{years}+</>}
export function StoryHero(){return <div className="story-hero" id="home"><article className="hero-copy"><span className="availability"><span/> Available for freelance & contract work</span><p className="hero-name">Hello, I’m Sweta Singh.</p><h1>I build digital<br/>experiences that<br/><em>move ideas forward.</em></h1><p className="hero-description"><strong>Full-stack developer · <ExpCount/> years of experience.</strong> From websites and business applications to mobile experiences and intelligent automation, I turn ideas into real products.</p><div className="hero-actions"><a className="btn" href="#contact">Let’s build together <span>↗</span></a><a className="secondary-btn" href="#journey">Explore my journey <span>↓</span></a></div><div className="hero-proof"><div><strong><ExpCount/></strong><span>Years of experience</span></div><div><strong>09</strong><span>Featured projects</span></div><div><strong>02</strong><span>Companies</span></div></div></article><div className="orbit-stage" aria-hidden="true"><div className="orbit-grid"/><OrbitCanvas/><div className="orbit-core"><span>&lt;/&gt;</span><strong>SS</strong><span>PRODUCT ENGINEERING</span></div><div className="float-card web-card"><span className="float-icon">⌘</span><div><b>Web applications</b><small>Design · Build · Scale</small></div></div><div className="float-card app-card"><span className="float-icon">▣</span><div><b>Mobile apps</b><small>Android & iOS</small></div></div><div className="float-card ai-card"><span className="float-icon">✳</span><div><b>AI & automation</b><small>Workflows · Integrations</small></div></div><div className="float-card backend-card"><span className="float-icon">◈</span><div><b>Backend systems</b><small>APIs · Data · Security</small></div></div><div className="scene-footer"><span><i/> FULL-STACK DEVELOPER</span><span>INDIA · WORKING REMOTELY</span></div></div></div>}
export function Journey(){
 const [active,setActive]=useState(0),root=useRef(null)
 useEffect(()=>{const obs=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)setActive(Number(e.target.dataset.chapter))},{rootMargin:'-28% 0px -35% 0px',threshold:0});root.current?.querySelectorAll('[data-chapter]').forEach(n=>obs.observe(n));return()=>obs.disconnect()},[])
 return <section id="journey" className="career-journey" ref={root}><div className="career-heading"><span className="tag">My journey</span><h2>My career &amp;<br/><i>experience.</i></h2><p>From internship to professional development and independent client work.</p></div><div className="career-list">{[...chapters].reverse().map((c,i)=><article key={c.title} data-chapter={i} className={'career-row '+(active===i?'active':'')}><div className="career-title"><span>{c.period}</span><h3>{c.title}</h3><b>{c.role}</b></div><div className="career-rail"><span/></div><div className="career-description"><p>{c.desc}</p><div className="pill-list">{c.tags.map(t=><span key={t}>{t}</span>)}</div></div></article>)}</div></section>
}
const offers=[
['01','Web experiences','Business websites, responsive portals, e-commerce and SaaS products.','web'],
['02','Mobile applications','Android and iOS app planning, connected user experiences and backend integration.','mobile'],
['03','Custom business software','CRM, admin panels, dashboards, internal tools and role-based applications.','crm'],
['04','AI & workflow automation','AI-assisted features, API integrations, automated workflows and business process improvements.','automation'],
['05','Backend & integrations','REST APIs, database architecture, authentication, payments and third-party services.','backend'],
['06','Product care & growth','Debugging, performance improvements, feature extensions and ongoing maintenance.','support']
]
export function Capabilities(){return <section id="services" className="capabilities"><div className="section-heading"><span className="tag">What I can build</span><h2>From the first idea<br/>to a working product<i>.</i></h2><p>One point of contact for end-to-end development. The technology and delivery plan are chosen around your actual needs.</p></div><div className="offer-grid">{offers.map(([n,title,desc,theme],i)=><article className={'offer-card '+theme} key={title}><div className="offer-icon" aria-hidden="true">{['▱','▯','▤','✳','⟐','↗'][i]}</div><h3>{title}</h3><p>{desc}</p><a href="#contact" aria-label={'Discuss '+title}>↗</a></article>)}</div></section>}
export function Delivery(){return <section id="process" className="delivery"><div className="section-heading"><span className="tag">Client delivery</span><h2>From conversation<br/>to completion<i>.</i></h2><p>A practical approach to shipping software with clear scope, feedback and handover.</p></div><div className="delivery-track">{[['Discover','Understand business goals, scope, requirements and success criteria.'],['Plan','Define architecture, feature priorities, milestones and acceptance criteria.'],['Build','Develop in manageable iterations with progress updates and client feedback.'],['Validate & launch','Test core flows, review acceptance criteria, deploy and document.'],['Support','Hand over the product, review feedback and agree ongoing improvements.']].map(([a,b],i)=><article key={a}><div className="delivery-node"><span>{['◎','◇','⌘','✓','↗'][i]}</span></div><h3>{a}</h3><p>{b}</p></article>)}</div><a className="btn" href="#contact">Start your project ↗</a></section>}
export function MotionReveal(){useEffect(()=>{const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');if(reduced.matches)return;const nodes=document.querySelectorAll('.offer-card,.case-study,.blog-grid article,.mobile-studio,.delivery-track article');const ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');ob.unobserve(e.target)}}),{threshold:.12});nodes.forEach(el=>{el.classList.add('reveal-on-scroll');ob.observe(el)});return()=>{ob.disconnect();nodes.forEach(el=>el.classList.remove('reveal-on-scroll','in-view'))}},[]);return null}
