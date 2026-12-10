import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';

const C = {ink:'#101827', cream:'#FFF0D8', blue:'#78C9F2', gold:'#F4BD70', muted:'#A9B8C8'};
const clamp = {extrapolateLeft:'clamp' as const, extrapolateRight:'clamp' as const};

const Character: React.FC<{x:number;y:number;scale?:number;father?:boolean;pose?:'stand'|'sit'|'sad';phone?:boolean}> = ({x,y,scale=1,father=false,pose='stand',phone=false}) => {
 const skin='#F3C6A0', shirt=father?'#176FE0':'#E92735', hair='#211A1B', pants='#151B28', sad=pose==='sad';
 return <g transform={`translate(${x} ${y}) scale(${scale})`} strokeLinecap="round" strokeLinejoin="round">
 <ellipse cx="0" cy="260" rx="88" ry="15" fill="#050A12" opacity=".25"/>
 <path d={father?"M-62 30 Q-85 -55 -24 -84 Q28 -108 65 -55 Q87 -22 58 28 L45 -4 Q24 -34 2 -27 Q-28 -20 -48 25Z":"M-60 28 Q-82 -48 -35 -78 Q5 -103 48 -72 Q78 -45 60 18 L45 -5 Q24 -36 -5 -27 Q-31 -18 -48 23Z"} fill={hair}/>
 <path d={father?"M-52 -39 Q-28 -93 20 -81 Q50 -73 65 -43 Q31 -53 10 -38 Q-12 -24 -38 -30Z":"M-47 -37 Q-24 -88 18 -79 Q45 -72 60 -43 Q29 -55 8 -36 Q-15 -20 -42 -28Z"} fill="#382B2D"/>
 <ellipse cx="0" cy="29" rx="54" ry="60" fill={skin} stroke="#C98F70" strokeWidth="3"/>
 <ellipse cx="-53" cy="35" rx="10" ry="15" fill={skin}/><ellipse cx="53" cy="35" rx="10" ry="15" fill={skin}/>
 <ellipse cx="-20" cy="24" rx="11" ry="16" fill="#FFF"/><ellipse cx="20" cy="24" rx="11" ry="16" fill="#FFF"/>
 <ellipse cx="-17" cy="27" rx="5.5" ry="9" fill="#241D1D"/><ellipse cx="23" cy="27" rx="5.5" ry="9" fill="#241D1D"/>
 <circle cx="-15" cy="23" r="2.8" fill="#FFF"/><circle cx="25" cy="23" r="2.8" fill="#FFF"/>
 <path d="M-32 3 Q-20 -4 -9 2 M9 2 Q22 -5 33 3" fill="none" stroke="#382627" strokeWidth="5"/>
 {father&&<><rect x="-39" y="7" width="34" height="36" rx="10" fill="none" stroke="#202A39" strokeWidth="5"/><rect x="5" y="7" width="34" height="36" rx="10" fill="none" stroke="#202A39" strokeWidth="5"/><path d="M-5 20 H5" stroke="#202A39" strokeWidth="4"/></>}
 <path d="M0 31 Q-7 44 1 47" fill="none" stroke="#C78D70" strokeWidth="3"/>
 <path d={sad?"M-16 60 Q0 48 16 60":"M-18 55 Q0 73 18 55"} fill="none" stroke="#8F3E42" strokeWidth="4"/>
 <path d="M-35 88 Q0 75 35 88 L47 174 Q0 192 -47 174Z" fill={shirt} stroke={father?'#0E4EAA':'#A91525'} strokeWidth="5"/>
 {father?<path d="M-12 88 L0 112 L12 88" fill="none" stroke="#BFE7FF" strokeWidth="5"/>:<><path d="M-28 91 Q0 112 28 91" fill="none" stroke="#FFB8B8" strokeWidth="5"/><path d="M-13 96 L-8 125 M13 96 L8 125" stroke="#F7E5DA" strokeWidth="3"/></>}
 {pose==='sit'?<><path d="M-42 105 L-72 145 L-82 182 M42 105 L73 145 L84 182" fill="none" stroke={shirt} strokeWidth="24"/><path d="M-25 174 L-57 213 L-68 248 M25 174 L58 213 L69 248" fill="none" stroke={pants} strokeWidth="27"/><path d="M-68 248 H-28 M35 248 H76" stroke="#F2F4F7" strokeWidth="16"/></>:<><path d="M-39 105 L-73 151 L-79 195 M39 105 L73 151 L79 195" fill="none" stroke={shirt} strokeWidth="24"/><path d="M-79 195 L-83 204 M79 195 L83 204" stroke={skin} strokeWidth="17"/><path d="M-22 174 L-34 224 L-37 251 M22 174 L34 224 L37 251" fill="none" stroke={pants} strokeWidth="28"/><path d="M-56 254 H-19 Q-23 270 -55 268Z M19 254 H56 Q55 270 23 268Z" fill="#F7F7F7" stroke="#202B3A" strokeWidth="5"/></>}
 {phone&&<g transform="translate(94 150) rotate(-12)"><rect x="-15" y="-43" width="34" height="64" rx="8" fill="#0C1726" stroke="#8ED8FF" strokeWidth="5"/><rect x="-10" y="-36" width="24" height="48" rx="4" fill="#6CC9F1"/></g>}
 </g>;
};
const Room: React.FC<{day?:boolean}> = ({day=false}) => <g>
  <rect width="1080" height="1920" fill={day?'url(#dayBg)':'url(#nightBg)'}/>
  <circle cx="870" cy="250" r="125" fill={day?'#FFE0A6':'#9BC9EF'} opacity={day?.38:.12}/>
  <path d="M0 0 H1080 V1250 H0Z" fill={day?'#F3D9B9':'#182A43'} opacity=".35"/>
  <path d="M70 170 H1010 V1260 H70Z" fill={day?'#EBCBA7':'#213650'} stroke={day?'#B48E70':'#344D68'} strokeWidth="18"/>
  <path d="M540 180 V1250 M80 690 H1000" stroke={day?'#B48E70':'#344D68'} strokeWidth="12"/>
  <path d="M0 1320 L1080 1320 V1920 H0Z" fill={day?'url(#dayFloor)':'url(#nightFloor)'}/>
  <path d="M0 1320 H1080" stroke={day?'#B48E70':'#3C5069'} strokeWidth="12"/>
