'use client'
import {useEffect,useRef,useState} from 'react'
import {AvatarCanvas} from './AvatarFilm'
const chapters=[
 ['07:00','Good morning!','Hi, I’m Sweta. I’m a full-stack developer, and this is a little look into my day.'],
 ['08:30','On my way','I started my career as an intern, and grew through working at two companies.'],
 ['09:30','Hello, everyone!','I enjoy collaborating, understanding requirements, and turning ideas into plans.'],
 ['11:00','Let’s build','I build websites, APIs, dashboards and digital products from the frontend to the database.'],
 ['13:00','A little break','Good work also means taking a breath, sharing ideas and enjoying the little moments.'],
 ['18:00','Heading home','Five years of building software have taught me to keep learning and solve real problems.'],
 ['20:00','Time to recharge','Outside development, I love making time for myself and my creative interests.'],
 ['22:00','After-hours ideas','I also work on freelance projects, AI integrations and automation. There’s always something new to explore.'],
 ['23:30','See you soon!','If you have an idea, let’s build something meaningful together. I’m Sweta Singh. Welcome to my portfolio.'],
]
const duration=8,total=duration*chapters.length,fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
export default function DayIntro(){
 const [open,setOpen]=useState(false),[playing,setPlaying]=useState(true),[sound,setSound]=useState(false),[elapsed,setElapsed]=useState(0)
 const elapsedRef=useRef(0),sceneTime=useRef(0),last=useRef(null),idx=Math.min(chapters.length-1,Math.floor(elapsed/duration))
 function close(){setOpen(false);setPlaying(false);sessionStorage.setItem('sweta-intro-v5','seen');if('speechSynthesis'in window)speechSynthesis.cancel()}
 useEffect(()=>{if(!sessionStorage.getItem('sweta-intro-v5')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!window.location.hash)setOpen(true);const listener=()=>{elapsedRef.current=0;sceneTime.current=0;setElapsed(0);setPlaying(true);setOpen(true)};window.addEventListener('sweta-intro-replay',listener);return()=>window.removeEventListener('sweta-intro-replay',listener)},[])
 useEffect(()=>{if(!open||!playing)return;let frame;last.current=null;function loop(now){if(last.current!==null){elapsedRef.current=Math.min(total,elapsedRef.current+Math.min(.12,(now-last.current)/1000));sceneTime.current=elapsedRef.current%duration;setElapsed(elapsedRef.current)}last.current=now;if(elapsedRef.current>=total){setPlaying(false);return}frame=requestAnimationFrame(loop)}frame=requestAnimationFrame(loop);return()=>cancelAnimationFrame(frame)},[open,playing])
 useEffect(()=>{if(!open||!sound||!playing||!('speechSynthesis'in window))return;const speech=new SpeechSynthesisUtterance(chapters[idx][2]);speech.lang='en-IN';speech.rate=1.07;const voice=speechSynthesis.getVoices().find(v=>v.lang==='en-IN'&&/female|veena|rishi/i.test(v.name))||speechSynthesis.getVoices().find(v=>v.lang==='en-IN');if(voice)speech.voice=voice;speechSynthesis.cancel();speechSynthesis.speak(speech);return()=>speechSynthesis.cancel()},[idx,sound,playing,open])
 useEffect(()=>{if(!open)return;const key=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',key);let old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.removeEventListener('keydown',key);document.body.style.overflow=old}},[open])
 function seek(t){elapsedRef.current=Math.max(0,Math.min(total,t));sceneTime.current=elapsedRef.current%duration;setElapsed(elapsedRef.current)}
 return open?<div className="day-intro animated-film" role="dialog" aria-modal="true" aria-label="A day in Sweta’s life">
 <AvatarCanvas sceneIndex={idx} playing={playing} timeRef={sceneTime} className="film-live-canvas"/>
 <div className="film-live-shade"/>
 <div className="day-header"><p>Sweta Singh <span>· A day in my life</span></p><button autoFocus onClick={close}>Skip intro ↗</button></div>
 <div className="live-film-copy" key={idx}><span className="day-time">{chapters[idx][0]}</span><h2>{chapters[idx][1]}</h2><p>{chapters[idx][2]}</p>{idx===chapters.length-1&&<button className="film-enter" onClick={close}>Explore my portfolio ↗</button>}</div>
 <div className="film-player"><input aria-label="Seek intro" type="range" min="0" max={total} step=".1" value={elapsed} onChange={e=>seek(+e.target.value)}/><div className="player-controls"><button onClick={()=>{if(elapsed>=total)seek(0);setPlaying(p=>!p)}} aria-label={playing?'Pause':'Play'}>{playing?'Ⅱ':'▶'}</button><button aria-label="Previous scene" onClick={()=>seek(Math.max(0,idx-1)*duration)}>⏮</button><button aria-label="Next scene" onClick={()=>seek(Math.min(total, (idx+1)*duration))}>⏭</button><span>{fmt(elapsed)} / {fmt(total)}</span><button className="voice-toggle" onClick={()=>setSound(s=>!s)} aria-pressed={sound}>{sound?'Voice on':'Voice off / enable'}</button></div></div>
 </div>:null
}
