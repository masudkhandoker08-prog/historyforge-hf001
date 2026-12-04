import React from 'react';
import {
  AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame,
} from 'remotion';

type Scene = {id:string; start:number; duration:number; voiceDuration:number; title:string; caption:string};
const scenes:Scene[]=[
 {id:'01',start:0,duration:180,voiceDuration:120,title:'WHERE DOES THE LIGHT GO?',caption:'When you turn off a light… where does all that light actually go?'},
 {id:'02',start:180,duration:240,voiceDuration:210,title:'LIGHT IS MADE OF PHOTONS',caption:'A light bulb produces countless photons — tiny packets of electromagnetic energy — traveling at the speed of light.'},
 {id:'03',start:420,duration:240,voiceDuration:240,title:'THE BULB STOPS MAKING NEW PHOTONS',caption:"The moment you flip the switch, the bulb stops producing new photons. But the photons already released don't suddenly stop."},
 {id:'04',start:660,duration:300,voiceDuration:240,title:'REFLECTED • TRANSMITTED • ABSORBED',caption:'They keep traveling, bouncing off surfaces, passing through transparent materials, or getting absorbed by objects around the room.'},
 {id:'05',start:960,duration:300,voiceDuration:210,title:'ENERGY TRANSFERS TO MATTER',caption:'When a photon is absorbed, its energy transfers to the material. Much of that energy eventually becomes heat.'},
 {id:'06',start:1260,duration:240,voiceDuration:210,title:'ENERGY CHANGES FORM',caption:"So the light hasn't simply vanished. Its energy has been transferred, transformed, or carried somewhere else."},
 {id:'07',start:1500,duration:180,voiceDuration:180,title:'LIGHT DOES NOT SIMPLY VANISH',caption:"The next time you switch off a lamp, remember: darkness has a story you can't see."},
];
const cyan='#67e8f9', blue='#8ab4ff', amber='#fbbf24', white='#f8fafc', navy='#06111d';
const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const particles=Array.from({length:110},(_,i)=>({x:(i*137)%1080,y:(i*293)%1920,r:i%11===0?6:2.5,speed:0.35+(i%5)*0.18,phase:i*1.73}));

const FullFrameField:React.FC<{frame:number;warm?:boolean}> = ({frame,warm=false}) => (
 <svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
  <defs>
   <radialGradient id="hfVignette"><stop offset="0%" stopColor="#17354a" stopOpacity=".42"/><stop offset="100%" stopColor="#02070d" stopOpacity=".98"/></radialGradient>
   <filter id="hfGlow"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <linearGradient id="hfTrail"><stop stopColor={cyan} stopOpacity="0"/><stop offset="50%" stopColor={cyan} stopOpacity=".9"/><stop offset="100%" stopColor={amber} stopOpacity="0"/></linearGradient>
  </defs>
  <rect width="1080" height="1920" fill="url(#hfVignette)"/>
  {particles.map((p,i)=>{const x=(p.x+frame*p.speed*2.4)%1160-40;const y=(p.y+Math.sin(frame/26+p.phase)*65+1920)%1920;return <g key={i}><circle cx={x} cy={y} r={p.r*3} fill={i%5===0?amber:cyan} opacity=".10" filter="url(#hfGlow)"/><circle cx={x} cy={y} r={p.r} fill={i%5===0?amber:(warm?amber:cyan)} opacity={.32+(i%4)*.13}/></g>})}
  {Array.from({length:13},(_,i)=>{const y=120+i*145+Math.sin(frame/34+i)*32;return <path key={i} d={`M-100 ${y} C180 ${y-150},650 ${y+140},1180 ${y-65}`} fill="none" stroke={i%4===0?amber:cyan} strokeOpacity=".22" strokeWidth={i%3===0?4:2} strokeDasharray="18 25" strokeDashoffset={-frame*(i+1)*.8}/>})}
  <path d={`M-80 1460 C250 ${1280+Math.sin(frame/35)*60},730 ${1640+Math.cos(frame/31)*70},1160 1390`} fill="none" stroke="url(#hfTrail)" strokeWidth="8" opacity=".65"/>
 </svg>
);

