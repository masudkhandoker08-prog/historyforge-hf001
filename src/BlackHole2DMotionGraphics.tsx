import React from 'react';
import {
  AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, Easing,
} from 'remotion';
import {BLACKHOLE_2D_FRAMES} from './blackhole2d-timing';

const W=1080, H=1920, FPS=30;
const C={bg:'#0B0F19',navy:'#111827',cyan:'#00E5FF',yellow:'#FFEA00',white:'#FFFFFF',gray:'#9E9E9E',gold:'#FFB300',blue:'#54B8FF'};
const TOTAL=BLACKHOLE_2D_FRAMES.reduce((a,b)=>a+b,0);
const fade=(f:number,span=18)=>interpolate(f,[0,span],[0,1],{extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
const drift=(f:number,a:number,b:number)=>interpolate(f,[0,180],[a,b],{extrapolateRight:'clamp',easing:Easing.inOut(Easing.sine)});

const Starfield:React.FC=()=>(
 <svg viewBox={`0 0 ${W} ${H}`} style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
  {Array.from({length:86},(_,i)=>{const x=(i*173+61)%W,y=(i*317+103)%H,r=1+(i%3)*.7;return <circle key={i} cx={x} cy={y} r={r} fill={i%7===0?C.cyan:'#8294aa'} opacity={.2+(i%5)*.1}/>;})}
 </svg>
);
const Backdrop:React.FC<{children:React.ReactNode}>=({children})=><AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 42%, #14283b 0%, #0B0F19 47%, #050810 100%)',overflow:'hidden'}}><Starfield/>{children}</AbsoluteFill>;
const Header:React.FC<{kicker:string;title:string;sub?:string;gold?:boolean}> = ({kicker,title,sub,gold=false})=>{
 const f=useCurrentFrame(),op=fade(f,20);
 return <div style={{position:'absolute',top:150,left:62,right:62,textAlign:'center',opacity:op,fontFamily:'Arial,sans-serif'}}>
  <div style={{fontSize:22,fontWeight:800,letterSpacing:7,color:gold?C.gold:C.cyan}}>{kicker}</div>
  <div style={{fontSize:54,fontWeight:900,lineHeight:1.14,color:C.white,marginTop:24,textShadow:'0 0 28px rgba(0,229,255,.18)'}}>{title}</div>
  {sub&&<div style={{fontSize:25,color:'#C4CFDB',marginTop:20,lineHeight:1.4}}>{sub}</div>}
 </div>;
};
const Label:React.FC<{children:React.ReactNode;top?:number;color?:string}> = ({children,top=1470,color=C.gray})=><div style={{position:'absolute',top,left:70,right:70,textAlign:'center',font:'700 22px Arial',letterSpacing:2,color}}>{children}</div>;

const Scene1:React.FC=()=>{const f=useCurrentFrame();const z=interpolate(f,[0,180],[.78,1.16],{extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});const orbit=f*.55;
 return <Backdrop>
  <Header kicker="BLACK HOLE MYSTERIES • EPISODE 01" title="WHAT HAPPENS INSIDE A BLACK HOLE?" sub="A journey toward the edge of known physics"/>
  <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
   {Array.from({length:11},(_,i)=><ellipse key={i} cx="540" cy="1000" rx={145+i*42} ry={48+i*17} fill="none" stroke={i%2?C.cyan:C.blue} strokeWidth="2" opacity={.12+i*.012} transform={`rotate(${-18+i*3} 540 1000)`}/>)}
   <circle cx="540" cy="1000" r={190*z} fill="#010207" stroke={C.cyan} strokeWidth="4" opacity=".98"/>
   <circle cx="540" cy="1000" r={216*z} fill="none" stroke={C.gold} strokeWidth="13" opacity=".72" strokeDasharray="210 34" transform={`rotate(${orbit} 540 1000)`}/>
   <circle cx="540" cy="1000" r={238*z} fill="none" stroke={C.cyan} strokeWidth="4" opacity=".55" strokeDasharray="12 24" transform={`rotate(${-orbit*.7} 540 1000)`}/>
   <path d="M110 1280 Q300 1040 390 1110 T540 1000 T770 830 T1000 680" fill="none" stroke={C.yellow} strokeWidth="5" strokeDasharray="14 16" opacity=".9"/>
   <circle cx={110+f*2.25} cy={1280-f*1.35} r="11" fill={C.yellow} opacity={f<150?1:0}/>
  </svg>
  <Label top={1515} color={C.cyan}>SINGULARITY • EVENT HORIZON • SPACETIME</Label>
 </Backdrop>};

const Scene2:React.FC=()=>{const f=useCurrentFrame();const p=interpolate(f,[0,190],[0,1],{extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
 return <Backdrop>
  <Header kicker="01 / THE POINT OF NO RETURN" title="THE EVENT HORIZON" sub="A boundary beyond which light cannot escape"/>
  <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
   <circle cx="540" cy="1010" r="220" fill="#010207" stroke={C.cyan} strokeWidth="5"/>
   <circle cx="540" cy="1010" r="260" fill="none" stroke={C.gold} strokeWidth="12" opacity=".8"/>
   {Array.from({length:9},(_,i)=><path key={i} d={`M ${70+i*118} 680 Q 540 ${600+i*36} 540 1010`} fill="none" stroke={i%2?C.cyan:C.yellow} strokeWidth="3" opacity=".68" strokeDasharray="10 13" strokeDashoffset={-f*2}/>)}
   <path d={`M 105 1190 Q ${280+90*p} 980 ${540-90*p} 1010 Q 750 1040 980 820`} fill="none" stroke={C.yellow} strokeWidth="8" strokeLinecap="round"/>
   <circle cx={105+435*p} cy={1190-180*p} r="13" fill={C.yellow}/>
   <path d="M540 1010 L540 715" stroke={C.white} strokeWidth="2" strokeDasharray="7 10" opacity=".5"/>
  </svg>
  <Label top={1515} color={C.yellow}>NOT A SOLID WALL — A LIMIT ON ESCAPE</Label>
 </Backdrop>};

const Scene3:React.FC=()=>{const f=useCurrentFrame();const t=interpolate(f,[0,190],[0,1],{extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});const rot=drift(f,-9,9);
 return <Backdrop>
  <Header kicker="02 / EINSTEIN & PENROSE" title="WHEN GRAVITY SHAPES SPACE" sub="From classical ideas to curved spacetime"/>
  <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
   <g opacity={1-t*.78} transform="translate(540 980)">
    <circle r="205" fill="none" stroke={C.gold} strokeWidth="5"/>
    <circle r="12" fill={C.gold}/>
    {Array.from({length:12},(_,i)=><line key={i} x1="0" y1="-180" x2="0" y2="-202" stroke={C.gold} strokeWidth="6" transform={`rotate(${i*30} 0 0)`}/>)}
    <path d="M0 0 L0 -145 M0 0 L115 0" stroke={C.gold} strokeWidth="10" strokeLinecap="round" transform={`rotate(${f*1.2})`}/>
   </g>
   <g opacity={t} transform="translate(540 1000)">
    {Array.from({length:13},(_,i)=><path key={'h'+i} d={`M${-430+i*72} -390 Q ${-160+i*24} ${-170+Math.sin(i)*75} 0 0 Q ${160-i*24} ${170+Math.cos(i)*75} ${430-i*72} 390`} fill="none" stroke={C.cyan} strokeWidth="2.5" opacity=".65"/>)}
    {Array.from({length:13},(_,i)=><path key={'v'+i} d={`M${-430+i*72} -390 Q ${-120+i*22} 0 0 0 Q ${120-i*22} 0 ${430-i*72} 390`} fill="none" stroke={C.blue} strokeWidth="2.5" opacity=".55"/>)}
    <circle r="18" fill={C.yellow}/>
   </g>
   <text x="540" y="1440" textAnchor="middle" fill={C.white} fontSize="33" fontWeight="bold" opacity={t}>Gμν + Λgμν = 8πG/c⁴ Tμν</text>
   <text x="540" y="1510" textAnchor="middle" fill={C.gold} fontSize="25" fontWeight="bold" opacity={t}>ROGER PENROSE • 1965</text>
  </svg>
  <Label top={1615} color={C.gray}>NEWTON'S ABSOLUTE CLOCK GIVES WAY TO RELATIVITY</Label>
 </Backdrop>};

const Scene4:React.FC=()=>{const f=useCurrentFrame();const q=interpolate(f,[0,190],[0,1],{extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
 return <Backdrop>
  <Header kicker="03 / THE MATHEMATICAL LIMIT" title="GEODESIC INCOMPLETENESS" sub="Some paths through spacetime cannot be continued"/>
  <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
   <circle cx="540" cy="1030" r="92" fill="#02040a" stroke={C.cyan} strokeWidth="4"/>
   {Array.from({length:7},(_,i)=><path key={i} d={`M ${80+i*150} 680 Q ${120+i*125} 970 540 1030`} fill="none" stroke={i%2?C.cyan:C.yellow} strokeWidth="5" strokeDasharray="13 12" strokeDashoffset={-f*2} opacity=".85"/>)}
   {Array.from({length:6},(_,i)=><circle key={'p'+i} cx={80+i*150+(540-(80+i*150))*q} cy={680+350*q} r="9" fill={C.white} opacity={q<.92?1:0}/>)}
   <path d="M540 1115 L540 1320" stroke={C.gray} strokeWidth="3" strokeDasharray="7 14" opacity=".7"/>
   <text x="540" y="1400" textAnchor="middle" fill={C.yellow} fontSize="31" fontWeight="bold">THE EQUATIONS REACH A LIMIT</text>
  </svg>
  <Label top={1550} color={C.cyan}>CLASSICAL GENERAL RELATIVITY CANNOT DESCRIBE THE ENDPOINT</Label>
 </Backdrop>};

const Scene5:React.FC=()=>{const f=useCurrentFrame();const scale=interpolate(f,[0,160],[.65,1.15],{extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
 return <Backdrop>
  <Header kicker="04 / THE BIG QUESTION" title="INFINITE DENSITY?" sub="The mathematics points to a singularity — but is it physical?"/>
  <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
   {Array.from({length:8},(_,i)=><circle key={i} cx="540" cy="1000" r={310-i*31} fill="none" stroke={i%2?C.cyan:C.blue} strokeWidth="3" opacity={.55-i*.035} transform={`rotate(${f*(i%2?1:-1)*.2} 540 1000)`}/>)}
   <circle cx="540" cy="1000" r={90*scale} fill="#010207" stroke={C.yellow} strokeWidth="5"/>
   <text x="540" y="1040" textAnchor="middle" fill={C.white} fontSize="120" fontWeight="bold">?</text>
   <path d="M210 1320 L870 1320" stroke={C.gray} strokeWidth="3"/>
   <text x="540" y="1400" textAnchor="middle" fill={C.gray} fontSize="28">KNOWN PHYSICS: INCOMPLETE</text>
  </svg>
  <Label top={1550} color={C.yellow}>PREDICTION IS NOT THE SAME AS PROOF</Label>
 </Backdrop>};

const Scene6:React.FC=()=>{const f=useCurrentFrame();const p=interpolate(f,[0,190],[0,1],{extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
 return <Backdrop>
  <Header kicker="05 / THE SEARCH CONTINUES" title="QUANTUM GRAVITY" sub="A missing bridge between Einstein and quantum physics"/>
  <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
   {Array.from({length:13},(_,i)=><path key={'a'+i} d={`M${80+i*77} 700 Q ${120+i*67} ${850+Math.sin(i+f/24)*100} 540 1020 Q ${840-i*45} ${1180+Math.cos(i+f/20)*90} ${1000-i*70} 1330`} fill="none" stroke={i%2?C.cyan:C.blue} strokeWidth="3" opacity=".58"/>)}
   {Array.from({length:40},(_,i)=>{const x=120+(i*197)%840,y=760+(i*113)%550;return <circle key={'d'+i} cx={x} cy={y} r={2+(i%4)} fill={i%3?C.cyan:C.yellow} opacity={.2+p*.55}/>;})}
   <circle cx="540" cy="1050" r="190" fill="none" stroke={C.cyan} strokeWidth="3" strokeDasharray="12 18" opacity=".65"/>
   <text x="540" y="1080" textAnchor="middle" fill={C.white} fontSize="68" fontWeight="bold">?</text>
  </svg>
  <div style={{position:'absolute',bottom:245,left:50,right:50,textAlign:'center',font:'900 34px Arial',letterSpacing:6,color:C.cyan,opacity:p}}>HISTORYFORGE</div>
  <Label top={1570} color={C.white}>THE UNIVERSE STILL HAS SECRETS</Label>
 </Backdrop>};

const SCENES=[Scene1,Scene2,Scene3,Scene4,Scene5,Scene6];
export const BlackHole2DMotionGraphics:React.FC=()=>{let cursor=0;return <AbsoluteFill style={{background:C.bg}}>
 {SCENES.map((Scene,i)=>{const duration=BLACKHOLE_2D_FRAMES[i];const from=cursor;cursor+=duration;return <Sequence key={i} from={from} durationInFrames={duration}><AbsoluteFill><Scene/><Audio src={staticFile(`audio/blackhole2d/VO_0${i+1}.mp3`)} volume={1}/></AbsoluteFill></Sequence>;})}
 </AbsoluteFill>;};
export const BLACKHOLE_2D_TOTAL_FRAMES=TOTAL;