</g>;

const Bed: React.FC<{x:number;y:number}> = ({x,y}) => <g transform={`translate(${x} ${y})`}>
  <ellipse cx="0" cy="130" rx="270" ry="40" fill="#060D18" opacity=".3"/>
  <path d="M-250 0 H250 V145 H-250Z" fill="#314D6A" stroke="#0F1B2B" strokeWidth="16"/>
  <path d="M-235 -75 H235 V22 H-235Z" rx="20" fill="#E7E8E7" stroke="#AAB6C2" strokeWidth="12"/>
  <path d="M-230 25 Q0 80 235 25 V135 H-230Z" fill="#496F94"/>
  <path d="M-245 140 V190 M245 140 V190" stroke="#17263A" strokeWidth="24"/>
</g>;

const PhoneUI: React.FC<{x:number;y:number;label:string}> = ({x,y,label}) => <g transform={`translate(${x} ${y})`}>
  <rect x="-170" y="-105" width="340" height="210" rx="34" fill="#203852" stroke="#6DCBF7" strokeWidth="7"/>
  <circle cx="0" cy="-35" r="28" fill="#F0C59D"/>
  <text x="0" y="28" fill="#FFF0D8" textAnchor="middle" fontSize="29" fontWeight="700">{label}</text>
  <text x="0" y="72" fill="#83D6FF" textAnchor="middle" fontSize="21">CALLING…</text>
</g>;

const Letter: React.FC = () => <g transform="translate(310 1300) rotate(-7)">
  <ellipse cx="0" cy="130" rx="210" ry="25" fill="#080E17" opacity=".35"/>
  <rect x="-190" y="-130" width="380" height="260" rx="10" fill="#F8EBD5" stroke="#B48A62" strokeWidth="9"/>
  <path d="M-180 -112 L0 20 L180 -112" fill="none" stroke="#D5B995" strokeWidth="9"/>
  <path d="M-125 45 H120 M-125 88 H88" stroke="#A98B70" strokeWidth="7" strokeLinecap="round"/>
