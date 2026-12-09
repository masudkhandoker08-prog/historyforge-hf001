import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

const BLUE = '#38cfff';
const PALE = '#a8efff';
const BG = '#050d1b';
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const captions = [
  {from:0,to:225,text:'You use electricity every single day.\nBut what is actually flowing through a wire?'},
  {from:225,to:480,text:'Most people imagine tiny particles racing\nfrom a power station to your home.\nBut that is not how it works.'},
  {from:480,to:870,text:'Billions of electrons are already inside the wire.\nVoltage creates an electric field\nthat makes them drift.'},
  {from:870,to:1260,text:'The electrons themselves usually drift slowly.\nYet energy can travel through the circuit\nvery quickly.'},
  {from:1260,to:1590,text:'Energy is transferred through electromagnetic\nfields surrounding the circuit.'},
  {from:1590,to:1800,text:'It is not one electron racing to your phone.\nIt is a coordinated transfer of energy.\nFollow HistoryForge for more science.'},
];

const Line: React.FC<{d:string; width?:number; opacity?:number; dash?:string}> = ({d,width=5,opacity=1,dash}) =>
  <path d={d} fill="none" stroke={BLUE} strokeWidth={width} opacity={opacity} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash}/>;
const Dot: React.FC<{x:number;y:number;r?:number;opacity?:number}> = ({x,y,r=9,opacity=1}) =>
  <circle cx={x} cy={y} r={r} fill={PALE} opacity={opacity}/>;

const Room: React.FC<{f:number}> = ({f}) => {
  const light = interpolate(f,[20,55],[0,1],clamp);
  return <g>
    <rect x="90" y="150" width="900" height="1500" rx="22" fill="none" stroke={BLUE} strokeWidth="5" opacity=".35"/>
    <Line d="M130 1030 H950 M540 150 V290" opacity={.65}/>
    <path d="M455 300 Q540 245 625 300 L670 385 Q540 430 410 385 Z" fill="none" stroke={BLUE} strokeWidth="6"/>
    <circle cx="540" cy="382" r="28" fill={PALE} opacity={light}/>
    <circle cx="540" cy="382" r="140" fill={BLUE} opacity={light*.08}/>
    <Line d="M130 520 H360 V545 H130 Z M175 520 V440 H210 V520 M225 520 V420 H260 V520 M275 520 V460 H315 V520"/>
    <Line d="M790 250 V970 H950 V250 Z M830 290 V930 H910 V290 Z" opacity={.6}/>
    <rect x="830" y="730" width="74" height="112" rx="8" fill="none" stroke={BLUE} strokeWidth="5"/>
    <rect x="850" y="755" width="34" height="62" rx="5" fill={BLUE} opacity={light}/>
    <Line d="M170 1270 H850 V1320 H170 Z M210 1320 V1590 M810 1320 V1590"/>
    <rect x="410" y="990" width="310" height="250" rx="18" fill="none" stroke={BLUE} strokeWidth="6"/>
    <rect x="430" y="1010" width="270" height="205" rx="8" fill={BLUE} opacity={light*.25}/>
    <Line d="M375 1240 H755 L790 1270 H340 Z"/>
    <rect x="240" y="1040" width="110" height="185" rx="18" fill="none" stroke={BLUE} strokeWidth="6"/>
    <rect x="252" y="1055" width="86" height="150" rx="8" fill={BLUE} opacity={light*.3}/>
    <path d="M295 1225 V1270 Q295 1300 360 1300 H405" fill="none" stroke={BLUE} strokeWidth="5"/>
    <g opacity={light}><path d="M540 420 L330 1000 M540 420 L760 1000" stroke={PALE} strokeWidth="3" opacity=".6"/></g>
    <text x="540" y="1740" fill={PALE} textAnchor="middle" fontSize="38" letterSpacing="8">EVERYDAY ELECTRICITY</text>
  </g>;
};

const PowerGrid: React.FC<{f:number}> = ({f}) => {
  const p=(f*12)%620;
  return <g>
    <text x="255" y="570" fill={PALE} textAnchor="middle" fontSize="40" letterSpacing="4">POWER STATION</text>
    <path d="M150 700 L210 560 L270 700 M175 645 H245 M190 610 H230 M210 560 V820 M150 820 H270" fill="none" stroke={BLUE} strokeWidth="8" strokeLinejoin="round"/>
    <path d="M210 820 V930 H860 V820" fill="none" stroke={BLUE} strokeWidth="8"/>
    <path d="M760 820 V670 H940 V820 M785 670 L850 590 L915 670" fill="none" stroke={BLUE} strokeWidth="8" strokeLinejoin="round"/>
    <text x="850" y="560" fill={PALE} textAnchor="middle" fontSize="40" letterSpacing="4">YOUR HOME</text>
    {Array.from({length:7},(_,i)=><Dot key={i} x={300+((p+i*90)%570)} y={930} r={11}/>)}
    <path d="M470 1050 L610 1190 M610 1050 L470 1190" stroke={PALE} strokeWidth="10" strokeLinecap="round" opacity=".9"/>
    <text x="540" y="1300" fill={PALE} textAnchor="middle" fontSize="38" letterSpacing="4">NOT ONE ELECTRON MAKES THE TRIP</text>
  </g>;
};

