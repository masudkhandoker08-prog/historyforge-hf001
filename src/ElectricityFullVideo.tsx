import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

const C = '#35cfff';
const P = '#c9f5ff';
const GOLD = '#ffc75e';
const MAGENTA = '#e16bff';
const BG = '#040b17';
const clamp = {extrapolateLeft:'clamp' as const, extrapolateRight:'clamp' as const};
const captions = [
 {from:0,to:225,text:'You use electricity every single day.\\nBut have you ever wondered what is flowing through a wire?'},
 {from:225,to:480,text:'Most people imagine tiny particles racing\\nfrom a power station to your home.\\nBut that is not how it works.'},
 {from:480,to:735,text:'Inside a metal wire, billions of electrons\\nare already there. Voltage makes them drift.'},
 {from:735,to:1110,text:'Electrons usually drift slowly. Yet energy travels\\nthrough electromagnetic fields around the circuit\\nat a substantial fraction of light speed,\\ndepending on the circuit.'},
 {from:1110,to:1395,text:'Think of a coordinated signal spreading\\nthrough the circuit—not one electron\\nracing from the power station to your phone.'},
 {from:1395,to:1800,text:'Electricity is more than fast-moving electrons.\\nIt is a coordinated transfer of energy.\\nFollow HistoryForge for more science.'},
];
const Line:React.FC<{d:string;w?:number;op?:number;dash?:string}> = ({d,w=5,op=1,dash}) => <path d={d} fill="none" stroke={C} strokeWidth={w} opacity={op} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash}/>;
const Arrow:React.FC<{x:number;y:number;dx:number;dy:number;op?:number}> = ({x,y,dx,dy,op=1}) => <g opacity={op}><path d={'M'+x+' '+y+' l'+dx+' '+dy} stroke={P} strokeWidth="5" fill="none" strokeLinecap="round"/><path d={'M'+(x+dx-12)+' '+(y+dy-3)+' l12 3 -3 -12'} stroke={P} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>;
const Electron:React.FC<{x:number;y:number;r?:number}> = ({x,y,r=12}) => <g><circle cx={x} cy={y} r={r+9} fill="none" stroke={C} strokeWidth="2" opacity=".4"/><circle cx={x} cy={y} r={r} fill={P}/></g>;
const Label:React.FC<{x?:number;y:number;children:React.ReactNode;size?:number}> = ({x=540,y,children,size=32}) => <text x={x} y={y} fill={P} textAnchor="middle" fontSize={size} fontWeight="700" letterSpacing="3">{children}</text>;

