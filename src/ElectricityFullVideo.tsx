import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

const BLUE = '#38cfff';
const PALE = '#a8efff';
const BG = '#050d1b';
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const captions = [
  {from:0,to:225,text:'You use electricity every single day.\nBut what is actually flowing through a wire?'},
  {from:225,to:510,text:'Most people imagine tiny particles racing\nfrom a power station to your home.'},
  {from:510,to:870,text:'But billions of electrons are already inside the wire.\nVoltage creates an electric field that makes them drift.'},
  {from:870,to:1260,text:'The electrons move surprisingly slowly.\nYet energy reaches your devices incredibly fast.'},
  {from:1260,to:1590,text:'Because energy travels through electromagnetic fields\nsurrounding the entire circuit.'},
  {from:1590,to:1800,text:'Electricity is much more fascinating\nthan a stream of fast-moving electrons.\nFollow HistoryForge for more science.'},
];

const Line: React.FC<{d:string; width?:number; opacity?:number}> = ({d,width=5,opacity=1}) =>
  <path d={d} fill="none" stroke={BLUE} strokeWidth={width} opacity={opacity} strokeLinecap="round" strokeLinejoin="round"/>;

const Dot: React.FC<{x:number;y:number;r?:number;opacity?:number}> = ({x,y,r=9,opacity=1}) =>
  <circle cx={x} cy={y} r={r} fill={PALE} opacity={opacity}/>;

