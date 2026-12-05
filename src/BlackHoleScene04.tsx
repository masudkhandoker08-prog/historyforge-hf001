import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

const clamp = {extrapolateLeft:'clamp' as const, extrapolateRight:'clamp' as const};
const ticks = Array.from({length:12},(_,i)=>i*Math.PI/6);

export const BlackHoleScene04:React.FC=()=>{
 const f=useCurrentFrame();
 const t=f/359;
 const reveal=interpolate(f,[0,45],[0,1],clamp);
 const pulse=.5+.5*Math.sin(f/18);
 const slow=interpolate(f,[20,170,300,359],[1,.35,.08,.04],clamp);
 const orbit=interpolate(f,[0,359],[0,Math.PI*1.35],clamp);
 const fall=interpolate(f,[0,359],[0,1],clamp);
 const word=interpolate(f,[78,115,190,230],[0,1,1,0],clamp);
 const clockAngle=interpolate(f,[0,359],[0,Math.PI*5],clamp);
 const trail=interpolate(f,[0,150,359],[.15,1,.25],clamp);
 return <AbsoluteFill style={{background:'#030812',overflow:'hidden',fontFamily:'Arial, Helvetica, sans-serif'}}>
  <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 43%,#122b43 0%,#081625 34%,#030812 72%,#01040a 100%)'}}/>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',inset:0}}>
   <defs>
    <linearGradient id="timeLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#65d9ff" stopOpacity=".05"/><stop offset=".5" stopColor="#c8f7ff"/><stop offset="1" stopColor="#ffb36c" stopOpacity=".1"/></linearGradient>
    <radialGradient id="well"><stop offset="0" stopColor="#000"/><stop offset=".76" stopColor="#000"/><stop offset=".9" stopColor="#071827"/><stop offset="1" stopColor="#5ed7ff" stopOpacity="0"/></radialGradient>
    <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="12" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="5"/></filter>
   </defs>
   {/* Fine scientific grid */}
   <g opacity=".12" stroke="#75cce9" strokeWidth="1">
    {Array.from({length:17},(_,i)=><path key={'v'+i} d={`M${90+i*56} 170 V1660`}/>)}
    {Array.from({length:25},(_,i)=><path key={'h'+i} d={`M80 ${230+i*58} H1000`}/>)}
   </g>
   {/* Black hole at the center of the spacetime well */}
   <g transform="translate(540 900)">
    <ellipse rx="390" ry="130" fill="none" stroke="#3b9fc9" strokeWidth="2" opacity=".15" transform="rotate(-12)"/>
    <ellipse rx="300" ry="98" fill="none" stroke="#8ce6ff" strokeWidth="3" opacity=".2" transform="rotate(12)"/>
    <circle r="235" fill="url(#well)"/>
    <circle r="190" fill="#000"/>
    <circle r="205" fill="none" stroke="#bcefff" strokeWidth="5" opacity=".8" filter="url(#glow)"/>
    <circle r="222" fill="none" stroke="#4fc8f2" strokeWidth="2" opacity=".35"/>
    <ellipse rx="300" ry="62" fill="none" stroke="#ffb477" strokeWidth="4" opacity=".42" filter="url(#glow)"/>
    {/* Curved spacetime mesh */}
    {Array.from({length:9},(_,i)=>{
      const r=270+i*36;
      return <ellipse key={i} rx={r} ry={r*.33} fill="none" stroke="#5bc9ef" strokeWidth="1.5" opacity={.15-i*.009} transform={`rotate(${-18+i*4})`}/>;
    })}
    {/* Falling observer marker */}
    <g transform={`rotate(${orbit*180/Math.PI}) translate(0 -${310-fall*105})`}>
      <circle r="18" fill="#f4fbff" filter="url(#glow)"/>
      <circle r="7" fill="#55d6ff"/>
      <path d="M0 22 V62 M-15 40 H15 M0 62 L-12 82 M0 62 L12 82" stroke="#d8f6ff" strokeWidth="5" strokeLinecap="round"/>
    </g>
    <path d="M-390 0 Q-300 -175 -120 -230" fill="none" stroke="#7bdfff" strokeWidth="3" strokeDasharray="8 12" opacity={trail}/>
   </g>
   {/* Two clocks: distant observer and falling observer */}
   <g transform="translate(270 420)" opacity={reveal}>
    <circle r="102" fill="#091a29" stroke="#6edbff" strokeWidth="3"/>
    <circle r="88" fill="none" stroke="#6edbff" strokeWidth="1" opacity=".25"/>
    {ticks.map((a,i)=><path key={i} d={`M${Math.sin(a)*78} ${-Math.cos(a)*78} L${Math.sin(a)*88} ${-Math.cos(a)*88}`} stroke="#bfeeff" strokeWidth="4" strokeLinecap="round"/>)}
    <path d={`M0 0 L${Math.sin(clockAngle)*56} ${-Math.cos(clockAngle)*56}`} stroke="#f5fcff" strokeWidth="6" strokeLinecap="round" filter="url(#glow)"/>
    <circle r="8" fill="#f5fcff"/>
    <text x="0" y="145" textAnchor="middle" fill="#a9dff1" fontSize="24" letterSpacing="3">FAR AWAY</text>
   </g>
   <g transform="translate(810 420)" opacity={reveal}>
    <circle r="102" fill="#091a29" stroke="#ffb878" strokeWidth="3"/>
    <circle r="88" fill="none" stroke="#ffb878" strokeWidth="1" opacity=".25"/>
    {ticks.map((a,i)=><path key={i} d={`M${Math.sin(a)*78} ${-Math.cos(a)*78} L${Math.sin(a)*88} ${-Math.cos(a)*88}`} stroke="#ffe0bd" strokeWidth="4" strokeLinecap="round"/>)}
    <path d={`M0 0 L${Math.sin(clockAngle*.92)*56} ${-Math.cos(clockAngle*.92)*56}`} stroke="#fff2e5" strokeWidth="6" strokeLinecap="round" filter="url(#glow)"/>
    <circle r="8" fill="#fff2e5"/>
    <text x="0" y="145" textAnchor="middle" fill="#ffd2a7" fontSize="24" letterSpacing="3">YOUR VIEW</text>
   </g>
   {/* Comparison bars: outside signal fades, local time remains steady */}
   <g transform="translate(130 1260)" opacity={reveal}>
    <text x="0" y="0" fill="#bcefff" fontSize="22" letterSpacing="3">DISTANT SIGNAL</text>
    <rect x="0" y="30" width="820" height="13" rx="6" fill="#173044"/>
    <rect x="0" y="30" width={820*slow} height="13" rx="6" fill="#63d7ff" filter="url(#glow)"/>
    <circle cx={820*slow} cy="36.5" r="10" fill="#e4faff" opacity={.9}/>
    <text x="0" y="125" fill="#ffd0a2" fontSize="22" letterSpacing="3">FALLING OBSERVER</text>
    <rect x="0" y="155" width="820" height="13" rx="6" fill="#173044"/>
    <rect x="0" y="155" width={820*(.72+.05*Math.sin(f/22))} height="13" rx="6" fill="#ffb36f" filter="url(#glow)"/>
   </g>
   {/* Kinetic keyword, restrained and timed to the narration */}
   <g opacity={word} transform={`translate(540 1530) scale(${.82+word*.18})`}>
    <text textAnchor="middle" y="0" fill="#f4fbff" fontSize="78" fontWeight="800" letterSpacing="8" filter="url(#glow)">TIME</text>
    <text textAnchor="middle" y="82" fill="#73dfff" fontSize="66" fontWeight="800" letterSpacing="6">DILATION</text>
    <path d="M-230 115 H230" stroke="url(#timeLine)" strokeWidth="3"/>
   </g>
   {/* Moving light pulses along the warped paths */}
   <circle cx={540+Math.cos(f*.035)*340} cy={900+Math.sin(f*.035)*112} r="7" fill="#d8f8ff" opacity={.8} filter="url(#glow)"/>
   <rect width="1080" height="1920" fill="none" stroke="#72dfff" strokeWidth="3" opacity=".12"/>
  </svg>
  <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 48%,transparent 25%,rgba(0,0,0,.15) 66%,rgba(0,0,0,.65) 100%)'}}/>
 </AbsoluteFill>;
};
