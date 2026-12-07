import React from 'react';
import {
  AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame,
} from 'remotion';

const C = {
  ink: '#030811', navy: '#071522', blue: '#12314a',
  cyan: '#71e7ff', ice: '#d9f7ff', gold: '#ffca70',
  white: '#f7fbff', muted: '#a8bdcc', red: '#ff775e',
};
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const Starfield: React.FC<{frame: number; warm?: boolean}> = ({frame, warm = false}) => (
  <svg viewBox="0 0 1080 1920" style={{position:'absolute', inset:0, width:'100%', height:'100%'}}>
    <defs>
      <radialGradient id="spaceBg"><stop offset="0%" stopColor="#15334b"/><stop offset="58%" stopColor="#071522"/><stop offset="100%" stopColor="#02060d"/></radialGradient>
      <filter id="starGlow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="1080" height="1920" fill="url(#spaceBg)"/>
    {Array.from({length:100}, (_,i) => {
      const x = (i*197 + Math.sin(i*1.7 + frame/80)*42 + 1080) % 1080;
      const y = (i*313 + Math.cos(i*2.2 + frame/90)*54 + 1920) % 1920;
      const r = i%13===0 ? 3.4 : 1.4;
      return <g key={i} opacity={0.28+(i%5)*0.12}>
        <circle cx={x} cy={y} r={r*2.6} fill={warm && i%4===0 ? C.gold : C.cyan} opacity=".18" filter="url(#starGlow)"/>
        <circle cx={x} cy={y} r={r} fill={warm && i%4===0 ? C.gold : C.ice}/>
      </g>;
    })}
    <path d="M-80 470 C260 260 680 670 1160 390 M-80 1450 C300 1210 720 1680 1160 1370"
      fill="none" stroke={C.cyan} strokeOpacity=".09" strokeWidth="3"/>
  </svg>
);

const Header: React.FC<{tag: string; index: string}> = ({tag,index}) => (
  <div style={{position:'absolute',top:74,left:70,right:70,display:'flex',justifyContent:'space-between',alignItems:'center',fontFamily:'Arial,sans-serif',fontSize:21,fontWeight:800,letterSpacing:4,color:C.muted}}>
    <span>HISTORYFORGE <span style={{color:C.cyan}}>/ SPACE</span></span>
    <span>{index} <span style={{color:C.cyan}}>/ 07</span></span>
    <div style={{position:'absolute',top:58,left:0,fontSize:18,color:C.cyan,letterSpacing:5}}>{tag}</div>
  </div>
);

const Headline: React.FC<{children: React.ReactNode; top?: number; size?: number}> = ({children,top=210,size=58}) => (
  <div style={{position:'absolute',left:72,right:72,top,fontFamily:'Arial,sans-serif',fontSize:size,lineHeight:1.08,fontWeight:900,letterSpacing:-1.8,color:C.white,textShadow:'0 5px 28px rgba(0,0,0,.55)'}}>
    {children}
  </div>
);

const Caption: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{position:'absolute',left:72,right:150,bottom:350,minHeight:104,display:'flex',alignItems:'center',padding:'20px 26px',borderRadius:18,background:'rgba(2,9,17,.78)',border:'1px solid rgba(113,231,255,.25)',backdropFilter:'blur(12px)',fontFamily:'Arial,sans-serif',fontSize:31,fontWeight:650,lineHeight:1.28,color:C.white,boxShadow:'0 14px 55px rgba(0,0,0,.25)'}}>
    {children}
  </div>
);

