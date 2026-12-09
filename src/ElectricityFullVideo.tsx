import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate} from 'remotion';

const CYAN = '#48DDF2';
const ICE = '#DDFBFF';
const GOLD = '#FFC95E';
const PURPLE = '#B88BFF';
const MUTED = '#718391';
const BG = '#030609';
const clamp = {extrapolateLeft:'clamp' as const, extrapolateRight:'clamp' as const};

const titles = [
 'ELECTRICITY IS EVERYWHERE','WHAT MOVES THROUGH A WIRE?','THE COMMON PICTURE','BUT THAT IS NOT THE STORY',
 'CHARGES ARE ALREADY INSIDE','RANDOM MOTION','VOLTAGE CHANGES THE PICTURE','A TINY NET DRIFT',
 'THE FIELD SIGNAL','ONE COMPLETE CIRCUIT','FIELDS AROUND A WIRE','ENERGY MOVES THROUGH THE FIELD',
 'THE BATTERY MAINTAINS VOLTAGE','THE DEVICE RECEIVES ENERGY','A SIGNAL SPREADS THROUGH THE CIRCUIT',
 'NOT ONE ELECTRON RACING','THE CIRCUIT WORKS AS ONE','CHARGES RESPOND TO FIELDS',
 'ENERGY POWERS THE DEVICE','WHAT ELECTRICITY REALLY IS'
];

const Stroke:React.FC<{d:string;color?:string;width?:number;opacity?:number;dash?:string;offset?:number}> = ({d,color=CYAN,width=5,opacity=1,dash,offset=0}) =>
 <path d={d} fill="none" stroke={color} strokeWidth={width} opacity={opacity} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} strokeDashoffset={offset}/>;
const Dot:React.FC<{x:number;y:number;r?:number;color?:string;opacity?:number}> = ({x,y,r=9,color=ICE,opacity=1}) =>
 <circle cx={x} cy={y} r={r} fill={color} opacity={opacity}/>;
const Ring:React.FC<{x:number;y:number;r:number;color?:string;opacity?:number;width?:number}> = ({x,y,r,color=CYAN,opacity=.7,width=3}) =>
 <circle cx={x} cy={y} r={r} fill="none" stroke={color} strokeWidth={width} opacity={opacity}/>;
const Arrow:React.FC<{x:number;y:number;dx:number;dy:number;color?:string;width?:number}> = ({x,y,dx,dy,color=GOLD,width=4}) =>
 <g><Stroke d={'M'+x+' '+y+' l'+dx+' '+dy} color={color} width={width}/><Stroke d={'M'+(x+dx-11)+' '+(y+dy-2)+' l11 2 -2 -11'} color={color} width={width}/></g>;
const Tag:React.FC<{x:number;y:number;children:React.ReactNode;color?:string;size?:number;anchor?:'start'|'middle'|'end'}> = ({x,y,children,color=ICE,size=27,anchor='middle'}) =>
 <text x={x} y={y} fill={color} fontSize={size} fontWeight="600" letterSpacing="2" textAnchor={anchor}>{children}</text>;
const Electron:React.FC<{x:number;y:number;r?:number}> = ({x,y,r=11}) =>
 <g><Ring x={x} y={y} r={r+7} color={CYAN} opacity={.42} width={2}/><Dot x={x} y={y} r={r} color={ICE}/></g>;