const Art:React.FC<{s:number;f:number}> = ({s,f}) => {
 const pulse=(f*11)%650;
 if(s===0) return <g>
  <path d="M105 410 L540 285 L975 410 L975 1215 L540 1370 L105 1215 Z" fill="none" stroke={C} strokeWidth="5" opacity=".72"/>
  <path d="M105 410 L105 1215 M975 410 L975 1215 M540 285 V1370 M105 410 L975 410 M105 1215 L975 1215" fill="none" stroke={C} strokeWidth="3" opacity=".35"/>
  <path d="M105 410 L540 1370 M975 410 L540 1370" stroke={C} strokeWidth="2" opacity=".18"/>
  <rect x="170" y="590" width="155" height="250" fill="none" stroke={C} strokeWidth="5"/><path d="M247 590 V840 M170 715 H325" stroke={C} strokeWidth="3" opacity=".65"/>
  <rect x="755" y="790" width="170" height="105" fill="none" stroke={MAGENTA} strokeWidth="5"/><path d="M755 790 L820 735 H990 L925 790" fill="none" stroke={MAGENTA} strokeWidth="4"/>
  <path d="M350 1110 L430 1050 L650 1050 L730 1110 V1195 H350 Z" fill="none" stroke={C} strokeWidth="5" opacity=".7"/>
  <circle cx="540" cy="445" r="18" fill={GOLD}/><circle cx="540" cy="445" r="155" fill={GOLD} opacity=".07"/>
  {Array.from({length:34},(_,i)=><circle key={i} cx={540+Math.cos(i*2.4)*((i*37)%185)} cy={445+Math.sin(i*2.4)*((i*37)%105)} r={i%4===0?4:2} fill={GOLD} opacity=".65"/>)}
  <path d="M105 1370 H975" stroke={C} strokeWidth="4" opacity=".4"/>
  {/* Minimal transmission infrastructure: a substation and a high-voltage tower, drawn in the same clean neon line-art style. */}
  <g fill="none" stroke={C} strokeWidth="5" opacity=".72" strokeLinecap="round" strokeLinejoin="round">
   <path d="M125 1030 H285 V1190 H125 Z M145 1030 V980 H265 V1030 M155 1190 V1245 M255 1190 V1245"/>
   <path d="M145 980 L205 930 L265 980 M165 1030 V1190 M245 1030 V1190 M125 1080 H285 M125 1135 H285"/>
   <path d="M790 1260 L865 900 L940 1260 M815 1140 H915 M828 1070 H902 M840 1000 H890 M800 1190 L930 1080 M930 1190 L800 1080"/>
   <path d="M790 950 H940 M810 920 H920 M830 890 H900 M790 950 L760 925 M940 950 L970 925"/>
   <path d="M790 950 Q690 890 610 910 M940 950 Q1000 890 1030 910" strokeWidth="3"/>
  </g>
  <g fill="none" stroke={GOLD} strokeWidth="4" opacity=".75"><rect x="150" y="1060" width="35" height="45"/><rect x="225" y="1060" width="35" height="45"/><path d="M205 930 V1010"/></g>
  <Label y={1470}>ONE SWITCH. A WHOLE ROOM LIGHTS UP.</Label>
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
  <Label y={440}>THE FIELD SURROUNDS THE WIRE</Label>
  <path d="M155 850 H925" stroke={C} strokeWidth="72" strokeLinecap="round"/><path d="M155 850 H925" stroke={P} strokeWidth="5" strokeDasharray="14 18"/>
  {Array.from({length:5},(_,i)=>{const x=250+i*145;return <g key={i}><ellipse cx={x} cy="850" rx="78" ry="190" fill="none" stroke={C} strokeWidth="4" opacity=".72"/><ellipse cx={x} cy="850" rx="78" ry="190" fill="none" stroke={MAGENTA} strokeWidth="2" strokeDasharray="8 16" opacity=".75"/><Arrow x={x+65} y={850} dx={0} dy={70} op={.8}/></g>})}
  <Label y={1210}>ELECTRIC FIELD + MAGNETIC FIELD</Label><Label y={1280} size={26}>SCHEMATIC VIEW AROUND A CONDUCTOR</Label>
 </g>;
 if(s===11) return <g>
  <Label y={430}>ENERGY TRANSFER THROUGH THE FIELD</Label>
  <rect x="135" y="650" width="130" height="330" rx="18" fill="none" stroke={C} strokeWidth="7"/><Label x={200} y={810} size={42}>+</Label><Label x={200} y={900} size={42}>−</Label>
  <path d="M265 710 H810 V1110 H200 V980" fill="none" stroke={C} strokeWidth="13" strokeLinejoin="round"/>
  <circle cx="810" cy="710" r="64" fill={GOLD} opacity=".12"/><circle cx="810" cy="710" r="54" fill="none" stroke={GOLD} strokeWidth="7"/><path d="M775 675 L845 745 M845 675 L775 745" stroke={GOLD} strokeWidth="5"/>
  <path d="M290 610 Q530 480 770 610 M290 1195 Q530 1320 770 1195" fill="none" stroke={MAGENTA} strokeWidth="4" strokeDasharray="12 14" opacity=".8"/>
  {Array.from({length:6},(_,i)=><Arrow key={i} x={320+i*78} y={645+Math.sin(f/9+i)*24} dx={42} dy={0} op={.9}/>)}
  {Array.from({length:6},(_,i)=><Arrow key={'b'+i} x={320+i*78} y={1170+Math.sin(f/9+i)*18} dx={42} dy={0} op={.7}/>)}
  <Label y={1390} size={28}>ENERGY IS TRANSFERRED BY ELECTROMAGNETIC FIELDS</Label>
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
  <Label y={420}>WATCH THE CIRCUIT WORK AS ONE SYSTEM</Label>
  <rect x="110" y="650" width="135" height="300" rx="18" fill="none" stroke={C} strokeWidth="8"/><Label x={178} y={805} size={42}>+</Label><Label x={178} y={895} size={42}>−</Label>
  <path d="M245 700 H865 V1135 H178 V950" fill="none" stroke={C} strokeWidth="13" strokeLinejoin="round"/>
  <circle cx="865" cy="700" r="76" fill={GOLD} opacity=".13"/><circle cx="865" cy="700" r="58" fill="none" stroke={GOLD} strokeWidth="8"/><path d="M825 660 L905 740 M905 660 L825 740" stroke={GOLD} strokeWidth="6"/>
  {Array.from({length:9},(_,i)=><Electron key={i} x={270+((f*.38+i*68)%550)} y={700} r={8}/>)}
  <path d="M285 610 Q550 470 825 610 M285 1210 Q550 1350 825 1210" fill="none" stroke={MAGENTA} strokeWidth="5" strokeDasharray="12 12"/>
  {Array.from({length:6},(_,i)=><Arrow key={i} x={320+i*82} y={650} dx={38} dy={0}/>)}
  <Label y={1390} size={27}>SLOW CHARGE DRIFT • FIELD ENERGY • GLOWING LOAD</Label>
 </g>;
 if(s===18) return <g>
  <Label y={470}>SO WHAT IS ELECTRICITY?</Label>
  <circle cx="540" cy="850" r="250" fill="none" stroke={C} strokeWidth="6"/><circle cx="540" cy="850" r="165" fill="none" stroke={P} strokeWidth="5" strokeDasharray="14 12"/>
  <Electron x={440} y={790}/><Electron x={650} y={900}/><Arrow x={420} y={1040} dx={210} dy={0}/>
  <Label y={1230} size={31}>CHARGES RESPOND TO FIELDS</Label><Label y={1300} size={31}>FIELDS TRANSFER ENERGY</Label>
 </g>;
 return <g>
  <Label y={410}>ELECTRICITY IS MORE THAN FAST-MOVING ELECTRONS</Label>
  <rect x="120" y="600" width="125" height="280" rx="18" fill="none" stroke={C} strokeWidth="8"/><Label x={182} y={750} size={40}>+</Label><Label x={182} y={830} size={40}>−</Label>
  <path d="M245 650 H855 V1080 H182 V880" fill="none" stroke={C} strokeWidth="12" strokeLinejoin="round"/>
  <circle cx="855" cy="650" r="62" fill={GOLD} opacity=".15"/><circle cx="855" cy="650" r="48" fill="none" stroke={GOLD} strokeWidth="7"/><path d="M820 615 L890 685 M890 615 L820 685" stroke={GOLD} strokeWidth="5"/>
  {Array.from({length:7},(_,i)=><Electron key={i} x={280+((f*.35+i*85)%520)} y={650} r={8}/>)}
  <path d="M280 570 Q550 450 825 570 M280 1160 Q550 1280 825 1160" fill="none" stroke={MAGENTA} strokeWidth="4" strokeDasharray="12 12"/>
  {Array.from({length:5},(_,i)=><Arrow key={i} x={320+i*95} y={600} dx={48} dy={0}/>)}
  <Label y={1320} size={29}>FIELDS TRANSFER ENERGY TO THE DEVICE</Label><Label y={1410} size={27}>FOLLOW HISTORYFORGE FOR MORE SCIENCE</Label>
 </g>;
};

