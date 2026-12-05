import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

const W=1080, H=1920;
const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const stars=Array.from({length:230},(_,i)=>({
  x:(i*173.31+29)%W,y:(i*293.17+71)%H,r:.45+(i%6)*.2,
  phase:i*.81,speed:.16+(i%5)*.055
}));
const arcs=Array.from({length:28},(_,i)=>({
  y:220+i*54, bend:Math.sin(i*1.7)*95, opacity:.12+(i%5)*.045
}));

export const BlackHoleScene02:React.FC=()=>{
  const f=useCurrentFrame();
  const t=f/299;
  const approach=interpolate(f,[0,299],[.72,1.18],clamp);
  const diskSpin=f*.42;
  const pulse=.76+Math.sin(f/19)*.1;
  const lens=interpolate(f,[0,120,299],[.25,.85,1],clamp);
  const flare=interpolate(f,[0,90,210,299],[.25,.9,.55,1],clamp);
  return <AbsoluteFill style={{background:'#01030a',overflow:'hidden'}}>
    <AbsoluteFill style={{background:'radial-gradient(ellipse at 51% 47%,#18334b 0%,#091725 28%,#020812 65%,#01030a 100%)'}}/>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',inset:0}}>
      <defs>
        <radialGradient id="spaceGlow"><stop offset="0%" stopColor="#4c9fbe" stopOpacity=".26"/><stop offset="55%" stopColor="#16334e" stopOpacity=".15"/><stop offset="100%" stopColor="#020812" stopOpacity="0"/></radialGradient>
        <linearGradient id="accretion" x1="0" y1="0" x2="1" y2=".1"><stop offset="0%" stopColor="#e56b37" stopOpacity=".12"/><stop offset="20%" stopColor="#ffb36a"/><stop offset="39%" stopColor="#fff0d5"/><stop offset="55%" stopColor="#f8ffff"/><stop offset="75%" stopColor="#8ce5ff"/><stop offset="100%" stopColor="#1686bd" stopOpacity=".08"/></linearGradient>
        <radialGradient id="horizon"><stop offset="0%" stopColor="#000"/><stop offset="82%" stopColor="#000"/><stop offset="92%" stopColor="#02050b"/><stop offset="100%" stopColor="#02050b" stopOpacity="0"/></radialGradient>
        <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="16" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="blur"><feGaussianBlur stdDeviation="8"/></filter>
        <filter id="distort" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".006 .012" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="26"/></filter>
        <clipPath id="diskClip"><ellipse cx="540" cy="930" rx="550" ry="205"/></clipPath>
        <clipPath id="frontDisk"><rect x="0" y="930" width="1080" height="300"/></clipPath>
      </defs>
      <ellipse cx="540" cy="930" rx="680" ry="850" fill="url(#spaceGlow)"/>
      {stars.map((s,i)=>{
        const dx=(f*s.speed*(i%2?1:-1))%42;
        const dy=(f*s.speed*.22)%22;
        const tw=.25+(.5*(Math.sin(f/12+s.phase)+1))*.55;
        return <g key={i} opacity={tw}>
          <circle cx={s.x+dx} cy={s.y+dy} r={s.r*3.8} fill="#85dfff" opacity=".12" filter="url(#blur)"/>
          <circle cx={s.x+dx} cy={s.y+dy} r={s.r} fill={i%17===0?'#ffd8ad':'#d9f4ff'}/>
        </g>;
      })}
      {/* Light rays visibly bend around the gravity well */}
      <g transform="translate(540 930)" fill="none" filter="url(#distort)" opacity={lens}>
        {arcs.map((a,i)=><path key={i} d={`M-650 ${-a.y} C-380 ${-a.y-a.bend} -250 ${-a.y-260} -70 ${-a.y-245} C90 ${-a.y-230} 250 ${-a.y-a.bend} 650 ${-a.y}`} stroke={i%3===0?'#c7f2ff':'#64c8ed'} strokeWidth={i%4===0?3:1.3} opacity={a.opacity}/>)}
        <path d="M-540 -370 C-260 -680 260 -680 540 -370" stroke="#d9f7ff" strokeWidth="7" opacity=".23" filter="url(#blur)"/>
        <path d="M-540 370 C-260 680 260 680 540 370" stroke="#72d9fa" strokeWidth="6" opacity=".17" filter="url(#blur)"/>
      </g>
      {/* Slow forward camera move into the gravitational lens */}
      <g transform={`translate(540 930) scale(${approach}) translate(-540 -930)`}>
        {/* distant side of the luminous accretion disk */}
        <ellipse cx="540" cy="930" rx="510" ry="178" fill="none" stroke="#ff9c5c" strokeWidth="105" opacity=".14" filter="url(#glow)"/>
        <ellipse cx="540" cy="930" rx="490" ry="166" fill="none" stroke="url(#accretion)" strokeWidth="48" opacity={.72*flare} filter="url(#blur)"/>
        <g transform={`rotate(${diskSpin} 540 930)`}>
          <ellipse cx="540" cy="930" rx="482" ry="158" fill="none" stroke="url(#accretion)" strokeWidth="25" strokeDasharray="680 100 280 130" strokeLinecap="round" filter="url(#distort)"/>
          <ellipse cx="540" cy="930" rx="448" ry="145" fill="none" stroke="#fff1d9" strokeWidth="5" strokeDasharray="360 120 250 170" opacity=".82"/>
          <ellipse cx="540" cy="930" rx="520" ry="190" fill="none" stroke="#73ddff" strokeWidth="4" strokeDasharray="240 160 300 210" opacity=".58"/>
        </g>
        <g clipPath="url(#diskClip)" opacity=".66">
          {Array.from({length:22},(_,i)=>{
            const y=790+i*13, wave=Math.sin(f/14+i*1.3)*17;
            return <path key={i} d={`M-40 ${y} Q260 ${y-32+wave} 540 ${y+wave} T1120 ${y-12}`} fill="none" stroke={i%3===0?'#fff0d5':'#67d8ff'} strokeWidth={i%3===0?3:1.6} opacity={.18+(i%5)*.08} filter="url(#blur)"/>;
          })}
        </g>
        {/* photon ring and black event horizon */}
        <circle cx="540" cy="930" r="285" fill="none" stroke="#76dfff" strokeWidth="32" opacity=".16" filter="url(#glow)"/>
        <circle cx="540" cy="930" r="247" fill="none" stroke="#e7fbff" strokeWidth="7" opacity={.72*pulse} filter="url(#glow)"/>
        <circle cx="540" cy="930" r="226" fill="url(#horizon)"/>
        <circle cx="540" cy="930" r="210" fill="#000"/>
        <ellipse cx="540" cy="930" rx="300" ry="62" fill="none" stroke="#d9f7ff" strokeWidth="3" opacity=".32" filter="url(#glow)"/>
        {/* foreground disk wraps across the lower edge of the black hole */}
        <g clipPath="url(#frontDisk)">
          <ellipse cx="540" cy="930" rx="510" ry="178" fill="none" stroke="#ff9b59" strokeWidth="78" opacity=".27" filter="url(#glow)"/>
          <ellipse cx="540" cy="930" rx="490" ry="166" fill="none" stroke="url(#accretion)" strokeWidth="34" opacity=".92" filter="url(#distort)"/>
          <ellipse cx="540" cy="930" rx="448" ry="145" fill="none" stroke="#fff0d8" strokeWidth="6" opacity=".85"/>
        </g>
      </g>
      {/* Subtle lensing flare and streaks emphasize forward motion */}
      <g opacity={flare*.5}>
        <path d="M540 90 L540 520" stroke="#a8eaff" strokeWidth="2" opacity=".2" filter="url(#glow)"/>
        <path d="M130 930 Q320 840 430 850" fill="none" stroke="#b8efff" strokeWidth="2" opacity=".22" filter="url(#blur)"/>
        <path d="M950 930 Q760 1010 650 1000" fill="none" stroke="#ffbf86" strokeWidth="2" opacity=".2" filter="url(#blur)"/>
      </g>
    </svg>
    <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 48%,transparent 28%,rgba(0,2,8,.18) 67%,rgba(0,1,5,.72) 100%)'}}/>
  </AbsoluteFill>;
};