const Conductor: React.FC<{f:number;drift:boolean}> = ({f,drift}) => <g>
  <text x="540" y="520" fill={PALE} textAnchor="middle" fontSize="46" letterSpacing="5">{drift?'SLOW ELECTRON DRIFT':'ELECTRONS ALREADY INSIDE'}</text>
  <rect x="120" y="700" width="840" height="500" rx="150" fill={BLUE} opacity=".045" stroke={BLUE} strokeWidth="10"/>
  {Array.from({length:18},(_,i)=>{
    const col=i%6,row=Math.floor(i/6);
    const jitter=Math.sin(f/5+i*1.7)*12;
    const slow=drift?((f*.42)%48):0;
    const x=205+col*138+slow+jitter;
    const y=825+row*120+Math.cos(f/6+i)*10;
    return <g key={i}><circle cx={x>900?x-700:x} cy={y} r="12" fill={PALE}/><circle cx={x>900?x-700:x} cy={y} r="23" fill="none" stroke={BLUE} strokeWidth="2" opacity=".45"/></g>;
  })}
  <Line d="M250 625 H830 M790 585 L830 625 L790 665" width={7} opacity={drift?1:.65}/>
  <text x="540" y="1320" fill={PALE} textAnchor="middle" fontSize="34" letterSpacing="3">{drift?'AVERAGE DRIFT IS SLOW':'A VOLTAGE SETS UP AN ELECTRIC FIELD'}</text>
  {drift && <g><Line d="M250 1400 H430 M395 1365 L430 1400 L395 1435" width={5}/><text x="540" y="1500" fill={PALE} textAnchor="middle" fontSize="30">SMALL NET MOTION + RANDOM MOTION</text></g>}
</g>;

const FieldFlow: React.FC<{f:number}> = ({f}) => {
  const dash=-(f*7);
  return <g>
    <text x="540" y="500" fill={PALE} textAnchor="middle" fontSize="44" letterSpacing="4">ENERGY FLOW IN THE FIELD</text>
    <path d="M160 850 H920" stroke={BLUE} strokeWidth="18" strokeLinecap="round"/>
    <path d="M160 850 H920" stroke={PALE} strokeWidth="4" strokeDasharray="18 30" strokeDashoffset={dash} fill="none"/>
    {Array.from({length:6},(_,i)=><g key={i} opacity=".75">
      <path d={`M${190+i*135} 850 C${160+i*135} 690 ${220+i*135} 690 ${190+i*135} 850`} fill="none" stroke={BLUE} strokeWidth="4"/>
      <path d={`M${190+i*135} 850 C${220+i*135} 1010 ${160+i*135} 1010 ${190+i*135} 850`} fill="none" stroke={BLUE} strokeWidth="4"/>
      <path d={`M${190+i*135} 790 L${190+i*135+16} 810 L${190+i*135-5} 820`} fill="none" stroke={PALE} strokeWidth="4"/>
    </g>)}
    <path d="M790 790 L920 850 L790 910" fill="none" stroke={PALE} strokeWidth="8"/>
    <text x="540" y="1160" fill={PALE} textAnchor="middle" fontSize="38" letterSpacing="3">ELECTROMAGNETIC FIELDS SURROUND THE CIRCUIT</text>
    <text x="540" y="1240" fill={PALE} textAnchor="middle" fontSize="30" opacity=".8">THE FIELD CARRIES ENERGY THROUGH SPACE</text>
  </g>;
};