const Atmosphere:React.FC<{frame:number}> = ({frame}) => <g pointerEvents="none">
 {Array.from({length:46},(_,i)=>{const x=(i*233+Math.sin(frame/37+i)*38)%1080;const y=(i*419-frame*(0.35+(i%5)*0.12)+1920*4)%1920;const r=1.5+(i%4)*1.1;return <g key={i}><circle cx={x} cy={y} r={r*4} fill={C} opacity=".045"/><circle cx={x} cy={y} r={r} fill={P} opacity={.18+(i%5)*.09}/></g>})}
 <path d={'M-100 '+(480+Math.sin(frame/28)*120)+' Q540 '+(250+Math.cos(frame/31)*150)+' 1180 '+(480+Math.sin(frame/28)*120)} fill="none" stroke={C} strokeWidth="2" opacity=".12"/>
 <path d={'M-100 '+(1450+Math.cos(frame/35)*90)+' Q540 '+(1660+Math.sin(frame/29)*100)+' 1180 '+(1450+Math.cos(frame/35)*90)} fill="none" stroke={MAGENTA} strokeWidth="2" opacity=".10"/>
 <rect width="1080" height="1920" fill="none" stroke={C} strokeWidth="28" opacity=".025"/>
</g>;

export const ElectricityFullVideo:React.FC = () => {
 const frame=useCurrentFrame(); const s=Math.min(19,Math.floor(frame/90)); const f=frame-s*90;
 const caption=captions.find(c=>frame>=c.from&&frame<c.to)?.text??'';
 const title=['EVERYDAY ELECTRICITY','INSIDE THE CABLE','THE MISLEADING PICTURE','CHARGES ALREADY IN THE WIRE','RANDOM MOTION','VOLTAGE CREATES A FIELD','RANDOM MOTION CONTINUES','NET DRIFT','TWO MOTIONS COMPARED','THE CIRCUIT','FIELD AROUND A WIRE','ENERGY IN THE FIELD','ENERGY REACHES THE LOAD','THE BATTERY','COMPLETE ENERGY PATH','LIGHT FROM ENERGY','DRIFT VS SIGNAL','THE WHOLE SYSTEM','THE TAKEAWAY','THE REAL EXPLANATION'][s];
 const zoom=s===0?interpolate(frame,[0,80],[.94,1.06],clamp):interpolate(f,[0,45,90],[1.035,1.075,1.035],clamp);
 return <AbsoluteFill style={{backgroundColor:BG,fontFamily:'Arial,Helvetica,sans-serif'}}>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',inset:0}}>
   <defs>
    <radialGradient id="bg"><stop offset="0%" stopColor="#12385a"/><stop offset="58%" stopColor="#07182a"/><stop offset="100%" stopColor={BG}/></radialGradient>
    <radialGradient id="vignette"><stop offset="52%" stopColor="#000" stopOpacity="0"/><stop offset="100%" stopColor="#000" stopOpacity=".62"/></radialGradient>
    <filter id="neonGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   </defs>
   <rect width="1080" height="1920" fill="url(#bg)"/>
   <g opacity=".08" stroke={C} strokeWidth="1">{Array.from({length:18},(_,i)=><path key={i} d={'M'+(i*64)+' 0 V1920'}/>)}{Array.from({length:32},(_,i)=><path key={i} d={'M0 '+(i*64)+' H1080'}/>)}</g>
   <Atmosphere frame={frame}/>
   <g filter="url(#neonGlow)" transform={'translate(540 930) scale('+zoom+') translate(-540 -930)'}><Art s={s} f={f}/></g>
   <rect width="1080" height="1920" fill="url(#vignette)"/>
   <text x="540" y="135" textAnchor="middle" fill={P} fontSize="32" fontWeight="700" letterSpacing="8">HISTORYFORGE • SCIENCE</text>
   <text x="540" y="225" textAnchor="middle" fill={P} fontSize="38" fontWeight="700" letterSpacing="3">{title}</text>

  </svg>
  <Audio src={staticFile('audio/voiceover.wav')} volume={1}/>
  <Audio src={staticFile('audio/music.wav')} volume={0.18}/>
  <Sequence from={18} durationInFrames={16}><Audio src={staticFile('audio/switch.wav')} volume={0.55}/></Sequence>
  <Sequence from={480} durationInFrames={45}><Audio src={staticFile('audio/pulse.wav')} volume={0.2}/></Sequence>
  <Sequence from={1260} durationInFrames={45}><Audio src={staticFile('audio/pulse.wav')} volume={0.2}/></Sequence>
 </AbsoluteFill>;
};
