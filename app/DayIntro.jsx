'use client'
import {useEffect,useState} from 'react'
const chapters=[
 ['07:00','Good morning!','Every new day starts with a little inspiration.','morning'],
 ['08:30','On my way','The city wakes up, and so do my ideas.','commute'],
 ['09:30','Hello, everyone!','A warm hello and a fresh start with colleagues.','office'],
 ['11:00','Let’s build.','Turning requirements into working software, one step at a time.','office'],
 ['13:00','A little fun.','Taking a break, sharing a laugh, recharging together.','lunch'],
 ['18:00','Heading home.','The evening brings a moment to slow down.','sunset'],
 ['20:00','My creative time.','A little space for hobbies, inspiration and life outside work.','evening'],
 ['22:00','After-hours ideas.','Learning, experimenting and bringing new ideas to life.','night'],
 ['23:30','Good night!','Thanks for spending the day with me.','night'],
 ['','Hi, I’m Sweta.','Full-stack developer · Web, mobile, AI & automation','intro'],
]
export default function DayIntro(){
 const [open,setOpen]=useState(false),[step,setStep]=useState(0),[playing,setPlaying]=useState(true)
 useEffect(()=>{if(!sessionStorage.getItem('sweta-intro-v4')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!window.location.hash)setOpen(true)},[])
 useEffect(()=>{if(!open||!playing)return;const t=setTimeout(()=>{if(step===chapters.length-1){close()}else setStep(step+1)},step===chapters.length-1?4000:2300);return()=>clearTimeout(t)},[open,step,playing])
 useEffect(()=>{const listener=()=>{setStep(0);setPlaying(true);setOpen(true)};window.addEventListener('sweta-intro-replay',listener);return()=>window.removeEventListener('sweta-intro-replay',listener)},[])
 function close(){setOpen(false);sessionStorage.setItem('sweta-intro-v4','seen')}
 useEffect(()=>{if(!open)return;const key=e=>{if(e.key==='Escape')close()};window.addEventListener('keydown',key);const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',key);document.body.style.overflow=old}},[open])
 const [time,title,copy,theme]=chapters[step],i=step===9?3:step
 return open?<div className={'day-intro photo-intro day-'+theme+(playing?'':' photo-paused')} role="dialog" aria-modal="true" aria-label="A day in Sweta's life">
  <div className="film-frame" key={step}><div className="film-photo" style={{'--frame-x':(i%3)*50+'%','--frame-y':Math.floor(i/3)*50+'%'}}/>{step===9&&<img className="intro-avatar" src="/sweta-avatar.webp" alt="Sweta’s illustrated avatar"/>}</div>
  <div className="film-gradient"/>
  <div className="day-header"><p>Sweta Singh <span>· A day in my life</span></p><button autoFocus onClick={close}>Skip intro ↗</button></div>
  <div className="day-story" key={'story-'+step}><span className="day-time">{time?time+' · ':''}{step+1} / {chapters.length}</span><h2>{title}</h2><p>{copy}</p>{step===9&&<button className="film-enter" onClick={close}>Explore my portfolio ↗</button>}</div>
  <span className="film-disclosure">Animated illustration inspired by Sweta’s portrait</span>
  <div className="day-controls"><button aria-label="Previous scene" onClick={()=>setStep(s=>Math.max(0,s-1))}>←</button><button onClick={()=>setPlaying(p=>!p)} aria-label={playing?'Pause intro':'Play intro'}>{playing?'Ⅱ':'▶'}</button><button aria-label="Next scene" onClick={()=>step===chapters.length-1?close():setStep(s=>s+1)}>→</button></div>
  <div className="day-progress" aria-label="Choose intro chapter">{chapters.map(([_,name],i)=><button key={name} title={name} aria-label={name} aria-pressed={step===i} onClick={()=>{setStep(i);setPlaying(false)}}><span className={i<step?'complete':i===step?'current':''}/></button>)}</div>
 </div>:null
}
