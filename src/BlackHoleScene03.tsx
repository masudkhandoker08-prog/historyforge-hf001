import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

const W=1080,H=1920;
const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const stars=Array.from({length:190},(_,i)=>({x:(i*197.7+31)%W,y:(i*311.3+83)%H,r:.5+(i%5)*.23,phase:i*.73}));
const rays=Array.from({length:34},(_,i)=>({a:(i/34)*Math.PI*2, len:500+(i%7)*80, bend:(i%5-2)*28}));

export const BlackHoleScene03:React.FC=()=>{
 const f=useCurrentFrame();
 const t=f/299;
 const push=interpolate(f,[0,110,220,299],[.72,.88,1.28,2.45],clamp);
 const horizon=interpolate(f,[0,115,220,299],[180,205,280,560],clamp);
 const fade=interpolate(f,[0,210,260,299],[1,1,.72,.08],clamp);
 const ring=interpolate(f,[0,120,220,299],[.65,1,.9,.25],clamp);
 const spin=f*.55;
 return <AbsoluteFill style={{background:'#010208',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 48%,#102b40 0%,#071321 32%,#01040b 72%,#000 100%)'}}/>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',inset:0}}>
   <defs>
    <radialGradient id="void"><stop offset="0%" stopColor="#000"/><stop offset="82%" stopColor="#000"/><stop offset="94%" stopColor="#02050b"/><stop offset="100%" stopColor="#02050b" stopOpacity="0"/></radialGradient>
    <linearGradient id="hotRing" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ff8b4c"/><stop offset="32%" stopColor="#fff0d0"/><stop offset="58%" stopColor="#c5f5ff"/><stop offset="100%" stopColor="#218ec4"/></linearGradient>
    <linearGradient id="streak" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#72dfff" stopOpacity="0"/><stop offset="55%" stopColor="#dffaff" stopOpacity=".9"/><stop offset="100%" stopColor="#ffbd83" stopOpacity="0"/></linearGradient>
    <filter id="bloom" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="18" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="warp" x="-40%" y="-40%" width="180%" height="180%"><feTurbulence baseFrequency=".008 .014" numOctaves="2" seed="7" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="35"/></filter>
   </defs>
   {stars.map((s,i)=>{
    const pull=interpolate(f,[0,299],[0,1],clamp);
    const dx=(540-s.x)*pull*.82,dy=(960-s.y)*pull*.82;
    const tw=.25+.65*(.5+.5*Math.sin(f/10+s.phase));
    return <g key={i} opacity={tw*fade}>
      <circle cx={s.x-dx} cy={s.y-dy} r={s.r*4} fill="#8bdfff" opacity=".13" filter="url(#soft)"/>
      <circle cx={s.x-dx} cy={s.y-dy} r={s.r} fill={i%13===0?'#ffd2a6':'#d9f5ff'}/>
    </g>;
   })}
   <g transform="translate(540 960)">
    <g transform={`scale(${push}) rotate(${spin*.12})`}>
     {/* warped background light forms a luminous shell around the point of no return */}
     <g fill="none" filter="url(#warp)" opacity={ring}>
      {rays.map((r,i)=><path key={i} d={`M${Math.cos(r.a)*r.len} ${Math.sin(r.a)*r.len} Q${Math.cos(r.a+1.0)*(r.len*.55)+r.bend} ${Math.sin(r.a+1.0)*(r.len*.55)} ${Math.cos(r.a+2.2)*250} ${Math.sin(r.a+2.2)*250}`} stroke={i%3===0?'#c9f5ff':'#65c9ef'} strokeWidth={i%4===0?3:1.2} opacity={.12+(i%5)*.055}/>)}
     </g>
     {/* distant accretion disk: luminous far-side arc and foreground plasma */}
     <ellipse rx="480" ry="180" fill="none" stroke="#ff9b5b" strokeWidth="90" opacity=".17" filter="url(#bloom)"/>
     <ellipse rx="470" ry="168" fill="none" stroke="url(#hotRing)" strokeWidth="35" opacity=".86" filter="url(#soft)"/>
     <g transform={`rotate(${spin})`}>
      <ellipse rx="460" ry="158" fill="none" stroke="url(#hotRing)" strokeWidth="18" strokeDasharray="390 95 220 150" opacity=".92"/>
      <ellipse rx="430" ry="145" fill="none" stroke="#e9fbff" strokeWidth="4" strokeDasharray="280 130 180 210" opacity=".8"/>
      <ellipse rx="510" ry="190" fill="none" stroke="#65d9ff" strokeWidth="5" strokeDasharray="180 170 260 220" opacity=".55"/>
     </g>
     {/* photon ring and event horizon grow as the camera reaches the boundary */}
     <circle r={horizon+48} fill="none" stroke="#73dfff" strokeWidth="38" opacity=".19" filter="url(#bloom)"/>
     <circle r={horizon+15} fill="none" stroke="url(#hotRing)" strokeWidth="9" opacity={ring} filter="url(#bloom)"/>
     <circle r={horizon} fill="url(#void)"/>
     <circle r={horizon*.94} fill="#000"/>
     {/* thin relativistic lensing rim */}
     <ellipse rx={horizon*1.18} ry={horizon*.24} fill="none" stroke="#d9f8ff" strokeWidth="3" opacity=".45" filter="url(#bloom)"/>
    </g>
   </g>
   {/* radial photon streaks rush past the camera during the crossing */}
   <g opacity={interpolate(f,[0,100,220,299],[.12,.35,.8,.2],clamp)} filter="url(#soft)">
    {Array.from({length:22},(_,i)=>{
     const a=i*Math.PI/11, r=340+(i%5)*70, end=760+(i%4)*90;
     return <path key={i} d={`M${540+Math.cos(a)*r} ${960+Math.sin(a)*r} L${540+Math.cos(a)*end} ${960+Math.sin(a)*end}`} stroke="url(#streak)" strokeWidth={i%3===0?5:2} opacity=".6"/>;
    })}
   </g>
   {/* final passage: the view falls into near-total darkness, without a hard surface */}
   <rect width="1080" height="1920" fill="#000" opacity={1-fade}/>
   <rect width="1080" height="1920" fill="none" stroke="#7bdfff" strokeWidth="8" opacity={interpolate(f,[0,200,270,299],[0,.08,.2,0],clamp)} filter="url(#bloom)"/>
  </svg>
  <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 50%,transparent 22%,rgba(0,0,0,.25) 65%,rgba(0,0,0,.8) 100%)'}}/>
 </AbsoluteFill>;
};