const RoomEnvironment:React.FC<{frame:number;lampOn:boolean}> = ({frame,lampOn}) => {
 const pulse=lampOn?0.78+Math.sin(frame/9)*.05:0.04;
 return <svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
  <defs><radialGradient id="lampAura"><stop stopColor="#ffe3a1" stopOpacity={pulse}/><stop offset="100%" stopColor="#fbbf24" stopOpacity="0"/></radialGradient><linearGradient id="wall" x2="0" y2="1"><stop stopColor="#142b3b"/><stop offset="1" stopColor="#030a12"/></linearGradient></defs>
  <rect width="1080" height="1920" fill="url(#wall)"/>
  <path d="M0 0 L540 240 L1080 0 V1480 L540 1280 L0 1480Z" fill="#0b1b29" stroke="#355166" strokeOpacity=".7" strokeWidth="5"/>
  <path d="M0 1480 L540 1280 L1080 1480 V1920 H0Z" fill="#08131e" stroke="#355166" strokeOpacity=".65" strokeWidth="5"/>
  <path d="M0 0 L540 240 L540 1280 L0 1480Z" fill="none" stroke="#416078" strokeOpacity=".48" strokeWidth="4"/>
  <path d="M1080 0 L540 240 L540 1280 L1080 1480Z" fill="none" stroke="#416078" strokeOpacity=".48" strokeWidth="4"/>
  <rect x="745" y="470" width="220" height="410" rx="8" fill="#07111b" stroke="#7ca1b8" strokeWidth="9"/>
  <path d="M855 470 V880 M745 675 H965" stroke="#7ca1b8" strokeWidth="6"/>
  <rect x="95" y="1080" width="360" height="260" rx="18" fill="#101f2c" stroke="#3e5a70" strokeWidth="7"/>
  <path d="M70 1080 H480 L430 1010 H120Z" fill="#20384a" stroke="#58758b" strokeWidth="6"/>
  <path d="M140 1340 V1550 M410 1340 V1550" stroke="#3e5a70" strokeWidth="18"/>
  <ellipse cx="540" cy="250" rx="540" ry="500" fill="url(#lampAura)"/>
  <path d="M500 0 V145 M580 0 V145" stroke="#8fa9ba" strokeWidth="9"/>
  <path d="M455 170 Q540 105 625 170 L595 250 Q540 290 485 250Z" fill={lampOn?'#ffe7b3':'#263746'} stroke="#c6d4df" strokeWidth="8"/>
  <ellipse cx="540" cy="255" rx="80" ry="26" fill={lampOn?'#fff2c9':'#182634'} opacity=".9"/>
  <path d="M0 1600 L540 1330 L1080 1600" fill="none" stroke="#37546b" strokeWidth="4"/>
  <path d="M180 0 L540 240 L900 0" fill="none" stroke="#46657a" strokeOpacity=".25" strokeWidth="3"/>
 </svg>;
};

const PhotonPaths:React.FC<{frame:number;mode:'room'|'wave'|'switch'|'interactions'|'thermal'|'outro'}> = ({frame,mode}) => (
 <svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
  <defs><filter id="pathGlow"><feGaussianBlur stdDeviation="11" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  {Array.from({length:26},(_,i)=>{const start=(i*83)%920;const y=350+(i*197)%1220;const travel=(frame*(2.2+(i%4)*.5)+i*67)%1120;const x=mode==='outro'?Math.min(1100,150+travel):start+travel-80;return <g key={i} opacity={mode==='switch'&&frame>65?.8:1}><path d={`M${x-125} ${y-70} Q${x-55} ${y-15} ${x} ${y}`} fill="none" stroke={i%6===0?amber:cyan} strokeWidth={i%5===0?5:2.5} opacity=".5"/><circle cx={x} cy={y} r={i%6===0?8:4.5} fill={i%6===0?amber:white} filter="url(#pathGlow)"/></g>})}
  {mode==='wave'&&Array.from({length:7},(_,i)=><ellipse key={i} cx={540} cy={900} rx={120+i*125+(frame*4)%70} ry={180+i*155+(frame*5)%90} fill="none" stroke={i%2?cyan:blue} strokeWidth="4" strokeOpacity={.48-i*.045}/>)}
  {mode==='interactions'&&<g fill="none" strokeWidth="8"><path d="M70 520 L450 770 L230 1040" stroke={cyan}/><path d="M430 400 L620 950 L650 1350" stroke={blue}/><path d="M860 450 L720 800 L900 1100" stroke={amber}/><path d="M230 1040 L200 990 M230 1040 L280 1020" stroke={cyan}/></g>}
  {mode==='thermal'&&Array.from({length:12},(_,i)=>{const y=420+i*95;return <path key={i} d={`M80 ${y} Q260 ${y-55-Math.sin(frame/9+i)*20} 440 ${y} T800 ${y}`} fill="none" stroke={amber} strokeWidth="5" strokeOpacity=".6" strokeDasharray="18 16" strokeDashoffset={-frame*2}/>})}
 </svg>
);

