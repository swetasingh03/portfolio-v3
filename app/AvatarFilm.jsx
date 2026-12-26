'use client'
import {useEffect,useRef} from 'react'

const TAU=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const path=(c,fn,fill,stroke,width=1)=>{c.beginPath();fn(c);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
const ellipse=(c,x,y,rx,ry,col,rot=0)=>path(c,p=>p.ellipse(x,y,rx,ry,rot,0,TAU),col)
const line=(c,pts,col,w)=>{c.lineCap='round';c.lineJoin='round';path(c,p=>{p.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)p.lineTo(...pts[i])},null,col,w)}
const box=(c,x,y,w,h,r,col)=>path(c,p=>p.roundRect(x,y,w,h,r),col)
const grad=(c,x,y,x2,y2,...colors)=>{const g=c.createLinearGradient(x,y,x2,y2);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g}
const glow=(c,x,y,r,col)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');ellipse(c,x,y,r,r,g)}
const skin='#e9a97e', dark='#271e25', burg='#713047'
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
function actor(c,x,y,s,t,{mode='idle',look=[0,0],speak=false,hero=false,tone=burg}={}){
 c.save();c.translate(x,y);c.scale(s,s)
 const walk=mode==='walk',sit=mode==='type'||mode==='eat'||mode==='read', step=Math.sin(t*7.3), bob=walk?Math.abs(step)*-7:Math.sin(t*2)*2
 c.translate(0,bob)
 if(!hero){ellipse(c,0,266,70,12,'#0004');for(const side of [-1,1]){const stride=walk?side*step*44:0;const hip=side*27;let knee=[hip+stride*.5,sit?147:175], foot=[hip+stride,sit?190:252];line(c,[[hip,103],knee,foot],tone,37);line(c,[[hip+5,115],[knee[0]+4,knee[1]]],'#a45969',3);box(c,foot[0]-16,foot[1]-5,42,18,9,'#29232b')}}
 // jacket silhouette
 path(c,p=>{p.moveTo(-19,20);p.bezierCurveTo(-54,16,-96,25,-99,68);p.lineTo(-82,135);p.quadraticCurveTo(-12,155,81,135);p.lineTo(98,63);p.bezierCurveTo(96,31,50,16,19,20);p.closePath()},grad(c,-95,20,95,152,'#a04b61',tone,'#402135'))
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
 line(c,[shoulder,elbow,hand],tone,32);line(c,[shoulder,elbow], '#b25f7255',4);ellipse(c,...hand,13,14,skin)
 }
 face(c,0,-62,hero?1.04:.84,t,look,speak)
 c.restore()
}
function building(c,x,y,w,h,i,t){box(c,x,y,w,h,6,i%2?'#39556b':'#294755');for(let yy=y+18;yy<y+h-13;yy+=28)for(let xx=x+13;xx<x+w-12;xx+=25)box(c,xx,yy,12,16,2,(Math.floor(xx+yy+i)%3===0)?'#eec88c':'#87a7aa66')}
function plant(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);box(c,-16,-38,32,38,5,'#b37c62');for(let i=0;i<5;i++){let a=(i-2)*.55;line(c,[[0,-36],[Math.sin(a)*28,-79+i%2*8]],'#a7b777',3);ellipse(c,Math.sin(a)*31,-81+i%2*8,11,22,'#567b5d',a)}c.restore()}
function laptop(c,x,y,t){box(c,x-66,y-84,132,79,7,'#273447');box(c,x-60,y-78,120,67,4,'#162433');for(let i=0;i<6;i++)box(c,x-50+(i%2)*10,y-68+i*9,25+((i*17)%45),3,2,['#bbd89e','#7ab9b3','#d3ae73'][i%3]);box(c,x-80,y-5,160,8,3,'#b7c0c4')}
function scene(c,w,h,t,idx){const baseW=1200,baseH=680;const scale=Math.max(w/baseW,h/baseH),ox=(w-baseW*scale)/2,oy=(h-baseH*scale)/2;c.save();c.translate(ox,oy);c.scale(scale,scale)
 const night=idx>=6,street=[1,5].includes(idx),office=[2,3,4].includes(idx)
 c.fillStyle=grad(c,0,0,0,680,...(street?idx===1?['#8fb9ca','#ead4a8','#98a8a5']:['#405577','#e3a16e','#6b777d']:night?['#17263d','#33495b','#263446']:['#d2c8b8','#b3c1ac','#697f78']));c.fillRect(0,0,1200,680)
 if(street){glow(c,940,95,160,idx===1?'#ffe3a9bb':'#ffd0a0aa');ellipse(c,940,95,39,39,'#fce4b6');for(let i=-1;i<13;i++){let x=i*119-(t*19%119);building(c,x,265-(i%3)*43,100,200+(i%3)*43,i,t)}box(c,0,463,1200,217,0,'#394b50');box(c,0,480,1200,8,0,'#d7c5a3');for(let i=-1;i<10;i++)box(c,i*160-(t*88%160),555,80,4,2,'#ddd5c4');for(let i=0;i<5;i++){let x=i*270-(t*32%270);line(c,[[x,459],[x,305]],'#293740',7);glow(c,x,306,54,'#ffeab066');ellipse(c,x,306,15,8,'#fff2cc')}
 actor(c,800+Math.sin(t*.6)*40,335,1.03,t,{mode:'walk',look:[.6,0],speak:true})
 }else{
 // interior architecture, window light, floor perspective and greenery
 box(c,650,35,470,300,18,'#526d7c');box(c,660,45,450,280,12,grad(c,0,45,0,335,night?'#14263f':'#b1ced4',night?'#415773':'#f9e6bf'))
 if(night){ellipse(c,1008,100,26,26,'#e5e8cf');for(let i=0;i<25;i++)ellipse(c,680+i*17,65+(i*47)%180,1.2,1.2,'#fff9')}
 else{glow(c,1023,103,100,'#fff0b5aa');ellipse(c,1023,103,23,23,'#fff1c5')}
 for(let i=0;i<7;i++)building(c,668+i*64,245-(i%3)*22,55,80+(i%3)*22,i,t)
 box(c,879,45,6,280,0,'#526d7c');box(c,660,190,450,6,0,'#526d7c');box(c,0,478,1200,202,0,night?'#273440':'#7a8a83');for(let i=-3;i<13;i++)line(c,[[600+i*48,478],[600+i*170,680]],'#ffffff15',1)
 plant(c,1110,490,1.6);plant(c,570,475,1.05)
 if(idx===0){box(c,660,385,440,128,21,'#879c8b');box(c,670,355,410,75,21,'#e5e6d7');box(c,686,367,155,48,16,'#faf4e1');actor(c,820,300,.98,t,{mode:'wave',speak:true,look:[0,.1]});box(c,890,483,105,25,4,'#675b51');box(c,910,452,30,29,6,'#f2d9b2')}
 else if(idx===2){actor(c,927,328,.72,t,{mode:'wave',tone:'#426d72',look:[-.5,0]});actor(c,700+Math.min(t,2)*35,314,1,t,{mode:t<1.9?'walk':'wave',speak:true,look:[.4,0]});box(c,960,445,150,12,4,'#c5af8f')}
 else if(idx===3||idx===7){box(c,740,360,165,170,23,'#344653');actor(c,825,305,1,t,{mode:'type',look:[0,.45],speak:true});box(c,645,430,400,20,5,'#bf9c7e');box(c,670,450,12,136,3,'#50636d');box(c,1005,450,12,136,3,'#50636d');laptop(c,825,432,t);box(c,955,400,34,30,6,'#e5cfaa');for(let i=0;i<3;i++){const a=(t*25+i*13)%48;path(c,p=>{p.moveTo(968+i*4,397-a);p.quadraticCurveTo(960+i*6,386-a,973+i*4,375-a)},null,'#ffffff50',3)}}
 else if(idx===4){actor(c,960,315,.83,t,{mode:'eat',tone:'#547379',look:[-.5,0]});actor(c,730,310,1,t,{mode:'eat',speak:true,look:[.35,.1]});box(c,555,431,510,23,9,'#bb9b79');ellipse(c,730,428,53,15,'#eff0dc');ellipse(c,730,424,27,7,'#b96949');ellipse(c,950,428,48,15,'#f3f0e1');box(c,803,397,27,32,4,'#d6a368')}
 else if(idx===6){box(c,640,368,440,135,30,'#677f79');box(c,639,415,48,105,19,'#82988b');box(c,1030,415,48,105,19,'#82988b');actor(c,830,309,.96,t,{mode:'read',look:[0,.5],speak:true});path(c,p=>{p.moveTo(790,394);p.lineTo(823,403);p.lineTo(865,392);p.lineTo(862,438);p.lineTo(825,449);p.lineTo(791,438);p.closePath()},'#f8ddae');line(c,[[825,403],[825,448]],'#a19480',2)}
 else {actor(c,840,325,1.15,t,{mode:'wave',look:[0,0],speak:true});glow(c,1010,435,105,'#e0c08e66');box(c,995,380,8,107,3,'#bca17c');path(c,p=>{p.moveTo(960,340);p.lineTo(1040,340);p.lineTo(1050,380);p.lineTo(950,380);p.closePath()},'#ead0a1')}
 }
 c.restore()
}
export function AvatarCanvas({hero=false,sceneIndex=0,playing=true,timeRef,lookRef,className=''}){const root=useRef(null),refs=useRef({sceneIndex,playing});refs.current={sceneIndex,playing};useEffect(()=>{const canvas=root.current,ctx=canvas.getContext('2d');let frame,last=performance.now(),clock=0,smooth=[0,0],scale=1;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;function draw(now){const dt=Math.min((now-last)/1000,.06);last=now;const r=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);let ww=Math.max(1,Math.round(r.width*dpr)),hh=Math.max(1,Math.round(r.height*dpr));if(canvas.width!==ww||canvas.height!==hh){canvas.width=ww;canvas.height=hh}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,r.width,r.height);if(refs.current.playing&&!reduced)clock+=dt
 if(hero){const target=lookRef?.current||[0,0];smooth=smooth.map((x,i)=>x+(target[i]-x)*.14);const sc=Math.min(r.width/275,r.height/390);actor(ctx,r.width/2,r.height*.58,sc,clock,{hero:true,look:reduced?[0,0]:smooth});}else{const tt=timeRef?.current??clock;scene(ctx,r.width,r.height,tt,refs.current.sceneIndex)}frame=requestAnimationFrame(draw)}frame=requestAnimationFrame(draw);return()=>cancelAnimationFrame(frame)},[hero,lookRef,timeRef]);return <canvas ref={root} className={className} role="img" aria-label={hero?'Animated illustrated Sweta avatar, following your pointer':'Animated illustrated day in Sweta’s life'}/>}
