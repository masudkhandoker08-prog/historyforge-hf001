import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const stars = Array.from({length: 90}, (_, i) => ({
  x: (i * 137.508) % 1080,
  y: (i * 83.17) % 1920,
  r: 0.7 + ((i * 17) % 10) / 10,
  a: 0.22 + ((i * 13) % 60) / 100,
}));

export const BlackHoleSingularityScene01: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const push = interpolate(frame, [0, 180], [0.88, 1.12], {extrapolateRight: 'clamp'});
  const diskTurn = frame * 0.7;
  const glow = 0.72 + Math.sin(frame / 13) * 0.08;
  const titleOpacity = interpolate(frame, [18, 42, 145, 175], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // Perspective-projected 3D accretion flow: orbiting particles on a tilted volume.
  const flowParticles = Array.from({length: 260}, (_, i) => {
    const orbit = (i / 260) * Math.PI * 2 * 5 + frame * (0.012 + (i % 7) * 0.001);
    const radius = 178 + ((i * 47) % 170);
    const depth = Math.sin(orbit * 0.5 + i) * (0.22 + (i % 5) * 0.025);
    const x3 = Math.cos(orbit) * radius;
    const z3 = Math.sin(orbit) * radius * 0.34;
    const perspective = 1 / (1 + depth * 0.18);
    return {
      x: x3 * perspective,
      y: z3 * perspective + Math.sin(orbit * 2 + i) * 5,
      size: 0.8 + ((i * 11) % 18) / 10,
      alpha: 0.22 + ((i * 19) % 70) / 100,
      warm: i % 5 === 0,
      depth,
    };
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#02040a', overflow: 'hidden'}}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="spaceBg"><stop offset="0%" stopColor="#101a2b"/><stop offset="55%" stopColor="#060b16"/><stop offset="100%" stopColor="#010208"/></radialGradient>
          <radialGradient id="horizon"><stop offset="0%" stopColor="#000"/><stop offset="72%" stopColor="#000"/><stop offset="88%" stopColor="#080b12"/><stop offset="100%" stopColor="#263044"/></radialGradient>
          <linearGradient id="disk" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff5a16" stopOpacity="0.15"/>
            <stop offset="22%" stopColor="#ffb347" stopOpacity="0.95"/>
            <stop offset="48%" stopColor="#fff2c2" stopOpacity="1"/>
            <stop offset="70%" stopColor="#ff8a2a" stopOpacity="0.9"/>
            <stop offset="100%" stopColor="#b52c13" stopOpacity="0.12"/>
          </linearGradient>
          <radialGradient id="lens"><stop offset="0%" stopColor="#fff4d6" stopOpacity="0.0"/><stop offset="76%" stopColor="#8dc9ff" stopOpacity="0.04"/><stop offset="91%" stopColor="#a7d9ff" stopOpacity="0.48"/><stop offset="100%" stopColor="#d4eaff" stopOpacity="0.0"/></radialGradient>
          <filter id="blur20"><feGaussianBlur stdDeviation="20"/></filter>
          <filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
          <filter id="glow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <rect width="1080" height="1920" fill="url(#spaceBg)"/>
        {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#dceaff" opacity={s.a * (0.7 + 0.3 * Math.sin(frame / 9 + i))}/>)}
        <g transform={`translate(540 845) scale(${push})`}>
          <ellipse cx="0" cy="0" rx="400" ry="180" fill="#ff7a25" opacity={0.28 * glow} filter="url(#blur20)" transform={`rotate(-13 ${0} ${0})`}/>
          <g transform={`rotate(-13) skewX(-9)`}>
            <ellipse cx="0" cy="0" rx="365" ry="142" fill="none" stroke="#a83c1b" strokeWidth="70" opacity="0.38" filter="url(#blur20)"/>
            <ellipse cx="0" cy="0" rx="340" ry="126" fill="none" stroke="url(#disk)" strokeWidth="34" opacity="0.95" filter="url(#blur8)"/>
            <ellipse cx="0" cy="0" rx="320" ry="111" fill="none" stroke="url(#disk)" strokeWidth="9" opacity="0.95" filter="url(#glow)"/>
            <ellipse cx="0" cy="0" rx="278" ry="87" fill="none" stroke="#ffe6b0" strokeWidth="2" opacity="0.7"/>
            <ellipse cx="0" cy="0" rx="390" ry="153" fill="none" stroke="#ff9a45" strokeWidth="2" opacity="0.45" strokeDasharray="3 12" strokeDashoffset={-diskTurn * 2}/>
            <path d="M-360 0 C-220 -80 160 -90 360 0" fill="none" stroke="#fff1d2" strokeWidth="4" opacity="0.55" filter="url(#glow)"/>
            <path d="M-345 14 C-180 88 160 90 350 5" fill="none" stroke="#ff6a25" strokeWidth="6" opacity="0.5" filter="url(#blur8)"/>
          </g>
          <g>
            {flowParticles.filter(p => p.depth < 0.12).map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r={p.size} fill={p.warm ? '#ffb45c' : '#ffe7b8'} opacity={p.alpha * glow} filter="url(#glow)"/>
            ))}
          </g>
          <circle cx="0" cy="0" r="176" fill="url(#lens)"/>
          <circle cx="0" cy="0" r="158" fill="none" stroke="#b7dcff" strokeWidth="3" opacity="0.5" filter="url(#glow)"/>
          <circle cx="0" cy="0" r="145" fill="url(#horizon)"/>
          <circle cx="0" cy="0" r="139" fill="#000" />
          <path d="M-155 -20 C-120 -190 95 -205 153 -45" fill="none" stroke="#d8edff" strokeWidth="7" opacity="0.32" filter="url(#blur8)"/>
          <g>
            {flowParticles.filter(p => p.depth >= 0.12).map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r={p.size * 1.15} fill={p.warm ? '#ff8d36' : '#fff0d2'} opacity={p.alpha * glow} filter="url(#glow)"/>
            ))}
          </g>
        </g>
        <g opacity="0.36" fill="none" stroke="#8ecbff">
          <path d="M90 700 C260 510 820 510 990 700" strokeWidth="1.5"/>
          <path d="M65 1030 C270 1200 810 1200 1015 1030" strokeWidth="1.2"/>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 70, right: 70, top: 240, textAlign: 'center', opacity: titleOpacity, transform: `translateY(${interpolate(frame, [18, 55], [22, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`}}>
        <div style={{fontFamily: 'Arial, sans-serif', fontSize: 25, letterSpacing: 8, color: '#a8c9e8', fontWeight: 600}}>THE UNSEEN GIANT</div>
        <div style={{fontFamily: 'Arial, sans-serif', fontSize: 66, lineHeight: 1.08, fontWeight: 800, color: '#f4f7ff', marginTop: 22, textShadow: '0 0 28px rgba(120,180,255,.35)'}}>BIRTH OF A<br/>BLACK HOLE</div>
        <div style={{width: 110, height: 3, background: '#ff9a48', margin: '28px auto', boxShadow: '0 0 18px #ff8b36'}}/>
      </div>
      <div style={{position: 'absolute', bottom: 130, left: 0, right: 0, textAlign: 'center', color: 'rgba(205,222,245,.58)', fontSize: 18, letterSpacing: 5, fontFamily: 'Arial, sans-serif', opacity: interpolate(frame, [75, 110, 170, 180], [0, 0.75, 0.75, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        EVENT HORIZON • GRAVITY • SPACETIME
      </div>
    </AbsoluteFill>
  );
};
