import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

const C = {
  bg: '#07111f', panel: '#0d2134', panel2: '#132c42',
  cyan: '#55dff4', blue: '#2586b8', gold: '#ffc45e',
  white: '#f4f8fc', muted: '#a9bdcc', green: '#65c98b',
  red: '#ff786b', ink: '#06101b', skin: '#ffc99f'
};

type ShotData = {kind:string; caption:string; sub:string; accent?:string; timer?:string};
const SHOTS: ShotData[] = [
  {kind:'opening-space',caption:'WHAT IF THE SUN VANISHED?',sub:'RIGHT NOW?',accent:C.gold},
  {kind:'sun-earth',caption:'SUNLIGHT TAKES 8 MINUTES 20 SECONDS',sub:'TO REACH EARTH',accent:C.gold},
  {kind:'photon',caption:'THE LIGHT IS ALREADY ON ITS WAY',sub:'PHOTONS KEEP TRAVELLING',accent:C.gold},
  {kind:'timer',caption:'THE COUNTDOWN BEGINS',sub:'COMPRESSED FOR THIS EXPLAINER',timer:'08:20',accent:C.gold},
  {kind:'timer-mid',caption:'EARTH STILL SEES SUNLIGHT',sub:'MORE THAN FOUR MINUTES LATER',timer:'04:10',accent:C.gold},
  {kind:'timer-end',caption:'THEN THE LAST LIGHT ARRIVES',sub:'THE DELAY IS OVER',timer:'00:00',accent:C.red},
  {kind:'gravity-wave',caption:'BUT THERE IS ANOTHER DELAY',sub:'GRAVITY CHANGES ALSO TRAVEL AT LIGHT SPEED',accent:C.cyan},
  {kind:'orbit-close',caption:'EARTH KEEPS ORBITING',sub:'UNTIL THE CHANGE REACHES US',accent:C.gold},
  {kind:'gravity-arrival',caption:'THE GRAVITY CHANGE ARRIVES',sub:'THE SUN’S PULL NO LONGER GUIDES EARTH',accent:C.red},
  {kind:'tangent',caption:'EARTH CONTINUES IN A STRAIGHT LINE',sub:'AT ABOUT 29.8 KILOMETRES PER SECOND',accent:C.gold},
  {kind:'speed',caption:'NOTHING CAN OUTRUN LIGHT',sub:'THE UNIVERSE HAS A COSMIC SPEED LIMIT',accent:C.cyan},
  {kind:'loop',caption:'SO… WHAT IF THE SUN VANISHED?',sub:'FOR 8 MINUTES, YOU WOULD NEVER KNOW',accent:C.gold}
];