const Sun: React.FC<{x:number;y:number;r:number;frame:number;opacity?:number}> = ({x,y,r,frame,opacity=1}) => (
  <g opacity={opacity}>
    <defs>
      <radialGradient id="sunSurface"><stop offset="0%" stopColor="#fff9d6"/><stop offset="42%" stopColor="#ffe29a"/><stop offset="76%" stopColor="#ff9e43"/><stop offset="100%" stopColor="#e94e24"/></radialGradient>
      <radialGradient id="sunHalo"><stop offset="0%" stopColor="#ffb84f" stopOpacity=".55"/><stop offset="58%" stopColor="#ff8a32" stopOpacity=".18"/><stop offset="100%" stopColor="#ff6b2c" stopOpacity="0"/></radialGradient>
      <filter id="sunBlur"><feGaussianBlur stdDeviation="22"/></filter>
    </defs>
    <circle cx={x} cy={y} r={r*2.7} fill="url(#sunHalo)" />
    <circle cx={x} cy={y} r={r*1.22} fill="#ff9c3d" opacity=".34" filter="url(#sunBlur)"/>
    {Array.from({length:26},(_,i)=>{
      const a = i*Math.PI*2/26 + frame*.002;
      const inner = r*1.04;
      const outer = r*(1.14 + .06*Math.sin(i*2.3+frame/18));
      return <path key={i} d={'M'+(x+Math.cos(a)*inner)+' '+(y+Math.sin(a)*inner)+' L'+(x+Math.cos(a)*outer)+' '+(y+Math.sin(a)*outer)}
        stroke={i%3===0?'#ffe6a5':'#ff9c4b'} strokeWidth={i%3===0?7:3} strokeLinecap="round" opacity=".55"/>;
    })}
    <circle cx={x} cy={y} r={r} fill="url(#sunSurface)"/>
    <path d={'M'+(x-r*.65)+' '+(y-r*.18)+' Q'+x+' '+(y-r*.82)+' '+(x+r*.72)+' '+(y-r*.25)}
      fill="none" stroke="#fff4cf" strokeWidth={r*.055} strokeOpacity=".45"/>
    <ellipse cx={x-r*.28} cy={y-r*.35} rx={r*.34} ry={r*.16} fill="#fff8dc" opacity=".28"/>
  </g>
);

const Earth: React.FC<{x:number;y:number;r:number;frame:number;lit?:boolean}> = ({x,y,r,frame,lit=true}) => (
  <g>
    <defs>
      <radialGradient id="earthOcean" cx="32%" cy="27%"><stop offset="0%" stopColor="#5ed4ee"/><stop offset="48%" stopColor="#176d9e"/><stop offset="100%" stopColor="#07172e"/></radialGradient>
      <linearGradient id="earthShade"><stop offset="0%" stopColor="#06101e" stopOpacity="0"/><stop offset="72%" stopColor="#020711" stopOpacity=".18"/><stop offset="100%" stopColor="#01040b" stopOpacity=".92"/></linearGradient>
      <filter id="earthGlow"><feGaussianBlur stdDeviation="15"/></filter>
      <clipPath id="earthClip"><circle cx={x} cy={y} r={r}/></clipPath>
    </defs>
    {lit && <circle cx={x} cy={y} r={r*1.22} fill="#42cfff" opacity=".18" filter="url(#earthGlow)"/>}
    <circle cx={x} cy={y} r={r} fill="url(#earthOcean)" stroke={lit?C.cyan:'#30475b'} strokeWidth="3"/>
    <g clipPath="url(#earthClip)" opacity={lit?.92:.18}>
      <path d={'M'+(x-r*.85)+' '+(y-r*.15)+' Q'+(x-r*.42)+' '+(y-r*.7)+' '+(x-r*.05)+' '+(y-r*.35)+' T'+(x+r*.55)+' '+(y-r*.35)+' L'+(x+r*.8)+' '+(y+r*.2)+' Q'+x+' '+(y+r*.55)+' '+(x-r*.85)+' '+(y-r*.15)}
        fill="#4a9d68" stroke="#9bd18c" strokeWidth="2"/>
      <path d={'M'+(x-r*.55)+' '+(y+r*.18)+' Q'+(x-r*.1)+' '+(y-r*.08)+' '+(x+r*.1)+' '+(y+r*.35)+' T'+(x+r*.65)+' '+(y+r*.2)+' L'+(x+r*.5)+' '+(y+r*.8)+' L'+(x-r*.5)+' '+(y+r*.7)+'Z'}
        fill="#3d9163"/>
      <circle cx={x-r*.15} cy={y-r*.48} r={r*.17} fill="#b4e1f2" opacity=".32"/>
      <rect x={x-r} y={y-r} width={r*2} height={r*2} fill="url(#earthShade)"/>
    </g>
    <path d={'M'+(x-r*.72)+' '+(y-r*.55)+' Q'+(x-r*.2)+' '+(y-r*1.05)+' '+(x+r*.42)+' '+(y-r*.78)}
      fill="none" stroke="#b9f2ff" strokeWidth="5" opacity={lit?.5:.08}/>
  </g>
);

