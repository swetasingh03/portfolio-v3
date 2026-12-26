'use client'
import {useEffect,useRef,useState} from 'react'
import {AvatarCanvas} from './AvatarFilm'
const chapters=[
 {end:6,title:'Hello, I’m Sweta Singh.',copy:'I’m a full-stack developer with five years of professional experience, including freelance project work.'},
 {end:13,title:'My journey',copy:'I started as an intern, then worked with two companies, building real-world applications and learning how to turn requirements into useful products.'},
 {end:20,title:'What I build',copy:'I develop responsive websites, web applications, APIs, databases, dashboards and admin panels using modern full-stack technologies.'},
 {end:27,title:'How I work',copy:'I focus on understanding the business problem, planning the solution, writing reliable code, testing and delivering a product that works.'},
 {end:34,title:'Always evolving',copy:'Alongside client projects, I explore mobile development, AI integrations and workflow automation to make digital experiences more useful.'},
 {end:41,title:'Let’s build together.',copy:'I’d love to help bring your next idea to life. Explore my work, and let’s connect.'},
]
const total=chapters.at(-1).end,fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
export default function DayIntro(){
 const [open,setOpen]=useState(false),[playing,setPlaying]=useState(true),[elapsed,setElapsed]=useState(0)
 const elapsedRef=useRef(0),last=useRef(null),idx=Math.min(chapters.length-1,Math.max(0,chapters.findIndex(c=>elapsed<c.end)===-1?chapters.length-1:chapters.findIndex(c=>elapsed<c.end)))
 function close(){setOpen(false);setPlaying(false);sessionStorage.setItem('sweta-interview-v6','seen')}
 useEffect(()=>{if(!sessionStorage.getItem('sweta-interview-v6')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!window.location.hash)setOpen(true);const listener=()=>{elapsedRef.current=0;setElapsed(0);setPlaying(true);setOpen(true)};window.addEventListener('sweta-intro-replay',listener);return()=>window.removeEventListener('sweta-intro-replay',listener)},[])
 useEffect(()=>{if(!open||!playing)return;let frame;last.current=null;function loop(now){if(last.current!==null){elapsedRef.current=Math.min(total,elapsedRef.current+Math.min(.12,(now-last.current)/1000));setElapsed(elapsedRef.current)}last.current=now;if(elapsedRef.current>=total){setPlaying(false);return}frame=requestAnimationFrame(loop)}frame=requestAnimationFrame(loop);return()=>cancelAnimationFrame(frame)},[open,playing])
 useEffect(()=>{if(!open)return;const key=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',key);let old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.removeEventListener('keydown',key);document.body.style.overflow=old}},[open])
 function seek(t){elapsedRef.current=Math.max(0,Math.min(total,t));setElapsed(elapsedRef.current)}
 const begin=idx===0?0:chapters[idx-1].end
 return open?<div className="day-intro animated-film interview-film" role="dialog" aria-modal="true" aria-label="Sweta Singh’s silent professional introduction">
 <AvatarCanvas sceneIndex={idx} playing={playing} timeRef={elapsedRef} className="film-live-canvas"/>
 <div className="film-live-shade"/>
 <div className="day-header"><p>Sweta Singh <span>· Meet the developer</span></p><button autoFocus onClick={close}>Skip intro ↗</button></div>
 <div className="live-film-copy" key={idx}><span className="day-time">PERSONAL INTRODUCTION</span><h2>{chapters[idx].title}</h2><p>{chapters[idx].copy}</p>{idx===chapters.length-1&&<button className="film-enter" onClick={close}>Explore my portfolio ↗</button>}</div>
 <div className="film-player"><input aria-label="Seek intro" type="range" min="0" max={total} step=".1" value={elapsed} onChange={e=>seek(+e.target.value)}/><div className="player-controls"><button onClick={()=>{if(elapsed>=total)seek(0);setPlaying(p=>!p)}} aria-label={playing?'Pause':'Play'}>{playing?'Ⅱ':'▶'}</button><button aria-label="Previous chapter" onClick={()=>seek(elapsed-begin>2?begin:idx<2?0:chapters[idx-2].end)}>⏮</button><button aria-label="Next chapter" onClick={()=>seek(chapters[idx].end)}>⏭</button><span>{fmt(elapsed)} / {fmt(total)}</span><span className="silent-caption">Silent · English captions</span></div></div>
 </div>:null
}