const Sun:React.FC<{x:number;y:number;r:number;f:number;fade?:number}> = ({x,y,r,f,fade=1}) => (
  <g opacity={fade}>
    <circle cx={x} cy={y} r={r*1.55} fill={C.gold} opacity=".12"/>
    {Array.from({length:12},(_,i)=>{const a=i*Math.PI/6+f*.006;return <line key={i} x1={x+Math.cos(a)*(r+12)} y1={y+Math.sin(a)*(r+12)} x2={x+Math.cos(a)*(r+31)} y2={y+Math.sin(a)*(r+31)} stroke={C.gold} strokeWidth="9" strokeLinecap="round"/>})}
    <circle cx={x} cy={y} r={r} fill="#ffbd4d" stroke="#ffe8ad" strokeWidth="5"/>
    <ellipse cx={x-r*.25} cy={y-r*.28} rx={r*.32} ry={r*.19} fill="#fff3cf" opacity=".5"/>
  </g>
);
const Earth:React.FC<{x:number;y:number;r:number;night?:boolean;f?:number}> = ({x,y,r,night=false,f=0}) => {
  const clipId = 'wire-earth-' + Math.round(x) + '-' + Math.round(y) + '-' + Math.round(r);
  const sw = Math.max(1.5,r*.014);
  return <g>
    <circle cx={x} cy={y} r={r+20} fill={C.cyan} opacity=".045"/>
    <circle cx={x} cy={y} r={r} fill={night?'#061321':'#09263b'} fillOpacity=".72" stroke="#a9f4ff" strokeWidth={Math.max(2.5,r*.025)}/>
    <defs><clipPath id={clipId}><circle cx={x} cy={y} r={r-1}/></clipPath></defs>
    <g clipPath={`url(#${clipId})`} fill="none" stroke="#66def3" strokeWidth={sw} opacity=".82">
      <ellipse cx={x} cy={y} rx={r*.98} ry={r*.29}/>
      <ellipse cx={x} cy={y} rx={r*.98} ry={r*.58}/>
      <ellipse cx={x} cy={y} rx={r*.36} ry={r*.99}/>
      <ellipse cx={x} cy={y} rx={r*.68} ry={r*.99}/>
      <path d={`M${x-r*.98} ${y} H${x+r*.98}`} opacity=".45"/>
      <path d={`M${x} ${y-r} C${x-r*.42} ${y-r*.62} ${x-r*.42} ${y+r*.62} ${x} ${y+r}`} opacity=".7"/>
      <path d={`M${x} ${y-r} C${x+r*.42} ${y-r*.62} ${x+r*.42} ${y+r*.62} ${x} ${y+r}`} opacity=".7"/>
    </g>
    <g clipPath={`url(#${clipId})`} fill="none" stroke="#b5f2c9" strokeWidth={Math.max(2,r*.018)} strokeLinecap="round" strokeLinejoin="round" opacity=".88">
      <path d={`M${x-r*.66} ${y-r*.36} l${r*.13} ${-r*.12} ${r*.18} ${r*.04} ${r*.08} ${r*.14} ${-r*.08} ${r*.1} ${-r*.04} ${r*.17} ${-r*.14} ${r*.08} ${-r*.07} ${-r*.1} ${-r*.15} ${-r*.06}z`}/>
      <path d={`M${x-r*.18} ${y+r*.08} l${r*.15} ${r*.04} ${r*.08} ${r*.16} ${-r*.06} ${r*.2} ${-r*.1} ${r*.16} ${-r*.08} ${-r*.17} ${-r*.06} ${-r*.18}z`}/>
      <path d={`M${x+r*.18} ${y-r*.5} l${r*.18} ${-r*.06} ${r*.2} ${r*.1} ${r*.1} ${r*.18} ${-r*.12} ${r*.1} ${-r*.16} ${-r*.04} ${-r*.12} ${r*.12} ${-r*.14} ${-r*.12}z`}/>
      <path d={`M${x+r*.34} ${y+r*.08} l${r*.16} ${-r*.05} ${r*.17} ${r*.11} ${-r*.06} ${r*.2} ${-r*.17} ${r*.12} ${-r*.14} ${-r*.1}z`}/>
    </g>
    <path d={`M${x-r*.68} ${y-r*.72} A${r*.98} ${r*.98} 0 0 1 ${x+r*.48} ${y-r*.86}`} fill="none" stroke="#effdff" strokeWidth={Math.max(2,r*.02)} strokeLinecap="round" opacity=".52"/>
    {night&&<path d={`M${x} ${y-r} A${r} ${r} 0 0 1 ${x} ${y+r}Z`} fill="#020914" opacity=".3"/>}
  </g>;
};
const Human:React.FC<{f:number;worried?:boolean}> = ({f,worried=false}) => (
  <g transform={'translate(540 '+(1190+Math.sin(f/9)*3)+')'}>
    <ellipse cx="0" cy="8" rx="74" ry="14" fill="#020913" opacity=".3"/>
    <path d="M-10 90 L-18 178 L-62 244 M10 90 L18 178 L62 244" stroke="#172b40" strokeWidth="13" fill="none" strokeLinecap="round"/>
    <path d="M-62 244 L-82 248 M62 244 L82 248" stroke="#172b40" strokeWidth="15" fill="none" strokeLinecap="round"/>
    <path d="M0 65 L0 164 M0 82 L-72 126 M0 82 L72 126" stroke="#172b40" strokeWidth="13" fill="none" strokeLinecap="round"/>
    <path d="M-72 126 L-92 100 M72 126 L92 100" stroke={C.skin} strokeWidth="11" fill="none" strokeLinecap="round"/>
    <circle cx="0" cy="-20" r="78" fill={C.skin} stroke="#ffe4ca" strokeWidth="5"/>
    <path d="M-75 -33 Q-87 -102 -28 -108 Q20 -123 65 -84 Q85 -59 72 -23 Q42 -60 8 -57 Q-30 -46 -75 -33Z" fill="#566477"/>
    <ellipse cx="-28" cy="-18" rx="14" ry="19" fill="white"/><ellipse cx="28" cy="-18" rx="14" ry="19" fill="white"/>
    <circle cx="-25" cy="-14" r="7" fill="#263c55"/><circle cx="31" cy="-14" r="7" fill="#263c55"/>
    <circle cx="-27" cy="-20" r="3" fill="white"/><circle cx="29" cy="-20" r="3" fill="white"/>
    <path d={worried?'M-44 -48 Q-27 -62 -10 -49 M12 -49 Q31 -62 47 -47':'M-44 -42 Q-27 -51 -10 -42 M12 -42 Q31 -51 47 -41'} stroke="#4d3b38" strokeWidth="6" fill="none"/>
    <path d={worried?'M-17 36 Q0 20 17 36':'M-16 27 Q0 43 16 27'} stroke="#a94f58" strokeWidth="6" fill="none"/>
  </g>
);