const Scene01: React.FC = () => {
  const f=useCurrentFrame();
  const sunOpacity=interpolate(f,[0,34,54,78],[1,1,.08,0],clamp);
  const beam=interpolate(f,[0,24,70,89],[0,.15,1,1],clamp);
  return <AbsoluteFill>
    <Starfield frame={f} warm/>
    <Header tag="A COSMIC THOUGHT EXPERIMENT" index="01"/>
    <Headline size={62}>THE SUN VANISHES.</Headline>
    <Headline top={300} size={42}>But you'd still see it shining.</Headline>
    <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
      <ellipse cx="520" cy="940" rx="430" ry="360" fill="none" stroke={C.cyan} strokeOpacity=".13" strokeWidth="2" strokeDasharray="10 18"/>
      <path d="M650 870 Q780 920 920 1080" fill="none" stroke={C.gold} strokeWidth="7" strokeDasharray="16 22" strokeDashoffset={-f*4} opacity={beam}/>
      <path d="M650 870 Q780 920 920 1080" fill="none" stroke="#fff1c9" strokeWidth="22" opacity={beam*.13}/>
      <circle cx="920" cy="1080" r="112" fill="none" stroke={C.cyan} strokeOpacity=".22" strokeWidth="3"/>
      <g transform={'translate(0 '+(Math.sin(f/12)*9)+')'}><Earth x={920} y={1080} r={83} frame={f} lit/></g>
      <Sun x={270} y={880} r={150} frame={f} opacity={sunOpacity}/>
      <text x="270" y="1115" fill={C.gold} textAnchor="middle" fontSize="24" fontWeight="800" letterSpacing="4" opacity={sunOpacity}>THE SUN</text>
      <text x="920" y="1240" fill={C.cyan} textAnchor="middle" fontSize="24" fontWeight="800" letterSpacing="4">EARTH</text>
      <text x="540" y="1430" fill={C.white} textAnchor="middle" fontSize="26" fontWeight="800" letterSpacing="4" opacity={interpolate(f,[30,52],[0,1],clamp)}>LIGHT IS STILL ON ITS WAY</text>
    </svg>
    <Caption>The Sun disappears from the thought experiment — but its last light is still travelling toward us.</Caption>
  </AbsoluteFill>;
};

