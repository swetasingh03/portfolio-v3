'use client'
import {useEffect,useRef} from 'react'

const TAU=Math.PI*2
const path=(c,fn,fill,stroke,width=1)=>{c.beginPath();fn(c);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
const ellipse=(c,x,y,rx,ry,col,rot=0)=>path(c,p=>p.ellipse(x,y,rx,ry,rot,0,TAU),col)
const line=(c,pts,col,w)=>{c.lineCap='round';c.lineJoin='round';path(c,p=>{p.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)p.lineTo(...pts[i])},null,col,w)}
const box=(c,x,y,w,h,r,col)=>path(c,p=>p.roundRect(x,y,w,h,r),col)
const grad=(c,x,y,x2,y2,...colors)=>{const g=c.createLinearGradient(x,y,x2,y2);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g}
const glow=(c,x,y,r,col)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');ellipse(c,x,y,r,r,g)}
// One coherent, transparent cartoon character. The source artwork includes
// the entire face, hair, outfit and body; no photographic face or painted eyes.
function sprite(c,image,x,y,w,h,t,speaking=false){
 if(!image.complete||!image.naturalWidth)return
 const iw=image.naturalWidth,ih=image.naturalHeight
 if(!speaking){c.drawImage(image,x,y,w,h);return}
 // Subtle expressive motion from the original artwork, without painting over the face.
 const pulse=(.5+.5*Math.sin(t*13.5))*(.5+.5*Math.sin(t*3.6))
 const a=Math.round(ih*.235),b=Math.round(ih*.271)
 const y1=h*a/ih,y2=h*b/ih,stretch=h*.005*pulse
 c.drawImage(image,0,0,iw,a,x,y,w,y1)
 c.drawImage(image,0,a,iw,b-a,x,y+y1,w,y2-y1+stretch)
 c.drawImage(image,0,b,iw,ih-b,x,y+y2+stretch,w,h-y2-stretch)
}
function drawHero(c,image,w,h,t,look){
 if(!image.complete||!image.naturalWidth)return
 const [lx,ly]=look
 // Frame the character from the waist up, leaving the head room to follow the pointer.
 const height=Math.min(h*1.63,w*2.6),width=height*image.naturalWidth/image.naturalHeight
 c.save()
 c.translate(w/2+lx*9,h*.04+ly*5+Math.sin(t*1.8)*2)
 c.rotate(lx*.035+Math.sin(t*.9)*.006)
 c.scale(1-Math.abs(lx)*.025,1)
 sprite(c,image,-width/2,0,width,height,t)
 c.restore()
}
function actor(c,x,y,s,t,{mode='idle',look=[0,0],speak=false,portrait=null}={}){
 if(!portrait?.complete||!portrait.naturalWidth)return
 c.save();c.translate(x,y);c.scale(s,s)
 const walk=mode==='walk',step=Math.sin(t*7.3),bob=walk?-Math.abs(step)*8:Math.sin(t*2)*2
 ellipse(c,0,262,64,9,'#0004')
 c.translate(0,bob)
 c.rotate(walk?step*.027:look[0]*.025+Math.sin(t*1.4)*.009)
 const height=474,width=height*portrait.naturalWidth/portrait.naturalHeight
 sprite(c,portrait,-width/2,-212,width,height,t,speak)
 c.restore()
}
function building(c,x,y,w,h,i,t){box(c,x,y,w,h,6,i%2?'#39556b':'#294755');for(let yy=y+18;yy<y+h-13;yy+=28)for(let xx=x+13;xx<x+w-12;xx+=25)box(c,xx,yy,12,16,2,(Math.floor(xx+yy+i)%3===0)?'#eec88c':'#87a7aa66')}
function plant(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);box(c,-16,-38,32,38,5,'#b37c62');for(let i=0;i<5;i++){let a=(i-2)*.55;line(c,[[0,-36],[Math.sin(a)*28,-79+i%2*8]],'#a7b777',3);ellipse(c,Math.sin(a)*31,-81+i%2*8,11,22,'#567b5d',a)}c.restore()}
function laptop(c,x,y,t){box(c,x-66,y-84,132,79,7,'#273447');box(c,x-60,y-78,120,67,4,'#162433');for(let i=0;i<6;i++)box(c,x-50+(i%2)*10,y-68+i*9,25+((i*17)%45),3,2,['#bbd89e','#7ab9b3','#d3ae73'][i%3]);box(c,x-80,y-5,160,8,3,'#b7c0c4')}
// One continuous interview setting. The character enters, walks a little,
// then presents to the viewer with subtle illustrated motion.
function scene(c,w,h,t,idx,portrait){
 const baseW=1200,baseH=680,sc=Math.max(w/baseW,h/baseH),ox=(w-baseW*sc)/2,oy=(h-baseH*sc)/2
 c.save();c.translate(ox,oy);c.scale(sc,sc)
 c.fillStyle=grad(c,0,0,1200,680,'#182634','#344c50','#162a37');c.fillRect(0,0,1200,680)
 glow(c,835,188,420,'#adc99c33')
 // Quiet contemporary office: glass wall, warm wood, realistic light separation.
 box(c,575,38,550,367,18,'#182b35');box(c,587,50,526,343,11,grad(c,587,50,1113,393,'#536d7b','#adc9ce','#c1b8a4'))
 glow(c,1030,100,95,'#fff3b577')
 for(let i=0;i<9;i++)building(c,592+i*59,280-(i%4)*28,53,113+(i%4)*28,i,t)
 box(c,758,50,5,343,0,'#425c64');box(c,936,50,5,343,0,'#425c64')
 box(c,587,202,526,5,0,'#425c64')
 for(let i=0;i<6;i++)line(c,[[600+i*92,53],[535+i*92,390]],'#ffffff10',2)
 box(c,0,470,1200,210,0,grad(c,0,470,0,680,'#6c7068','#3b4c51'))
 for(let i=-5;i<15;i++)line(c,[[600+i*38,470],[600+i*160,680]],'#c8c9ba24',1)
 box(c,540,417,171,18,4,'#b5a38a');box(c,555,435,8,111,3,'#54635d');box(c,685,435,8,111,3,'#54635d');laptop(c,620,420,t)
 box(c,1080,355,98,142,7,'#526159');plant(c,1128,354,1.2)
 // actual entrance and subtle movement in the same office
 const walk=t<3.0, entry=Math.min(1,t/3),x=780+75*entry+Math.sin(t*.42)*13
 const y=320+Math.sin(t*.65)*1.5
 actor(c,x,y,1.12,t,{mode:walk?'walk':'present',look:[Math.sin(t*.9)*.24,Math.sin(t*.66)*.12],speak:t<40.3,portrait,gesture:idx})
 c.restore()
}
export function AvatarCanvas({hero=false,sceneIndex=0,playing=true,timeRef,lookRef,className=''}){const root=useRef(null),refs=useRef({sceneIndex,playing});refs.current={sceneIndex,playing};useEffect(()=>{const canvas=root.current,ctx=canvas.getContext('2d');let frame,last=performance.now(),clock=0,smooth=[0,0];const portrait=new Image();portrait.src='/sweta-cute-avatar.webp';const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;function draw(now){const dt=Math.min((now-last)/1000,.06);last=now;const r=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);let ww=Math.max(1,Math.round(r.width*dpr)),hh=Math.max(1,Math.round(r.height*dpr));if(canvas.width!==ww||canvas.height!==hh){canvas.width=ww;canvas.height=hh}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,r.width,r.height);if(refs.current.playing&&!reduced)clock+=dt
 if(hero){const target=lookRef?.current||[0,0];smooth=smooth.map((x,i)=>x+(target[i]-x)*.14);drawHero(ctx,portrait,r.width,r.height,clock,reduced?[0,0]:smooth);}else{const tt=timeRef?.current??clock;scene(ctx,r.width,r.height,tt,refs.current.sceneIndex,portrait)}frame=requestAnimationFrame(draw)}frame=requestAnimationFrame(draw);return()=>cancelAnimationFrame(frame)},[hero,lookRef,timeRef]);return <canvas ref={root} className={className} role="img" aria-label={hero?'Animated illustrated Sweta avatar, following your pointer':'Silent animated professional introduction by Sweta'}/>}