const Circuit: React.FC<{f:number}> = ({f}) => {
  const pulse=(f*13)%1700;
  return <g>
    <text x="540" y="500" fill={PALE} textAnchor="middle" fontSize="46" letterSpacing="5">FOLLOW THE ENERGY</text>
    <rect x="130" y="720" width="150" height="300" rx="22" fill="none" stroke={BLUE} strokeWidth="9"/>
    <path d="M175 690 H235 M205 655 V690" stroke={BLUE} strokeWidth="9" strokeLinecap="round"/>
    <text x="205" y="855" fill={PALE} fontSize="60" textAnchor="middle">+</text><text x="205" y="965" fill={PALE} fontSize="60" textAnchor="middle">−</text>
    <path d="M280 790 H820 V1150 H205 V1020" fill="none" stroke={BLUE} strokeWidth="10" strokeLinejoin="round"/>
    <path d="M820 790 V680 M770 680 Q820 610 870 680" fill="none" stroke={BLUE} strokeWidth="8"/>
    <circle cx="820" cy="610" r="66" fill={BLUE} opacity={.07+Math.sin(f/5)*.04}/>
    <path d="M790 630 L820 585 L850 630" fill="none" stroke={PALE} strokeWidth="7"/>
    <circle cx="820" cy="610" r="48" fill="none" stroke={PALE} strokeWidth="5"/>
    {Array.from({length:5},(_,i)=>{
      const x=280+((pulse+i*320)%1700);
      const px=x<820?x: x<1180?820-(x-820): 1180-(x-1180);
      const py=x<820?790:x<1180?790+(x-820):1150;
      return <circle key={i} cx={px} cy={py} r="13" fill={PALE} opacity=".9"/>;
    })}
    <text x="540" y="1320" fill={PALE} textAnchor="middle" fontSize="36" letterSpacing="3">BATTERY → CIRCUIT → LIGHT</text>
  </g>;
};

const SceneArt: React.FC<{scene:number;f:number}> = ({scene,f}) => {
  if (scene<=2) return <Room f={f}/>;
  if (scene<=5) return <PowerGrid f={f}/>;
  if (scene<=8) return <Conductor f={f} drift={false}/>;
  if (scene<=11) return <Conductor f={f} drift/>;
  if (scene<=14) return <FieldFlow f={f}/>;
  if (scene<=17) return <Circuit f={f}/>;
  return <Room f={f}/>;
};

export const ElectricityFullVideo: React.FC = () => {
  const frame=useCurrentFrame();
  const scene=Math.min(19,Math.floor(frame/90));
  const local=frame-scene*90;
  const zoom=scene===0?interpolate(frame,[0,75],[.9,1],clamp):interpolate(local,[0,12,78,90],[1.02,1,1,1.04],clamp);
  const caption=captions.find(c=>frame>=c.from&&frame<c.to)?.text??'';
  const title=scene<=2?'WHAT IS ELECTRICITY?':scene<=5?'THE COMMON MISCONCEPTION':scene<=8?'ELECTRONS ARE ALREADY THERE':scene<=11?'SLOW ELECTRON DRIFT':scene<=14?'ENERGY MOVES THROUGH FIELDS':scene<=17?'A COMPLETE CIRCUIT':'FOLLOW THE ENERGY';
  return <AbsoluteFill style={{backgroundColor:BG,fontFamily:'Arial, Helvetica, sans-serif',color:PALE}}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',inset:0}}>
      <defs>
        <radialGradient id="bg"><stop offset="0%" stopColor="#0a2440"/><stop offset="100%" stopColor={BG}/></radialGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="1080" height="1920" fill="url(#bg)"/>
      <g opacity=".1" stroke={BLUE} strokeWidth="1">{Array.from({length:18},(_,i)=><path key={i} d={`M${i*64} 0 V1920`}/>)}{Array.from({length:32},(_,i)=><path key={i} d={`M0 ${i*64} H1080`}/>)}</g>
      <g filter="url(#glow)" transform={`translate(540 950) scale(${zoom}) translate(-540 -950)`}><SceneArt scene={scene} f={local}/></g>
      <text x="540" y="135" textAnchor="middle" fill={PALE} fontSize="34" fontWeight="700" letterSpacing="8">HISTORYFORGE • SCIENCE</text>
      <text x="540" y="230" textAnchor="middle" fill={PALE} fontSize="42" fontWeight="700" letterSpacing="4">{title}</text>
      <rect x="90" y="1530" width="900" height="260" rx="28" fill="#03101e" opacity=".94" stroke={BLUE} strokeWidth="2"/>
      <text x="540" y="1600" textAnchor="middle" fill="#eafaff" fontSize="36" fontWeight="700">{caption.split('\n').map((line,i)=><tspan key={i} x="540" dy={i===0?0:49}>{line}</tspan>)}</text>
      <rect x="90" y="1840" width="900" height="7" rx="4" fill="#16334a"/><rect x="90" y="1840" width={900*frame/1800} height="7" rx="4" fill={BLUE}/>
    </svg>
    <Audio src={staticFile('audio/voiceover.wav')} volume={1}/>
    <Audio src={staticFile('audio/music.wav')} volume={0.2}/>
    <Sequence from={18} durationInFrames={16}><Audio src={staticFile('audio/switch.wav')} volume={0.65}/></Sequence>
    <Sequence from={480} durationInFrames={45}><Audio src={staticFile('audio/pulse.wav')} volume={0.2}/></Sequence>
    <Sequence from={1260} durationInFrames={45}><Audio src={staticFile('audio/pulse.wav')} volume={0.22}/></Sequence>
  </AbsoluteFill>;
};
