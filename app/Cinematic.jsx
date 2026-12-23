'use client'
import {useEffect,useRef,useState} from 'react'
import {ExpCount} from './Journey'
import {RealPreview,projectProfiles} from './RealPreview'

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
 if(kind.startsWith('day-')){
  const n=Number(kind.split('-')[1]),night=n>=7,commute=n===1||n===5,office=n===2||n===3||n===4
  const plane=commute?'#526153':night?'#78818b':'#b9a48e'
  cube(0,-.84,0,5.6,.24,3.5,plane)
  function human(x,z,shirt,main=true,walk=false,wave=false){const sway=walk?Math.sin(t*7)*.11:0,bob=walk?Math.abs(Math.sin(t*7))*.045:Math.sin(t*3)*.012;
   cube(x,-.18+bob,z,.34,.54,.25,shirt);cube(x,-.44+bob,z,.32,.15,.25,'#2b3446')
   cube(x-.10,-.54+bob,z+sway,.13,.39,.14,'#293447');cube(x+.10,-.54+bob,z-sway,.13,.39,.14,'#293447');cube(x-.10,-.70,z+sway+.04,.15,.09,.24,'#e4dfd7');cube(x+.10,-.70,z-sway+.04,.15,.09,.24,'#e4dfd7')
   ball(x,.26+bob,z,.20,'#c99170',16,9); if(main){ball(x,.34+bob,z-.025,.21,'#362922',16,9);cube(x,.12+bob,z-.16,.34,.42,.12,'#382a24');ball(x-.14,.23+bob,z-.02,.075,'#392a24',12,6);ball(x+.14,.23+bob,z-.02,.075,'#392a24',12,6)}else ball(x,.35+bob,z-.01,.19,'#372c26',14,8)
   ball(x-.07,.25+bob,z+.18,.021,'#372b24',8,5);ball(x+.07,.25+bob,z+.18,.021,'#372b24',8,5);
   cube(x-.24,-.15+bob,z+sway,.11,.36,.12,shirt);ball(x-.24,-.34+bob,z+sway,.068,'#c99170',10,6);
   if(wave){cube(x+.24,.03+bob,z,.11,.34,.12,shirt,.24);ball(x+.25,.24+bob+Math.sin(t*7)*.035,z,.07,'#c99170',10,6)}else{cube(x+.24,-.15+bob,z-sway,.11,.36,.12,shirt);ball(x+.24,-.34+bob,z-sway,.068,'#c99170',10,6)}
  }
  function desk(x,z){cube(x,-.31,z,1.35,.09,.70,'#9e775a');for(let a of [-.55,.55])for(let b of [-.25,.25])cube(x+a,-.54,z+b,.06,.42,.06,'#52606b');cube(x,-.10,z-.15,.08,.31,.08,'#727f8d');cube(x,.15,z-.16,.82,.47,.09,'#293447');cube(x,.15,z-.105,.73,.38,.012,night?'#769dc6':'#b6d9e9');for(let j=0;j<5;j++)cube(x-.24,.27-j*.055,z-.09,.25+(j%3)*.08,.023,.01,j===Math.floor(t*2)%5?'#bfe7aa':'#527599');cube(x,-.25,z+.16,.50,.03,.18,'#dfdfd5');cube(x+.51,-.21,z+.11,.10,.11,.1,'#d5ecdb')}
  function plant(x,z){cube(x,-.53,z,.28,.33,.28,'#b8a38b');ball(x,-.20,z,.27,'#739a65',12,7);ball(x+.11,.01,z,.18,'#88af7c',10,6)}
  function windowWall(){cube(0,.38,-1.68,5.4,2.40,.13,night?'#333d56':'#ded2bf');cube(-1.38,.67,-1.58,1.57,1.35,.05,night?'#597ba8':'#b5dce7');cube(-1.38,.67,-1.54,.045,1.35,.04,'#d8e3de');cube(-1.38,.67,-1.54,1.57,.045,.04,'#d8e3de');ball(-1.84,.96,-1.52,.22,night?'#e8e9dc':'#f3d791',14,8)}
  if(commute){
   cube(0,-.68,0,5.6,.025,1.52,'#3f4755');for(let j=0;j<7;j++)cube(-2.6+j*.83,-.65,0,.42,.01,.035,'#eedfc4')
   for(let j=0;j<6;j++){let x=-2.3+j*.92;cube(x,-.18,-1.18,.63,.95+(j%3)*.26,.75,j%2?'#9aacbe':'#788b9c');for(let k=0;k<3;k++)cube(x-.12,-.2+k*.23,-.79,.14,.13,.015,'#d5e6e6')}
   for(let j=0;j<3;j++){let x=-2.1+j*2.1;cube(x,-.12,1.36,.07,1.16,.07,'#867968');ball(x,.56,1.36,.15,'#79a36f',12,6)}
   human(Math.sin(t*.7)*1.45,.9,'#adb9df',true,true);cube(Math.sin(t*.7)*1.45+.22,-.03,.75,.20,.34,.15,'#86674f');
   let cx=-2.1+((t*.42)%4.2);cube(cx,-.47,-.22,1.0,.25,.46,'#b8c3d0');cube(cx+.07,-.23,-.22,.53,.27,.40,'#9fc6d6');for(let q of [-.32,.32])for(let z of [-.48,.02])ball(cx+q,-.6,z,.12,'#242d39',12,6)
  }else{
   windowWall();plant(2.27,-1.09);plant(-2.27,.8);
   if(n===0||n===9){cube(-1.48,-.47,.16,1.27,.32,1.7,'#a47f61');cube(-1.48,-.25,.16,1.19,.16,1.6,'#ede2d3');cube(-1.48,-.13,-.48,1.05,.12,.3,'#eef2ef');cube(-1.48,-.10,.38,1.19,.12,.97,'#a0b7cc');cube(.2,-.45,-.6,.54,.52,.58,'#b38e6e');cube(.2,-.16,-.6,.13,.07,.13,'#d2b392');human(.63,.30,'#c7accb',true,false,true)}
   else if(n===2){desk(-1.5,-.55);desk(.2,-.55);human(-1.25,.4,'#7caaa1',false,false,true);human(.18,.3,'#b98d9d',false,false,true);human(1.55,.55,'#adb9df',true,true,true)}
   else if(n===3||n===8){desk(-.75,-.23);desk(1.28,-.63);human(-.75,.52,'#aeb9e0');if(n===3)human(1.28,.12,'#7ea8a6',false);else{cube(1.1,-.18,.55,.52,.08,.34,'#9fbbd7');cube(1.1,.07,.39,.52,.43,.055,'#3a4d68');cube(1.1,.07,.43,.44,.35,.01,'#769bbd')}}
   else if(n===4){cube(0,-.23,.28,1.8,.09,1.08,'#a98163');cube(0,-.5,.28,.15,.48,.13,'#5c6971');for(let x of [-.52,.52]){ball(x,-.16,.28,.21,'#e7e8e0',14,6);ball(x,-.08,.28,.11,'#cba37b',12,6);cube(x+.25,-.07,.02,.11,.22,.10,'#a9c9d7')}human(-.8,1.05,'#aeb9e0');human(.85,1.05,'#97b69d',false)}
   else if(n===6){cube(-.75,-.42,.14,1.85,.47,.78,'#a4b8ad');cube(-.75,-.14,-.18,1.85,.45,.18,'#91a69c');cube(.75,-.48,.5,.9,.36,.7,'#a98163');human(.34,.72,'#c7accb',true,false,true)}
   else if(n===7){cube(-1.00,-.37,.10,1.28,.09,.76,'#ad896b');for(let a of [-.55,.55])cube(-1+a,-.55,.1,.08,.38,.08,'#58646c');cube(-1,-.30,.1,.48,.04,.33,'#eee1bf');cube(-1.0,-.27,.1,.015,.02,.33,'#9bb9bd');human(-.98,.82,'#c7accb');cube(1.3,-.29,-.54,1.04,.84,.14,'#9f806a');for(let j=0;j<3;j++)cube(.98+j*.27,-.03,-.43,.17,.43,.07,['#91a4b8','#b4a7ce','#d7b19e'][j])}
  }
  return {faces,lines,dots}
 }
 if(kind==='hero'){
  cube(0,-.85,0,4.15,.25,3.3,'#b4a28b')
  cube(0,-.71,0,4,.05,3.15,'#dfd6c8')
  for(let j=0;j<7;j++)line([-1.95,-.676,-1.48+j*.49],[1.95,-.676,-1.48+j*.49],'#b5a795',.7)
  function person(x,z,c,phase){let bob=Math.sin(t*3+phase)*.025;cube(x,-.34+bob,z,.25,.40,.22,c);ball(x,.01+bob,z,.145,'#e0b799',12,7);ball(x,.075+bob,z-.022,.143,'#3b302a',12,6);cube(x-.085,-.55,z,.10,.25,.105,'#303b49');cube(x+.085,-.55,z,.10,.25,.105,'#303b49');cube(x-.19,-.34,z+.04,.10,.23,.10,c,.12);cube(x+.19,-.31,z+.05,.10,.20,.10,c,-.12);cube(x,-.65,z,.28,.08,.26,'#303b49')}
  function desk(x,z,accent,phase){cube(x,-.37,z,1.05,.075,.65,'#a98163');for(const a of [-.45,.45])for(const b of [-.24,.24])cube(x+a,-.55,z+b,.055,.3,.055,'#59646b');cube(x,-.18,z-.16,.055,.26,.05,'#657481');cube(x,.02,z-.16,.65,.4,.075,'#1f2d3e');cube(x,.025,z-.111,.57,.32,.015,'#b8d7e9');for(let i=0;i<4;i++)cube(x-.13+i*.085,-.07+i*.035,z-.098,.064,.06+i*.035,.006,i===Math.floor(t+phase)%4?accent:'#647d96');cube(x,-.31,z+.1,.43,.02,.15,'#dfe7e9');cube(x+.35,-.29,z+.1,.10,.08,.1,'#eff2e7');person(x,z+.51,accent,phase)}
  desk(-1.24,-.78,'#81a9c2',0);desk(.14,-.78,'#9cba85',2);desk(1.26,.57,'#b89cce',4);
  cube(-1.12,.03,.91,1.45,.075,.63,'#a98163');cube(-1.12,-.35,.91,.15,.65,.15,'#657481');cube(-1.3,.10,.75,.44,.045,.26,'#d7e4e8');cube(-.85,.10,.98,.24,.032,.18,'#7396be');person(-1.65,1.35,'#d5a38c',1);person(-.62,.45,'#6f9fa8',3);
  cube(1.55,.04,-1.51,1.02,1.15,.085,'#788a92');cube(1.55,.07,-1.455,.93,1.02,.025,'#e1e8e7');for(let j=0;j<3;j++){cube(1.3+j*.26,.24,-1.43,.19,.22,.025,['#9cbfcb','#cfbd8b','#a3c7a2'][j]);line([1.23+j*.26,.04,-1.42],[1.34+j*.26,.04,-1.42],'#667b8d',1.5)}
  for(const [x,z] of [[-1.9,-1.25],[1.85,1.35]]){cube(x,-.52,z,.28,.28,.28,'#b5a58f');ball(x,-.25,z,.24,'#74996f',10,6)}
  let a=t*.55, x=.25+Math.cos(a)*1.35,z=.15+Math.sin(a)*.88;ball(x,.8+.08*Math.sin(t*2),z,.07,'#c9ff8b',10,5)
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
export function Scene({kind='hero',label}){const canvas=useRef(null)
 useEffect(()=>{const el=canvas.current,ctx=el.getContext('2d');if(!ctx)return;let width=0,height=0,frame=0,last=0,visible=true,start=performance.now();let pointer=[0,0],target=[0,0];const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const rgb=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]
  const render=(now)=>{if(!width||!height)return;const time=reduced.matches?0:now-start,hero=kind==='hero',day=kind.startsWith('day-');pointer=pointer.map((v,i)=>v+(target[i]-v)*.075);let yaw=(day?-.22+Math.sin(time*.0003)*.12:hero?-.50+Math.sin(time*.00024)*.42:.48+Math.sin(time*.00035)*.22)+pointer[0]*.4,pitch=(day?.38:hero?.65:.33)+pointer[1]*.18,scale=Math.min(width,height)*(day?.23:hero?.188:.246)
   const transform=([x,y,z])=>{let X=x*Math.cos(yaw)+z*Math.sin(yaw),Z=-x*Math.sin(yaw)+z*Math.cos(yaw);return [X,y*Math.cos(pitch)-Z*Math.sin(pitch),y*Math.sin(pitch)+Z*Math.cos(pitch)]}
   const proj=([x,y,z])=>{let s=7/(7-z);return [width*.5+x*scale*s,height*(day?.65:hero?.48:.49)-y*scale*s]}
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
const studioStages=[['Discover','Understand your users, objectives and requirements.'],['Design','Map the experience, architecture and interface.'],['Build','Develop the web, mobile app, APIs and automation.'],['Validate','Test core workflows, accessibility and integrations.'],['Launch','Deploy, hand over and improve with real feedback.']]
function StudioWorkflow(){const [active,setActive]=useState(0),[playing,setPlaying]=useState(true),[studioView,setStudioView]=useState("render");useEffect(()=>{if(!playing||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=setInterval(()=>setActive(a=>(a+1)%studioStages.length),3800);return()=>clearInterval(t)},[playing]);return <div className="cinema-orbit studio-orbit"><div className="cinema-grid"/><div className="studio-heading"><span>PRODUCT DELIVERY STUDIO</span><small>Illustrated delivery roles</small></div><div className="studio-view-tabs"><button aria-pressed={studioView==="render"} onClick={()=>setStudioView("render")}>Studio render</button><button aria-pressed={studioView==="interactive"} onClick={()=>setStudioView("interactive")}>Interactive 3D</button></div>{studioView==="render"?<div className="studio-render"><img src="/studio-meshy.jpg" alt="Original 3D architectural studio rendering showing conceptual development roles"/></div>:<Scene label="Animated isometric studio with designers and developers at their desks, a discussion table and planning board"/>}<div className="studio-workflow"><div className="studio-stepbar">{studioStages.map(([name],i)=><button key={name} aria-pressed={i===active} onClick={()=>{setActive(i);setPlaying(false)}}>{name}</button>)}<button className="studio-pause" aria-label={playing?'Pause workflow':'Play workflow'} onClick={()=>setPlaying(p=>!p)}>{playing?'Ⅱ':'▶'}</button></div><div className="studio-steptext" key={active}><b>{studioStages[active][0]}</b><span>{studioStages[active][1]}</span></div></div></div>}
export function CinematicHero(){return <section className="cinema-hero" id="home"><div className="cinema-copy"><span className="availability"><span/> Open for freelance & contract work</span><p className="intro-name">I’m Sweta Singh · Full-stack developer</p><h1>From idea to<br/><span>real product.</span></h1><p>Five years of building digital products. I turn complex business needs into websites, mobile experiences, intelligent workflows and dependable software.</p><div className="hero-actions"><a href="#work" className="btn">Explore my work ↗</a><a className="secondary-btn" href="#contact">Start a project ↗</a></div><button className="replay-intro" onClick={()=>window.dispatchEvent(new Event("sweta-intro-replay"))}>▶ Watch a day in my life</button><div className="hero-proof"><div><strong><ExpCount/></strong><span>Years of experience</span></div><div><strong>10</strong><span>Featured projects</span></div><div><strong>2</strong><span>Companies</span></div></div></div><StudioWorkflow/><a className="scroll-indicator" href="#journey"><span>↓</span> Explore my journey</a></section>}
export function ProjectWorlds({works}){const [active,setActive]=useState(0);const viewer=useRef(null);let work=works[active],theme=themes[work.theme],accent=palette[work.theme];return <section id="work" className="worlds"><div className="section-heading"><span className="tag">Selected work</span><h2>Different industries.<br/>One approach<i>.</i></h2><p>Explore the purpose, features and integrations behind the products I’ve worked on. Choose a project to see original public-site media where available, or a clearly marked workflow illustration, together with the skills behind the product.</p></div><div className="world-viewer" ref={viewer} style={{'--world':accent}}><RealPreview key={"preview-"+work.name} work={work} concept={<Scene kind={work.theme} label={work.name+" conceptual product workflow illustration"}/>}/><article className="world-details" key={"details-"+work.name}><span className="tag">{work.type}</span><h3>{work.name}</h3><p>{work.desc}</p><ul>{work.features.map(f=><li key={f}>{f}</li>)}</ul>{work.tech&&<div className="world-technology"><span>Technology & integrations</span><div>{work.tech.map(t=><b key={t}>{t}</b>)}</div></div>}<div className="world-technology"><span>Project-related development skills</span><div>{projectProfiles[work.theme].skills.map(t=><b key={t}>{t}</b>)}</div></div><a className="btn" href={work.url} target="_blank" rel="noopener noreferrer">Visit live project ↗</a><div className="world-switch"><button aria-label="Previous project" onClick={()=>setActive((active+works.length-1)%works.length)}>←</button><span>{active+1} / {works.length}</span><button aria-label="Next project" onClick={()=>setActive((active+1)%works.length)}>→</button></div></article></div><div className="world-index" aria-label="Choose a project">{works.map((w,i)=><button key={w.name} style={{'--world':palette[w.theme]}} aria-pressed={i===active} className={i===active?'chosen':''} onClick={()=>{setActive(i);if(window.innerWidth<761)viewer.current?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}}><span className="index-icon">{['⌂','◉','↗','▣','◇','▤','✳','▱','◎','?'][i]}</span><div><b>{w.name}</b><small>{w.type}</small></div><span className="index-arrow">↗</span></button>)}</div></section>}
export function Objective(){return <section id="objective" className="objective"><div className="objective-text"><span className="tag">Our objective</span><h2>Make technology<br/>work for <em>your business.</em></h2><p>I don’t just build screens. My focus is building usable, scalable products around your customers, your workflows and your growth.</p><a href="#contact" className="btn">Tell me your goal ↗</a></div><div className="objective-stack"><div className="stack-layer layer-top"><span>01</span><div><strong>Business first</strong><p>Understand the problem, users and success criteria.</p></div></div><div className="stack-layer layer-middle"><span>02</span><div><strong>Engineering with purpose</strong><p>Build reliable interfaces, APIs, data and integrations.</p></div></div><div className="stack-layer layer-bottom"><span>03</span><div><strong>Long-term value</strong><p>Deliver tested software, handover and support.</p></div></div></div></section>}
export function Technology(){return <section id="stack" className="stack-section"><div className="section-heading"><span className="tag">Engineering toolkit</span><h2>The right tools.<br/>For the right problem<i>.</i></h2><p>My core development experience and the systems I work with. Project technology is chosen according to your requirements.</p></div><div className="stack-grid">{[['Frontend','HTML','CSS','JavaScript','React','Next.js'],['Backend','Node.js','Express.js','REST APIs','Authentication'],['Data','MongoDB','PostgreSQL','MySQL','Prisma','Sequelize'],['Integrations','Stripe','AWS S3','AI integrations','Workflow automation']].map(([g,...items],i)=><article key={g}><div className="stack-symbol">{['⌘','⟐','▤','✳'][i]}</div><h3>{g}</h3><div className="stack-pills">{items.map(t=><span key={t}>{t}</span>)}</div></article>)}</div></section>}
