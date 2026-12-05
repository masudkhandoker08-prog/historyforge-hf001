import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

const W = 1080;
const H = 1920;
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const stars = Array.from({length: 190}, (_, i) => ({
  x: (i * 137.508 + 41) % W,
  y: (i * 271.713 + 83) % H,
  r: 0.45 + (i % 7) * 0.22,
  phase: i * 0.73,
  speed: 0.12 + (i % 6) * 0.045,
}));
const plasma = Array.from({length: 54}, (_, i) => ({
  angle: (i * 137.5) * Math.PI / 180,
  radius: 255 + (i % 9) * 19,
  size: 1.5 + (i % 5) * 0.8,
  speed: 0.18 + (i % 7) * 0.035,
}));

export const BlackHoleScene01: React.FC = () => {
  const f = useCurrentFrame();
  const reveal = interpolate(f, [0, 50], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const zoom = interpolate(f, [0, 239], [0.88, 1.13], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const diskTurn = f * 0.34;
  const pulse = 0.82 + Math.sin(f / 17) * 0.08;
  const flare = interpolate(f, [30, 105, 180, 239], [0.2, 1, 0.48, 0.88], {...clamp, easing: Easing.inOut(Easing.sine)});

  return (
    <AbsoluteFill style={{background: '#010208', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 46%, #142b43 0%, #071321 30%, #020711 64%, #010208 100%)'}} />
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id="nebula">
            <stop offset="0%" stopColor="#367da0" stopOpacity=".32"/>
            <stop offset="42%" stopColor="#173b59" stopOpacity=".2"/>
            <stop offset="100%" stopColor="#020711" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="void">
            <stop offset="0%" stopColor="#000" />
            <stop offset="83%" stopColor="#000" />
            <stop offset="94%" stopColor="#02040a" />
            <stop offset="100%" stopColor="#02040a" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="hotDisk" x1="0" y1="0" x2="1" y2=".12">
            <stop offset="0%" stopColor="#ff8c45" stopOpacity=".08"/>
            <stop offset="17%" stopColor="#ffb66d" stopOpacity=".82"/>
            <stop offset="37%" stopColor="#fff0d4"/>
            <stop offset="52%" stopColor="#ffffff"/>
            <stop offset="70%" stopColor="#9beaff"/>
            <stop offset="88%" stopColor="#42bde9" stopOpacity=".8"/>
            <stop offset="100%" stopColor="#1476a9" stopOpacity=".04"/>
          </linearGradient>
          <linearGradient id="diskEdge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b8f1ff" stopOpacity=".08"/>
            <stop offset="45%" stopColor="#fff5df" stopOpacity=".85"/>
            <stop offset="100%" stopColor="#ff9854" stopOpacity=".15"/>
          </linearGradient>
          <radialGradient id="halo">
            <stop offset="70%" stopColor="#000" stopOpacity="0"/>
            <stop offset="88%" stopColor="#8de7ff" stopOpacity=".08"/>
            <stop offset="94%" stopColor="#e7faff" stopOpacity=".9"/>
            <stop offset="97%" stopColor="#62d8ff" stopOpacity=".34"/>
            <stop offset="100%" stopColor="#000" stopOpacity="0"/>
          </radialGradient>
          <filter id="bloom" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="18" result="b"/>
            <feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1.5 0"/>
            <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="soft" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="7"/>
          </filter>
          <filter id="plasmaNoise" x="-20%" y="-50%" width="140%" height="200%">
            <feTurbulence type="fractalNoise" baseFrequency=".012 .09" numOctaves="2" seed="8" result="noise"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="23" xChannelSelector="R" yChannelSelector="G"/>
            <feGaussianBlur stdDeviation="2.5"/>
          </filter>
          <filter id="lensWarp" x="-30%" y="-30%" width="160%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency=".006" numOctaves="2" seed="4" result="n"/>
            <feDisplacementMap in="SourceGraphic" in2="n" scale="12"/>
          </filter>
          <clipPath id="diskShape"><ellipse cx="540" cy="900" rx="500" ry="190"/></clipPath>
          <clipPath id="frontHalf"><rect x="0" y="900" width="1080" height="260"/></clipPath>
        </defs>

        <ellipse cx="540" cy="880" rx="650" ry="820" fill="url(#nebula)" opacity={reveal}/>
        {stars.map((s, i) => {
          const drift = (f * s.speed * (i % 2 ? 1 : -1)) % 24;
          const twinkle = 0.3 + (Math.sin(f / 11 + s.phase) + 1) * 0.3;
          return <g key={i} opacity={reveal * twinkle}>
            <circle cx={s.x + drift} cy={s.y} r={s.r * 4} fill="#7ddfff" opacity=".12" filter="url(#soft)"/>
            <circle cx={s.x + drift} cy={s.y} r={s.r} fill={i % 13 === 0 ? '#ffd6a7' : '#d8f5ff'}/>
          </g>;
        })}

        {/* Distant warped star arcs: subtle lensing, not decorative orbit lines */}
        <g transform="translate(540 900)" opacity={reveal * .8} fill="none" filter="url(#lensWarp)">
          <ellipse rx="285" ry="315" stroke="#c4efff" strokeWidth="2" strokeOpacity=".25" transform="rotate(-16)"/>
          <ellipse rx="345" ry="390" stroke="#78d9fa" strokeWidth="1.5" strokeOpacity=".16" transform="rotate(13)"/>
          <path d="M-390 -205 C-250 -470 230 -470 390 -205" stroke="#d5f6ff" strokeWidth="5" strokeOpacity=".25" filter="url(#soft)"/>
          <path d="M-390 205 C-250 470 230 470 390 205" stroke="#75d8fa" strokeWidth="4" strokeOpacity=".18" filter="url(#soft)"/>
        </g>

        <g transform={`translate(540 900) scale(${zoom})`}>
          {/* Back side of the accretion disk */}
          <ellipse rx="480" ry="165" fill="none" stroke="#ff9d5c" strokeWidth="92" opacity=".16" filter="url(#bloom)"/>
          <ellipse rx="468" ry="155" fill="none" stroke="url(#hotDisk)" strokeWidth="62" opacity={.55 * flare} filter="url(#soft)"/>
          <g transform={`rotate(${diskTurn})`}>
            <ellipse rx="455" ry="145" fill="none" stroke="url(#hotDisk)" strokeWidth="30" strokeDasharray="720 105 310 90" strokeLinecap="round" filter="url(#plasmaNoise)"/>
            <ellipse rx="420" ry="130" fill="none" stroke="#fff1d9" strokeWidth="7" strokeDasharray="430 120 280 210" opacity=".85"/>
            <ellipse rx="495" ry="180" fill="none" stroke="#69d9ff" strokeWidth="5" strokeDasharray="280 170 190 290" opacity=".65"/>
            <ellipse rx="380" ry="108" fill="none" stroke="#ffffff" strokeWidth="3" strokeDasharray="170 90 260 170" opacity=".6"/>
          </g>
          {/* Hot turbulent filaments around the disk */}
          <g clipPath="url(#diskShape)" opacity={.7 * flare}>
            {Array.from({length: 18}).map((_, i) => {
              const y = -150 + i * 17;
              const wave = Math.sin(f / 13 + i) * 14;
              return <path key={i} d={`M-520 ${y} Q-180 ${y - 24 + wave} 0 ${y + 4} T520 ${y - 9}`} fill="none" stroke={i % 3 === 0 ? '#fff4de' : '#69d8ff'} strokeWidth={i % 3 === 0 ? 3 : 1.5} opacity={.18 + (i % 4) * .08} filter="url(#soft)"/>;
            })}
          </g>

          {/* Event horizon and photon ring */}
          <circle r="250" fill="url(#halo)" opacity={pulse}/>
          <circle r="194" fill="#000000"/>
          <circle r="202" fill="none" stroke="#f4fcff" strokeWidth="5" opacity=".72" filter="url(#bloom)"/>
          <circle r="210" fill="none" stroke="#58cfff" strokeWidth="2" opacity=".4"/>
          <ellipse rx="245" ry="57" fill="none" stroke="#d9f7ff" strokeWidth="4" opacity=".34" filter="url(#bloom)"/>

          {/* Foreground plasma: creates the layered, three-dimensional wrap */}
          <g clipPath="url(#frontHalf)" transform="rotate(180)">
            <ellipse rx="480" ry="165" fill="none" stroke="#ff9b58" strokeWidth="75" opacity=".26" filter="url(#bloom)"/>
            <ellipse rx="460" ry="145" fill="none" stroke="url(#hotDisk)" strokeWidth="34" opacity=".9" filter="url(#plasmaNoise)"/>
            <ellipse rx="420" ry="126" fill="none" stroke="#fff1dc" strokeWidth="6" opacity=".85"/>
          </g>

          {/* Moving hot knots on the plasma flow */}
          {plasma.map((p, i) => {
            const a = p.angle + f * p.speed * .018;
            const x = Math.cos(a) * p.radius;
            const y = Math.sin(a) * p.radius * .32;
            return <circle key={i} cx={x} cy={y} r={p.size} fill={i % 4 === 0 ? '#fff4dc' : '#8be7ff'} opacity={.3 + (Math.sin(f / 8 + i) + 1) * .3} filter="url(#soft)"/>;
          })}
        </g>

        {/* Gentle lens flare and deep-space light falloff */}
        <ellipse cx="540" cy="900" rx="520" ry="620" fill="none" stroke="#6ddaff" strokeWidth="2" opacity={.08 * flare} filter="url(#bloom)"/>
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 47%, transparent 24%, rgba(0,3,9,.12) 62%, rgba(0,2,7,.68) 100%)'}}/>
    </AbsoluteFill>
  );
};