const SceneArt:React.FC<{s:number;f:number}> = ({s,f}) => {
 const t=f/90;
 const drift=(f*0.34)%500;
 const pulse=(f*5.2)%760;
 switch(s){
  case 0: return <g>
   <path d="M240 990 V740 L540 535 L840 740 V990" fill="none" stroke={CYAN} strokeWidth="6" strokeLinejoin="round"/>
   <path d="M410 990 V820 Q540 700 670 820 V990" fill="none" stroke={PURPLE} strokeWidth="5"/>
   <rect x="455" y="855" width="170" height="135" rx="9" fill="none" stroke={GOLD} strokeWidth="5"/>
   <path d="M540 855 V990 M455 920 H625" stroke={GOLD} strokeWidth="3" opacity=".7"/>
   <g transform={'translate(0 '+(-8*Math.sin(f/9))+')'}><Ring x={540} y={610} r={42} color={GOLD}/><path d="M520 612 Q540 560 560 612 L550 642 H530 Z" fill="none" stroke={GOLD} strokeWidth="5"/><path d="M530 650 H550 M532 662 H548" stroke={GOLD} strokeWidth="4"/></g>
   <g><path d="M205 1085 H875" stroke={MUTED} strokeWidth="2" opacity=".45"/><Tag x={540} y={1160} color={MUTED} size={22}>LIGHT • HEAT • MOTION • COMPUTING</Tag></g>
  </g>;
  case 1: return <g>
   <path d="M105 850 C290 760 760 930 975 835" fill="none" stroke={CYAN} strokeWidth="112" strokeLinecap="round" opacity=".12"/>
   <path d="M105 850 C290 760 760 930 975 835" fill="none" stroke={CYAN} strokeWidth="72" strokeLinecap="round" opacity=".22"/>
   <path d="M105 850 C290 760 760 930 975 835" fill="none" stroke={ICE} strokeWidth="3" strokeLinecap="round" opacity=".75"/>
   <path d="M105 850 C290 760 760 930 975 835" fill="none" stroke={PURPLE} strokeWidth="2" strokeDasharray="10 18" strokeDashoffset={-pulse}/>
   <g transform={'translate('+(-20+((f*2.2)%45))+' 0)'}><Electron x={300} y={805} r={8}/><Electron x={610} y={875} r={8}/></g>
   <path d="M690 780 L770 650" stroke={GOLD} strokeWidth="3" strokeDasharray="7 9"/>
   <circle cx="820" cy="590" r="205" fill="#06131B" stroke={GOLD} strokeWidth="4"/>
   <circle cx="820" cy="590" r="168" fill="none" stroke={CYAN} strokeWidth="17" opacity=".5"/>
   <circle cx="820" cy="590" r="132" fill="none" stroke={PURPLE} strokeWidth="12" opacity=".65"/>
   <circle cx="820" cy="590" r="98" fill="#102B37" stroke={CYAN} strokeWidth="4"/>
   {[0,1,2,3,4,5,6].map(i=>{const a=i*Math.PI*2/7+f*.006;return <g key={i}><circle cx={820+Math.cos(a)*48} cy={590+Math.sin(a)*48} r="28" fill="#0B1D26" stroke={GOLD} strokeWidth="3"/><circle cx={820+Math.cos(a)*48} cy={590+Math.sin(a)*48} r="9" fill={ICE}/></g>})}
   <circle cx="820" cy="590" r="18" fill={GOLD}/>
   <path d="M610 820 L700 730" stroke={GOLD} strokeWidth="3" strokeDasharray="6 8"/>
   <Tag x={820} y={850} color={GOLD} size={22}>CROSS-SECTION</Tag>
   <Tag x={540} y={1135} color={ICE} size={24}>OUTER INSULATION • METAL CORE • MOBILE CHARGES</Tag>
  </g>;
  case 2: return <g>
   <g>
    <path d="M250 1110 L430 510 L610 1110 M300 940 H560 M325 850 H535 M350 760 H510 M375 670 H485 M400 580 H460" fill="none" stroke={PURPLE} strokeWidth="7" strokeLinejoin="round"/>
    <path d="M250 1110 L560 940 L300 940 L535 850 L325 850 L510 760 L350 760 L485 670 L375 670 L460 580" fill="none" stroke={CYAN} strokeWidth="4"/>
    <path d="M610 1110 L300 940 L560 940 L325 850 L535 850 L350 760 L510 760 L375 670 L485 670 L430 510" fill="none" stroke={CYAN} strokeWidth="4"/>
    <path d="M190 650 H670 M220 710 H640" stroke={GOLD} strokeWidth="9" strokeLinecap="round"/>
    <path d="M280 650 V690 M580 650 V690" stroke={GOLD} strokeWidth="8"/>
    {[280,580].map(x=><g key={x}><path d={'M'+x+' 690 v26 m-17 0 h34 m-26 13 h18 m-13 13 h8'} stroke={ICE} strokeWidth="5" fill="none"/><circle cx={x} cy="742" r="8" fill={GOLD}/></g>)}
    <path d="M190 650 C90 600 65 600 25 600 M670 650 C770 600 810 600 865 600" stroke={CYAN} strokeWidth="4" fill="none"/>
    <path d="M250 1110 H610 M330 1110 L430 510 L530 1110" stroke={GOLD} strokeWidth="3" opacity=".65"/>
    <Tag x={430} y={1190} color={MUTED} size={22}>HIGH-VOLTAGE TRANSMISSION TOWER</Tag>
   </g>
   <g>
    <path d="M690 880 H955 V1040 H690 Z" fill="#08141C" stroke={GOLD} strokeWidth="4"/>
    <path d="M725 880 V1040 M920 880 V1040" stroke={PURPLE} strokeWidth="4"/>
    <path d="M690 920 H955 M690 1000 H955" stroke={CYAN} strokeWidth="3" opacity=".7"/>
    <path d="M710 860 l-20 -25 m50 25 l-20 -25 m50 25 l-20 -25 m50 25 l-20 -25 m50 25 l-20 -25" stroke={ICE} strokeWidth="3"/>
    <Tag x={820} y={1100} color={GOLD} size={21}>GRID CONNECTION</Tag>
   </g>
   <path d="M110 1280 H970" stroke={MUTED} strokeWidth="2" opacity=".3"/>
   <Tag x={540} y={1350} color={ICE} size={24}>POWER STATIONS • TRANSMISSION LINES • HOMES</Tag>
  </g>;
  case 3: return <g>
   <path d="M170 800 H910" stroke={MUTED} strokeWidth="30" strokeLinecap="round" opacity=".4"/>
   {[0,1,2,3,4,5,6].map(i=><Electron key={i} x={235+i*95} y={800} r={10}/>)}
   <path d="M260 680 L820 940 M820 680 L260 940" stroke={GOLD} strokeWidth="13" strokeLinecap="round"/>
   <Ring x={540} y={810} r={335} color={GOLD} opacity={.35} width={3}/>
   <Tag x={540} y={1190} color={GOLD} size={25}>NOT A TRAIN OF PARTICLES RACING HOME</Tag>
  </g>;
  case 4: return <g>
   <rect x="130" y="610" width="820" height="470" rx="34" fill="#07131A" stroke={CYAN} strokeWidth="5"/>
   {Array.from({length:8},(_,row)=>Array.from({length:12},(_,col)=><Electron key={row+'-'+col} x={190+col*64} y={665+row*52} r={7}/>))}
   <path d="M130 1160 H950" stroke={PURPLE} strokeWidth="3" opacity=".6"/>
   <Tag x={540} y={1230} color={ICE} size={25}>BILLIONS OF MOBILE CHARGES</Tag>
  </g>;
  case 5: return <g>
   <rect x="140" y="610" width="800" height="500" rx="30" fill="#07131A" stroke={MUTED} strokeWidth="3"/>
   {Array.from({length:18},(_,i)=>{const x=205+(i%6)*135,y=680+Math.floor(i/6)*140, a=((i*71+f*5)%360)*Math.PI/180;return <g key={i}><Electron x={x} y={y} r={8}/><Arrow x={x} y={y} dx={Math.cos(a)*45} dy={Math.sin(a)*45} color={i%3===0?GOLD:PURPLE} width={3}/></g>})}
   <Tag x={540} y={1210} color={MUTED} size={24}>MOTION IN MANY DIRECTIONS</Tag>
  </g>;
  case 6: return <g>
   <rect x="120" y="760" width="150" height="310" rx="20" fill="none" stroke={CYAN} strokeWidth="7"/>
   <path d="M195 710 V760 M160 890 H230 M195 855 V925" stroke={GOLD} strokeWidth="8" strokeLinecap="round"/>
   <Tag x={195} y={1120} color={GOLD} size={24}>VOLTAGE</Tag>
   {[0,1,2,3,4].map(i=><path key={i} d={'M300 '+(700+i*95)+' C450 '+(560+i*95)+' 650 '+(560+i*95)+' 820 '+(700+i*95)} fill="none" stroke={PURPLE} strokeWidth="3" opacity=".75"/>)}
   <path d="M820 760 H930 V1070 H820" fill="none" stroke={CYAN} strokeWidth="6"/>
   <Tag x={630} y={1180} color={PURPLE} size={24}>AN ELECTRIC FIELD FORMS</Tag>
  </g>;
  case 7: return <g>
   <path d="M150 820 H930" stroke={CYAN} strokeWidth="55" opacity=".16" strokeLinecap="round"/><path d="M150 820 H930" stroke={CYAN} strokeWidth="4" strokeLinecap="round"/>
   {[0,1,2,3,4,5].map(i=><g key={i} transform={'translate('+((f*1.2)%70)+' 0)'}><Electron x={210+i*130} y={820} r={10}/></g>)}
   {[0,1,2,3].map(i=><Arrow key={i} x={285+i*190} y={960} dx={58} dy={0} color={GOLD} width={4}/>)}
   <Tag x={540} y={1100} color={GOLD} size={25}>A SMALL AVERAGE DRIFT</Tag>
  </g>;
  case 8: return <g>
   <path d="M120 900 C300 900 310 650 500 650 S700 1150 900 1150" fill="none" stroke={CYAN} strokeWidth="5" opacity=".5"/>
   <path d="M120 900 H930" stroke={MUTED} strokeWidth="38" opacity=".2" strokeLinecap="round"/>
   <path d="M120 900 H930" stroke={CYAN} strokeWidth="4" strokeLinecap="round"/>
   <g transform={'translate('+(-100+pulse)+' 0)'}><Ring x={170} y={900} r={70} color={GOLD} opacity={.9} width={5}/><Ring x={170} y={900} r={34} color={GOLD} opacity={.7}/></g>
   <Tag x={540} y={1110} color={GOLD} size={24}>THE FIELD SIGNAL PROPAGATES</Tag>
  </g>;
  case 9: return <g>
   <path d="M245 720 H835 V1110 H245 Z" fill="none" stroke={CYAN} strokeWidth="6"/>
   <rect x="170" y="810" width="75" height="210" rx="12" fill="none" stroke={GOLD} strokeWidth="6"/>
   <path d="M188 875 H227 M207 856 V894 M188 955 H227" stroke={GOLD} strokeWidth="5"/>
   <path d="M835 820 L870 780 L905 820 V900 Q905 940 870 940 Q835 940 835 900 Z" fill="none" stroke={PURPLE} strokeWidth="6"/>
   <path d="M855 940 V990 M885 940 V990" stroke={PURPLE} strokeWidth="5"/>
   <g transform={'translate(0 '+(Math.sin(f/8)*7)+')'}><Ring x={870} y={860} r={25} color={GOLD} opacity={.8}/></g>
   <Tag x={540} y={1210} color={ICE} size={24}>BATTERY • WIRE • BULB • CLOSED PATH</Tag>
  </g>;
  case 10: return <g>
   <path d="M140 900 H940" stroke={CYAN} strokeWidth="80" opacity=".18" strokeLinecap="round"/><path d="M140 900 H940" stroke={CYAN} strokeWidth="5"/>
   {[0,1,2,3,4].map(i=><g key={i}><ellipse cx="540" cy="900" rx={110+i*70} ry={75+i*50} fill="none" stroke={i%2?PURPLE:CYAN} strokeWidth="3" opacity={.75-i*.1} transform={'rotate('+(-8+i*4)+' 540 900)'}/></g>)}
   <Tag x={540} y={1210} color={ICE} size={24}>ELECTRIC + MAGNETIC FIELDS</Tag>
  </g>;
  case 11: return <g>
   <path d="M140 850 H940" stroke={CYAN} strokeWidth="60" opacity=".16" strokeLinecap="round"/><path d="M140 850 H940" stroke={CYAN} strokeWidth="4"/>
   {[0,1,2,3,4,5].map(i=><g key={i} transform={'translate('+((f*4+i*130)%780)+' 0)'}><Arrow x={140} y={790+i*24} dx={65} dy={0} color={i%2?PURPLE:GOLD} width={3}/></g>)}
   <path d="M180 620 C370 500 710 500 900 620 M180 1080 C370 1200 710 1200 900 1080" fill="none" stroke={PURPLE} strokeWidth="3" strokeDasharray="8 15"/>
   <Tag x={540} y={1280} color={GOLD} size={24}>ENERGY IS CARRIED BY THE FIELD</Tag>
  </g>;
  case 12: return <g>
   <rect x="300" y="650" width="480" height="480" rx="36" fill="#07131A" stroke={CYAN} strokeWidth="6"/>
   <path d="M540 650 V1130" stroke={MUTED} strokeWidth="3" strokeDasharray="8 12"/>
   {[0,1,2,3,4,5].map(i=><g key={i}><Dot x={365+i*34} y={740+(i%2)*100} color={CYAN} r={11}/><Dot x={610+i*25} y={880+(i%3)*45} color={GOLD} r={11}/></g>)}
   <path d="M410 590 H670" stroke={GOLD} strokeWidth="6"/><path d="M410 575 V605 M670 575 V605" stroke={GOLD} strokeWidth="5"/>
   <Tag x={540} y={1210} color={ICE} size={24}>CHEMISTRY MAINTAINS THE POTENTIAL DIFFERENCE</Tag>
  </g>;
  case 13: return <g>
   <path d="M540 590 V740" stroke={CYAN} strokeWidth="5"/><path d="M490 740 Q420 810 455 920 Q470 980 540 980 Q610 980 625 920 Q660 810 590 740 Z" fill="none" stroke={GOLD} strokeWidth="7"/>
   <path d="M485 980 H595 M495 1010 H585 M505 1040 H575" stroke={GOLD} strokeWidth="7" strokeLinecap="round"/>
   <path d="M540 800 L510 875 H550 L525 940" stroke={PURPLE} strokeWidth="6" fill="none"/>
   {[0,1,2,3,4,5,6,7].map(i=><path key={i} d={'M540 '+(520+i*0)+' l'+(Math.cos(i*Math.PI/4)*250)+' '+(Math.sin(i*Math.PI/4)*250)} stroke={GOLD} strokeWidth="3" opacity=".45"/>)}
   <Tag x={540} y={1190} color={GOLD} size={24}>ELECTRICAL ENERGY → LIGHT + HEAT</Tag>
  </g>;
  case 14: return <g>
   <path d="M120 850 H960" stroke={CYAN} strokeWidth="42" opacity=".18" strokeLinecap="round"/><path d="M120 850 H960" stroke={CYAN} strokeWidth="4"/>
   {[0,1,2,3,4].map(i=><g key={i} transform={'translate('+((f*7+i*165)%900-80)+' 0)'}><Ring x={150} y={850} r={34+i*4} color={i%2?PURPLE:GOLD} opacity={.8} width={3}/></g>)}
   <Tag x={540} y={1100} color={ICE} size={24}>A COORDINATED SIGNAL SPREADS</Tag>
  </g>;
  case 15: return <g>
   <path d="M160 760 H920" stroke={CYAN} strokeWidth="45" opacity=".2" strokeLinecap="round"/><path d="M160 760 H920" stroke={CYAN} strokeWidth="4"/>
   <Electron x={260+f*.45} y={760} r={14}/>
   <Ring x={760} y={760} r={95} color={GOLD} opacity={.9} width={5}/>
   <path d="M260 940 H380" stroke={PURPLE} strokeWidth="4"/><path d="M260 925 V955 M380 925 V955" stroke={PURPLE} strokeWidth="3"/>
   <Tag x={320} y={1020} color={PURPLE} size={22}>SLOW DRIFT</Tag>
   <path d="M620 940 H900" stroke={GOLD} strokeWidth="4"/><path d="M620 925 V955 M900 925 V955" stroke={GOLD} strokeWidth="3"/>
   <Tag x={760} y={1020} color={GOLD} size={22}>FAST SIGNAL</Tag>
  </g>;
  case 16: return <g>
   <path d="M245 670 H835 V1110 H245 Z" fill="none" stroke={CYAN} strokeWidth="5"/>
   <rect x="160" y="800" width="85" height="190" rx="10" fill="none" stroke={GOLD} strokeWidth="6"/>
   <path d="M182 865 H223 M202 845 V885 M182 935 H223" stroke={GOLD} strokeWidth="5"/>
   <path d="M835 790 L875 750 L915 790 V900 Q915 945 875 945 Q835 945 835 900 Z" fill="none" stroke={PURPLE} strokeWidth="6"/>
   <path d="M855 945 V995 M895 945 V995" stroke={PURPLE} strokeWidth="5"/>
   {[0,1,2,3,4].map(i=><g key={i} transform={'translate('+((f*4+i*150)%720)+' 0)'}><Ring x={260} y={670+i*80} r={13} color={GOLD} opacity={.9}/></g>)}
   <Tag x={540} y={1220} color={ICE} size={24}>SOURCE → FIELD → LOAD</Tag>
  </g>;
  case 17: return <g>
   <rect x="145" y="650" width="790" height="470" rx="32" fill="#07131A" stroke={CYAN} strokeWidth="4"/>
   {Array.from({length:7},(_,row)=>Array.from({length:7},(_,col)=>{const x=220+col*105,y=720+row*55, a=((col*37+row*59+f*2)%360)*Math.PI/180;return <g key={row+'-'+col}><Electron x={x} y={y} r={7}/><Arrow x={x} y={y} dx={Math.cos(a)*23+24} dy={Math.sin(a)*20} color={PURPLE} width={2}/></g>}))}
   <Tag x={540} y={1230} color={ICE} size={24}>FIELD RESPONSE CREATES A NET DRIFT</Tag>
  </g>;
  case 18: return <g>
   <path d="M160 850 H460" stroke={CYAN} strokeWidth="38" opacity=".18"/><path d="M160 850 H460" stroke={CYAN} strokeWidth="4"/>
   <path d="M460 850 V710 H600" stroke={CYAN} strokeWidth="4" fill="none"/>
   <path d="M600 710 Q680 630 760 710 Q840 790 760 870 Q680 950 600 870 Z" fill="none" stroke={GOLD} strokeWidth="7"/>
   <path d="M630 890 V980 M730 890 V980 M650 980 H710" stroke={GOLD} strokeWidth="6"/>
   <g transform={'translate(700 790) scale('+(1+0.06*Math.sin(f/8))+') translate(-700 -790)'}><Ring x={700} y={790} r={145} color={GOLD} opacity={.6}/></g>
   <Tag x={540} y={1150} color={GOLD} size={24}>THE DEVICE USES THE TRANSFERRED ENERGY</Tag>
  </g>;
  default: return <g>
   <Ring x={540} y={850} r={260} color={CYAN} opacity={.8} width={5}/>
   <Ring x={540} y={850} r={185} color={PURPLE} opacity={.7} width={4}/>
   <Dot x={540} y={850} r={24} color={GOLD}/>
   {[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4+f*.012;return <g key={i}><Electron x={540+Math.cos(a)*220} y={850+Math.sin(a)*150} r={9}/></g>})}
   <path d="M540 570 V720 M540 980 V1130" stroke={GOLD} strokeWidth="4"/>
   <Tag x={540} y={1210} color={ICE} size={24}>CHARGES RESPOND • FIELDS TRANSFER ENERGY</Tag>
  </g>;
 }
};