const Scene02: React.FC = () => {
  const f=useCurrentFrame();
  const pulse=.55+.12*Math.sin(f/10);
  return <AbsoluteFill>
    <Starfield frame={f}/>
    <Header tag="FIRST, A NECESSARY DISCLAIMER" index="02"/>
    <Headline>Could the Sun just disappear?</Headline>
    <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
      <circle cx="540" cy="910" r="285" fill="none" stroke={C.cyan} strokeOpacity=".16" strokeWidth="2" strokeDasharray="7 15"/>
      <circle cx="540" cy="910" r="225" fill="#0a2032" stroke="#39617b" strokeWidth="3"/>
      <Sun x={540} y={910} r={154} frame={f}/>
      <circle cx="540" cy="910" r={300+Math.sin(f/16)*9} fill="none" stroke={C.gold} strokeOpacity={pulse*.35} strokeWidth="3"/>
      <path d="M285 650 L795 1170 M795 650 L285 1170" stroke={C.red} strokeWidth="13" strokeLinecap="round" opacity=".82"/>
      <rect x="170" y="1260" width="740" height="108" rx="18" fill="rgba(255,119,94,.10)" stroke={C.red} strokeOpacity=".65" strokeWidth="2"/>
      <text x="540" y="1327" fill="#ff9a86" fontSize="31" fontWeight="900" textAnchor="middle" letterSpacing="4">PHYSICALLY IMPOSSIBLE</text>
    </svg>
    <div style={{position:'absolute',left:110,right:110,top:1470,textAlign:'center',fontFamily:'Arial,sans-serif',fontSize:26,color:C.muted,lineHeight:1.35}}>
      This is an idealized thought experiment — not something the Sun can actually do.
    </div>
    <Caption>For the experiment, imagine the Sun vanished instantly. Then ask what Earth would observe.</Caption>
  </AbsoluteFill>;
};

const Scene03: React.FC = () => {
  const f=useCurrentFrame();
  const p=interpolate(f,[0,300],[0,1],clamp);
  return <AbsoluteFill>
    <Starfield frame={f} warm/>
    <Header tag="THE FIRST EIGHT MINUTES" index="03"/>
    <Headline>We would still see the Sun.</Headline>
    <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
      <ellipse cx="540" cy="940" rx="400" ry="310" fill="none" stroke={C.cyan} strokeOpacity=".18" strokeWidth="3" strokeDasharray="8 18"/>
      <Sun x={210} y={910} r={112} frame={f}/>
      <Earth x={880} y={910} r={92} frame={f} lit/>
      <path d="M330 910 H760" stroke={C.gold} strokeWidth="5" strokeOpacity=".32" strokeDasharray="10 18"/>
      {Array.from({length:18},(_,i)=>{
        const x=330+Math.min(430,((f*4+i*29)%430));
        return <g key={i} opacity={p}>
          <path d={'M'+(x-30)+' 910 L'+x+' 910'} stroke={C.gold} strokeWidth="4" opacity=".55"/>
          <circle cx={x} cy={910+Math.sin(i*2+f/9)*8} r={i%4===0?9:5} fill={C.ice}/>
        </g>;
      })}
      <text x="210" y="1110" fill={C.gold} textAnchor="middle" fontSize="23" fontWeight="800" letterSpacing="3">SUN</text>
      <text x="880" y="1110" fill={C.cyan} textAnchor="middle" fontSize="23" fontWeight="800" letterSpacing="3">EARTH</text>
      <rect x="170" y="1250" width="740" height="230" rx="28" fill="#071a29" stroke={C.cyan} strokeOpacity=".45" strokeWidth="3"/>
      <text x="540" y="1325" textAnchor="middle" fill={C.muted} fontSize="25" fontWeight="800" letterSpacing="4">SUNLIGHT TRAVEL TIME</text>
      <text x="540" y="1430" textAnchor="middle" fill={C.white} fontSize="94" fontWeight="900">08:20</text>
      <text x="540" y="1480" textAnchor="middle" fill={C.gold} fontSize="21" fontWeight="800" letterSpacing="3">MINUTES : SECONDS</text>
    </svg>
    <Caption>Sunlight takes about eight minutes and twenty seconds to reach Earth. Until then, the Sun still looks normal.</Caption>
  </AbsoluteFill>;
};