const Visual:React.FC<{kind:string;f:number}> = ({kind,f}) => {
  const pulse=1+Math.sin(f/8)*.025;
  const drift=(f/75);
  const orbitAngle=f*.025;
  const ex=540+270*Math.cos(orbitAngle), ey=790+190*Math.sin(orbitAngle);
  return <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
    <defs>
      <radialGradient id="vbg"><stop stopColor="#17354b"/><stop offset="1" stopColor="#07111f"/></radialGradient>
      <linearGradient id="parkSky" x2="0" y2="1"><stop stopColor="#367b9c"/><stop offset="1" stopColor="#18394d"/></linearGradient>
    </defs>
    {kind==='opening-space'?<>
      <rect width="1080" height="1920" fill="#050d1b"/>
      {Array.from({length:34},(_,i)=><circle key={i} cx={(i*197+f*.35)%1080} cy={(i*311+75)%1050} r={i%6===0?3:1.6} fill="#d7f4ff" opacity={.28+(i%4)*.12}/>)}
      <circle cx="760" cy="430" r="310" fill={C.gold} opacity=".075"/>
      <circle cx="760" cy="430" r="220" fill={C.gold} opacity=".10"/>
      <Sun x={760} y={430} r={142} f={f}/>
      <path d="M0 1450 Q540 1080 1080 1450 V1920 H0Z" fill="#09243a" stroke="#66dff5" strokeWidth="5"/>
      <path d="M0 1470 Q540 1100 1080 1470" fill="none" stroke="#a7efff" strokeWidth="7" opacity=".6"/>
      <path d="M0 1510 Q540 1140 1080 1510" fill="none" stroke="#1c6687" strokeWidth="24" opacity=".25"/>
      <g transform={'translate(540 '+(1160+Math.sin(f/10)*2)+')'}>
        <defs><filter id="stickmanNeonGlow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
        <ellipse cx="0" cy="244" rx="42" ry="9" fill="#eaffff" opacity=".32"/>
        <g filter="url(#stickmanNeonGlow)">
          <circle cx="0" cy="0" r="31" fill="#f2ffff" stroke="#ffffff" strokeWidth="4"/>
          <path d="M0 34 L0 145 M0 62 L-38 112 M0 62 L38 112 M0 145 L-35 240 M0 145 L35 240" fill="none" stroke="#f2ffff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
      </g>
      <path d="M540 1165 L760 610" stroke="#ffe6a6" strokeWidth="3" strokeDasharray="5 20" opacity=".22"/>
    </>:<rect width="1080" height="1920" fill="url(#vbg)"/>}
    {kind==='sun-outline'&&<g><circle cx="540" cy="780" r="185" fill="none" stroke={C.gold} strokeWidth="5" strokeDasharray="15 17"/><Sun x={540} y={780} r={110} f={f} fade={.16}/><path d="M340 780 H740" stroke={C.cyan} strokeWidth="4" strokeDasharray="10 15"/><text x="540" y="1110" textAnchor="middle" fill={C.muted} fontSize="27" fontWeight="800">AN IMPOSSIBLE SCENARIO</text></g>}
    {['sun-earth','photon','daylight','timer','timer-mid','timer-end'].includes(kind)&&<g>
      <Sun x={245} y={780} r={90} f={f} fade={kind==='timer-end'?0.18:1}/>
      <path d="M350 780 H735" stroke={C.gold} strokeWidth="4" strokeDasharray="12 16" opacity=".75"/>
      {kind==='photon'&&Array.from({length:9},(_,i)=><circle key={i} cx={360+((f*5+i*42)%340)} cy={780+Math.sin(i+f/8)*10} r="7" fill="#fff4c8"/>)}
      {kind!=='photon'&&<circle cx={370+drift*280} cy="780" r="9" fill="#fff4c8"/>}
      <Earth x={820} y={780} r={94} f={f}/>
      {kind.startsWith('timer')&&<g>
        <rect x="150" y="1050" width="780" height="250" rx="28" fill={C.panel} stroke={kind==='timer-end'?C.red:C.cyan} strokeWidth="4"/>
        <text x="540" y="1120" fill={C.muted} fontSize="24" textAnchor="middle" fontWeight="900">LIGHT-TRAVEL TIME · COMPRESSED TIMER</text>
        <text x="540" y="1235" fill={C.white} fontSize="112" textAnchor="middle" fontWeight="900">{kind==='timer'?'08:20':kind==='timer-mid'?'04:10':'00:00'}</text>
        <rect x="210" y="1265" width="660" height="12" rx="6" fill="#34546a"/>
        <rect x="210" y="1265" width={kind==='timer'?660:kind==='timer-mid'?330:0} height="12" rx="6" fill={C.gold}/>
      </g>}
    </g>}
    {kind==='dark-earth'&&<g><circle cx="540" cy="790" r="290" fill="none" stroke={C.cyan} strokeWidth="4" strokeDasharray="12 18" opacity=".35"/><Earth x={540} y={790} r={205} night f={f}/><path d="M540 560 A230 230 0 0 1 540 1020" stroke={C.red} strokeWidth="10" fill="none" opacity=".75"/></g>}
    {['gravity-wave','gravity-arrival','orbit','orbit-close'].includes(kind)&&<g>
      <ellipse cx="540" cy="790" rx="330" ry="235" fill="none" stroke={C.cyan} strokeWidth="4" strokeDasharray="12 16" opacity=".7"/>
      {kind.startsWith('gravity')&&[0,1,2].map(i=><circle key={i} cx="540" cy="790" r={135+i*75+((f*2)%50)} fill="none" stroke={i===2?C.gold:C.cyan} strokeWidth="4" opacity={.55-i*.12}/>)}
      <Sun x={540} y={790} r={100} f={f} fade={kind==='gravity-arrival'?.12:1}/>
      <Earth x={ex} y={ey} r={67} f={f}/>
      {kind==='orbit-close'&&<path d={'M'+ex+' '+ey+' L'+(ex+55)+' '+(ey-55)} stroke={C.gold} strokeWidth="6" opacity=".8"/>}
    </g>}
    {kind==='earth-alone'&&<g><Earth x={540} y={790} r={205} night f={f}/><circle cx="540" cy="790" r="300" fill="none" stroke={C.cyan} strokeWidth="3" strokeDasharray="5 20" opacity=".35"/></g>}
    {kind==='tangent'&&<g><ellipse cx="420" cy="790" rx="230" ry="170" fill="none" stroke={C.red} strokeWidth="4" strokeDasharray="12 17" opacity=".3"/><Earth x={480+drift*90} y={790} r={95} night f={f}/><path d="M600 790 H920" stroke={C.cyan} strokeWidth="9" strokeDasharray="18 15"/><path d="M880 755 L925 790 L880 825" stroke={C.cyan} strokeWidth="9" fill="none"/><text x="540" y="1110" fill={C.gold} textAnchor="middle" fontSize="64" fontWeight="900">29.8 km/s</text></g>}
    {kind==='speed'&&<g><circle cx="540" cy="780" r="210" fill="none" stroke={C.cyan} strokeWidth="5" strokeDasharray="14 16"/><path d="M250 780 H830" stroke={C.gold} strokeWidth="7" strokeDasharray="18 16" strokeDashoffset={-f*4}/><circle cx="300" cy="780" r="25" fill={C.gold}/><circle cx="780" cy="780" r="25" fill={C.cyan}/><text x="540" y="1100" textAnchor="middle" fill={C.white} fontSize="42" fontWeight="900">c = 299,792 km/s</text></g>}
    {kind==='cosmos'&&<g>{Array.from({length:34},(_,i)=><circle key={i} cx={(i*197+f*1.8)%1080} cy={(i*311+100)%1500} r={i%5===0?3:1.5} fill={C.cyan} opacity=".5"/>)}<circle cx="540" cy="790" r="220" fill="none" stroke={C.cyan} strokeWidth="4" strokeDasharray="9 18"/><path d="M250 790 H830" stroke={C.gold} strokeWidth="5" strokeDasharray="12 15"/><text x="540" y="1080" textAnchor="middle" fill={C.white} fontSize="44" fontWeight="900">NOTHING OUTRUNS LIGHT</text></g>}
    {kind==='payoff'&&<g><Sun x={270} y={790} r={100} f={f}/><Earth x={790} y={790} r={105} night f={f}/><path d="M405 790 H645" stroke={C.gold} strokeWidth="6" strokeDasharray="12 18"/><path d="M620 760 L650 790 L620 820" stroke={C.gold} strokeWidth="6" fill="none"/></g>}
    {kind==='loop'&&<g><Sun x={540} y={770} r={145} f={f}/><circle cx="540" cy="770" r="235" fill="none" stroke={C.cyan} strokeWidth="4" strokeDasharray="10 20"/><path d="M540 510 Q760 510 760 730" stroke={C.cyan} strokeWidth="5" fill="none"/><path d="M733 705 L760 735 L782 701" stroke={C.cyan} strokeWidth="5" fill="none"/></g>}
  </svg>;
};

