import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';

const W=1080,H=1920,FPS=30;
const cuts=[0,180,420,690,990,1350,1710,2100,2701];
const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const beats=[
 {title:'THE EMU WAR',sub:'AUSTRALIA • 1932',tag:'A VERY UNUSUAL WAR'},
 {title:'AFTER THE GREAT WAR',sub:'VETERANS • WESTERN AUSTRALIA',tag:'A NEW LIFE ON THE LAND'},
 {title:'20,000 EMUS',sub:'THE WHEAT FIELDS WERE UNDER ATTACK',tag:'THEY CAME IN THEIR THOUSANDS'},
 {title:'SEND IN THE SOLDIERS',sub:'THREE MEN • TWO LEWIS GUNS',tag:'THE PLAN SOUNDED SIMPLE'},
 {title:'THEY SCATTERED',sub:'FAST • UNPREDICTABLE • EVERYWHERE',tag:'THE AMBUSH FELL APART'},
 {title:'ROUND TWO',sub:'THE BIRDS RAN IN EVERY DIRECTION',tag:'HARDER TO HIT THAN EXPECTED'},
 {title:'THE SOLDIERS LEFT',sub:'AFTER ABOUT A MONTH',tag:'THE CAMPAIGN WAS OVER'},
 {title:'986',sub:'CONFIRMED EMU DEATHS',tag:'OUT OF ABOUT 20,000'},
 {title:'AND LOST.',sub:'THE GREAT EMU WAR • 1932',tag:'AUSTRALIA’S MOST UNUSUAL CAMPAIGN'}
];