const Scene04: React.FC = () => {
  const f=useCurrentFrame();
  const radius=interpolate(f,[0,320],[40,520],clamp);
  return <AbsoluteFill>
    <Starfield frame={f}/>
    <Header tag="GRAVITY HAS A SPEED LIMIT" index="04"/>
    <Headline>Gravity's changes don't arrive instantly.</Headline>
    <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
      <Sun x={245} y={960} r={102} frame={f}/>
      <Earth x={830} y={960} r={76} frame={f} lit/>
      <circle cx="245" cy="960" r={radius} fill="none" stroke={C.cyan} strokeWidth="5" strokeOpacity=".7"/>
      <circle cx="245" cy="960" r={radius*.72} fill="none" stroke={C.cyan} strokeWidth="2" strokeOpacity=".3"/>
      <path d="M245 960 Q540 730 830 960" fill="none" stroke={C.gold} strokeWidth="3" strokeDasharray="9 16" opacity=".55"/>
      <path d="M245 960 L830 960" stroke={C.white} strokeOpacity=".16" strokeWidth="2" strokeDasharray="8 14"/>
      <text x="245" y="1130" fill={C.gold} textAnchor="middle" fontSize="23" fontWeight="800">SUN</text>
      <text x="830" y="1085" fill={C.cyan} textAnchor="middle" fontSize="23" fontWeight="800">EARTH</text>
      <rect x="115" y="1260" width="850" height="170" rx="24" fill="#071a29" stroke={C.cyan} strokeOpacity=".4" strokeWidth="2"/>
      <text x="540" y="1328" textAnchor="middle" fill={C.muted} fontSize="23" fontWeight="800" letterSpacing="3">CHANGE IN GRAVITATIONAL FIELD</text>
      <text x="540" y="1390" textAnchor="middle" fill={C.white} fontSize="40" fontWeight="900">TRAVELS AT THE SPEED OF LIGHT</text>
    </svg>
    <Caption>Changes in the Sun's gravitational field also travel at the speed of light — so Earth keeps orbiting until that change arrives.</Caption>
  </AbsoluteFill>;
};

const Scene05: React.FC = () => {
  const f=useCurrentFrame();
  const dark=interpolate(f,[0,55,120,210],[0,.15,.92,1],clamp);
  return <AbsoluteFill>
    <Starfield frame={f}/>
    <Header tag="THE MOMENT THE NEWS ARRIVES" index="05"/>
    <Headline>Then, daylight disappears.</Headline>
    <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
      <Earth x={540} y={920} r={250} frame={f} lit={dark<.55}/>
      <circle cx="540" cy="920" r="270" fill="#020713" opacity={dark}/>
      <path d="M540 610 A310 310 0 0 1 540 1230" fill="none" stroke={C.cyan} strokeWidth="5" opacity={1-dark}/>
      <path d="M540 610 A310 310 0 0 0 540 1230" fill="none" stroke={C.gold} strokeWidth="5" opacity={1-dark}/>
      <text x="540" y="1300" fill={C.muted} textAnchor="middle" fontSize="26" fontWeight="800" letterSpacing="4" opacity={dark}>THE SUN IS NO LONGER VISIBLE</text>
      <rect x="175" y="1390" width="730" height="5" fill={C.cyan} opacity={1-dark}/>
      <text x="540" y="1465" fill={C.white} textAnchor="middle" fontSize="30" fontWeight="800" opacity={dark}>THE GRAVITATIONAL CHANGE HAS ARRIVED</text>
    </svg>
    <Caption>When the change reaches Earth, the sunlight is gone — and the Sun's gravitational influence no longer keeps Earth in its orbit.</Caption>
  </AbsoluteFill>;
};