const SceneVisual:React.FC<{sceneId:string}> = ({sceneId}) => {
 const frame=useCurrentFrame();
 if(sceneId==='01') return <AbsoluteFill><RoomEnvironment frame={frame} lampOn/><PhotonPaths frame={frame} mode="room"/></AbsoluteFill>;
 if(sceneId==='02') return <AbsoluteFill><FullFrameField frame={frame}/><PhotonPaths frame={frame} mode="wave"/></AbsoluteFill>;
 if(sceneId==='03') return <AbsoluteFill><RoomEnvironment frame={frame} lampOn={frame<34}/><PhotonPaths frame={frame} mode="switch"/><div style={{position:'absolute',top:900,left:70,width:160,height:270,border:'5px solid #8ab4ff',borderRadius:28,background:'#091522',transform:`rotate(${frame<35?0:8}deg)`,boxShadow:'0 0 40px rgba(103,232,249,.25)'}}><div style={{position:'absolute',left:58,top:75,width:45,height:100,borderRadius:24,background:frame<35?amber:cyan,opacity:.8}}/></div></AbsoluteFill>;
 if(sceneId==='04') return <AbsoluteFill><FullFrameField frame={frame}/><PhotonPaths frame={frame} mode="interactions"/></AbsoluteFill>;
 if(sceneId==='05') return <AbsoluteFill><FullFrameField frame={frame} warm/><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
  <defs><filter id="absorbGlow"><feGaussianBlur stdDeviation="16" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="heatGlow"><stop stopColor="#fbbf24" stopOpacity=".42"/><stop offset="100%" stopColor="#fbbf24" stopOpacity="0"/></radialGradient></defs>
  <ellipse cx="610" cy="930" rx="480" ry="570" fill="url(#heatGlow)" opacity=".8"/>
  <rect x="300" y="520" width="600" height="850" rx="30" fill="#10283a" fillOpacity=".78" stroke="#7dd3fc" strokeOpacity=".7" strokeWidth="7"/>
  {Array.from({length:7},(_,r)=>Array.from({length:5},(_,c)=>{const x=365+c*118+Math.sin(frame/5+r+c)*((r+c)%2?5:2);const y=590+r*125+Math.cos(frame/6+r+c)*((r+c)%2?7:3);return <g key={r+'-'+c}><circle cx={x} cy={y} r="29" fill="#fbbf24" fillOpacity=".18" stroke="#fcd34d" strokeWidth="4"/><circle cx={x} cy={y} r="10" fill="#fde68a" filter="url(#absorbGlow)"/></g>}))}
  {Array.from({length:6},(_,r)=>Array.from({length:4},(_,c)=>{const x=365+c*118;const y=590+r*125;return <path key={r+'b'+c} d={`M${x} ${y} L${x+118} ${y}`} stroke="#93c5fd" strokeOpacity=".38" strokeWidth="5"/>}))}
  {Array.from({length:5},(_,r)=>Array.from({length:5},(_,c)=>{const x=365+c*118;const y=590+r*125;return <path key={r+'v'+c} d={`M${x} ${y} L${x} ${y+125}`} stroke="#93c5fd" strokeOpacity=".38" strokeWidth="5"/>}))}
  {Array.from({length:4},(_,i)=>{const y=690+i*155;const x=90+((frame*7+i*190)%205);return <g key={i}><path d={`M80 ${y} L${x+135} ${y}`} stroke={cyan} strokeWidth="6" strokeOpacity=".8"/><circle cx={x+135} cy={y} r="13" fill="#e0f2fe" filter="url(#absorbGlow)"/><path d={`M${x+150} ${y-20} l25 20 -25 20`} fill="none" stroke={cyan} strokeWidth="5"/></g>})}
  <circle cx="365" cy={840+Math.sin(frame/4)*10} r="46" fill="#f59e0b" fillOpacity=".25" filter="url(#absorbGlow)"/>
  {Array.from({length:5},(_,i)=><path key={i} d={`M${900+i*13} ${700+i*105} q${45+Math.sin(frame/7+i)*10} -35 70 0 t70 0`} fill="none" stroke={amber} strokeWidth="5" strokeOpacity=".7"/>)}
  <text x="540" y="1480" fill="#67e8f9" fontSize="34" fontWeight="800" textAnchor="middle" letterSpacing="4">PHOTON ABSORBED</text>
  <text x="540" y="1540" fill="#fcd34d" fontSize="29" fontWeight="700" textAnchor="middle" letterSpacing="3">ATOMS VIBRATE • ENERGY SPREADS</text>
 </svg></AbsoluteFill>;
 if(sceneId==='06') return <AbsoluteFill><RoomEnvironment frame={frame} lampOn={false}/><PhotonPaths frame={frame} mode="thermal"/><FullFrameField frame={frame} warm/></AbsoluteFill>;
 return <AbsoluteFill><FullFrameField frame={frame}/><PhotonPaths frame={frame} mode="outro"/></AbsoluteFill>;
};

