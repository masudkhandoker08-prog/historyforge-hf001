import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const cyan = '#8beaff';
const ice = '#d8f8ff';
const amber = '#ffb56b';

const stars = Array.from({length: 90}, (_, i) => ({
  x: (i * 137.508 + 41) % 1080,
  y: (i * 271.713 + 83) % 1920,
  r: i % 11 === 0 ? 3.2 : i % 4 === 0 ? 2 : 1.1,
  phase: i * 0.73,
  speed: 0.25 + (i % 5) * 0.12,
}));

export const BlackHoleScene01: React.FC = () => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [0, 55], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const diskReveal = interpolate(frame, [25, 95], [0.15, 1], clamp);
  const lensReveal = interpolate(frame, [45, 115], [0, 1], clamp);
  const push = interpolate(frame, [0, 239], [0.91, 1.13], clamp);
  const titleOpacity = interpolate(frame, [22, 54], [0, 1], clamp);
  const titleY = interpolate(frame, [22, 65], [48, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  const finalGlow = interpolate(frame, [175, 239], [0.65, 1], clamp);
  const diskRotation = frame * 0.42;

  return (
    <AbsoluteFill style={{background: '#02050b', overflow: 'hidden', fontFamily: 'Arial, Helvetica, sans-serif'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #102338 0%, #07111e 36%, #02050b 76%)'}} />
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id="spaceGlow">
            <stop offset="0%" stopColor="#1d5470" stopOpacity="0.42"/>
            <stop offset="65%" stopColor="#0b2035" stopOpacity="0.16"/>
            <stop offset="100%" stopColor="#02050b" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="diskGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffb56b" stopOpacity="0.1"/>
            <stop offset="22%" stopColor="#ffcf8a" stopOpacity="0.95"/>
            <stop offset="48%" stopColor="#f7fbff" stopOpacity="1"/>
            <stop offset="72%" stopColor="#72dfff" stopOpacity="0.95"/>
            <stop offset="100%" stopColor="#268bbd" stopOpacity="0.08"/>
          </linearGradient>
          <linearGradient id="diskBack" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f18d4c" stopOpacity="0.08"/>
            <stop offset="48%" stopColor="#fff0d4" stopOpacity="0.8"/>
            <stop offset="100%" stopColor="#49c7f2" stopOpacity="0.12"/>
          </linearGradient>
          <radialGradient id="horizon">
            <stop offset="0%" stopColor="#000000"/>
            <stop offset="75%" stopColor="#000000"/>
            <stop offset="88%" stopColor="#02050b"/>
            <stop offset="100%" stopColor="#02050b" stopOpacity="0"/>
          </radialGradient>
          <filter id="diskBlur"><feGaussianBlur stdDeviation="22"/></filter>
          <filter id="softGlow"><feGaussianBlur stdDeviation="10" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <filter id="wideGlow"><feGaussianBlur stdDeviation="34"/></filter>
          <clipPath id="diskClip"><ellipse cx="540" cy="905" rx="470" ry="172"/></clipPath>
        </defs>

        <ellipse cx="540" cy="890" rx="570" ry="700" fill="url(#spaceGlow)" opacity={reveal}/>
        {stars.map((s, i) => {
          const drift = (frame * s.speed * (i % 2 === 0 ? 1 : -1)) % 42;
          const twinkle = 0.38 + (Math.sin(frame / 13 + s.phase) + 1) * 0.24;
          return <g key={i} opacity={reveal * twinkle}>
            <circle cx={s.x + drift} cy={s.y} r={s.r * 3.5} fill={i % 9 === 0 ? amber : cyan} opacity="0.13" filter="url(#wideGlow)"/>
            <circle cx={s.x + drift} cy={s.y} r={s.r} fill={i % 9 === 0 ? '#ffe2bd' : '#d7f7ff'}/>
          </g>;
        })}

        {/* Gravitational lensing arcs behind the accretion disk */}
        <g opacity={lensReveal} transform="translate(540 865)">
          <ellipse rx="325" ry="325" fill="none" stroke="#7ddfff" strokeWidth="3" strokeOpacity="0.34" strokeDasharray="9 17" transform="rotate(-22)"/>
          <ellipse rx="390" ry="390" fill="none" stroke="#c5f4ff" strokeWidth="2" strokeOpacity="0.19" transform="rotate(18)"/>
          <path d="M-355 -40 C-330 -330 330 -330 355 -40" fill="none" stroke="#b6efff" strokeWidth="8" strokeOpacity="0.48" filter="url(#softGlow)"/>
          <path d="M-355 45 C-300 340 300 340 355 45" fill="none" stroke="#55c9f2" strokeWidth="5" strokeOpacity="0.32" filter="url(#softGlow)"/>
        </g>

        {/* Accretion disk: layered elliptical plasma bands */}
        <g transform={`translate(540 900) scale(${push})`} opacity={diskReveal}>
          <ellipse rx="455" ry="148" fill="none" stroke="#ff9b5c" strokeWidth="80" opacity="0.18" filter="url(#diskBlur)"/>
          <ellipse rx="430" ry="126" fill="none" stroke="url(#diskBack)" strokeWidth="54" opacity="0.55" filter="url(#diskBlur)"/>
          <g transform={`rotate(${diskRotation})`}>
            <ellipse rx="430" ry="112" fill="none" stroke="url(#diskGradient)" strokeWidth="28" strokeDasharray="660 110 300 90" strokeLinecap="round" filter="url(#softGlow)"/>
            <ellipse rx="390" ry="93" fill="none" stroke="#f9e5c8" strokeWidth="7" strokeOpacity="0.8" strokeDasharray="480 160 220 190"/>
            <ellipse rx="465" ry="145" fill="none" stroke="#ffb56b" strokeWidth="5" strokeOpacity="0.62" strokeDasharray="270 160 190 300"/>
          </g>
          <ellipse rx="360" ry="82" fill="none" stroke="#a6edff" strokeWidth="9" strokeOpacity="0.65" filter="url(#softGlow)"/>
          <ellipse rx="292" ry="65" fill="none" stroke="#f8fcff" strokeWidth="3" strokeOpacity="0.7"/>
        </g>

        {/* Black event horizon */}
        <circle cx="540" cy="900" r={190 * push} fill="#000000"/>
        <circle cx="540" cy="900" r={207 * push} fill="none" stroke="#c4f4ff" strokeWidth="8" strokeOpacity={0.5 * finalGlow} filter="url(#softGlow)"/>
        <circle cx="540" cy="900" r={220 * push} fill="none" stroke="#4bc6f1" strokeWidth="3" strokeOpacity={0.32 * finalGlow}/>
        <ellipse cx="540" cy="900" rx={260 * push} ry={64 * push} fill="none" stroke="#e5f9ff" strokeWidth="5" strokeOpacity="0.32" filter="url(#softGlow)"/>

        {/* Fine lensing rays */}
        <g opacity={lensReveal * 0.65} stroke="#a6eaff" fill="none">
          {Array.from({length: 13}).map((_, i) => {
            const y = 510 + i * 63;
            const bend = Math.sin(i * 0.7) * 52;
            return <path key={i} d={`M 70 ${y} Q 540 ${y - 180 + bend} 1010 ${y}`} strokeWidth={i % 3 === 0 ? 2.2 : 1} strokeOpacity={i % 3 === 0 ? 0.22 : 0.1}/>;
          })}
        </g>
      </svg>

      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(1,4,9,0.78) 0%, rgba(1,4,9,0.08) 27%, rgba(1,4,9,0) 58%, rgba(1,4,9,0.72) 100%)'}}/>
      <div style={{position: 'absolute', top: 108, left: 66, right: 66, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: titleOpacity}}>
        <span style={{fontSize: 22, fontWeight: 800, letterSpacing: 5, color: '#b8d3e3'}}>HISTORYFORGE</span>
        <span style={{fontSize: 18, fontWeight: 700, letterSpacing: 4, color: '#7bdcf5'}}>SCIENCE / SPACE</span>
      </div>
      <div style={{position: 'absolute', top: 245, left: 68, right: 68, textAlign: 'center', opacity: titleOpacity, transform: `translateY(${titleY}px)`}}>
        <div style={{fontSize: 23, fontWeight: 800, letterSpacing: 8, color: '#9cecff', marginBottom: 24}}>A JOURNEY BEYOND THE POINT OF NO RETURN</div>
        <div style={{fontSize: 66, lineHeight: 1.08, fontWeight: 900, letterSpacing: -2, color: '#f4fbff', textShadow: '0 5px 30px rgba(0,0,0,0.9)'}}>WHAT IF YOU FELL<br/>INTO A BLACK HOLE?</div>
      </div>
      <div style={{position: 'absolute', bottom: 170, left: 0, right: 0, textAlign: 'center', opacity: interpolate(frame, [135, 185], [0, 1], clamp)}}>
        <div style={{fontSize: 22, letterSpacing: 7, color: '#b5d9e8', fontWeight: 700}}>THE UNIVERSE HAS A POINT OF NO RETURN</div>
        <div style={{width: 170, height: 3, background: cyan, margin: '26px auto 0', boxShadow: '0 0 18px #8beaff'}}/>
      </div>
    </AbsoluteFill>
  );
};
