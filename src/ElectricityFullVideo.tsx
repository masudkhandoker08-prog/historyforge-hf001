import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

const C = '#35cfff';
const P = '#c9f5ff';
const BG = '#040b17';
const clamp = {extrapolateLeft:'clamp' as const, extrapolateRight:'clamp' as const};
const captions = [
 {from:0,to:225,text:'You use electricity every single day.\\nBut what is actually flowing through a wire?'},
 {from:225,to:480,text:'Most people imagine tiny particles racing\\nfrom a power station to your home.\\nBut that is not how it works.'},
 {from:480,to:870,text:'Billions of electrons are already inside the wire.\\nA voltage creates an electric field\\nthat makes them drift.'},
 {from:870,to:1260,text:'The electrons themselves usually drift slowly.\\nYet energy can travel through the electromagnetic\\nfield around the circuit very quickly.'},
 {from:1260,to:1590,text:'Energy is transferred through electromagnetic\\nfields surrounding the circuit.'},
 {from:1590,to:1800,text:'It is not one electron racing to your phone.\\nIt is a coordinated transfer of energy.\\nFollow HistoryForge for more science.'},
];
const Line:React.FC<{d:string;w?:number;op?:number;dash?:string}> = ({d,w=5,op=1,dash}) => <path d={d} fill="none" stroke={C} strokeWidth={w} opacity={op} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash}/>;
const Arrow:React.FC<{x:number;y:number;dx:number;dy:number;op?:number}> = ({x,y,dx,dy,op=1}) => <g opacity={op}><path d={'M'+x+' '+y+' l'+dx+' '+dy} stroke={P} strokeWidth="5" fill="none" strokeLinecap="round"/><path d={'M'+(x+dx-12)+' '+(y+dy-3)+' l12 3 -3 -12'} stroke={P} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>;
const Electron:React.FC<{x:number;y:number;r?:number}> = ({x,y,r=12}) => <g><circle cx={x} cy={y} r={r+9} fill="none" stroke={C} strokeWidth="2" opacity=".4"/><circle cx={x} cy={y} r={r} fill={P}/></g>;
const Label:React.FC<{x?:number;y:number;children:React.ReactNode;size?:number}> = ({x=540,y,children,size=32}) => <text x={x} y={y} fill={P} textAnchor="middle" fontSize={size} fontWeight="700" letterSpacing="3">{children}</text>;

