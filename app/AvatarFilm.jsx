'use client'
import {useEffect,useRef} from 'react'

const TAU=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const path=(c,fn,fill,stroke,width=1)=>{c.beginPath();fn(c);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
const ellipse=(c,x,y,rx,ry,col,rot=0)=>path(c,p=>p.ellipse(x,y,rx,ry,rot,0,TAU),col)
const line=(c,pts,col,w)=>{c.lineCap='round';c.lineJoin='round';path(c,p=>{p.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)p.lineTo(...pts[i])},null,col,w)}
const box=(c,x,y,w,h,r,col)=>path(c,p=>p.roundRect(x,y,w,h,r),col)
const grad=(c,x,y,x2,y2,...colors)=>{const g=c.createLinearGradient(x,y,x2,y2);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g}
const glow=(c,x,y,r,col)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');ellipse(c,x,y,r,r,g)}
const skin='#dba07a', dark='#271e25', burg='#713047'
function face(c,x,y,scale,t,look=[0,0],speaking=false){c.save();c.translate(x,y);c.scale(scale,scale);const [lx,ly]=look;c.rotate(lx*.075);c.translate(lx*4,ly*3)
 // layered flowing hair, warm highlights and a softly shaded face
 path(c,p=>{p.moveTo(-92,8);p.bezierCurveTo(-108,-95,-69,-143,0,-142);p.bezierCurveTo(76,-145,112,-95,97,12);p.bezierCurveTo(98,75,115,127,85,171);p.bezierCurveTo(44,154,18,139,-14,153);p.bezierCurveTo(-55,174,-111,164,-108,120);p.bezierCurveTo(-88,67,-99,43,-92,8)},grad(c,-100,-70,100,140,'#160e17','#49303a','#20151d'))
 // neck and ears
 box(c,-22,54,44,56,19,grad(c,-22,0,22,100,'#ce875f','#f5b58b'));ellipse(c,-72,5,15,22,skin);ellipse(c,72,5,15,22,skin);ellipse(c,-75,7,6,13,'#c98261');ellipse(c,75,7,6,13,'#c98261')
 path(c,p=>{p.moveTo(-69,-53);p.bezierCurveTo(-77,-100,-26,-123,11,-112);p.bezierCurveTo(62,-114,80,-61,73,2);p.bezierCurveTo(72,39,45,67,18,77);p.bezierCurveTo(-1,84,-24,75,-45,56);p.bezierCurveTo(-75,34,-76,-10,-69,-53)},grad(c,-70,-90,65,75,'#ffdbb4','#efb185','#dc936f'))
 glow(c,-48,14,29,'#e77f7955');glow(c,47,14,29,'#e77f7955')
 // expressive brows
 const bx=lx*2, by=ly*2
 path(c,p=>{p.moveTo(-58,-34+by);p.quadraticCurveTo(-39,-47+by,-19,-35+by)},null,'#3d2730',6)
 path(c,p=>{p.moveTo(19,-35+by);p.quadraticCurveTo(39,-47+by,57,-33+by)},null,'#3d2730',6)
 const blink=(t%5.2)>5.02?Math.max(.06,Math.abs((t%5.2)-5.11)*10):1
 for(const xx of [-37,37]){c.save();c.translate(xx,-12);c.scale(1,blink);ellipse(c,0,0,23,15,'#fff6ec');path(c,p=>{p.moveTo(-23,0);p.quadraticCurveTo(0,-26,23,0)},null,'#4b2b30',3.7);ellipse(c,clamp(lx*9,-8,8),clamp(ly*6,-5,5),11,12,'#70482e');ellipse(c,clamp(lx*9,-8,8),clamp(ly*6,-5,5),7,8,'#251c21');ellipse(c,clamp(lx*9,-8,8)-3,clamp(ly*6,-5,5)-4,3,3,'#fff');c.restore()}
 path(c,p=>{p.moveTo(0+bx,-4);p.quadraticCurveTo(-8+bx,15,-5+bx,20);p.quadraticCurveTo(2+bx,24,10+bx,18)},null,'#bd775c',2.8)
 const mouth=speaking?7+6*Math.abs(Math.sin(t*14)):3
 path(c,p=>{p.moveTo(-21,37);p.quadraticCurveTo(0,40-mouth*.7,21,35);p.quadraticCurveTo(0,44+mouth,-21,37)},'#a34e58')
 if(speaking){box(c,-12,37,24,4,2,'#fff0e5')}
 // swept front hair, center part
 path(c,p=>{p.moveTo(-88,12);p.bezierCurveTo(-105,-55,-88,-112,-34,-134);p.bezierCurveTo(-15,-143,2,-138,5,-128);p.bezierCurveTo(-6,-97,-44,-90,-62,-64);p.bezierCurveTo(-79,-42,-74,-6,-82,30);p.lineTo(-94,74);p.bezierCurveTo(-103,50,-90,31,-88,12)},grad(c,-90,-100,-30,50,'#392734','#100f18','#49303b'))
 path(c,p=>{p.moveTo(5,-128);p.bezierCurveTo(25,-147,68,-128,88,-95);p.bezierCurveTo(107,-64,91,-12,90,36);p.bezierCurveTo(88,87,124,130,83,162);p.bezierCurveTo(65,132,67,76,75,32);p.bezierCurveTo(85,-30,74,-86,25,-107);p.quadraticCurveTo(9,-114,5,-128)},grad(c,7,-120,105,160,'#4b333d','#201824','#130f19'))
 path(c,p=>{p.moveTo(-55,-116);p.bezierCurveTo(-91,-76,-77,-26,-91,24);p.bezierCurveTo(-103,70,-85,115,-97,142)},null,'#79514b70',3)
 path(c,p=>{p.moveTo(25,-122);p.bezierCurveTo(82,-101,92,-56,84,-11);p.bezierCurveTo(72,63,103,109,86,142)},null,'#90605064',3)
 ellipse(c,-73,28,4,6,'#f4d195');ellipse(c,73,28,4,6,'#f4d195');c.restore()
}
function drawPortrait(c,image,x,y,s,t,look,speak){
 if(!image?.complete||!image.naturalWidth){face(c,x,y,s,t,look,speak);return}
 // The portrait is generated directly from Sweta's supplied photograph.
 // All feature coordinates are normalized to the source image, then transformed together.
 c.save();c.translate(x,y);c.scale(s,s);const [lx,ly]=look;c.translate(lx*3,ly*2);c.rotate(lx*.038+Math.sin(t*.72)*.012)
 c.translate(-166,-146);c.scale(.256,.256)
 const W=1290,H=1219
 c.drawImage(image,0,0,W,H)
 const blinkTime=t%5.9,blink=blinkTime>5.72?Math.max(.08,Math.abs(blinkTime-5.81)*11):1
 // Reuse the photograph-inspired iris textures and the natural eyelid outlines.
 const eyes=[
  {x:554,y:432,left:501,right:609,top:411,bottom:451,rx:18,ry:18},
  {x:740,y:418,left:688,right:793,top:395,bottom:440,rx:19,ry:19}
 ]
 for(const e of eyes){
 const motion=Math.abs(lx)+Math.abs(ly)
 if(motion<.035&&blink>.99)continue
 c.save();path(c,p=>{p.moveTo(e.left,e.y+1);p.quadraticCurveTo(e.x-9,e.top-6,e.right,e.y-2);p.quadraticCurveTo(e.x+6,e.bottom+3,e.left,e.y+1);p.closePath()});c.clip()
 if(blink<.7){c.fillStyle=grad(c,e.x,e.top,e.x,e.bottom,'#bc7b60','#e6aa88');c.fillRect(e.left,e.top-4,e.right-e.left,e.bottom-e.top+8);line(c,[[e.left,e.y],[e.x,e.y+3],[e.right,e.y-2]],'#624232',3)}
 else{
 c.fillStyle=grad(c,e.x,e.top,e.x,e.bottom,'#9c806d','#f5eedf','#e5c5b6');c.fillRect(e.left,e.top-4,e.right-e.left,e.bottom-e.top+8);
 const ix=e.x+lx*11,iy=e.y+ly*5
 c.save();path(c,p=>p.ellipse(ix,iy,e.rx,e.ry,0,0,TAU));c.clip()
 c.drawImage(image,(e.x-e.rx)*image.naturalWidth/W,(e.y-e.ry)*image.naturalHeight/H,e.rx*2*image.naturalWidth/W,e.ry*2*image.naturalHeight/H,ix-e.rx,iy-e.ry,e.rx*2,e.ry*2);c.restore()
 path(c,p=>{p.moveTo(e.left,e.y+1);p.quadraticCurveTo(e.x-9,e.top-6,e.right,e.y-2)},null,'#5e3a30',3)
 }c.restore()
 }
 // Small variable mouth shapes create a silent conversational expression without audio.
 if(speak){
 const open=(Math.sin(t*17)+1)/2*(.65+.35*Math.sin(t*2.6)),v=4+open*13
 path(c,p=>{p.moveTo(589,608);p.bezierCurveTo(625,602,689,611,741,601);p.bezierCurveTo(706,610+v,628,612+v,589,608)},'#743a3a')
 if(open>.48)path(c,p=>{p.moveTo(611,608);p.quadraticCurveTo(657,605,716,607);p.quadraticCurveTo(660,613+v*.2,611,608)},'#f5dfc8')
 }
 c.restore()
}
function actor(c,x,y,s,t,{mode='idle',look=[0,0],speak=false,hero=false,tone=burg,portrait=null,gesture=0}={}){
 c.save();c.translate(x,y);c.scale(s,s)
 const walk=mode==='walk',sit=mode==='type'||mode==='eat'||mode==='read', step=Math.sin(t*7.3), bob=walk?Math.abs(step)*-7:Math.sin(t*2)*2
 c.translate(0,bob)
 if(!hero){ellipse(c,0,266,70,12,'#0004');for(const side of [-1,1]){const stride=walk?side*step*44:0;const hip=side*27;let knee=[hip+stride*.5,sit?147:175], foot=[hip+stride,sit?190:252];line(c,[[hip,103],knee,foot],tone,37);line(c,[[hip+5,115],[knee[0]+4,knee[1]]],'#a45969',3);box(c,foot[0]-16,foot[1]-5,42,18,9,'#29232b')}}
 // jacket silhouette
 path(c,p=>{p.moveTo(-19,20);p.bezierCurveTo(-54,16,-96,25,-99,68);p.lineTo(-82,135);p.quadraticCurveTo(-12,155,81,135);p.lineTo(98,63);p.bezierCurveTo(96,31,50,16,19,20);p.closePath()},grad(c,-95,20,95,152,'#a35764',tone,'#3e1c2b'))
 path(c,p=>{p.moveTo(-24,24);p.quadraticCurveTo(0,38,25,23);p.lineTo(33,118);p.lineTo(-29,118);p.closePath()},grad(c,-33,20,33,110,'#fff6e5','#d6c4ba'))
 path(c,p=>{p.moveTo(-25,21);p.lineTo(-57,28);p.lineTo(-42,54);p.lineTo(-56,63);p.lineTo(-31,104);p.closePath()},'#a65367')
 path(c,p=>{p.moveTo(25,22);p.lineTo(58,28);p.lineTo(42,55);p.lineTo(55,64);p.lineTo(31,105);p.closePath()},'#a65367')
 ellipse(c,45,111,4,4,'#dfb0a0')
 for(const side of [-1,1]){
 const shoulder=[side*79,47];let elbow=[side*100,91], hand=[side*83,137];
 if(walk){elbow=[side*94+side*step*18,91];hand=[side*70+side*step*34,132]}
 if(mode==='wave'&&side===1){elbow=[111,55];hand=[122+Math.sin(t*7)*10,-6+Math.cos(t*7)*4]}
 if(mode==='type'){elbow=[side*88,100];hand=[side*25+Math.sin(t*11+side)*8,122+Math.sin(t*12+side)*4]}
 if(mode==='eat'&&side===1){elbow=[94,90];hand=[35,Math.sin(t*2)*22+43]}
 if(mode==='read'){elbow=[side*85,100];hand=[side*33,95]}
 if(mode==='present'){const emphasis=(Math.sin(t*1.65+side*1.8)+1)/2;const lift=(gesture+side)%2===0?emphasis:emphasis*.72;elbow=[side*(92+lift*13),92-lift*12];hand=[side*(78+lift*49),135-lift*69]}

 line(c,[shoulder,elbow,hand],grad(c,shoulder[0]-18,shoulder[1],hand[0]+18,hand[1],'#a45161',tone,'#4e2536'),32);line(c,[shoulder,elbow], '#b25f7255',4);ellipse(c,...hand,11,14,grad(c,hand[0]-7,hand[1]-8,hand[0]+9,hand[1]+14,'#efb28b','#b97b5d'));for(let finger=0;finger<3;finger++)line(c,[[hand[0]-5+finger*4,hand[1]+4],[hand[0]-5+finger*4,hand[1]+10]],'#a86e5866',.8)
 }
 drawPortrait(c,portrait,0,-62,hero?1.04:.84,t,look,speak)
 c.restore()
}
function building(c,x,y,w,h,i,t){box(c,x,y,w,h,6,i%2?'#39556b':'#294755');for(let yy=y+18;yy<y+h-13;yy+=28)for(let xx=x+13;xx<x+w-12;xx+=25)box(c,xx,yy,12,16,2,(Math.floor(xx+yy+i)%3===0)?'#eec88c':'#87a7aa66')}
function plant(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);box(c,-16,-38,32,38,5,'#b37c62');for(let i=0;i<5;i++){let a=(i-2)*.55;line(c,[[0,-36],[Math.sin(a)*28,-79+i%2*8]],'#a7b777',3);ellipse(c,Math.sin(a)*31,-81+i%2*8,11,22,'#567b5d',a)}c.restore()}
function laptop(c,x,y,t){box(c,x-66,y-84,132,79,7,'#273447');box(c,x-60,y-78,120,67,4,'#162433');for(let i=0;i<6;i++)box(c,x-50+(i%2)*10,y-68+i*9,25+((i*17)%45),3,2,['#bbd89e','#7ab9b3','#d3ae73'][i%3]);box(c,x-80,y-5,160,8,3,'#b7c0c4')}
// One continuous interview setting. The character enters, walks a little,
// then presents to the viewer with changing conversational hand gestures.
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
export function AvatarCanvas({hero=false,sceneIndex=0,playing=true,timeRef,lookRef,className=''}){const root=useRef(null),refs=useRef({sceneIndex,playing});refs.current={sceneIndex,playing};useEffect(()=>{const canvas=root.current,ctx=canvas.getContext('2d');let frame,last=performance.now(),clock=0,smooth=[0,0];const portrait=new Image();portrait.src='/sweta-portrait-avatar.webp';const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;function draw(now){const dt=Math.min((now-last)/1000,.06);last=now;const r=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);let ww=Math.max(1,Math.round(r.width*dpr)),hh=Math.max(1,Math.round(r.height*dpr));if(canvas.width!==ww||canvas.height!==hh){canvas.width=ww;canvas.height=hh}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,r.width,r.height);if(refs.current.playing&&!reduced)clock+=dt
 if(hero){const target=lookRef?.current||[0,0];smooth=smooth.map((x,i)=>x+(target[i]-x)*.14);const sc=Math.min(r.width/275,r.height/390);actor(ctx,r.width/2,r.height*.58,sc,clock,{hero:true,look:reduced?[0,0]:smooth,portrait});}else{const tt=timeRef?.current??clock;scene(ctx,r.width,r.height,tt,refs.current.sceneIndex,portrait)}frame=requestAnimationFrame(draw)}frame=requestAnimationFrame(draw);return()=>cancelAnimationFrame(frame)},[hero,lookRef,timeRef]);return <canvas ref={root} className={className} role="img" aria-label={hero?'Animated illustrated Sweta avatar, following your pointer':'Silent animated professional introduction by Sweta'}/>}
