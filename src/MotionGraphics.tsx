import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

const cyan = '#67e8f9';
const amber = '#fbbf24';
const white = '#f8fafc';
const muted = '#9fb3c8';

const Panel: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill
    style={{
      top: '22%',
      left: '5%',
      width: '90%',
      height: '38%',
      bottom: 'auto',
      background: 'linear-gradient(145deg, rgba(5,14,24,0.88), rgba(8,25,39,0.72))',
      border: '1px solid rgba(103,232,249,0.34)',
      borderRadius: 26,
      boxShadow: '0 18px 60px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.07)',
      padding: 26,
      boxSizing: 'border-box',
      justifyContent: 'center',
      overflow: 'hidden',
    }}
  >
    {children}
  </AbsoluteFill>
);

const Scene02Photon: React.FC = () => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [8, 28], [0, 1], {extrapolateRight: 'clamp'});
  const progress = interpolate(frame, [22, 175], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const x = 145 + progress * 690;
  return (
    <Panel>
      <svg viewBox="0 0 900 560" width="100%" height="100%" style={{overflow: 'visible'}}>
        <defs>
          <linearGradient id="photonLine" x1="0" x2="1">
            <stop offset="0%" stopColor={cyan} stopOpacity="0.15"/>
            <stop offset="50%" stopColor={cyan}/>
            <stop offset="100%" stopColor={cyan} stopOpacity="0.15"/>
          </linearGradient>
          <filter id="photonGlow"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <text x="42" y="54" fill={muted} fontSize="22" fontWeight="700" letterSpacing="4">LIGHT IN MOTION</text>
        <rect x="42" y="92" width="150" height="110" rx="18" fill="rgba(103,232,249,0.10)" stroke={cyan} strokeOpacity="0.7"/>
        <path d="M104 172 L104 135 Q104 113 127 113 Q150 113 150 135 L150 172" fill="none" stroke={white} strokeWidth="7"/>
        <path d="M95 177 H159 M101 190 H153" stroke={amber} strokeWidth="6" strokeLinecap="round"/>
        <text x="117" y="235" textAnchor="middle" fill={white} fontSize="19">LIGHT SOURCE</text>
        <path d="M210 150 H820" stroke="url(#photonLine)" strokeWidth="4" strokeDasharray="12 13" opacity={reveal}/>
        <path d="M225 150 C250 110 275 110 300 150 S350 190 375 150 S425 110 450 150 S500 190 525 150 S575 110 600 150 S650 190 675 150 S725 110 750 150" fill="none" stroke={cyan} strokeWidth="5" opacity={reveal} filter="url(#photonGlow)"/>
        <circle cx={x} cy="150" r="13" fill={white} stroke={cyan} strokeWidth="7" filter="url(#photonGlow)"/>
        <path d="M790 126 L820 150 L790 174" fill="none" stroke={cyan} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={reveal}/>
        <text x="450" y="260" textAnchor="middle" fill={white} fontSize="25" fontWeight="700">PHOTON = QUANTUM OF LIGHT</text>
        <text x="450" y="302" textAnchor="middle" fill={cyan} fontSize="23">Travels at the speed of light in vacuum</text>
        <rect x="280" y="356" width="340" height="78" rx="16" fill="rgba(103,232,249,0.10)" stroke={cyan} strokeOpacity="0.5"/>
        <text x="450" y="405" textAnchor="middle" fill={white} fontSize="30" fontWeight="700">c = 299,792 km/s</text>
        <text x="450" y="490" textAnchor="middle" fill={muted} fontSize="18">Conceptual scientific visualization</text>
      </svg>
    </Panel>
  );
};