const Caption:React.FC<{text:string;frame:number;duration:number}> = ({text,frame,duration}) => {
 const words=text.split(/\s+/); const active=Math.min(words.length-1,Math.floor(frame/duration*words.length));
 return <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'5px 8px',maxWidth:940,padding:'16px 18px',borderRadius:16,background:'rgba(1,7,13,.82)',border:'1px solid rgba(103,232,249,.28)',fontFamily:'Arial,Helvetica,sans-serif',lineHeight:1.3,textAlign:'center',wordSpacing:'normal'}}>
  {words.map((w,i)=><span key={i} style={{fontSize:29,fontWeight:i===active?900:650,color:i===active?navy:white,background:i===active?cyan:'transparent',opacity:i<=active?1:.5,padding:'3px 5px',borderRadius:5}}>{w}</span>)}
 </div>;
};

const SceneLayer:React.FC<{scene:Scene}> = ({scene}) => {
 const frame=useCurrentFrame();
 const cap=interpolate(frame,[0,8,scene.voiceDuration-8,scene.voiceDuration],[0,1,1,0],clamp);
 const isInsert=scene.id==='02';
 const insertStart=84, insertDuration=108;
 return <AbsoluteFill style={{background:navy}}>
  <SceneVisual sceneId={scene.id}/>
  {isInsert&&<Sequence from={insertStart} durationInFrames={insertDuration}>
   <AbsoluteFill style={{overflow:'hidden',border:'3px solid rgba(103,232,249,.35)',boxShadow:'0 0 70px rgba(103,232,249,.22)'}}>
    <OffthreadVideo src={staticFile(`videos/Scene_${scene.id}.mp4`)} muted startFrom={0} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
   </AbsoluteFill>
  </Sequence>}
  <AbsoluteFill style={{justifyContent:'flex-end',padding:64,paddingBottom:145,background:'linear-gradient(180deg,rgba(0,0,0,.18),transparent 35%,rgba(0,0,0,.72))'}}>
   <div style={{fontFamily:'Arial,sans-serif',fontSize:36,fontWeight:900,lineHeight:1.15,color:white,textShadow:'0 3px 18px #000',maxWidth:940}}>{scene.title}</div>
   <div style={{width:150,height:5,background:cyan,boxShadow:`0 0 18px ${cyan}`,marginTop:16,marginBottom:22}}/>
   <div style={{opacity:cap}}><Caption text={scene.caption} frame={frame} duration={scene.voiceDuration}/></div>
  </AbsoluteFill>
  <Audio src={staticFile(`audio/VO_${scene.id}.mp3`)}/>
 </AbsoluteFill>;
};

export const HistoryForgeFullScreen:React.FC = () => <AbsoluteFill style={{background:navy}}>
 <Audio src={staticFile('audio/ambient_music.wav')} volume={0.18}/>
 {scenes.map(scene=><Sequence key={scene.id} from={scene.start} durationInFrames={scene.duration}><SceneLayer scene={scene}/></Sequence>)}
</AbsoluteFill>;