</g>;

const Scene: React.FC<{kind:number}> = ({kind}) => <svg viewBox="0 0 1080 1920" width="100%" height="100%">
  <defs>
    <linearGradient id="nightBg" x2="1" y2="1"><stop stopColor="#101A2C"/><stop offset=".55" stopColor="#263D59"/><stop offset="1" stopColor="#0A1220"/></linearGradient>
    <linearGradient id="dayBg" x2="0" y2="1"><stop stopColor="#E9CBA9"/><stop offset="1" stopColor="#F8E8D3"/></linearGradient>
    <linearGradient id="nightFloor" x2="0" y2="1"><stop stopColor="#243951"/><stop offset="1" stopColor="#101B2B"/></linearGradient>
    <linearGradient id="dayFloor" x2="0" y2="1"><stop stopColor="#C9A583"/><stop offset="1" stopColor="#9E785D"/></linearGradient>
    <linearGradient id="lamp" x2="0" y2="1"><stop stopColor="#FFE4A9" stopOpacity=".7"/><stop offset="1" stopColor="#FFE4A9" stopOpacity="0"/></linearGradient>
    <filter id="softShadow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="18"/></filter>
  </defs>
  <Room day={kind===4}/>
  {kind===0 && <>
    <path d="M0 0 H1080 V520 Q540 650 0 520Z" fill="#0B1423" opacity=".28"/>
    <text x="540" y="255" textAnchor="middle" fill="#FFF0D8" fontSize="76" fontWeight="900" letterSpacing="4">THE LAST PHONE CALL</text>
    <text x="540" y="330" textAnchor="middle" fill="#A9C6DD" fontSize="30" letterSpacing="3">A SHORT STORY ABOUT LOVE</text>
    <Bed x={340} y={1260}/>
    <Character x={300} y={1010} scale={1.15}/>
    <g transform="translate(760 1040)"><rect x="-160" y="-110" width="320" height="210" rx="20" fill="#182B43" stroke="#56718D" strokeWidth="14"/><rect x="-135" y="-85" width="270" height="160" rx="10" fill="#0B1525"/><path d="M-185 110 H185" stroke="#5A7895" strokeWidth="25" strokeLinecap="round"/></g>
  </>}
  {kind===1 && <>
    <Bed x={350} y={1270}/><Character x={320} y={990} scale={1.18} phone/>
    <PhoneUI x={760} y={760} label="DAD"/>
    <path d="M530 800 Q630 700 660 740" stroke="#75D2FF" strokeWidth="7" fill="none" strokeDasharray="12 18" opacity=".7"/>
  </>}
  {kind===2 && <>
    <g transform="translate(730 1090)"><rect x="-210" y="-220" width="420" height="290" rx="28" fill="#273B54" stroke="#536B83" strokeWidth="16"/><rect x="-175" y="-185" width="350" height="220" rx="16" fill="#101A29"/><path d="M-240 80 H240" stroke="#536B83" strokeWidth="24"/></g>
    <Character x={760} y={820} scale={1.2} father phone/>
    <g transform="translate(260 760)"><rect x="-175" y="-100" width="350" height="190" rx="28" fill="#F3E6D2" stroke="#B08B6A" strokeWidth="9"/><text x="0" y="-18" textAnchor="middle" fill="#31455C" fontSize="31" fontWeight="700">“I'm busy.</text><text x="0" y="32" textAnchor="middle" fill="#31455C" fontSize="31">I'll call later.”</text></g>
  </>}
  {kind===3 && <>
    <Bed x={340} y={1270}/><Character x={300} y={1000} scale={1.16} pose="sad"/>
    <g transform="translate(750 800)"><rect x="-110" y="-180" width="220" height="360" rx="34" fill="#101B2B" stroke="#52708B" strokeWidth="12"/><rect x="-82" y="-145" width="164" height="285" rx="20" fill="#263D58"/><path d="M-50 0 H50" stroke="#E58A83" strokeWidth="12" strokeLinecap="round"/><circle cx="0" cy="75" r="8" fill="#A8C6DD"/></g>
    <path d="M540 630 Q650 560 700 660" stroke="#E58A83" strokeWidth="7" fill="none" strokeDasharray="10 18"/>
  </>}
  {kind===4 && <>
    <g transform="translate(720 1010)"><rect x="-200" y="-160" width="400" height="300" rx="26" fill="#5B4738" stroke="#382D28" strokeWidth="18"/><rect x="-165" y="-125" width="330" height="230" rx="16" fill="#E9D4B9"/><path d="M-145 70 H145" stroke="#B18C6D" strokeWidth="9"/></g>
    <Character x={760} y={770} scale={1.25} father pose="sad"/>
    <Letter/>
    <path d="M0 0 H1080 V530 Q540 650 0 530Z" fill="url(#lamp)"/>
  </>}
  {kind===5 && <>
    <Character x={540} y={1000} scale={1.28} father pose="sad" phone/>
    <g transform="translate(540 570)"><rect x="-235" y="-125" width="470" height="250" rx="30" fill="#F6E8D2" stroke="#B99472" strokeWidth="10"/><text x="0" y="-42" textAnchor="middle" fill="#30445B" fontSize="33" fontWeight="700">“I just wanted you</text><text x="0" y="12" textAnchor="middle" fill="#30445B" fontSize="33" fontWeight="700">to call me first.”</text><text x="0" y="72" textAnchor="middle" fill="#8B6B55" fontSize="22">— Your son</text></g>
    <ellipse cx="540" cy="1320" rx="250" ry="70" fill="#EFC88E" opacity=".09" filter="url(#softShadow)"/>
  </>}
  {kind===6 && <>
    <Character x={540} y={980} scale={1.3} father pose="sad" phone/>
    <g transform="translate(540 570)"><circle r="135" fill="#18334D" stroke="#70CFF8" strokeWidth="8"/><circle r="96" fill="none" stroke="#70CFF8" strokeWidth="6" opacity=".55"/><path d="M-45 -45 Q-78 15 -8 66 Q52 82 65 12 L26 -8 L0 24Z" fill="#9BE0FF"/></g>
    <text x="540" y="1510" textAnchor="middle" fill="#FFF0D8" fontSize="46" fontWeight="800">CALL SOMEONE YOU LOVE.</text>
    <text x="540" y="1580" textAnchor="middle" fill="#A9C6DD" fontSize="27" letterSpacing="3">BEFORE THEY STOP CALLING.</text>
  </>}