const Shot:React.FC<{data:ShotData;index:number}> = ({data,index}) => {
  const f=useCurrentFrame();
  const opacity=interpolate(f,[0,7],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const zoom=interpolate(f,[0,149],[1.075,1.015],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})+Math.sin(f/90)*.006;
  const accent=data.accent||C.cyan;
  return <AbsoluteFill style={{background:C.bg,opacity,transform:'scale('+zoom+')',fontFamily:'Arial,sans-serif',color:C.white}}>
    <Visual kind={data.kind} f={f}/>
    <AbsoluteFill style={{pointerEvents:'none',background:'radial-gradient(ellipse at 50% 42%, rgba(94,218,245,.075) 0%, rgba(5,13,26,0) 47%, rgba(1,5,14,.48) 100%), linear-gradient(135deg, rgba(152,230,255,.055), transparent 34%, transparent 70%, rgba(20,87,130,.08))'}} />
    <div style={{position:'absolute',inset:0,pointerEvents:'none',background:'linear-gradient(180deg, rgba(0,0,0,.10), transparent 18%, transparent 78%, rgba(0,0,0,.18))'}}/>
    <div style={{position:'absolute',left:48,right:48,top:data.kind==='opening-space'?82:170,textAlign:'center',padding:0,background:'transparent',border:'none',boxShadow:'none'}}>
      <div style={{fontSize:39,lineHeight:1.12,fontWeight:900,letterSpacing:-.5,color:'#f2ffff',textShadow:'0 0 7px rgba(220,255,255,.95), 0 0 18px rgba(85,223,244,.72), 0 3px 14px rgba(0,0,0,.9)'}}>{data.caption}</div>
      <div style={{fontSize:22,lineHeight:1.22,fontWeight:900,letterSpacing:.65,color:'#f2ffff',marginTop:10,textShadow:'0 0 6px rgba(220,255,255,.9), 0 0 14px rgba(85,223,244,.62), 0 2px 10px rgba(0,0,0,.9)'}}>{data.sub}</div>
    </div>
  </AbsoluteFill>;
};

export const SunVanishedBlueprint:React.FC=()=>(
  <AbsoluteFill style={{background:C.bg}}>
    <Audio src={staticFile('audio/sun-vanished-vo.mp3')} volume={1}/>
    <Audio src={staticFile('audio/sun-vanished-bed.wav')} volume={(f)=>0.11+0.055*Math.min(1,f/450)+0.025*Math.max(0,Math.sin(f/220))}/>
    <Audio src={staticFile('audio/sun-vanished-sfx.wav')} volume={0.42}/>
    {SHOTS.map((shot,i)=><Sequence key={i} from={i*150} durationInFrames={150}><Shot data={shot} index={i}/></Sequence>)}
  </AbsoluteFill>
);