const Scene04Paths: React.FC = () => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [12, 38], [0, 1], {extrapolateRight: 'clamp'});
  const cards = [
    {x: 28, title: 'REFLECTION', sub: 'Bounces off a surface', color: cyan, path: 'M450 164 L163 230'},
    {x: 315, title: 'TRANSMISSION', sub: 'Passes through material', color: '#a5b4fc', path: 'M450 164 L450 230'},
    {x: 602, title: 'ABSORPTION', sub: 'Energy enters matter', color: amber, path: 'M450 164 L737 230'},
  ];
  return (
    <Panel>
      <svg viewBox="0 0 900 560" width="100%" height="100%">
        <text x="42" y="54" fill={muted} fontSize="22" fontWeight="700" letterSpacing="4">THREE POSSIBLE INTERACTIONS</text>
        <rect x="365" y="88" width="170" height="76" rx="16" fill="rgba(103,232,249,0.12)" stroke={cyan}/>
        <text x="450" y="134" textAnchor="middle" fill={white} fontSize="24" fontWeight="700">LIGHT</text>
        {cards.map((card, index) => {
          const opacity = interpolate(frame, [28 + index * 16, 58 + index * 16], [0, 1], {extrapolateRight: 'clamp'});
          return (
            <g key={card.title} opacity={Math.min(reveal, opacity)}>
              <path d={card.path} fill="none" stroke={card.color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d={index === 0 ? 'M218 150 L235 150 L235 167' : index === 1 ? 'M433 92 L450 75 L467 92' : 'M648 150 L665 150 L665 167'} fill="none" stroke={card.color} strokeWidth="5" strokeLinecap="round"/>
              <rect x={card.x} y="248" width="270" height="174" rx="20" fill="rgba(255,255,255,0.045)" stroke={card.color} strokeOpacity="0.8" strokeWidth="2"/>
              <circle cx={card.x + 135} cy="300" r="20" fill={card.color} fillOpacity="0.18" stroke={card.color} strokeWidth="3"/>
              {index === 0 && <path d={`M${card.x + 112} 300 L${card.x + 158} 300 M${card.x + 135} 277 L${card.x + 135} 323`} stroke={card.color} strokeWidth="3"/>}
              {index === 1 && <path d={`M${card.x + 112} 300 H${card.x + 158}`} stroke={card.color} strokeWidth="3"/>}
              {index === 2 && <path d={`M${card.x + 135} 277 V323 M${card.x + 112} 300 H${card.x + 158}`} stroke={card.color} strokeWidth="3"/>}
              <text x={card.x + 135} y="365" textAnchor="middle" fill={white} fontSize="22" fontWeight="800">{card.title}</text>
              <text x={card.x + 135} y="397" textAnchor="middle" fill={muted} fontSize="16">{card.sub}</text>
            </g>
          );
        })}
        <text x="450" y="492" textAnchor="middle" fill={muted} fontSize="18">What happens depends on the material and wavelength</text>
      </svg>
    </Panel>
  );
};

const Scene05Absorption: React.FC = () => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [10, 35], [0, 1], {extrapolateRight: 'clamp'});
  const pulse = 1 + Math.sin(frame / 8) * 0.12;
  return (
    <Panel>
      <svg viewBox="0 0 900 560" width="100%" height="100%">
        <defs>
          <filter id="heatGlow"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <text x="42" y="54" fill={muted} fontSize="22" fontWeight="700" letterSpacing="4">WHEN A PHOTON IS ABSORBED</text>
        <circle cx="120" cy="235" r="15" fill={white} stroke={cyan} strokeWidth="7" filter="url(#heatGlow)"/>
        <path d="M155 235 H335 M310 213 L335 235 L310 257" fill="none" stroke={cyan} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity={reveal}/>
        <text x="120" y="300" textAnchor="middle" fill={cyan} fontSize="21" fontWeight="700">PHOTON</text>
        <rect x="360" y="140" width="240" height="190" rx="18" fill="rgba(103,232,249,0.08)" stroke={cyan} strokeWidth="2"/>
        {Array.from({length: 12}).map((_, i) => {
          const cx = 400 + (i % 4) * 54;
          const cy = 180 + Math.floor(i / 4) * 54;
          const wobble = Math.sin(frame / 5 + i) * 5 * reveal;
          return <circle key={i} cx={cx + wobble} cy={cy} r="10" fill={amber} fillOpacity="0.85"/>;
        })}
        <text x="480" y="370" textAnchor="middle" fill={white} fontSize="21" fontWeight="700">MATERIAL</text>
        <path d="M620 235 H735 M710 213 L735 235 L710 257" fill="none" stroke={amber} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity={reveal}/>
        <g transform={`translate(790 235) scale(${pulse})`} opacity={reveal}>
          <path d="M-30 -35 C-5 -15 -5 15 -30 35 M0 -42 C25 -15 25 15 0 42 M30 -35 C55 -15 55 15 30 35" fill="none" stroke={amber} strokeWidth="5" strokeLinecap="round" filter="url(#heatGlow)"/>
        </g>
        <text x="790" y="310" textAnchor="middle" fill={amber} fontSize="21" fontWeight="700">THERMAL MOTION</text>
        <rect x="220" y="425" width="460" height="66" rx="15" fill="rgba(251,191,36,0.10)" stroke={amber} strokeOpacity="0.7"/>
        <text x="450" y="466" textAnchor="middle" fill={white} fontSize="23" fontWeight="700">Photon energy → material energy</text>
        <text x="450" y="530" textAnchor="middle" fill={muted} fontSize="17">Absorption transfers energy; it does not create a tiny glowing ball of heat</text>
      </svg>
    </Panel>
  );
};

export const MotionGraphics: React.FC<{sceneId: string}> = ({sceneId}) => {
  const frame = useCurrentFrame();
  const visibleFrames = sceneId === '02' ? 120 : 150;
  const opacity = interpolate(frame, [0, 12, visibleFrames - 12, visibleFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  let graphic: React.ReactNode = null;
  if (sceneId === '02') graphic = <Scene02Photon/>;
  if (sceneId === '04') graphic = <Scene04Paths/>;
  if (sceneId === '05') graphic = <Scene05Absorption/>;
  if (!graphic) return null;
  return <AbsoluteFill style={{opacity}}>{graphic}</AbsoluteFill>;
};