const Art:React.FC<{s:number;f:number}> = ({s,f}) => {
 const pulse=(f*11)%650;
 if(s===0) return <g>
  <rect x="85" y="290" width="910" height="1040" rx="20" fill="none" stroke={C} strokeWidth="5" opacity=".45"/>
  <Line d="M90 1110 H990 M540 290 V390" op={.6}/>
  <path d="M455 400 Q540 345 625 400 L660 470 Q540 510 420 470 Z" fill="none" stroke={C} strokeWidth="6"/>
  <circle cx="540" cy="470" r="30" fill={P}/><circle cx="540" cy="470" r="170" fill={C} opacity=".08"/>
  <rect x="205" y="900" width="270" height="190" rx="12" fill="none" stroke={C} strokeWidth="6"/><rect x="225" y="920" width="230" height="145" fill={C} opacity=".15"/>
  <rect x="700" y="930" width="100" height="170" rx="18" fill="none" stroke={C} strokeWidth="6"/><path d="M750 1100 V1140 H840" stroke={C} strokeWidth="5" fill="none"/>
  <path d="M90 1330 H990" stroke={C} strokeWidth="5"/><Label y={1420}>ONE SWITCH. A WHOLE ROOM LIGHTS UP.</Label>
 </g>;
 if(s===1) return <g>
  <Label y={500}>ZOOM INTO THE POWER CABLE</Label>
  <path d="M100 850 C300 780 760 920 980 840" stroke={C} strokeWidth="110" fill="none" strokeLinecap="round"/>
  <path d="M100 850 C300 780 760 920 980 840" stroke={P} strokeWidth="5" fill="none" strokeDasharray="18 24"/>
  <circle cx="540" cy="850" r="245" fill={BG} stroke={P} strokeWidth="7"/><circle cx="540" cy="850" r="205" fill="none" stroke={C} strokeWidth="30" opacity=".3"/>
  <circle cx="540" cy="850" r="155" fill="none" stroke={C} strokeWidth="4" strokeDasharray="10 12"/>
  <Label y={1190}>INSIDE THE METAL</Label>
 </g>;
 if(s===2) return <g>
  <Label y={500}>THE COMMON MENTAL PICTURE</Label>
  <path d="M150 850 H930" stroke={C} strokeWidth="34" strokeLinecap="round"/>
  {Array.from({length:9},(_,i)=><Electron key={i} x={170+((pulse+i*92)%760)} y={850}/>)}
  <Arrow x={250} y={710} dx={480} dy={0}/><path d="M760 660 L850 850 L760 1040" fill="none" stroke={P} strokeWidth="5" opacity=".8"/>
  <Label y={1170}>TINY PARTICLES RACING ALL THE WAY?</Label><Label y={1240} size={28}>THAT PICTURE IS MISLEADING</Label>
 </g>;
 if(s===3) return <g>
  <Label y={480}>THE ELECTRONS ARE ALREADY THERE</Label>
  <rect x="120" y="620" width="840" height="560" rx="60" fill={C} opacity=".04" stroke={C} strokeWidth="6"/>
  {Array.from({length:7},(_,i)=>Array.from({length:9},(_,j)=><g key={i+'-'+j}><circle cx={190+j*88} cy={700+i*64} r="22" fill="none" stroke={C} strokeWidth="3" opacity=".5"/><circle cx={190+j*88} cy={700+i*64} r="5" fill={C}/></g>))}
  {Array.from({length:20},(_,i)=><Electron key={i} x={160+(i%5)*175+(i%2)*28} y={750+Math.floor(i/5)*95}/>)}
  <Label y={1280}>A METAL IS ALREADY FULL OF MOBILE CHARGES</Label>
 </g>;
 if(s===4) return <g>
  <Label y={480}>WITHOUT A NET PUSH</Label>
  <rect x="120" y="610" width="840" height="600" rx="60" fill={C} opacity=".04" stroke={C} strokeWidth="5"/>
  {Array.from({length:16},(_,i)=>{const x=200+(i%4)*220,y=730+Math.floor(i/4)*125;const dx=Math.sin(f/4+i*2)*55,dy=Math.cos(f/4+i*3)*48;return <g key={i}><Electron x={x+dx} y={y+dy}/><Arrow x={x+dx} y={y+dy} dx={dx*.45} dy={dy*.45}/></g>})}
  <Label y={1310}>RANDOM MOTION IN MANY DIRECTIONS</Label>
 </g>;
 if(s===5) return <g>
  <Label y={470}>APPLY A VOLTAGE</Label>
  <rect x="145" y="700" width="160" height="350" rx="20" fill="none" stroke={C} strokeWidth="8"/><path d="M185 670 H265 M225 625 V670" stroke={C} strokeWidth="8"/>
  <Label x={225} y={850} size={58}>+</Label><Label x={225} y={980} size={58}>−</Label>
  <rect x="390" y="700" width="550" height="350" rx="60" fill={C} opacity=".04" stroke={C} strokeWidth="5"/>
  {Array.from({length:7},(_,i)=><g key={i}><Line d={'M'+(430+i*72)+' 750 V1000'} w={3} op={.6}/><Arrow x={430+i*72} y={820} dx={0} dy={120}/></g>)}
  <Label y={1190}>A FIELD IS ESTABLISHED THROUGH THE CIRCUIT</Label>
 </g>;
 if(s===6) return <g>
  <Label y={470}>RANDOM MOTION CONTINUES</Label>
  <rect x="120" y="630" width="840" height="520" rx="65" fill={C} opacity=".04" stroke={C} strokeWidth="5"/>
  {Array.from({length:14},(_,i)=>{const x=190+(i%7)*115,y=760+Math.floor(i/7)*230,dx=Math.sin(f/4+i*2)*42,dy=Math.cos(f/4+i)*38;return <g key={i}><Electron x={x+dx} y={y+dy}/><Arrow x={x+dx} y={y+dy} dx={dx*.55} dy={dy*.55}/></g>})}
  <Label y={1270}>THERMAL MOTION DOES NOT DISAPPEAR</Label>
 </g>;
 if(s===7) return <g>
  <Label y={470}>BUT A SMALL DRIFT IS ADDED</Label>
  <rect x="120" y="630" width="840" height="520" rx="65" fill={C} opacity=".04" stroke={C} strokeWidth="5"/>
  {Array.from({length:14},(_,i)=>{const x=180+(i%7)*115+((f*.65+i*13)%45),y=760+Math.floor(i/7)*230+Math.sin(f/4+i)*22;return <g key={i}><Electron x={x} y={y}/><Arrow x={x-35} y={y-45} dx={42} dy={0} op={.8}/></g>})}
  <Label y={1270}>A TINY AVERAGE MOTION IN ONE DIRECTION</Label>
 </g>;
 if(s===8) return <g>
  <Label y={450}>TWO MOTIONS. ONE CONDUCTOR.</Label>
  <rect x="100" y="560" width="880" height="330" rx="42" fill={C} opacity=".04" stroke={C} strokeWidth="5"/>
  <Label y={625} size={27}>RANDOM MOTION</Label>
  {Array.from({length:9},(_,i)=>{const x=170+i*90,y=740+Math.sin(f/4+i*2)*40;return <g key={i}><Electron x={x} y={y} r={9}/><Arrow x={x} y={y} dx={Math.sin(i*2)*35} dy={Math.cos(i*3)*32}/></g>})}
  <rect x="100" y="950" width="880" height="300" rx="42" fill={C} opacity=".04" stroke={C} strokeWidth="5"/>
  <Label y={1020} size={27}>NET DRIFT</Label>
  {Array.from({length:8},(_,i)=><g key={i}><Electron x={180+i*100+((f*1.5)%40)} y={1120} r={9}/><Arrow x={160+i*100} y={1160} dx={65} dy={0}/></g>)}
  <Label y={1360}>THE AVERAGE MOTION IS SLOW</Label>
 </g>;
 if(s===9) return <g>
  <Label y={470}>NOW LOOK AT THE WHOLE CIRCUIT</Label>
  <rect x="160" y="650" width="140" height="300" rx="20" fill="none" stroke={C} strokeWidth="8"/><Label x={230} y={820} size={45}>+</Label><Label x={230} y={900} size={45}>−</Label>
  <path d="M300 710 H820 V1120 H230 V950" fill="none" stroke={C} strokeWidth="12" strokeLinejoin="round"/>
  <circle cx="820" cy="710" r="60" fill="none" stroke={P} strokeWidth="6"/><path d="M785 745 L855 675 M785 675 L855 745" stroke={P} strokeWidth="5"/>
  <Label y={1280}>BATTERY • WIRES • BULB • CLOSED PATH</Label>
 </g>;
 if(s===10) return <g>
  <Label y={460}>THE FIELD SURROUNDS THE WIRE</Label>
  <circle cx="540" cy="850" r="95" fill="none" stroke={P} strokeWidth="15"/><circle cx="540" cy="850" r="175" fill="none" stroke={C} strokeWidth="5" strokeDasharray="16 12"/><circle cx="540" cy="850" r="265" fill="none" stroke={C} strokeWidth="5" opacity=".7"/>
  {Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return <Arrow key={i} x={540+Math.cos(a)*190} y={850+Math.sin(a)*190} dx={-Math.sin(a)*50} dy={Math.cos(a)*50}/>})}
  <Label y={1280}>ELECTRIC AND MAGNETIC FIELDS</Label>
 </g>;
 if(s===11) return <g>
  <Label y={460}>ENERGY FLOWS IN THE FIELD</Label>
  <path d="M150 780 H930" stroke={C} strokeWidth="34" strokeLinecap="round"/>
  <path d="M150 780 H930" stroke={P} strokeWidth="4" strokeDasharray="15 25"/>
  {Array.from({length:7},(_,i)=>{const x=180+i*120;return <g key={i}><path d={'M'+x+' 780 C'+(x-40)+' 620 '+(x+40)+' 620 '+x+' 780'} fill="none" stroke={C} strokeWidth="5"/><path d={'M'+x+' 780 C'+(x+40)+' 940 '+(x-40)+' 940 '+x+' 780'} fill="none" stroke={C} strokeWidth="5"/><Arrow x={x-22} y={680} dx={35} dy={0}/></g>})}
  <Label y={1120}>FIELD PATTERN AROUND THE CONDUCTOR</Label><Label y={1190} size={27}>ENERGY IS NOT A PACKAGE OF FAST ELECTRONS</Label>
 </g>;
 if(s===12) return <g>
  <Label y={460}>ENERGY REACHES THE DEVICE</Label>
  <path d="M150 820 H700" stroke={C} strokeWidth="30" fill="none"/><path d="M700 820 V650" stroke={C} strokeWidth="8" fill="none"/>
  <circle cx="700" cy="590" r="90" fill={C} opacity=".08" stroke={P} strokeWidth="7"/><path d="M650 590 Q700 500 750 590 Q700 680 650 590" fill="none" stroke={P} strokeWidth="7"/>
  {Array.from({length:8},(_,i)=><Arrow key={i} x={180+i*65} y={700} dx={45} dy={0}/>)}
  <path d="M700 730 Q780 660 860 730 M700 790 Q790 850 880 790" fill="none" stroke={P} strokeWidth="4" opacity=".8"/>
  <Label y={1080}>THE BULB RECEIVES ENERGY</Label>
 </g>;
 if(s===13) return <g>
  <Label y={460}>THE BATTERY MAINTAINS THE VOLTAGE</Label>
  <rect x="300" y="650" width="480" height="470" rx="45" fill={C} opacity=".04" stroke={C} strokeWidth="7"/>
  <path d="M430 730 V1040 M650 730 V1040" stroke={P} strokeWidth="10"/><Label x={430} y={690} size={42}>+</Label><Label x={650} y={690} size={42}>−</Label>
  {Array.from({length:5},(_,i)=><g key={i}><circle cx={390+i*75} cy={880} r="16" fill={P}/><Arrow x={410+i*65} y={970} dx={0} dy={-55}/></g>)}
  <Label y={1270}>CHEMISTRY SEPARATES CHARGE</Label>
 </g>;
 if(s===14) return <g>
  <Label y={430}>THE COMPLETE ENERGY PATH</Label>
  <rect x="115" y="650" width="135" height="300" rx="18" fill="none" stroke={C} strokeWidth="8"/><Label x={182} y={810} size={44}>+</Label><Label x={182} y={890} size={44}>−</Label>
  <path d="M250 710 H850 V1120 H180 V950" stroke={C} strokeWidth="12" fill="none" strokeLinejoin="round"/>
  <circle cx="850" cy="710" r="60" fill="none" stroke={P} strokeWidth="7"/><path d="M810 670 L890 750 M890 670 L810 750" stroke={P} strokeWidth="5"/>
  <path d="M310 630 Q530 500 750 630 M310 1200 Q530 1320 750 1200" fill="none" stroke={C} strokeWidth="5" strokeDasharray="14 12"/>
  {Array.from({length:6},(_,i)=><Arrow key={i} x={310+i*85} y={710} dx={48} dy={0}/>)}
  <Label y={1400} size={28}>SOURCE → FIELD → LOAD</Label>
 </g>;
 if(s===15) return <g>
  <Label y={470}>THE BULB TURNS ELECTRICAL ENERGY INTO LIGHT</Label>
  <circle cx="540" cy="850" r="190" fill={C} opacity={.1}/><circle cx="540" cy="850" r="120" fill="none" stroke={P} strokeWidth="9"/><path d="M470 850 Q540 720 610 850 Q540 980 470 850" fill="none" stroke={P} strokeWidth="8"/><path d="M500 970 V1080 H580 V970" fill="none" stroke={C} strokeWidth="8"/>
  {Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return <Line key={i} d={'M'+(540+Math.cos(a)*155)+' '+(850+Math.sin(a)*155)+' L'+(540+Math.cos(a)*260)+' '+(850+Math.sin(a)*260)} w={4} op={.7}/>})}
  <Label y={1280}>ENERGY TRANSFER BECOMES VISIBLE</Label>
 </g>;
 if(s===16) return <g>
  <Label y={450}>SLOW CHARGE DRIFT. FAST SIGNAL.</Label>
  <rect x="100" y="610" width="880" height="270" rx="40" fill={C} opacity=".04" stroke={C} strokeWidth="5"/><Label y={680} size={27}>ELECTRONS: SLOW AVERAGE DRIFT</Label>
  {Array.from({length:7},(_,i)=><g key={i}><Electron x={170+i*115+((f*.4)%15)} y={780} r={9}/><Arrow x={170+i*115} y={825} dx={20} dy={0}/></g>)}
  <rect x="100" y="950" width="880" height="300" rx="40" fill={C} opacity=".04" stroke={C} strokeWidth="5"/><Label y={1020} size={27}>FIELD / SIGNAL: PROPAGATES MUCH FASTER</Label>
  <path d="M150 1140 H900" stroke={P} strokeWidth="8" strokeDasharray="24 18" strokeDashoffset={-f*18}/><Arrow x={180} y={1190} dx={650} dy={0}/>
  <Label y={1370} size={28}>NOT THE SAME SPEED, NOT THE SAME THING</Label>
 </g>;
 if(s===17) return <g>
  <Label y={440}>WATCH THE CIRCUIT WORK AS ONE SYSTEM</Label>
  <rect x="120" y="650" width="130" height="280" rx="18" fill="none" stroke={C} strokeWidth="8"/><Label x={185} y={810} size={40}>+</Label><Label x={185} y={890} size={40}>−</Label>
  <path d="M250 700 H850 V1120 H185 V930" fill="none" stroke={C} strokeWidth="12" strokeLinejoin="round"/>
  <circle cx="850" cy="700" r="62" fill={C} opacity={.08} stroke={P} strokeWidth="7"/><path d="M810 660 L890 740 M890 660 L810 740" stroke={P} strokeWidth="5"/>
  {Array.from({length:8},(_,i)=><Electron key={i} x={280+((f*1.8+i*90)%540)} y={700} r={8}/>)}
  <path d="M290 620 Q540 500 800 620 M290 1200 Q540 1320 800 1200" fill="none" stroke={P} strokeWidth="4" strokeDasharray="12 10"/>
  <Label y={1390} size={28}>CHARGE MOTION + FIELD ENERGY + DEVICE</Label>
 </g>;
 if(s===18) return <g>
  <Label y={470}>SO WHAT IS ELECTRICITY?</Label>
  <circle cx="540" cy="850" r="250" fill="none" stroke={C} strokeWidth="6"/><circle cx="540" cy="850" r="165" fill="none" stroke={P} strokeWidth="5" strokeDasharray="14 12"/>
  <Electron x={440} y={790}/><Electron x={650} y={900}/><Arrow x={420} y={1040} dx={210} dy={0}/>
  <Label y={1230} size={31}>CHARGES RESPOND TO FIELDS</Label><Label y={1300} size={31}>FIELDS TRANSFER ENERGY</Label>
 </g>;
 return <g>
  <Label y={570}>ELECTRICITY IS MORE THAN</Label><Label y={650}>FAST-MOVING ELECTRONS.</Label>
  <circle cx="540" cy="920" r="170" fill="none" stroke={C} strokeWidth="6"/><path d="M540 700 V1140 M320 920 H760" stroke={P} strokeWidth="5" opacity=".8"/>
  <Label y={1250}>IT IS A COORDINATED TRANSFER OF ENERGY.</Label><Label y={1370} size={28}>FOLLOW HISTORYFORGE FOR MORE SCIENCE</Label>
 </g>;
};