const Room: React.FC<{f:number}> = ({f}) => {
  const light = interpolate(f,[20,55],[0,1],clamp);
  return <g>
    <rect x="90" y="150" width="900" height="1500" rx="22" fill="none" stroke={BLUE} strokeWidth="5" opacity=".35"/>
    <Line d="M130 1030 H950 M540 150 V290" opacity={.65}/>
    <path d="M455 300 Q540 245 625 300 L670 385 Q540 430 410 385 Z" fill="none" stroke={BLUE} strokeWidth="6"/>
    <circle cx="540" cy="382" r="28" fill={PALE} opacity={light} />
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

const Wire: React.FC<{f:number;showArrows?:boolean;fast?:boolean}> = ({f,showArrows=false,fast=false}) => {
  const count = 9;
  return <g>
    <rect x="110" y="700" width="860" height="520" rx="150" fill="none" stroke={BLUE} strokeWidth="10"/>
    <rect x="130" y="720" width="820" height="480" rx="130" fill={BLUE} opacity=".045"/>
    {Array.from({length:count},(_,i)=>{
      const x = 175 + i*92 + ((f*(fast?8:1.1))%92);
      return <g key={i}><Dot x={x>930?x-828:x} y={960+(i%3-1)*95} r={fast?13:10}/></g>;
    })}
    {showArrows && <g><Line d="M240 620 H830 M790 580 L830 620 L790 660" width={7}/><Line d="M240 1300 H830 M790 1260 L830 1300 L790 1340" width={7}/></g>}
    <text x="540" y="600" textAnchor="middle" fill={PALE} fontSize="44" letterSpacing="5">{fast?'ENERGY SIGNAL':'METAL CONDUCTOR'}</text>
  </g>;
};

const Battery: React.FC<{f:number}> = ({f}) => <g>
  <rect x="120" y="760" width="180" height="360" rx="22" fill="none" stroke={BLUE} strokeWidth="8"/>
  <path d="M175 730 H245 M210 700 V730" stroke={BLUE} strokeWidth="10" strokeLinecap="round"/>
  <text x="210" y="930" fill={PALE} fontSize="74" textAnchor="middle">+</text>
  <text x="210" y="1040" fill={PALE} fontSize="74" textAnchor="middle">−</text>
  <path d="M300 850 H480 Q520 850 520 900 V970 Q520 1020 570 1020 H920" fill="none" stroke={BLUE} strokeWidth="10"/>
  {Array.from({length:7},(_,i)=><g key={i} opacity={.45+Math.sin(f/8+i)*.35}><Line d={`M${440+i*65} 760 V${650+(i%2)*45}`} width={4}/><path d={`M${425+i*65} ${670+(i%2)*45} L${440+i*65} ${645+(i%2)*45} L${455+i*65} ${670+(i%2)*45}`} fill="none" stroke={PALE} strokeWidth="4"/></g>)}
  <text x="540" y="560" fill={PALE} textAnchor="middle" fontSize="46" letterSpacing="6">VOLTAGE CREATES A FIELD</text>
</g>;

const Field: React.FC<{f:number}> = ({f}) => <g>
  {Array.from({length:7},(_,i)=><ellipse key={i} cx="540" cy="960" rx={130+i*68+Math.sin(f/10+i)*8} ry={230+i*55} fill="none" stroke={BLUE} strokeWidth="4" opacity={.7-i*.07}/>)}
  <path d="M180 960 Q540 600 900 960 Q540 1320 180 960" fill="none" stroke={PALE} strokeWidth="5" strokeDasharray="16 18" />
  <path d="M830 900 L900 960 L830 1020" fill="none" stroke={PALE} strokeWidth="6"/>
  <text x="540" y="500" fill={PALE} textAnchor="middle" fontSize="48" letterSpacing="6">ELECTROMAGNETIC FIELD</text>
  <Dot x={540+Math.sin(f/12)*210} y={960+Math.cos(f/12)*120} r={18}/>
</g>;

const SceneArt: React.FC<{scene:number;f:number}> = ({scene,f}) => {
  if (scene <= 2) return <Room f={f}/>;
  if (scene <= 6) return scene===5 ? <Battery f={f}/> : <Wire f={f} showArrows={scene===4}/>;
  if (scene <= 10) return scene===9 || scene===10 ? <Field f={f}/> : <Wire f={f} fast={false} showArrows/>;
  if (scene <= 15) return <Field f={f}/>;
  if (scene <= 18) return <g><Battery f={f}/><Wire f={f} fast showArrows/></g>;
  return <Room f={f}/>;
};

export const ElectricityFullVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = Math.min(19,Math.floor(frame/90));
  const local = frame-scene*90;
  const zoom = scene===0 ? interpolate(frame,[0,75],[1.2,1],clamp) : interpolate(local,[0,12,78,90],[1.04,1,1,1.06],clamp);
  const caption = captions.find(c=>frame>=c.from && frame<c.to)?.text ?? '';
  const title = scene===0 ? 'WHAT IS ELECTRICITY?' : scene<4 ? 'THE COMMON MISCONCEPTION' : scene<8 ? 'ELECTRONS ARE ALREADY THERE' : scene<12 ? 'ENERGY MOVES DIFFERENTLY' : scene<16 ? 'THE FIELD IS THE KEY' : 'FOLLOW THE ENERGY';
  return <AbsoluteFill style={{backgroundColor:BG,fontFamily:'Arial, Helvetica, sans-serif',color:PALE}}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',inset:0}}>
      <defs>
        <radialGradient id="bg"><stop offset="0%" stopColor="#0a2440"/><stop offset="100%" stopColor={BG}/></radialGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="1080" height="1920" fill="url(#bg)"/>
      <g opacity=".1" stroke={BLUE} strokeWidth="1">{Array.from({length:18},(_,i)=><path key={i} d={`M${i*64} 0 V1920`}/>)}{Array.from({length:32},(_,i)=><path key={i} d={`M0 ${i*64} H1080`}/>)}</g>
      <g filter="url(#glow)" transform={`translate(540 950) scale(${zoom}) translate(-540 -950)`}>
        <SceneArt scene={scene} f={local}/>
      </g>
      <text x="540" y="135" textAnchor="middle" fill={PALE} fontSize="34" fontWeight="700" letterSpacing="8">HISTORYFORGE • SCIENCE</text>
      <text x="540" y="230" textAnchor="middle" fill={PALE} fontSize="42" fontWeight="700" letterSpacing="4">{title}</text>
      <rect x="90" y="1530" width="900" height="260" rx="28" fill="#03101e" opacity=".9" stroke={BLUE} strokeWidth="2"/>
      <text x="540" y="1615" textAnchor="middle" fill="#eafaff" fontSize="40" fontWeight="700">
        {caption.split('\n').map((line,i)=><tspan key={i} x="540" dy={i===0?0:55}>{line}</tspan>)}
      </text>
      <rect x="90" y="1840" width="900" height="7" rx="4" fill="#16334a"/>
      <rect x="90" y="1840" width={900*frame/1800} height="7" rx="4" fill={BLUE}/>
    </svg>
    <Audio src={staticFile('audio/voiceover.wav')} volume={1}/>
    <Audio src={staticFile('audio/music.wav')} volume={0.2}/>
    <Sequence from={18} durationInFrames={16}><Audio src={staticFile('audio/switch.wav')} volume={0.65}/></Sequence>
    <Sequence from={540} durationInFrames={45}><Audio src={staticFile('audio/pulse.wav')} volume={0.18}/></Sequence>
    <Sequence from={1260} durationInFrames={45}><Audio src={staticFile('audio/pulse.wav')} volume={0.22}/></Sequence>
  </AbsoluteFill>;
};
