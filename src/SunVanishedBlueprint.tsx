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
  {kind:'park',caption:'WHAT IF THE SUN VANISHED?',sub:'RIGHT NOW?',accent:C.gold},
  {kind:'park-dark',caption:'THE SKY WOULD NOT GO DARK',sub:'NOT IMMEDIATELY',accent:C.cyan},
  {kind:'sun-outline',caption:'A THOUGHT EXPERIMENT',sub:'THE SUN CANNOT SIMPLY DISAPPEAR',accent:C.cyan},
  {kind:'sun-earth',caption:'SUNLIGHT TAKES 8 MINUTES 20 SECONDS',sub:'TO REACH EARTH',accent:C.gold},
  {kind:'photon',caption:'THE LIGHT IS ALREADY ON ITS WAY',sub:'PHOTONS KEEP TRAVELLING',accent:C.gold},
  {kind:'daylight',caption:'SO DAYLIGHT LOOKS NORMAL',sub:'EVEN AFTER THE SUN IS GONE',accent:C.cyan},
  {kind:'timer',caption:'THE COUNTDOWN BEGINS',sub:'COMPRESSED FOR THIS EXPLAINER',timer:'08:20',accent:C.gold},
  {kind:'timer-mid',caption:'MORE THAN FOUR MINUTES LATER',sub:'EARTH STILL SEES SUNLIGHT',timer:'04:10',accent:C.gold},
  {kind:'timer-end',caption:'THEN THE LAST LIGHT ARRIVES',sub:'THE DELAY IS OVER',timer:'00:00',accent:C.red},
  {kind:'dark-earth',caption:'DAYLIGHT DISAPPEARS',sub:'THE SUN IS NO LONGER VISIBLE',accent:C.red},
  {kind:'gravity-wave',caption:'BUT THERE IS ANOTHER DELAY',sub:'WHAT ABOUT GRAVITY?',accent:C.cyan},
  {kind:'gravity-wave',caption:'GRAVITY DOES NOT UPDATE INSTANTLY',sub:'CHANGES TRAVEL OUTWARD',accent:C.cyan},
  {kind:'orbit',caption:'EARTH KEEPS ORBITING',sub:'UNTIL THE CHANGE REACHES US',accent:C.gold},
  {kind:'orbit-close',caption:'THE OLD ORBIT CONTINUES',sub:'FOR THOSE SAME 8 MINUTES 20 SECONDS',accent:C.gold},
  {kind:'gravity-arrival',caption:'THE GRAVITY CHANGE ARRIVES',sub:'THE SUN’S PULL NO LONGER GUIDES EARTH',accent:C.red},
  {kind:'dark-earth',caption:'THE SUNLIGHT IS GONE',sub:'AND THE SOLAR PULL IS GONE',accent:C.red},
  {kind:'earth-alone',caption:'EARTH DOES NOT FREEZE',sub:'AND IT DOES NOT FALL INWARD',accent:C.cyan},
  {kind:'tangent',caption:'IT KEEPS MOVING IN A STRAIGHT LINE',sub:'ALONG ITS ORBIT’S TANGENT',accent:C.cyan},
  {kind:'tangent',caption:'AT ABOUT 29.8 KILOMETRES PER SECOND',sub:'EARTH KEEPS ITS SIDEWAYS MOTION',accent:C.gold},
  {kind:'speed',caption:'HERE IS THE SURPRISING PART',sub:'LIGHT AND GRAVITY SHARE A LIMIT',accent:C.cyan},
  {kind:'speed',caption:'THE SPEED OF LIGHT',sub:'THE COSMIC SPEED LIMIT',accent:C.gold},
  {kind:'cosmos',caption:'NEITHER CAN SEND THE NEWS EARLIER',sub:'NO SIGNAL OUTRUNS LIGHT',accent:C.cyan},
  {kind:'payoff',caption:'THE SKY LOOKS NORMAL FIRST',sub:'THEN EVERYTHING CHANGES',accent:C.gold},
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
const Earth:React.FC<{x:number;y:number;r:number;night?:boolean;f?:number}> = ({x,y,r,night=false,f=0}) => (
  <g>
    <circle cx={x} cy={y} r={r+12} fill={C.cyan} opacity=".12"/>
    <circle cx={x} cy={y} r={r} fill={night?'#102b43':'#168bb3'} stroke="#8beaff" strokeWidth="5"/>
    <path d={'M'+(x-r*.72)+' '+(y-r*.2)+' q'+(r*.28)+' '+(-r*.5)+' '+(r*.55)+' '+(-r*.2)+' q'+(r*.25)+' '+(r*.18)+' '+(r*.08)+' '+(r*.4)+' l'+(-r*.23)+' '+(r*.2)+' q'+(-r*.22)+' '+(r*.05)+' '+(-r*.4)+' '+(-.05*r)+'z'} fill={C.green}/>
    <path d={'M'+(x+r*.05)+' '+(y+r*.2)+' q'+(r*.24)+' '+(-r*.3)+' '+(r*.5)+' '+(-.02*r)+' l'+(r*.13)+' '+(r*.25)+' q'+(-r*.25)+' '+(r*.35)+' '+(-r*.53)+' '+(r*.28)+'z'} fill="#83d68e"/>
    <path d={'M'+x+' '+(y-r)+' A'+r+' '+r+' 0 0 1 '+x+' '+(y+r)+'Z'} fill="#020a16" opacity={night?.84:.08}/>
    <path d={'M'+(x-r*.8)+' '+(y-r*.1)+' Q'+x+' '+(y-r*.9)+' '+(x+r*.8)+' '+(y-r*.1)} fill="none" stroke="#d6fbff" opacity=".24" strokeWidth="4"/>
  </g>
);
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
    {kind==='park'||kind==='park-dark'?<>
      <rect width="1080" height="1920" fill="url(#parkSky)"/>
      <circle cx="820" cy="350" r="190" fill={C.gold} opacity=".08"/>
      {kind==='park'&&<Sun x={820} y={350} r={95} f={f}/>}
      <path d="M0 900 Q220 710 430 890 T1080 850 V1320 H0Z" fill="#326b62"/>
      <path d="M0 1080 Q240 890 520 1050 T1080 1010 V1450 H0Z" fill="#24584f"/>
      <path d="M0 1270 L1080 1180 V1920 H0Z" fill="#416c5d"/>
      <path d="M360 1920 L460 1180 L630 1180 L800 1920Z" fill="#182a3c"/>
      <path d="M540 1920 L540 1200" stroke="#f3d995" strokeWidth="12" strokeDasharray="70 60"/>
      {[100,260,850,1000].map((x,i)=><g key={i}><path d={'M'+x+' 1050 L'+x+' 650'} stroke="#564c3c" strokeWidth="25"/><circle cx={x} cy={650+(i%2)*45} r="112" fill={i%2?'#286b52':'#34785a'}/><circle cx={x-48} cy="690" r="72" fill="#398363"/></g>)}
      <Human f={f} worried={kind==='park-dark'}/>
      {kind==='park-dark'&&<rect width="1080" height="1920" fill="#07111f" opacity=".18"/>}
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
  const zoom=interpolate(f,[0,75],[1.025,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const accent=data.accent||C.cyan;
  return <AbsoluteFill style={{background:C.bg,opacity,transform:'scale('+zoom+')',fontFamily:'Arial,sans-serif',color:C.white}}>
    <Visual kind={data.kind} f={f}/>
    <div style={{position:'absolute',top:150,left:64,right:64,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
      <div style={{fontSize:23,fontWeight:900,letterSpacing:3,color:C.cyan}}>HISTORYFORGE  /  SCIENCE</div>
      <div style={{fontSize:21,fontWeight:800,color:C.muted}}>{String(index+1).padStart(2,'0')} / 24</div>
    </div>
    <div style={{position:'absolute',left:64,right:64,top:1460,textAlign:'center'}}>
      <div style={{height:5,width:94,background:accent,margin:'0 auto 24px',borderRadius:5}}/>
      <div style={{fontSize:42,lineHeight:1.12,fontWeight:900,letterSpacing:-.8,color:C.white,textShadow:'0 4px 20px #0008'}}>{data.caption}</div>
      <div style={{fontSize:24,lineHeight:1.25,fontWeight:800,letterSpacing:1.1,color:accent,marginTop:18}}>{data.sub}</div>
    </div>
    <div style={{position:'absolute',left:64,right:64,bottom:105,height:5,background:'#284052',borderRadius:5,overflow:'hidden'}}>
      <div style={{height:'100%',width:((index+1)/24*100)+'%',background:C.cyan}}/>
    </div>
  </AbsoluteFill>;
};

export const SunVanishedBlueprint:React.FC=()=>(
  <AbsoluteFill style={{background:C.bg}}>
    <Audio src={staticFile('audio/sun-vanished-vo.mp3')} volume={1}/>
    <Audio src={staticFile('audio/sun-vanished-bed.wav')} volume={(f)=>0.11+0.055*Math.min(1,f/450)+0.025*Math.max(0,Math.sin(f/220))}/>
    <Audio src={staticFile('audio/sun-vanished-sfx.wav')} volume={0.42}/>
    {SHOTS.map((shot,i)=><Sequence key={i} from={i*75} durationInFrames={75}><Shot data={shot} index={i}/></Sequence>)}
  </AbsoluteFill>
);