const Scene06: React.FC = () => {
  const f=useCurrentFrame();
  const x=interpolate(f,[0,400],[420,760],clamp);
  const y=interpolate(f,[0,400],[900,570],clamp);
  const angle=-38;
  return <AbsoluteFill>
    <Starfield frame={f}/>
    <Header tag="EARTH DOES NOT STOP" index="06"/>
    <Headline>Earth keeps moving.</Headline>
    <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
      <path d="M540 690 C800 760 890 1030 720 1210" fill="none" stroke={C.red} strokeWidth="4" strokeDasharray="12 18" opacity=".45"/>
      <path d="M350 1110 L850 490" fill="none" stroke={C.cyan} strokeWidth="5" strokeDasharray="14 16" opacity=".8"/>
      <path d="M790 510 L850 490 L840 555" fill="none" stroke={C.cyan} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <g transform={'translate('+x+' '+y+')'}>
        <Earth x={0} y={0} r={92} frame={f} lit={false}/>
      </g>
      <text x="245" y="1210" fill={C.red} fontSize="22" fontWeight="800" letterSpacing="3">OLD CURVED ORBIT</text>
      <text x="670" y="420" fill={C.cyan} fontSize="22" fontWeight="800" letterSpacing="3">STRAIGHT-LINE PATH</text>
      <rect x="150" y="1280" width="780" height="210" rx="24" fill="#071a29" stroke={C.cyan} strokeOpacity=".45" strokeWidth="2"/>
      <text x="540" y="1350" fill={C.muted} textAnchor="middle" fontSize="24" fontWeight="800" letterSpacing="4">EARTH'S MEAN ORBITAL SPEED</text>
      <text x="540" y="1450" fill={C.white} textAnchor="middle" fontSize="74" fontWeight="900">≈ 30 km/s</text>
    </svg>
    <Caption>Earth doesn't stop or fall toward the Sun. It continues in a straight line, in the direction it was already moving.</Caption>
  </AbsoluteFill>;
};

const Scene07: React.FC = () => {
  const f=useCurrentFrame();
  const a=interpolate(f,[0,30],[0,1],clamp);
  return <AbsoluteFill>
    <Starfield frame={f} warm/>
    <Header tag="THE UNIVERSE HAS A SPEED LIMIT" index="07"/>
    <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
      <circle cx="540" cy="780" r={270+Math.sin(f/8)*8} fill="none" stroke={C.cyan} strokeOpacity=".12" strokeWidth="3"/>
      <circle cx="540" cy="780" r="190" fill="none" stroke={C.gold} strokeOpacity=".2" strokeWidth="2" strokeDasharray="8 20"/>
      <path d="M160 780 H920" stroke={C.cyan} strokeWidth="4" strokeOpacity=".5" strokeDasharray="12 20" strokeDashoffset={-f*3}/>
      <circle cx="540" cy="780" r="38" fill={C.cyan} opacity=".15"/>
      <circle cx="540" cy="780" r="13" fill={C.white}/>
      <text x="540" y="1160" textAnchor="middle" fill={C.white} fontSize="58" fontWeight="900" opacity={a}>NOT EVEN GRAVITY</text>
      <text x="540" y="1240" textAnchor="middle" fill={C.cyan} fontSize="58" fontWeight="900" opacity={a}>OUTRUNS LIGHT.</text>
      <text x="540" y="1340" textAnchor="middle" fill={C.muted} fontSize="24" fontWeight="800" letterSpacing="5" opacity={a}>HISTORYFORGE / SCIENCE</text>
    </svg>
  </AbsoluteFill>;
};

export const SunVanished: React.FC = () => (
  <AbsoluteFill style={{backgroundColor:C.ink}}>
    <Audio src={staticFile('audio/sun-vanished-vo.mp3')} volume={1}/>
    <Sequence from={0} durationInFrames={90}><Scene01/></Sequence>
    <Sequence from={90} durationInFrames={240}><Scene02/></Sequence>
    <Sequence from={330} durationInFrames={330}><Scene03/></Sequence>
    <Sequence from={660} durationInFrames={330}><Scene04/></Sequence>
    <Sequence from={990} durationInFrames={240}><Scene05/></Sequence>
    <Sequence from={1230} durationInFrames={420}><Scene06/></Sequence>
    <Sequence from={1650} durationInFrames={150}><Scene07/></Sequence>
  </AbsoluteFill>
);
