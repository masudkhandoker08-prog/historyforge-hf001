import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, Img} from 'remotion';
import {BlackHoleScene03} from './BlackHoleScene03';

const C = {cyan:'#7be8ff', gold:'#ffb45d', white:'#f4f8ff'};
const Caption: React.FC<{children:string}> = ({children}) => (
  <AbsoluteFill style={{justifyContent:'flex-end',alignItems:'center',padding:'0 58px 115px',pointerEvents:'none'}}>
    <div style={{background:'rgba(1,7,14,.78)',border:'1px solid rgba(123,232,255,.32)',borderRadius:16,padding:'17px 22px',maxWidth:960,color:'#fff',font:'700 29px/1.35 Arial',textAlign:'center',textShadow:'0 2px 8px #000'}}>{children}</div>
  </AbsoluteFill>
);
const Space: React.FC<{children?:React.ReactNode}> = ({children}) => <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 44%,#142b3c 0%,#07111e 43%,#01040a 100%)',overflow:'hidden'}}>{children}</AbsoluteFill>;
const Grid: React.FC<{tilt?:number}> = ({tilt=58}) => <div style={{position:'absolute',inset:'20% -25% -10%',opacity:.23,backgroundImage:'linear-gradient(rgba(123,232,255,.65) 1px,transparent 1px),linear-gradient(90deg,rgba(123,232,255,.65) 1px,transparent 1px)',backgroundSize:'65px 65px',transform:`perspective(700px) rotateX(${tilt}deg)`}}/>;
const BlackHole: React.FC<{scale?:number}> = ({scale=1}) => {
 const f=useCurrentFrame();
 return <div style={{position:'absolute',left:'50%',top:'44%',width:600,height:600,transform:`translate(-50%,-50%) scale(${scale}) rotate(${f*.12}deg)`}}>
  <div style={{position:'absolute',inset:'24% -10%',borderRadius:'50%',background:'conic-gradient(from 10deg,transparent,#ffb45d 13%,#ffe4ad 20%,#54dff5 28%,transparent 38%,#f28a38 54%,#ffcf7d 63%,transparent 75%)',filter:'blur(18px)',transform:'rotateX(68deg)',opacity:.9}}/>
  <div style={{position:'absolute',inset:'31% -8%',borderRadius:'50%',border:'18px solid rgba(255,174,83,.52)',filter:'blur(10px)',transform:'rotateX(68deg)'}}/>
  <div style={{position:'absolute',inset:'23%',borderRadius:'50%',background:'#000',boxShadow:'0 0 55px 22px rgba(0,0,0,.95),0 0 90px 18px rgba(255,170,75,.2)'}}/>
 </div>;
};
const Title: React.FC<{eyebrow:string;title:string;sub?:string}> = ({eyebrow,title,sub}) => <div style={{position:'absolute',top:170,left:65,right:65,textAlign:'center',fontFamily:'Arial'}}>
 <div style={{color:C.cyan,fontSize:20,fontWeight:800,letterSpacing:6}}>{eyebrow}</div>
 <div style={{color:C.white,fontSize:48,fontWeight:800,marginTop:18,textShadow:'0 4px 20px #000'}}>{title}</div>
 {sub&&<div style={{color:'#b8cbd9',fontSize:23,marginTop:15}}>{sub}</div>}
 </div>;
