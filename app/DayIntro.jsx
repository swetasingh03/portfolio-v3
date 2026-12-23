'use client'
import {useEffect,useState} from 'react'
import {Scene} from './Cinematic'
const chapters=[
 ['07:00','Good morning!','A new day, a fresh perspective.','morning'],
 ['08:30','On my way','From home to the office.','commute'],
 ['09:30','Hello, everyone!','A little conversation before a productive day.','office'],
 ['11:00','In the zone','Designing, building and solving problems.','office'],
 ['13:00','Lunch break','A moment to recharge.','lunch'],
 ['18:00','Heading home','Time to unwind after a day of building.','sunset'],
 ['19:00','Back home','Reset, relax and make space for creativity.','home'],
 ['20:00','My creative time','A little time for the things I enjoy.','evening'],
 ['22:00','After-hours ideas','Learning, experimenting and building new things.','night'],
 ['23:30','Good night!','Thanks for spending the day with me. Let’s build something together.','night'],
]
export default function DayIntro(){
 const [open,setOpen]=useState(false),[step,setStep]=useState(0),[playing,setPlaying]=useState(true)
 useEffect(()=>{if(!sessionStorage.getItem('sweta-intro-v2')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!window.location.hash)setOpen(true)},[])
 useEffect(()=>{if(!open||!playing)return;const t=setTimeout(()=>{if(step===chapters.length-1){close()}else setStep(step+1)},3800);return()=>clearTimeout(t)},[open,step,playing])
 useEffect(()=>{const listener=()=>{setStep(0);setPlaying(true);setOpen(true)};window.addEventListener('sweta-intro-replay',listener);return()=>window.removeEventListener('sweta-intro-replay',listener)},[])
 function close(){setOpen(false);sessionStorage.setItem('sweta-intro-v2','seen')}
 useEffect(()=>{if(!open)return;const key=e=>{if(e.key==='Escape')close()};window.addEventListener('keydown',key);const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',key);document.body.style.overflow=old}},[open])
 const [time,title,copy,theme]=chapters[step];
 return open?<div className={'day-intro day-'+theme} role="dialog" aria-modal="true" aria-label="A day in Sweta's life">
  <div className="day-atmosphere"/><div className="day-horizon"/>
  <div className="day-header"><p>Sweta Singh <span>· A day in my life</span></p><button autoFocus onClick={close}>Skip intro ↗</button></div>
  <div className="day-view" key={step}><Scene kind={'day-'+step} label={title+' – conceptual animated avatar scene'}/></div>
  <div className="day-story" key={'story-'+step}><span className="day-time">{time} · {step+1} / {chapters.length}</span><h2>{title}</h2><p>{copy}</p></div>
  <div className="day-controls"><button aria-label="Previous scene" onClick={()=>setStep(s=>Math.max(0,s-1))}>←</button><button onClick={()=>setPlaying(p=>!p)} aria-label={playing?'Pause intro':'Play intro'}>{playing?'Ⅱ':'▶'}</button><button aria-label="Next scene" onClick={()=>step===chapters.length-1?close():setStep(s=>s+1)}>→</button></div>
  <div className="day-progress" aria-label="Choose intro chapter">{chapters.map(([_,name],i)=><button key={name} title={name} aria-label={name} aria-pressed={step===i} onClick={()=>{setStep(i);setPlaying(false)}}><span className={i<step?'complete':i===step?'current':''}/></button>)}</div>
 </div>:null
}
