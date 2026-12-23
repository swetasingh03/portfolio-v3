'use client'
import {useEffect,useRef,useState} from 'react'
import {ExpCount} from './Journey'

const palette={property:'#80b8ff',sports:'#c9ff77',fitness:'#ff9874',shop:'#ffbc85',art:'#c6a3ff',learn:'#8df9de',social:'#ff9bd3',print:'#99c9ff',logistics:'#ffcf79',quiz:'#f9dd87'}
const themes={
 property:{title:'Intelligence in every location',labels:['Property discovery','Map & MLS data','Agent analytics'],shape:'map'},
 sports:{title:'Talent, seen through data',labels:['Player profiles','Video insights','Scout discovery'],shape:'pitch'},
 fitness:{title:'Elevate the athlete experience',labels:['Sports product','Athlete journeys','Digital experience'],shape:'pulse'},
 shop:{title:'A better way to discover products',labels:['Storefront','Product discovery','Shopping'],shape:'commerce'},
 art:{title:'A digital gallery for collectors',labels:['Curated artwork','Gallery experience','Online purchase'],shape:'gallery'},
 learn:{title:'Learning, connected',labels:['Tutor discovery','Student experience','Learning workflows'],shape:'books'},
 social:{title:'Find your people',labels:['Shared interests','Member experience','Community'],shape:'network'},
 print:{title:'Turn ideas into print',labels:['Print catalogue','Product browsing','Online shopping'],shape:'print'},
 logistics:{title:'Commerce without borders',labels:['Cross-border retail','Freight technology','Global commerce'],shape:'globe'},
 quiz:{title:'A secure path to participation',labels:['Quiz entry','Secure sessions','Payment validation'],shape:'quiz'}
}
function meshScene(kind,time){
 const faces=[],lines=[],dots=[]
 const rot=(p,a,b=0)=>{let [x,y,z]=p;return [x*Math.cos(a)-z*Math.sin(a),y*Math.cos(b)-(x*Math.sin(a)+z*Math.cos(a))*Math.sin(b),y*Math.sin(b)+(x*Math.sin(a)+z*Math.cos(a))*Math.cos(b)]}
 const add=(points,c,edge=false)=>faces.push({points,c,edge})
 function cube(x,y,z,w,h,d,c,angle=0){let p=[[-w/2,-h/2,-d/2],[w/2,-h/2,-d/2],[w/2,h/2,-d/2],[-w/2,h/2,-d/2],[-w/2,-h/2,d/2],[w/2,-h/2,d/2],[w/2,h/2,d/2],[-w/2,h/2,d/2]].map(v=>{const [a,b,e]=rot(v,angle);return [a+x,b+y,e+z]});[[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[0,1,5,4],[3,7,6,2]].forEach(ids=>add(ids.map(i=>p[i]),c,true))}
 function torus(x,y,z,r,t,c,axis=0,angle=0,n=36,m=10){const f=(u,v)=>{const p=[(r+t*Math.cos(v))*Math.cos(u),t*Math.sin(v),(r+t*Math.cos(v))*Math.sin(u)];let q=rot(p,angle,axis);return [q[0]+x,q[1]+y,q[2]+z]};for(let i=0;i<n;i++)for(let j=0;j<m;j++){let a=i*2*Math.PI/n,b=j*2*Math.PI/m,U=(i+1)*2*Math.PI/n,V=(j+1)*2*Math.PI/m;add([f(a,b),f(U,b),f(U,V),f(a,V)],c)}}
 function ball(x,y,z,r,c,n=20,m=11){const f=(a,b)=>[x+r*Math.cos(b)*Math.cos(a),y+r*Math.sin(b),z+r*Math.cos(b)*Math.sin(a)];for(let i=0;i<n;i++)for(let j=0;j<m;j++){let a=i*2*Math.PI/n,A=(i+1)*2*Math.PI/n,b=-Math.PI/2+j*Math.PI/m,B=-Math.PI/2+(j+1)*Math.PI/m;add([f(a,b),f(A,b),f(A,B),f(a,B)],c)}}
 function line(p,q,c='#b1e4ff',w=1){lines.push({p,q,c,w})}
 function ring(r,y,c){for(let i=0;i<72;i++){let a=i*Math.PI/36,b=(i+1)*Math.PI/36;line([r*Math.cos(a),y,r*Math.sin(a)],[r*Math.cos(b),y,r*Math.sin(b)],c,.8)}}
 const accent=palette[kind]||'#b3ff8f',t=time*.001
 if(kind==='hero'){
  torus(0,0,0,1.28,.22,'#a5b8ff',.95,t*.46,46,13)
  torus(0,0,0,1.04,.22,'#d6ff9a',-.72,-t*.35+1.4,46,13)
  torus(0,0,0,.72,.17,'#87d9ff',1.28,t*.5+2.6,38,12)
  ball(0,0,0,.38,'#f3f6ff')
  ring(2.0,-.08,'#7097b5');ring(1.89,-.08,'#446377')
  for(let i=0;i<4;i++){let a=t*.55+i*Math.PI/2;cube(Math.cos(a)*1.93,Math.sin(a*2)*.62,Math.sin(a)*1.93,.16,.16,.16,i%2?'#8dd2ff':'#d6ff9a',a)}
 }else{
  cube(0,-.84,0,3.65,.28,2.78,'#25344a')
  cube(0,-.675,0,3.46,.045,2.59,'#475d76')
  if(kind==='property'){
   for(let i=0;i<6;i++){let x=-1.25+(i%3)*1.23,z=-.67+Math.floor(i/3)*1.22,h=.36+(i%3)*.22+(i===4?.5:0);cube(x,-.64+h/2,z,.54,h,.54,i===4?accent:'#7f98be');cube(x,-.60+h,z,.59,.07,.59,accent);for(let k=0;k<3;k++)line([x-.25,-.51+k*h/3,z+.28],[x+.25,-.51+k*h/3,z+.28],'#acddff',1)}
   ring(.37,.67+Math.sin(t*2)*.08,accent);ball(.0,.90+Math.sin(t*2)*.08,0,.14,accent)
  }else if(kind==='sports'){
   cube(0,-.56,0,3.18,.11,2.27,'#3d954e')
   for(const x of [-1.48,0,1.48])line([x,-.49,-1.04],[x,-.49,1.04],'#e6ffdf',2)
   for(const z of [-1.04,1.04])line([-1.48,-.49,z],[1.48,-.49,z],'#e6ffdf',2)
   ring(.38,-.49,'#e6ffdf')
   for(let i=0;i<6;i++){let x=(i%3-1)*.86+.12*Math.sin(t+i),z=(i<3?-0.63:.63);cube(x,-.31,z,.13,.34,.13,i<3?accent:'#88aaff');ball(x,-.08,z,.10,'#f4f5e4')}
   ball(.48*Math.cos(t),-.34,.55*Math.sin(t),.14,'#ffffff')
   for(let i=0;i<2;i++){let x=i===0?-1.48:1.48;line([x,-.48,-.35],[x,.13,-.35],'#fff',2);line([x,.13,-.35],[x,.13,.35],'#fff',2);line([x,.13,.35],[x,-.48,.35],'#fff',2)}
  }else if(kind==='fitness'){
   for(let i=0;i<7;i++){let h=.25+i*.15+.17*Math.sin(t*1.7+i);cube(-1.35+i*.45,-.65+h/2+.02,.35,.27,h,.50,i>4?accent:'#8fa9db')}
   for(let i=0;i<6;i++){let x=-1.35+i*.45,h=.45+i*.17+.15*Math.sin(t*1.7+i),h2=.45+(i+1)*.17+.15*Math.sin(t*1.7+i+1);line([x,h-.62,-.45],[x+.45,h2-.62,-.45],accent,3);ball(x,h-.62,-.45,.08,accent)}
  }else if(kind==='shop'||kind==='logistics'){
   if(kind==='logistics'){ball(0,.28,0,.91,'#6385cf');for(let j=-2;j<=2;j++){let a=j*.25;for(let i=0;i<64;i++){let u=i*Math.PI/32,v=(i+1)*Math.PI/32;line([.92*Math.cos(u)*Math.cos(a),.28+.92*Math.sin(a),.92*Math.sin(u)*Math.cos(a)],[.92*Math.cos(v)*Math.cos(a),.28+.92*Math.sin(a),.92*Math.sin(v)*Math.cos(a)],'#d0e5ff',.65)}}torus(0,.28,0,1.14,.024,accent,.9,t*.45,36,6)}
   for(let i=0;i<(kind==='shop'?4:3);i++){let x=(i%2?1:-1)*(.80+(kind==='logistics'?.38:0)),z=(i<2?-.62:.62),size=.46+(i%3)*.12;cube(x,-.63+size/2,z,size,size,size,accent,.07*i);cube(x,-.62+size,z,.10,.035,size,'#f5f1dd',.07*i)}
   if(kind==='shop'){cube(0,.38,-.75,2.7,.45,.10,'#7d9fba');for(let i=0;i<5;i++)cube(-1.08+i*.54,.42,-.68,.5,.38,.10,i%2?'#f3e5d4':accent)}
  }else if(kind==='art'){
   for(let i=0;i<3;i++){let x=-1.1+i*1.1;cube(x,.1,-.65,.87,1.24,.14,'#e4c3a0');cube(x,.1,-.555,.71,1.07,.06,i===1?'#735c9c':accent);ball(x-.10,.15,-.49,.22,i===1?'#eec2c2':'#f7dcbd',16,9);cube(x+.08,-.13,-.49,.41,.16,.04,'#65749d',.2)}
  }else if(kind==='learn'||kind==='print'){
   for(let i=0;i<4;i++){let y=-.57+i*.17;cube(-.55,y,.02,1.55,.14,1.05,i%2?accent:'#f2e7d9',i*.04);cube(-.55,y+.02,.56,1.5,.08,.025,'#fff1d5',i*.04)}
   cube(.7,.22,-.46,.92,1.49,.15,accent,-.22);cube(.7,.22,-.36,.77,1.28,.045,'#eff3ff',-.22)
   for(let i=0;i<4;i++)cube(.7,.58-i*.23,-.32,.52,.045,.02,'#778aa7',-.22)
  }else if(kind==='social'){
   const nodes=[[0,.48,0],[-1.13,.07,-.65],[1.1,.0,-.65],[-.95,-.01,.75],[.95,.1,.75]]
   nodes.forEach((p,i)=>{const q=[p[0],p[1]+.10*Math.sin(t*2+i),p[2]];ball(...q,i===0?.32:.22,i===0?accent:'#96beff');if(i)line([0,.48,0],q,accent,2)})
   ring(1.45,-.62,'#b2a2d8')
  }else{for(let i=0;i<4;i++){cube(-1.15+i*.76,-.05,-.24,.61,1.15,.14,i===2?accent:'#8aa2cd');cube(-1.15+i*.76,.11,-.14,.42,.08,.04,'#fff');cube(-1.15+i*.76,-.12,-.14,.3,.06,.04,'#fff')}}
  ring(2.04,-.91,'#53668c')
 }
 return {faces,lines,dots}
}
function Scene({kind='hero',label}){const canvas=useRef(null)
 useEffect(()=>{const el=canvas.current,ctx=el.getContext('2d');if(!ctx)return;let width=0,height=0,frame=0,last=0,visible=true,start=performance.now();let pointer=[0,0],target=[0,0];const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const rgb=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]
  const render=(now)=>{if(!width||!height)return;const time=reduced.matches?0:now-start,hero=kind==='hero';pointer=pointer.map((v,i)=>v+(target[i]-v)*.075);let yaw=(hero?time*.00018:.48+Math.sin(time*.00035)*.22)+pointer[0]*.4,pitch=.33+pointer[1]*.22,scale=Math.min(width,height)*(hero?.222:.246)
   const transform=([x,y,z])=>{let X=x*Math.cos(yaw)+z*Math.sin(yaw),Z=-x*Math.sin(yaw)+z*Math.cos(yaw);return [X,y*Math.cos(pitch)-Z*Math.sin(pitch),y*Math.sin(pitch)+Z*Math.cos(pitch)]}
   const proj=([x,y,z])=>{let s=7/(7-z);return [width*.5+x*scale*s,height*(hero?.48:.49)-y*scale*s]}
   ctx.clearRect(0,0,width,height);const glow=ctx.createRadialGradient(width*.5,height*.48,0,width*.5,height*.48,Math.min(width,height)*.66);glow.addColorStop(0,(palette[kind]||'#91bcff')+'23');glow.addColorStop(1,'#10131e00');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height)
   const {faces,lines}=meshScene(kind,time)
   const objects=[...faces.map(f=>({...f,v:f.points.map(transform),type:'face'})),...lines.map(l=>({...l,v:[transform(l.p),transform(l.q)],type:'line'}))].map(o=>({...o,z:o.v.reduce((a,p)=>a+p[2],0)/o.v.length})).sort((a,b)=>a.z-b.z)
   for(let f of objects){const p=f.v.map(proj);ctx.beginPath();ctx.moveTo(...p[0]);p.slice(1).forEach(q=>ctx.lineTo(...q));if(f.type==='line'){ctx.strokeStyle=f.c;ctx.lineWidth=f.w;ctx.stroke();continue}ctx.closePath();let a=f.v[0],b=f.v[1],c=f.v[2],u=b.map((v,i)=>v-a[i]),v=c.map((v,i)=>v-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n)||1;let light=Math.abs((n[0]*-.4+n[1]*.55+n[2]*.72)/len),highlight=Math.pow(light,9)*70;let col=rgb(f.c).map(x=>Math.round(Math.min(255,x*(.32+light*.73)+highlight)));ctx.fillStyle='rgb('+col.join(',')+')';ctx.fill();ctx.strokeStyle=f.edge?'rgba(224,239,255,.22)':ctx.fillStyle;ctx.lineWidth=f.edge?.7:.7;ctx.stroke()}
  }
  function resize(){let r=el.getBoundingClientRect();width=r.width;height=r.height;const d=Math.min(devicePixelRatio||1,1.6);el.width=width*d;el.height=height*d;ctx.setTransform(d,0,0,d,0,0);render(performance.now())}
  function loop(t){if(!visible||reduced.matches)return;if(t-last>33){render(t);last=t}frame=requestAnimationFrame(loop)}
  const ro=new ResizeObserver(resize);ro.observe(el);const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;cancelAnimationFrame(frame);if(visible&&!reduced.matches)frame=requestAnimationFrame(loop);else if(visible)render(performance.now())});io.observe(el)
  const host=el.parentElement,move=e=>{let r=host.getBoundingClientRect();target=[(e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5]},leave=()=>target=[0,0];host.addEventListener('pointermove',move);host.addEventListener('pointerleave',leave);const change=()=>{cancelAnimationFrame(frame);if(!reduced.matches&&visible)frame=requestAnimationFrame(loop);else render(performance.now())};reduced.addEventListener('change',change);resize()
  return()=>{cancelAnimationFrame(frame);io.disconnect();ro.disconnect();host.removeEventListener('pointermove',move);host.removeEventListener('pointerleave',leave);reduced.removeEventListener('change',change)}
 },[kind])
 return <canvas ref={canvas} className="cinema-canvas" aria-label={label} role="img"/>
}
export function CinematicHero(){return <section className="cinema-hero" id="home"><div className="cinema-copy"><span className="availability"><span/> Open for freelance & contract work</span><p className="intro-name">I’m Sweta Singh · Full-stack developer</p><h1>Ideas into<br/> <span>impact.</span></h1><p>Five years of building digital products. I turn complex business needs into websites, mobile experiences, intelligent workflows and dependable software.</p><div className="hero-actions"><a href="#work" className="btn">Explore my work ↗</a><a className="secondary-btn" href="#contact">Start a project ↗</a></div><div className="hero-proof"><div><strong><ExpCount/></strong><span>Years of experience</span></div><div><strong>10</strong><span>Featured projects</span></div><div><strong>2</strong><span>Companies</span></div></div></div><div className="cinema-orbit"><div className="cinema-grid"/><Scene label="Three interlocking rotating metallic rings representing design, development and automation"/><div className="scene-label sl-top"><span/> PRODUCT ENGINEERING</div><div className="scene-label sl-bottom">WEB · MOBILE · AI AUTOMATION</div><div className="scene-chip sc-one">⌘ <span>Design & build</span></div><div className="scene-chip sc-two">✳ <span>Intelligent systems</span></div></div><a className="scroll-indicator" href="#journey"><span>↓</span> Explore my journey</a></section>}
export function ProjectWorlds({works}){const [active,setActive]=useState(0);const viewer=useRef(null);let work=works[active],theme=themes[work.theme],accent=palette[work.theme];return <section id="work" className="worlds"><div className="section-heading"><span className="tag">Selected work</span><h2>Different industries.<br/>One approach<i>.</i></h2><p>Explore the purpose, features and integrations behind the products I’ve worked on. Choose a project to enter its interactive world.</p></div><div className="world-viewer" ref={viewer} style={{'--world':accent}}><div className="world-scene"><div className="cinema-grid"/><div className="world-label"><span>PROJECT / {String(active+1).padStart(2,'0')}</span><span>{work.type}</span></div><Scene kind={work.theme} label={theme.title+' — illustrative 3D project concept'}/><div className="world-tooltip"><span className="world-dot"/>{theme.title}</div><div className="world-tags">{theme.labels.map(s=><span key={s}>{s}</span>)}</div><span className="world-caption">Original 3D concept · not a screenshot</span></div><article className="world-details" key={work.name}><span className="tag">{work.type}</span><h3>{work.name}</h3><p>{work.desc}</p><ul>{work.features.map(f=><li key={f}>{f}</li>)}</ul><div className="world-technology"><span>{work.tech?'Technology & integrations':'Product capabilities'}</span><div>{(work.tech||theme.labels).map(t=><b key={t}>{t}</b>)}</div></div><a className="btn" href={work.url} target="_blank" rel="noopener noreferrer">Visit live project ↗</a><div className="world-switch"><button aria-label="Previous project" onClick={()=>setActive((active+works.length-1)%works.length)}>←</button><span>{active+1} / {works.length}</span><button aria-label="Next project" onClick={()=>setActive((active+1)%works.length)}>→</button></div></article></div><div className="world-index" aria-label="Choose a project">{works.map((w,i)=><button key={w.name} style={{'--world':palette[w.theme]}} aria-pressed={i===active} className={i===active?'chosen':''} onClick={()=>{setActive(i);if(window.innerWidth<761)viewer.current?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}}><span className="index-icon">{['⌂','◉','↗','▣','◇','▤','✳','▱','◎','?'][i]}</span><div><b>{w.name}</b><small>{w.type}</small></div><span className="index-arrow">↗</span></button>)}</div></section>}
export function Objective(){return <section id="objective" className="objective"><div className="objective-text"><span className="tag">Our objective</span><h2>Make technology<br/>work for <em>your business.</em></h2><p>I don’t just build screens. My focus is building usable, scalable products around your customers, your workflows and your growth.</p><a href="#contact" className="btn">Tell me your goal ↗</a></div><div className="objective-stack"><div className="stack-layer layer-top"><span>01</span><div><strong>Business first</strong><p>Understand the problem, users and success criteria.</p></div></div><div className="stack-layer layer-middle"><span>02</span><div><strong>Engineering with purpose</strong><p>Build reliable interfaces, APIs, data and integrations.</p></div></div><div className="stack-layer layer-bottom"><span>03</span><div><strong>Long-term value</strong><p>Deliver tested software, handover and support.</p></div></div></div></section>}
export function Technology(){return <section id="stack" className="stack-section"><div className="section-heading"><span className="tag">Engineering toolkit</span><h2>The right tools.<br/>For the right problem<i>.</i></h2><p>My core development experience and the systems I work with. Project technology is chosen according to your requirements.</p></div><div className="stack-grid">{[['Frontend','HTML','CSS','JavaScript','React','Next.js'],['Backend','Node.js','Express.js','REST APIs','Authentication'],['Data','MongoDB','PostgreSQL','MySQL','Prisma','Sequelize'],['Integrations','Stripe','AWS S3','AI integrations','Workflow automation']].map(([g,...items],i)=><article key={g}><div className="stack-symbol">{['⌘','⟐','▤','✳'][i]}</div><h3>{g}</h3><div className="stack-pills">{items.map(t=><span key={t}>{t}</span>)}</div></article>)}</div></section>}
