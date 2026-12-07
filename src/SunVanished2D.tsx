import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

const W = 1080, H = 1920;
const C = {
  bg: '#071522', panel: '#10283a', panel2: '#0b2030',
  cyan: '#71e7ff', white: '#f7fbff', gold: '#ffca70',
  muted: '#a8bdcc', red: '#ff806b', green: '#7de0b1',
};
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const Base: React.FC<{section:string; n:string}> = ({section,n}) => (
  <AbsoluteFill style={{background:C.bg, color:C.white, fontFamily:'Arial, sans-serif'}}>
    <div style={{position:'absolute',left:64,right:64,top:72,display:'flex',justifyContent:'space-between',fontSize:22,fontWeight:800,letterSpacing:3,color:C.muted}}>
      <span>HISTORYFORGE <span style={{color:C.cyan}}>/ SCIENCE</span></span>
      <span>{n} <span style={{color:C.cyan}}>/ 07</span></span>
    </div>
    <div style={{position:'absolute',left:64,top:132,fontSize:18,fontWeight:800,letterSpacing:4,color:C.cyan}}>{section}</div>
    <svg viewBox={`0 0 ${W} ${H}`} style={{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none'}}>
      {Array.from({length:24},(_,i)=><circle key={i} cx={(i*173+83)%W} cy={(i*307+211)%H} r={i%5===0?3:1.5} fill={C.cyan} opacity={i%4===0?.22:.09}/>)}
      <path d="M64 178 H1016" stroke={C.cyan} strokeOpacity=".16" strokeWidth="2"/>
    </svg>
  </AbsoluteFill>
);

const Title: React.FC<{children:React.ReactNode; top?:number; size?:number}> = ({children,top=235,size=66}) => (
  <div style={{position:'absolute',left:70,right:70,top,fontSize:size,lineHeight:1.08,fontWeight:900,letterSpacing:-1.8,color:C.white}}>{children}</div>
);

const Caption: React.FC<{children:React.ReactNode}> = ({children}) => (
  <div style={{position:'absolute',left:64,right:64,bottom:250,minHeight:116,display:'flex',alignItems:'center',padding:'22px 28px',background:C.panel,borderLeft:`7px solid ${C.cyan}`,fontSize:31,lineHeight:1.25,fontWeight:700,color:C.white,boxShadow:'0 14px 42px rgba(0,0,0,.24)'}}>{children}</div>
);

const Sun: React.FC<{x:number;y:number;r:number}> = ({x,y,r}) => (
  <g>
    {Array.from({length:12},(_,i)=>{
      const a=i*Math.PI/6;
      return <line key={i} x1={x+Math.cos(a)*(r+16)} y1={y+Math.sin(a)*(r+16)} x2={x+Math.cos(a)*(r+38)} y2={y+Math.sin(a)*(r+38)} stroke={C.gold} strokeWidth="9" strokeLinecap="round"/>;
    })}
    <circle cx={x} cy={y} r={r} fill={C.gold}/>
    <circle cx={x-24} cy={y-24} r={r*.23} fill="#fff3c9" opacity=".55"/>
  </g>
);
const Earth: React.FC<{x:number;y:number;r:number;night?:boolean}> = ({x,y,r,night=false}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={night?'#17334a':'#147ca2'} stroke={C.cyan} strokeWidth="5"/>
    <path d={`M${x-r*.72} ${y-r*.15} q${r*.25} ${-r*.5} ${r*.52} ${-r*.28} q${r*.25} ${r*.12} ${r*.12} ${r*.36} l${-r*.18} ${r*.22} q${-r*.22} ${r*.1} ${-r*.46} ${r*.02}z`} fill={C.green}/>
    <path d={`M${x-r*.1} ${y+r*.12} q${r*.28} ${-r*.28} ${r*.48} ${-.02} l${r*.12} ${r*.28} q${-r*.22} ${r*.32} ${-r*.5} ${r*.3}z`} fill={C.green}/>
    {night && <path d={`M${x} ${y-r} A${r} ${r} 0 0 1 ${x} ${y+r} Z`} fill="#020914" opacity=".82"/>}
  </g>
);

const Scene1:React.FC=()=>{const f=useCurrentFrame();const reveal=interpolate(f,[0,16,40,90],[0,1,1,0],clamp);return <AbsoluteFill><Base section="A COSMIC THOUGHT EXPERIMENT" n="01"/><Title>THE SUN VANISHES.</Title><Title top={325} size={42}>But you'd still see it shining.</Title><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}><Sun x={245} y={900} r={112}/><Earth x={835} y={900} r={82}/><path d="M390 900 H730" stroke={C.gold} strokeWidth="8" strokeDasharray="16 20" strokeDashoffset={-f*5}/><path d="M390 900 H730" stroke={C.white} strokeWidth="24" opacity=".08"/><text x="245" y="1080" textAnchor="middle" fill={C.gold} fontSize="25" fontWeight="900">SUN</text><text x="835" y="1050" textAnchor="middle" fill={C.cyan} fontSize="25" fontWeight="900">EARTH</text><text x="540" y="1250" textAnchor="middle" fill={C.cyan} fontSize="30" fontWeight="900" opacity={reveal}>LIGHT IS STILL TRAVELLING</text></svg><Caption>The Sun vanishes in our thought experiment — but its last light is still on the way.</Caption></AbsoluteFill>};

const Scene2:React.FC=()=>{const f=useCurrentFrame();return <AbsoluteFill><Base section="FIRST, THE DISCLAIMER" n="02"/><Title>Could the Sun simply disappear?</Title><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}><circle cx="540" cy="900" r="250" fill={C.panel2} stroke={C.cyan} strokeWidth="4"/><Sun x={540} y={900} r={145}/><path d="M330 690 L750 1110 M750 690 L330 1110" stroke={C.red} strokeWidth="15" strokeLinecap="round"/><rect x="165" y="1220" width="750" height="108" rx="12" fill="#321f25" stroke={C.red} strokeWidth="3"/><text x="540" y="1290" fill={C.red} textAnchor="middle" fontSize="31" fontWeight="900" letterSpacing="3">NOT PHYSICALLY POSSIBLE</text><text x="540" y="1425" fill={C.muted} textAnchor="middle" fontSize="27">An idealized thought experiment</text><circle cx="540" cy="900" r={270+Math.sin(f/10)*8} fill="none" stroke={C.gold} strokeOpacity=".25" strokeWidth="3"/></svg><Caption>The Sun cannot simply disappear. But imagine it did, instantly. This is only a thought experiment.</Caption></AbsoluteFill>};

const Scene3:React.FC=()=>{const f=useCurrentFrame();const progress=interpolate(f,[0,330],[0,1],clamp);return <AbsoluteFill><Base section="THE EIGHT-MINUTE DELAY" n="03"/><Title>We would still see sunlight.</Title><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}><Sun x={190} y={870} r={94}/><Earth x={890} y={870} r={92}/><path d="M315 870 H765" stroke={C.gold} strokeWidth="5" strokeDasharray="10 16"/>{Array.from({length:20},(_,i)=>{const x=315+((f*3+i*31)%450);return <circle key={i} cx={x} cy={870+Math.sin(f/12+i)*8} r={i%4===0?9:5} fill={C.white} opacity={progress}/>})}<text x="190" y="1040" fill={C.gold} textAnchor="middle" fontSize="24" fontWeight="900">SUN</text><text x="890" y="1040" fill={C.cyan} textAnchor="middle" fontSize="24" fontWeight="900">EARTH</text><rect x="155" y="1190" width="770" height="250" rx="18" fill={C.panel} stroke={C.cyan} strokeWidth="3"/><text x="540" y="1270" textAnchor="middle" fill={C.muted} fontSize="25" fontWeight="900" letterSpacing="3">SUNLIGHT TRAVEL TIME</text><text x="540" y="1380" textAnchor="middle" fill={C.white} fontSize="100" fontWeight="900">08:20</text><text x="540" y="1420" textAnchor="middle" fill={C.gold} fontSize="20" fontWeight="900">MINUTES : SECONDS</text></svg><Caption>Sunlight takes about eight minutes and twenty seconds to reach Earth. Until then, the Sun still looks normal.</Caption></AbsoluteFill>};

const Scene4:React.FC=()=>{const f=useCurrentFrame();const radius=interpolate(f,[0,330],[15,430],clamp);return <AbsoluteFill><Base section="GRAVITY DOES NOT ACT INSTANTLY" n="04"/><Title>Gravity's changes travel too.</Title><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}><Sun x={220} y={900} r={90}/><Earth x={860} y={900} r={78}/><circle cx="220" cy="900" r={radius} fill="none" stroke={C.cyan} strokeWidth="6" opacity=".8"/><path d="M340 900 H750" stroke={C.gold} strokeWidth="4" strokeDasharray="10 15" opacity=".65"/><rect x="105" y="1190" width="870" height="200" rx="18" fill={C.panel} stroke={C.cyan} strokeWidth="3"/><text x="540" y="1270" textAnchor="middle" fill={C.muted} fontSize="24" fontWeight="900" letterSpacing="2">CHANGE IN GRAVITATIONAL FIELD</text><text x="540" y="1340" textAnchor="middle" fill={C.white} fontSize="39" fontWeight="900">PROPAGATES AT c</text><text x="540" y="1455" textAnchor="middle" fill={C.gold} fontSize="26" fontWeight="900">c = SPEED OF LIGHT</text></svg><Caption>Changes in the Sun's gravitational field also travel at the speed of light. Earth keeps orbiting until that change arrives.</Caption></AbsoluteFill>};

const Scene5:React.FC=()=>{const f=useCurrentFrame();const dark=interpolate(f,[0,40,100,240],[0,.2,.9,1],clamp);return <AbsoluteFill><Base section="THE NEWS REACHES EARTH" n="05"/><Title>Then, the daylight disappears.</Title><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}><Earth x={540} y={890} r={220} night={dark>.45}/><circle cx="540" cy="890" r="242" fill="none" stroke={C.cyan} strokeWidth="5" opacity={1-dark}/><path d="M540 620 A270 270 0 0 1 540 1160" stroke={C.gold} strokeWidth="7" fill="none" opacity={1-dark}/><rect x="140" y="1240" width="800" height="130" rx="16" fill={C.panel} stroke={C.cyan} strokeWidth="2" opacity={dark}/><text x="540" y="1320" textAnchor="middle" fill={C.white} fontSize="30" fontWeight="900" opacity={dark}>THE CHANGE HAS ARRIVED</text></svg><Caption>Then the news arrives: daylight disappears, and the Sun's gravitational influence on Earth changes.</Caption></AbsoluteFill>};

const Scene6:React.FC=()=>{const f=useCurrentFrame();const x=interpolate(f,[0,420],[360,760],clamp);const y=interpolate(f,[0,420],[1050,610],clamp);return <AbsoluteFill><Base section="EARTH KEEPS ITS MOMENTUM" n="06"/><Title>Earth does not stop.</Title><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}><path d="M270 1050 Q540 610 850 880" fill="none" stroke={C.red} strokeWidth="5" strokeDasharray="12 16" opacity=".65"/><path d="M300 1190 L850 520" fill="none" stroke={C.cyan} strokeWidth="7" strokeDasharray="14 18"/><path d="M785 535 L850 520 L835 590" fill="none" stroke={C.cyan} strokeWidth="9" strokeLinecap="round"/><g transform={`translate(${x} ${y})`}><Earth x={0} y={0} r={78} night/></g><text x="190" y="1260" fill={C.red} fontSize="23" fontWeight="900">OLD ORBIT</text><text x="675" y="460" fill={C.cyan} fontSize="23" fontWeight="900">STRAIGHT LINE</text><rect x="145" y="1320" width="790" height="180" rx="18" fill={C.panel} stroke={C.cyan} strokeWidth="3"/><text x="540" y="1390" textAnchor="middle" fill={C.muted} fontSize="23" fontWeight="900">EARTH'S ORBITAL SPEED</text><text x="540" y="1470" textAnchor="middle" fill={C.white} fontSize="72" fontWeight="900">≈ 30 km/s</text></svg><Caption>Earth does not stop or fall toward the Sun. It keeps moving in a straight line, in its original direction.</Caption></AbsoluteFill>};

const Scene7:React.FC=()=>{const f=useCurrentFrame();const a=interpolate(f,[0,25],[0,1],clamp);return <AbsoluteFill><Base section="THE SPEED LIMIT OF THE UNIVERSE" n="07"/><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}><circle cx="540" cy="760" r={210+Math.sin(f/8)*7} fill="none" stroke={C.cyan} strokeWidth="4" opacity=".25"/><path d="M150 760 H930" stroke={C.gold} strokeWidth="5" strokeDasharray="12 18" strokeDashoffset={-f*4}/><text x="540" y="1120" textAnchor="middle" fill={C.white} fontSize="58" fontWeight="900" opacity={a}>NOT EVEN GRAVITY</text><text x="540" y="1200" textAnchor="middle" fill={C.cyan} fontSize="68" fontWeight="900" opacity={a}>OUTRUNS LIGHT.</text><text x="540" y="1300" textAnchor="middle" fill={C.muted} fontSize="23" fontWeight="900" letterSpacing="4" opacity={a}>HISTORYFORGE / SCIENCE</text></svg></AbsoluteFill>};

export const SunVanished2D:React.FC=()=>(
  <AbsoluteFill style={{background:C.bg}}>
    <Audio src={staticFile('audio/sun-vanished-vo.mp3')} volume={1}/>
    <Audio src={staticFile('audio/sun-vanished-bed.wav')} volume={0.18}/>
    <Sequence from={0} durationInFrames={90}><Scene1/></Sequence>
    <Sequence from={90} durationInFrames={240}><Scene2/></Sequence>
    <Sequence from={330} durationInFrames={330}><Scene3/></Sequence>
    <Sequence from={660} durationInFrames={330}><Scene4/></Sequence>
    <Sequence from={990} durationInFrames={240}><Scene5/></Sequence>
    <Sequence from={1230} durationInFrames={420}><Scene6/></Sequence>
    <Sequence from={1650} durationInFrames={150}><Scene7/></Sequence>
  </AbsoluteFill>
);
