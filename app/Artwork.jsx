'use client'
import {useEffect, useRef} from 'react'
export default function Artwork(){
 const ref = useRef(null)
 useEffect(()=>{
 const ctx=ref.current.getContext('2d')
 if(!ctx) return
 ctx.setTransform(1,0,0,1,0,0)
 ctx.clearRect(0,0,1300,1120)
 
ctx.translate(650,560);ctx.strokeStyle='#2c42ed';ctx.lineWidth=2.6;
for(let j=0;j<156;j++){
let a=j*Math.PI/78;ctx.beginPath();
for(let k=0;k<=130;k++){
let b=k*Math.PI/65,r=365+170*Math.cos(b)+64*Math.sin(3*a),x=r*Math.cos(a),y=r*Math.sin(a)*.69+125*Math.sin(b)+111*Math.cos(3*a);
ctx.lineTo(x*.94+y*.34-25,y*.94-x*.34+15)}
ctx.stroke()}

 },[])
 return <canvas ref={ref} aria-hidden="true" width="1300" height="1120"/>
}