export const ElectricityFullVideo:React.FC = () => {
 const frame=useCurrentFrame();
 const scene=Math.min(19,Math.floor(frame/90));
 const local=frame%90;
 const enter=interpolate(local,[0,12],[0,1],clamp);
 const exit=interpolate(local,[76,90],[1,0],clamp);
 const title=titles[scene];
 return <AbsoluteFill style={{backgroundColor:BG,fontFamily:'Arial,Helvetica,sans-serif'}}>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',inset:0}}>
   <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#030609"/><stop offset="50%" stopColor="#071018"/><stop offset="100%" stopColor="#030609"/></linearGradient>
   </defs>
   <rect width="1080" height="1920" fill="url(#fade)"/>
   <path d="M90 310 H990" stroke={MUTED} strokeWidth="1.5" opacity=".35"/>
   <text x="540" y="150" textAnchor="middle" fill={MUTED} fontSize="25" fontWeight="700" letterSpacing="8">HISTORYFORGE  /  PHYSICS</text>
   <text x="540" y="245" textAnchor="middle" fill={ICE} fontSize="39" fontWeight="700" letterSpacing="3" opacity={enter*exit}>{title}</text>
   <g opacity={enter*exit} transform={'translate(0 '+((1-enter)*28)+')'}><SceneArt s={scene} f={local}/></g>
   </svg>
  <Audio src={staticFile('audio/voiceover.wav')} volume={1}/>
  <Audio src={staticFile('audio/music.wav')} volume={0.15}/>
 </AbsoluteFill>;
};