export const ElectricityFullVideo:React.FC = () => {
 const frame=useCurrentFrame(); const s=Math.min(19,Math.floor(frame/90)); const f=frame-s*90;
 const caption=captions.find(c=>frame>=c.from&&frame<c.to)?.text??'';
 const title=['EVERYDAY ELECTRICITY','INSIDE THE CABLE','THE MISLEADING PICTURE','CHARGES ALREADY IN THE WIRE','RANDOM MOTION','VOLTAGE CREATES A FIELD','RANDOM MOTION CONTINUES','NET DRIFT','TWO MOTIONS COMPARED','THE CIRCUIT','FIELD AROUND A WIRE','ENERGY IN THE FIELD','ENERGY REACHES THE LOAD','THE BATTERY','COMPLETE ENERGY PATH','LIGHT FROM ENERGY','DRIFT VS SIGNAL','THE WHOLE SYSTEM','THE TAKEAWAY','THE REAL EXPLANATION'][s];
 const zoom=s===0?interpolate(frame,[0,80],[.88,1],clamp):interpolate(f,[0,12,78,90],[.98,1.02,1.02,1],clamp);
 return <AbsoluteFill style={{backgroundColor:BG,fontFamily:'Arial,Helvetica,sans-serif'}}>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',inset:0}}>
   <defs><radialGradient id="bg"><stop offset="0%" stopColor="#0b2946"/><stop offset="100%" stopColor={BG}/></radialGradient><filter id="glow"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
   <rect width="1080" height="1920" fill="url(#bg)"/>
   <g opacity=".08" stroke={C} strokeWidth="1">{Array.from({length:18},(_,i)=><path key={i} d={'M'+(i*64)+' 0 V1920'}/>)}{Array.from({length:32},(_,i)=><path key={i} d={'M0 '+(i*64)+' H1080'}/>)}</g>
   <g filter="url(#glow)" transform={'translate(540 930) scale('+zoom+') translate(-540 -930)'}><Art s={s} f={f}/></g>
   <text x="540" y="135" textAnchor="middle" fill={P} fontSize="32" fontWeight="700" letterSpacing="8">HISTORYFORGE • SCIENCE</text>
   <text x="540" y="225" textAnchor="middle" fill={P} fontSize="38" fontWeight="700" letterSpacing="3">{title}</text>
   <rect x="70" y="1510" width="940" height="290" rx="28" fill="#020914" opacity=".96" stroke={C} strokeWidth="2"/>
   <text x="540" y="1590" textAnchor="middle" fill="#f0fbff" fontSize="35" fontWeight="700">{caption.split('\\n').map((line,i)=><tspan key={i} x="540" dy={i===0?0:48}>{line}</tspan>)}</text>
   <rect x="80" y="1840" width="920" height="7" rx="4" fill="#16334a"/><rect x="80" y="1840" width={920*frame/1800} height="7" rx="4" fill={C}/>
  </svg>
  <Audio src={staticFile('audio/voiceover.wav')} volume={1}/>
  <Audio src={staticFile('audio/music.wav')} volume={0.18}/>
  <Sequence from={18} durationInFrames={16}><Audio src={staticFile('audio/switch.wav')} volume={0.55}/></Sequence>
  <Sequence from={480} durationInFrames={45}><Audio src={staticFile('audio/pulse.wav')} volume={0.2}/></Sequence>
  <Sequence from={1260} durationInFrames={45}><Audio src={staticFile('audio/pulse.wav')} volume={0.2}/></Sequence>
 </AbsoluteFill>;
};
