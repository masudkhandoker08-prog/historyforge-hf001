import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const C = {bg:'#101827', warm:'#F3B86B', cream:'#F5E9D5', blue:'#7EC8E8', ink:'#172235', muted:'#9AA9BA', red:'#E98B83'};
const clamp = {extrapolateLeft:'clamp' as const, extrapolateRight:'clamp' as const};
const fade = (f:number,a:number,b:number) => interpolate(f,[a,a+12,b-12,b],[0,1,1,0],clamp);
const line = (x1:number,y1:number,x2:number,y2:number) => ({x1,y1,x2,y2});

const Person: React.FC<{x:number;y:number;scale?:number;shirt:string;hair?:string;pose?:'sit'|'stand'|'sad';phone?:boolean}> = ({x,y,scale=1,shirt,hair='#283247',pose='stand',phone=false}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={C.ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
    {pose==='sit' ? <><path d="M-35 100 L-32 185 L45 185 L48 100" fill={shirt}/><path d="M-25 180 L-55 235 M38 180 L68 235" fill="none"/><path d="M-40 238 h-28 M65 238 h28" fill="none"/></> :
    <><path d="M-32 70 L-42 170 L-25 178 L0 112 L25 178 L43 170 L32 70" fill={shirt}/><path d="M-23 165 L-30 245 M24 165 L34 245" fill="none"/><path d="M-42 248 h28 M22 248 h28" fill="none"/></>}
    <circle cx="0" cy="20" r="42" fill={C.cream}/>
    <path d="M-40 8 Q-38 -38 5 -27 Q38 -29 41 5 Q22 -8 4 -10 Q-15 5 -40 8" fill={hair} stroke="none"/>
    <circle cx="-14" cy="22" r="3.8" fill={C.ink} stroke="none"/><circle cx="14" cy="22" r="3.8" fill={C.ink} stroke="none"/>
    {pose==='sad' ? <path d="M-12 48 Q0 38 12 48" fill="none"/> : <path d="M-10 43 Q0 51 10 43" fill="none"/>}
    {phone && <g transform="translate(48 82) rotate(-12)"><rect x="-10" y="-25" width="23" height="42" rx="4" fill={C.blue}/><circle cx="1" cy="10" r="2" fill={C.ink} stroke="none"/></g>}
  </g>
);

const Room: React.FC<{night?:boolean}> = ({night=true}) => <g>
  <rect width="1080" height="1920" fill={night?C.bg:'#E8D7BD'}/>
  <circle cx="890" cy="260" r="120" fill={night?'#1D2C42':'#F4C77F'} opacity=".8"/>
  <path d="M0 1370 H1080 V1920 H0Z" fill={night?'#17253A':'#C8A987'}/>
  <path d="M80 180 H1000 V1180 H80Z" fill="none" stroke={night?'#35465B':'#B18F6E'} strokeWidth="12"/>
  <path d="M540 180 V1180 M80 680 H1000" stroke={night?'#35465B':'#B18F6E'} strokeWidth="8"/>
  <path d="M0 1370 H1080" stroke={night?'#516176':'#A98767'} strokeWidth="10"/>
</g>;

const Scene: React.FC<{kind:number;f:number}> = ({kind,f}) => {
  const night = kind!==4;
  return <AbsoluteFill>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <Room night={night}/>
      {kind===0 && <>
        <text x="540" y="250" textAnchor="middle" fill={C.cream} fontSize="76" fontWeight="800" letterSpacing="5">THE LAST PHONE CALL</text>
        <text x="540" y="330" textAnchor="middle" fill={C.muted} fontSize="32">A story about the calls we ignore</text>
        <Person x={300} y={1010} scale={1.25} shirt="#D69A61" pose="stand"/>
        <g transform="translate(690 1030)"><rect x="-190" y="-130" width="380" height="270" rx="24" fill="#26374D" stroke="#60748B" strokeWidth="8"/><rect x="-160" y="-100" width="320" height="190" rx="10" fill="#101827"/><path d="M-210 155 H210" stroke="#60748B" strokeWidth="16"/></g>
        <text x="540" y="1580" textAnchor="middle" fill={C.cream} fontSize="42">Some calls are more important than we know.</text>
      </>}
      {kind===1 && <>
        <Person x={260} y={1000} scale={1.05} shirt="#D69A61" pose="stand" phone/>
        <g transform="translate(700 820)"><rect x="-180" y="-110" width="360" height="220" rx="34" fill="#253A53" stroke={C.blue} strokeWidth="6"/><text x="0" y="-25" textAnchor="middle" fill={C.cream} fontSize="34">DAD</text><text x="0" y="45" textAnchor="middle" fill={C.blue} fontSize="28">Incoming call…</text></g>
        <text x="540" y="1550" textAnchor="middle" fill={C.cream} fontSize="48">Every night, he called.</text>
      </>}
      {kind===2 && <>
        <Person x={760} y={1020} scale={1.3} shirt="#587B9B" pose="sit" phone/>
        <g transform="translate(250 780)"><rect x="-170" y="-100" width="340" height="190" rx="25" fill="#26374D"/><text x="0" y="-15" textAnchor="middle" fill={C.cream} fontSize="30">“I'm busy.</text><text x="0" y="35" textAnchor="middle" fill={C.cream} fontSize="30">I'll call later.”</text></g>
        <path d="M530 1260 Q650 1320 770 1260" stroke={C.muted} strokeWidth="6" fill="none" opacity=".5"/>
        <text x="540" y="1570" textAnchor="middle" fill={C.cream} fontSize="46">But Dad was always busy.</text>
      </>}
      {kind===3 && <>
        <Person x={300} y={1010} scale={1.08} shirt="#D69A61" pose="sad"/>
        <g transform="translate(720 780)"><rect x="-120" y="-170" width="240" height="340" rx="35" fill="#26374D" stroke="#526A83" strokeWidth="8"/><path d="M-65 0 H65" stroke={C.red} strokeWidth="10"/><path d="M0 -70 V70" stroke={C.red} strokeWidth="10"/></g>
        <text x="540" y="1550" textAnchor="middle" fill={C.cream} fontSize="48">Then one night… no call came.</text>
      </>}
      {kind===4 && <>
        <Room night={false}/>
        <Person x={760} y={1000} scale={1.25} shirt="#587B9B" pose="sad"/>
        <g transform="translate(320 1300) rotate(-5)"><rect x="-180" y="-120" width="360" height="240" rx="8" fill="#F8EBD5" stroke="#B18F6E" strokeWidth="6"/><path d="M-120 -40 H120 M-120 10 H95 M-120 60 H60" stroke="#A88B70" strokeWidth="6" strokeLinecap="round"/></g>
        <text x="540" y="430" textAnchor="middle" fill="#4C3B2D" fontSize="54" fontWeight="700">A letter was waiting.</text>
      </>}
      {kind===5 && <>
        <Person x={540} y={950} scale={1.3} shirt="#587B9B" pose="sad" phone/>
        <g transform="translate(540 560)"><rect x="-210" y="-110" width="420" height="210" rx="26" fill="#253A53" stroke={C.blue} strokeWidth="6"/><text x="0" y="-30" textAnchor="middle" fill={C.cream} fontSize="34">“I just wanted you</text><text x="0" y="20" textAnchor="middle" fill={C.cream} fontSize="34">to call me first.”</text></g>
        <text x="540" y="1510" textAnchor="middle" fill={C.cream} fontSize="44">He called. And waited.</text>
      </>}
      {kind===6 && <>
        <Person x={540} y={980} scale={1.3} shirt="#587B9B" pose="sad" phone/>
        <g transform="translate(540 560)"><circle r="115" fill="none" stroke={C.blue} strokeWidth="7" opacity=".8"/><circle r="75" fill="none" stroke={C.blue} strokeWidth="5" opacity=".5"/><path d="M-35 -25 Q-65 15 -5 55 Q45 75 60 15 L25 -5 L0 20Z" fill={C.blue}/></g>
        <text x="540" y="1510" textAnchor="middle" fill={C.cream} fontSize="46">Some calls should never be ignored.</text>
        <text x="540" y="1610" textAnchor="middle" fill={C.warm} fontSize="38" fontWeight="700">Call someone you love.</text>
      </>}
    </svg>
    <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(5,10,18,.16),transparent 35%,rgba(5,10,18,.32))',opacity:.8}}/>
  </AbsoluteFill>;
};