const Emu:React.FC<{x:number;y:number;s?:number;rot?:number;opacity?:number}> = ({x,y,s=1,rot=0,opacity=1}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`} opacity={opacity} strokeLinecap="round" strokeLinejoin="round">
 <ellipse cx="0" cy="0" rx="92" ry="53" fill="#4B4035"/>
 <path d="M-45 -25 Q-12 -62 35 -35 Q65 -14 46 24 Q-5 56 -55 25Z" fill="#6A5947"/>
 <path d="M48 -18 Q66 -74 77 -112 Q83 -145 103 -156 Q119 -164 126 -148 Q120 -130 105 -125 L91 -57 Q90 -19 70 9" fill="none" stroke="#59483A" strokeWidth="24"/>
 <path d="M116 -157 Q137 -170 153 -157 L140 -139 L119 -140Z" fill="#7C6955"/>
 <circle cx="138" cy="-157" r="4" fill="#F2C46D"/>
 <path d="M-55 25 L-65 104 L-84 155 M16 34 L32 103 L20 158" fill="none" stroke="#A78A68" strokeWidth="12"/>
 <path d="M-84 155 L-105 163 M20 158 L1 166" stroke="#A78A68" strokeWidth="8"/>
 <path d="M-60 -28 Q-10 -60 42 -27" fill="none" stroke="#98816A" strokeWidth="7" opacity=".7"/>
</g>;

const Wheat:React.FC<{shift:number}> = ({shift}) => <g opacity=".95">
 <path d="M0 1170 Q260 1080 540 1170 T1080 1160 V1920 H0Z" fill="#8C6A3E"/>
 {Array.from({length:15},(_,i)=><path key={i} d={`M${i*85-30} 1920 Q${i*90+80} 1500 ${i*70+shift%90} 1170`} stroke="#D0A65E" strokeWidth="5" fill="none" opacity=".6"/>)}
 {Array.from({length:38},(_,i)=><g key={i} transform={`translate(${(i*137)%1100} ${1250+(i*71)%560}) rotate(${(i%2?1:-1)*18})`}><path d="M0 90 V0 M0 12 l-18 -12 M0 28 l18 -12 M0 44 l-18 -12" stroke="#E0B96C" strokeWidth="5" fill="none"/></g>)}
</g>;

const MapAU:React.FC=()=> <g transform="translate(540 920)">
 <path d="M-180 -160 L-70 -220 L65 -205 L165 -125 L185 -5 L130 100 L80 180 L-25 205 L-140 125 L-200 20Z" fill="#C9A36B" stroke="#F2D9AC" strokeWidth="7"/>
 <path d="M-180 30 Q-80 0 20 28 L135 12" stroke="#8A503B" strokeWidth="9" fill="none" strokeDasharray="14 12"/>
 <circle cx="-82" cy="38" r="19" fill="#F1D18D"/><circle cx="-82" cy="38" r="38" fill="none" stroke="#F1D18D" strokeWidth="5" opacity=".5"/>
 <text x="-82" y="105" fill="#FFF0D6" textAnchor="middle" fontSize="27" fontWeight="800">WA</text>
</g>;

const Gun:React.FC=()=> <g transform="translate(540 1120)" fill="#171A1C" stroke="#B7A58A" strokeWidth="8" strokeLinejoin="round">
 <path d="M-300 -45 H210 L275 -15 V35 H-300Z"/><path d="M-200 -45 V-135 H70 L120 -45Z"/>
 <path d="M-110 35 L-65 180 H-5 L-45 35 M145 35 L180 170 H225 L205 35" />
 <path d="M-300 -70 H-400 V-35 H-300 M210 -30 H390 V5 H210" />
 <circle cx="-170" cy="-90" r="34" fill="#B7A58A"/><circle cx="-170" cy="-90" r="14" fill="#171A1C"/>
 <path d="M-80 -145 H80" strokeWidth="16"/>
</g>;

const Soldier:React.FC<{x:number;y:number;scale?:number}> = ({x,y,scale=1})=><g transform={`translate(${x} ${y}) scale(${scale})`} fill="#343B35" stroke="#B8A27D" strokeWidth="6" strokeLinejoin="round">
 <circle cx="0" cy="-125" r="40" fill="#B48E68"/><path d="M-45 -165 Q0 -205 45 -165 L52 -145 H-52Z" fill="#4D5949"/>
 <path d="M-55 -80 L-72 80 H72 L55 -80Z"/><path d="M-48 -65 L-115 25 M48 -65 L115 15" fill="none" strokeWidth="24"/>
 <path d="M-35 80 L-50 205 M35 80 L50 205" fill="none" strokeWidth="30"/>
 <path d="M-80 205 H-30 M30 205 H80" strokeWidth="22"/>
</g>;

const SceneArt:React.FC<{scene:number;frame:number}> = ({scene,frame})=>{
 const drift=frame*1.6;
 return <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',inset:0}}>
 <defs>
  <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#17212A"/><stop offset=".62" stopColor="#5A5142"/><stop offset="1" stopColor="#A07A4C"/></linearGradient>
  <linearGradient id="ground" x2="0" y2="1"><stop stopColor="#B28A50"/><stop offset="1" stopColor="#332C22"/></linearGradient>
  <radialGradient id="vignette"><stop offset=".45" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".72"/></radialGradient>
 </defs>
 <rect width="1080" height="1920" fill="url(#sky)"/>
 <circle cx="820" cy="350" r="125" fill="#E2B878" opacity=".22"/>
 <path d="M0 940 Q240 800 480 920 T1080 880 V1920 H0Z" fill="url(#ground)"/>
 <Wheat shift={drift}/>
 {scene===0 && <><Emu x={535} y={1050} s={2.15}/><Gun/><path d="M0 1240 H1080" stroke="#D3B17A" strokeWidth="5" opacity=".3"/></>}
 {scene===1 && <><MapAU/><g transform="translate(540 1300)"><path d="M-330 0 L0 -220 L330 0 V270 H-330Z" fill="#44382B" stroke="#D5B47D" strokeWidth="9"/><path d="M-90 270 V65 H90 V270" fill="#1B211F"/><path d="M-270 30 H270" stroke="#D5B47D" strokeWidth="8"/></g><Soldier x={230} y={1290} scale={1.1}/></>}
 {scene===2 && <>{Array.from({length:12},(_,i)=><Emu key={i} x={90+(i*173)%900} y={1060+(i%4)*125} s={.48+(i%3)*.12} rot={(i%2?1:-1)*8}/>)}<MapAU/></>}
 {scene===3 && <><Soldier x={260} y={1260} scale={1.25}/><Soldier x={810} y={1260} scale={1.15}/><Gun/><path d="M130 800 H950" stroke="#D7B77F" strokeWidth="3" opacity=".35"/></>}
 {scene===4 && <>{Array.from({length:10},(_,i)=><Emu key={i} x={70+i*110+(frame*7)%100} y={1070+(i%3)*145} s={.55+(i%2)*.1} rot={(i%2?1:-1)*22}/>)}<path d="M140 950 L360 840 M500 960 L720 830 M760 1020 L970 890" stroke="#EACB93" strokeWidth="7" strokeDasharray="18 18" fill="none"/></>}
 {scene===5 && <>{Array.from({length:14},(_,i)=><Emu key={i} x={(i*211+frame*5)%1180-40} y={1040+(i%5)*125} s={.42+(i%3)*.12} rot={(i%2?1:-1)*35}/>)}<path d="M0 1000 L1080 800" stroke="#D4B37A" strokeWidth="4" opacity=".3"/></>}
 {scene===6 && <><Soldier x={350} y={1290} scale={1.1}/><Soldier x={540} y={1300} scale={1.05}/><Soldier x={730} y={1290} scale={1.1}/><path d="M0 1120 Q540 1040 1080 1120" stroke="#E5C38B" strokeWidth="5" fill="none" opacity=".5"/></>}
 {scene===7 && <><Emu x={540} y={1110} s={1.15} opacity={.45}/><circle cx="540" cy="1030" r="340" fill="none" stroke="#D9B779" strokeWidth="3" opacity=".4"/><circle cx="540" cy="1030" r="270" fill="none" stroke="#D9B779" strokeWidth="3" opacity=".25"/></>}
 {scene===8 && <><Emu x={540} y={1130} s={1.45}/><Gun/></>}
 <rect width="1080" height="1920" fill="url(#vignette)"/>
 <path d={`M0 ${1600+Math.sin(frame/23)*24} Q540 ${1510+Math.sin(frame/23)*24} 1080 ${1600+Math.sin(frame/23)*24}`} stroke="#D6B47C" strokeWidth="2" opacity=".22" fill="none"/>
 </svg>;
};

export const EmuWar:React.FC=()=>{
 const frame=useCurrentFrame();
 let scene=0;
 for(let i=0;i<cuts.length-1;i++) if(frame>=cuts[i]) scene=i;
 const local=frame-cuts[scene],dur=cuts[scene+1]-cuts[scene];
 const fade=interpolate(local,[0,16,dur-16,dur],[0,1,1,0],clamp);
 const zoom=interpolate(local,[0,dur],[1.06,1.0],clamp);
 const beat=beats[scene];
 const hero=scene===0||scene===7||scene===8;
 return <AbsoluteFill style={{backgroundColor:'#111820'}}>
  <Audio src={staticFile('audio/emu-war-voiceover.wav')} volume={1}/>
  <AbsoluteFill style={{opacity:fade,transform:`scale(${zoom})`}}>
   <SceneArt scene={scene} frame={frame}/>
   <div style={{position:'absolute',top:scene===0?250:250,left:65,right:65,textAlign:'center',fontFamily:'Arial,sans-serif'}}>
    <div style={{color:'#E8C990',fontSize:25,fontWeight:800,letterSpacing:7,marginBottom:22}}>{beat.tag}</div>
    <div style={{color:'#F7F0E4',fontSize:hero?88:62,fontWeight:900,letterSpacing:hero?2:1,lineHeight:1.05,textTransform:'uppercase'}}>{beat.title}</div>
    <div style={{height:4,width:150,background:'#C99D5D',margin:'28px auto'}}/>
    <div style={{color:'#E9D9BD',fontSize:26,fontWeight:700,letterSpacing:3,lineHeight:1.4}}>{beat.sub}</div>
   </div>
   {scene===7&&<div style={{position:'absolute',top:970,left:0,right:0,textAlign:'center',fontFamily:'Arial,sans-serif',fontSize:30,color:'#F4D8A6',letterSpacing:5,fontWeight:800}}>THE EMUS KEPT COMING</div>}
   {scene===8&&<div style={{position:'absolute',top:1440,left:0,right:0,textAlign:'center',fontFamily:'Arial,sans-serif',fontSize:30,color:'#E9D9BD',letterSpacing:5,fontWeight:700}}>THE EMUS WON.</div>}
  </AbsoluteFill>
  <AbsoluteFill style={{pointerEvents:'none',background:'linear-gradient(180deg,rgba(0,0,0,.3),transparent 30%,transparent 70%,rgba(0,0,0,.35))'}}/>
 </AbsoluteFill>;
};

// Render pipeline trigger: dedicated Emu War composition.