</svg>;

const starts = [0,180,420,690,930,1200,1500,1800];
const captions = ['THE LAST PHONE CALL','Every night, he called.','“I’m busy. I’ll call later.”','Then one night, the phone stayed silent.','A letter was waiting.','“I just wanted you to call me first.”','He called. But nobody answered.'];

export const TheLastPhoneCall: React.FC = () => {
  const frame = useCurrentFrame();
  let scene = 0;
  for (let i=0;i<starts.length-1;i++) if(frame>=starts[i]) scene=i;
  const local = frame-starts[scene];
  const duration = starts[scene+1]-starts[scene];
  const zoom = interpolate(local,[0,duration],[1.055,1],clamp);
  const fade = interpolate(local,[0,14,duration-14,duration],[0,1,1,0],clamp);
  return <AbsoluteFill style={{background:C.ink}}>
    <Audio src={staticFile('last-phone-call-voiceover.mp3')} volume={0.96}/>
    <AbsoluteFill style={{opacity:fade,transform:`scale(${zoom})`}}><Scene kind={scene}/></AbsoluteFill>
    <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(5,10,18,.22),transparent 30%,transparent 72%,rgba(5,10,18,.48))'}}/>
    <div style={{position:'absolute',top:90,left:55,right:55,textAlign:'center',fontFamily:'Arial,sans-serif',fontWeight:800,fontSize:32,letterSpacing:2,color:'#FFF0D8',textShadow:'0 3px 16px rgba(0,0,0,.35)',opacity:scene===0?0:0.92}}>{captions[scene]}</div>
    <div style={{position:'absolute',bottom:72,left:0,right:0,textAlign:'center',fontFamily:'Arial,sans-serif',fontSize:19,letterSpacing:5,color:'#B7C9D9',opacity:.65}}>HISTORYFORGE • SHORT FILM</div>
  </AbsoluteFill>;
};