export const TheLastPhoneCall: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const segments = [0,180,420,690,930,1200,1500,1800];
  let scene = 0;
  for(let i=0;i<segments.length-1;i++){if(frame>=segments[i]) scene=i;}
  const start=segments[scene], end=segments[scene+1];
  const local=frame-start;
  const opacity=fade(frame,start,end);
  const scale=interpolate(local,[0,end-start],[1.04,1],clamp);
  const captions = [
    'THE LAST PHONE CALL',
    'Every night, he called.',
    '“I’m busy. I’ll call later.”',
    'Then one night… no call came.',
    'A letter was waiting.',
    '“I just wanted you to call me first.”',
    'Some calls should never be ignored.'
  ];
  return <AbsoluteFill style={{background:C.bg,opacity}}>
    <div style={{position:'absolute',inset:0,transform:`scale(${scale})`}}>
      <Scene kind={scene} f={local}/>
    </div>
    <div style={{position:'absolute',top:80,left:60,right:60,textAlign:'center',color:'#F5E9D5',fontFamily:'Arial,sans-serif',fontWeight:800,fontSize:26,letterSpacing:3,opacity:scene===0?0:.0}}>{captions[scene]}</div>
    <div style={{position:'absolute',bottom:70,left:0,right:0,textAlign:'center',color:'#9AA9BA',fontFamily:'Arial,sans-serif',fontSize:20,letterSpacing:4}}>HISTORYFORGE • SHORT FILM</div>
  </AbsoluteFill>;
};