const Scene01:React.FC=()=>{const f=useCurrentFrame();return <Space><Grid/><BlackHole/><div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at center,transparent 30%,rgba(0,0,0,.55) 100%)'}}/><Title eyebrow="BLACK HOLE MYSTERIES" title="WHAT LIES BEYOND?" sub="A journey to the edge of our understanding"/><div style={{position:'absolute',bottom:240,left:0,right:0,textAlign:'center',color:'#9db6c8',font:'18px Arial',letterSpacing:4}}>EVENT HORIZON • GRAVITATIONAL LENSING</div></Space>};
const Scene02:React.FC=()=>{const f=useCurrentFrame();const x=interpolate(f,[0,300],[0,240],{extrapolateRight:'clamp'});return <Space><Grid/><BlackHole scale={1.15}/><div style={{position:'absolute',left:`calc(50% - 260px + ${x}px)`,top:'58%',width:74,height:34,borderRadius:'50%',border:'2px solid #c8e9f6',background:'linear-gradient(90deg,#243b4d,#d5f3ff,#294052)',boxShadow:'0 0 28px #7be8ff',transform:'rotate(-12deg)'}}/><div style={{position:'absolute',left:`calc(50% - 250px + ${x}px)`,top:'59%',width:130,height:4,background:'linear-gradient(90deg,transparent,#7be8ff)',filter:'blur(4px)'}}/><Title eyebrow="THE EVENT HORIZON" title="NO WAY BACK" sub="A boundary in spacetime — not a solid wall"/><div style={{position:'absolute',bottom:235,left:60,right:60,textAlign:'center',color:'#c5d6e3',font:'20px Arial'}}>Light from inside cannot reach a distant observer</div></Space>};
const Scene04:React.FC=()=>{const f=useCurrentFrame();const pulse=.8+Math.sin(f/12)*.12;return <Space><Grid tilt={64}/><BlackHole scale={.85}/>{Array.from({length:7}).map((_,i)=><div key={i} style={{position:'absolute',left:'50%',top:'47%',width:220+i*90,height:220+i*90,border:'1px solid rgba(123,232,255,.24)',borderRadius:'50%',transform:`translate(-50%,-50%) scale(${pulse}) rotate(${f*(i%2?-.15:.12)}deg)`}}/>)}<svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}><path d="M80 1260 C300 1170 360 1450 540 1150 S790 790 1000 950" fill="none" stroke="#7be8ff" strokeWidth="7" strokeLinecap="round" strokeDasharray="18 15"/></svg><Title eyebrow="THE MATHEMATICAL LIMIT" title="WHAT IS A SINGULARITY?" sub="Not necessarily an infinitely dense point"/><div style={{position:'absolute',bottom:235,left:80,right:80,textAlign:'center',font:'22px Arial',color:'#c9d8e4'}}>Geodesic incompleteness: a path through spacetime that cannot be continued</div></Space>};
const Scene05:React.FC=()=>{const f=useCurrentFrame();return <Space><Grid/><div style={{position:'absolute',left:'50%',top:'48%',width:420,height:420,transform:`translate(-50%,-50%) rotate(${f*.18}deg)`,borderRadius:'50%',border:'2px solid rgba(123,232,255,.55)',boxShadow:'0 0 60px rgba(123,232,255,.18)'}}/>{Array.from({length:16}).map((_,i)=><div key={i} style={{position:'absolute',left:`${18+(i*17)%66}%`,top:`${25+(i*29)%48}%`,width:5,height:5,borderRadius:'50%',background:i%2?C.cyan:C.gold,boxShadow:`0 0 16px ${i%2?C.cyan:C.gold}`,opacity:.35+Math.abs(Math.sin(f/15+i))*.6}}/>)}<Title eyebrow="BEYOND EINSTEIN?" title="QUANTUM GRAVITY" sub="A theory we do not yet have in complete form"/><div style={{position:'absolute',bottom:240,left:80,right:80,textAlign:'center',color:'#c7d8e5',font:'22px Arial'}}>A deeper theory may be needed to describe this extreme regime</div></Space>};
const Scene06:React.FC=()=>{const f=useCurrentFrame();return <Space><Grid/><BlackHole scale={.72}/><div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at center,transparent 10%,rgba(0,0,0,.8) 80%)'}}/><div style={{position:'absolute',top:420,left:70,right:70,textAlign:'center',fontFamily:'Arial'}}><div style={{color:C.cyan,fontSize:20,fontWeight:800,letterSpacing:6}}>THE MYSTERY REMAINS</div><div style={{color:'#fff',fontSize:52,fontWeight:800,marginTop:28,lineHeight:1.2,textShadow:'0 4px 22px #000'}}>IS THE SINGULARITY REAL?</div><div style={{color:'#c5d5e3',fontSize:26,marginTop:26}}>Or is it where our understanding breaks down?</div></div><div style={{position:'absolute',bottom:180,left:0,right:0,textAlign:'center',color:C.cyan,font:'bold 22px Arial',letterSpacing:5}}>HISTORYFORGE</div></Space>};

export const BlackHoleEpisode01:React.FC=()=> <AbsoluteFill style={{background:'#02060c'}}>
 <Sequence from={0} durationInFrames={240}><Scene01/></Sequence>
 <Sequence from={240} durationInFrames={300}><Scene02/></Sequence>
 <Sequence from={540} durationInFrames={360}><BlackHoleScene03/></Sequence>
 <Sequence from={900} durationInFrames={390}><Scene04/></Sequence>
 <Sequence from={1290} durationInFrames={330}><Scene05/></Sequence>
 <Sequence from={1620} durationInFrames={180}><Scene06/></Sequence>
 <Sequence from={0} durationInFrames={240}><Caption>What if the most mysterious part of a black hole… is hidden deep inside it?</Caption></Sequence>
 <Sequence from={240} durationInFrames={300}><Caption>Beyond the event horizon, not even light can escape. In a simple, non-rotating black hole, falling matter moves toward the center.</Caption></Sequence>
 <Sequence from={540} durationInFrames={360}><Caption>In 1965, Roger Penrose showed that gravitational collapse can lead to a breakdown in the classical description of spacetime.</Caption></Sequence>
 <Sequence from={900} durationInFrames={390}><Caption>But does that mean an infinitely dense point really exists? Not necessarily. A singularity is associated with geodesic incompleteness.</Caption></Sequence>
 <Sequence from={1290} durationInFrames={330}><Caption>Our current theory cannot fully describe this limit. A complete theory of quantum gravity may be needed.</Caption></Sequence>
 <Sequence from={1620} durationInFrames={180}><Caption>So, is the singularity real… or is it where our understanding of the universe breaks down?</Caption></Sequence>
 </AbsoluteFill>;
