import React from 'react';
import {
  AbsoluteFill,
  Composition,
  Sequence,
  interpolate,
  useCurrentFrame,
} from 'remotion';

const BG = '#030912';
const CYAN = '#67e8f9';
const GOLD = '#f5a742';

const Fade: React.FC<{children: React.ReactNode; start?: number}> = ({children, start = 0}) => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [start, start + 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

const EquationCard: React.FC = () => {
  const f = useCurrentFrame();
  const glow = 0.35 + Math.sin(f / 8) * 0.12;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #123044 0%, #06121f 42%, #02060c 100%)', justifyContent: 'center', alignItems: 'center', padding: 72}}>
      <div style={{position: 'absolute', inset: 0, opacity: 0.16, backgroundImage: 'linear-gradient(rgba(103,232,249,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,.35) 1px, transparent 1px)', backgroundSize: '70px 70px', transform: 'perspective(700px) rotateX(58deg) scale(1.5)'}} />
      <Fade>
        <div style={{textAlign: 'center', marginTop: -100}}>
          <div style={{fontFamily: 'Arial', fontSize: 28, letterSpacing: 6, color: CYAN, fontWeight: 800}}>EINSTEIN FIELD EQUATIONS</div>
          <div style={{fontFamily: 'Georgia, serif', fontSize: 51, color: '#fff', marginTop: 48, lineHeight: 1.55, textShadow: `0 0 28px rgba(103,232,249,${glow})`}}>
            G<sub style={{fontSize: 27}}>μν</sub> + Λg<sub style={{fontSize: 27}}>μν</sub>
            <br />= <span style={{color: GOLD}}>8πG</span> / c<sup>4</sup> T<sub style={{fontSize: 27}}>μν</sub>
          </div>
          <div style={{fontFamily: 'Arial', fontSize: 26, color: '#c5d5e3', marginTop: 54, lineHeight: 1.5}}>
            MATTER &amp; ENERGY SHAPE SPACETIME
          </div>
          <div style={{width: 160, height: 4, background: CYAN, margin: '28px auto', boxShadow: `0 0 22px ${CYAN}`}} />
          <div style={{fontFamily: 'Arial', fontSize: 20, color: '#8ba5b8'}}>A mathematical description of gravity</div>
        </div>
      </Fade>
    </AbsoluteFill>
  );
};

const CollapseAnimation: React.FC = () => {
  const f = useCurrentFrame();
  const progress = interpolate(f, [0, 105], [0, 1], {extrapolateRight: 'clamp'});
  const starScale = interpolate(progress, [0, 1], [1, 0.12]);
  const coreOpacity = interpolate(progress, [0.55, 1], [0, 0.95], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const gridScale = interpolate(progress, [0, 1], [1, 0.72]);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #102b40 0%, #050e1b 55%, #01040a 100%)', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{position: 'absolute', inset: 0, opacity: 0.22, backgroundImage: 'linear-gradient(rgba(103,232,249,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,.7) 1px, transparent 1px)', backgroundSize: '64px 64px', transform: `perspective(650px) rotateX(62deg) scale(${gridScale * 1.7})`, transformOrigin: 'center 58%'}} />
      {Array.from({length: 9}).map((_, i) => (
        <div key={i} style={{position: 'absolute', width: 500 + i * 62, height: 500 + i * 62, borderRadius: '50%', border: `1px solid rgba(103,232,249,${0.2 - i * 0.012})`, transform: `scale(${1 - progress * 0.35}) rotate(${f * (i % 2 ? 0.18 : -0.12)}deg)`}} />
      ))}
      <div style={{position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,245,210,.98) 0%, rgba(255,172,66,.86) 25%, rgba(224,77,24,.3) 57%, transparent 72%)', filter: 'blur(4px)', transform: `scale(${starScale})`, opacity: 1 - progress * 0.42}} />
      <div style={{position: 'absolute', width: 110, height: 110, borderRadius: '50%', background: '#020308', boxShadow: `0 0 70px 35px rgba(245,167,66,${coreOpacity * 0.35}), 0 0 120px 55px rgba(103,232,249,${coreOpacity * 0.16})`, opacity: coreOpacity}} />
      <div style={{position: 'absolute', bottom: 150, color: '#e7f4ff', fontFamily: 'Arial', fontSize: 24, fontWeight: 800, letterSpacing: 4}}>GRAVITATIONAL COLLAPSE</div>
      <div style={{position: 'absolute', top: 150, color: CYAN, fontFamily: 'Arial', fontSize: 20, letterSpacing: 5}}>SPACETIME CURVES</div>
    </AbsoluteFill>
  );
};

const PenroseResearchCard: React.FC = () => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [0, 24], [55, 0], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #13283a 0%, #050c16 55%, #01040a 100%)', justifyContent: 'center', alignItems: 'center', padding: 64}}>
      <div style={{position: 'absolute', inset: 0, opacity: 0.12, backgroundImage: 'linear-gradient(rgba(103,232,249,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,.3) 1px, transparent 1px)', backgroundSize: '80px 80px'}} />
      <div style={{width: '100%', transform: `translateY(${rise}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{width: 250, height: 250, borderRadius: '50%', border: '2px solid rgba(103,232,249,.6)', background: 'linear-gradient(145deg, #203e52, #08121d)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(103,232,249,.15)'}}>
          <div style={{width: 112, height: 150, position: 'relative'}}>
            <div style={{position: 'absolute', top: 2, left: 23, width: 68, height: 78, borderRadius: '48% 48% 44% 44%', background: 'linear-gradient(135deg,#d4dce0,#657785)'}} />
            <div style={{position: 'absolute', top: 66, left: 4, width: 104, height: 82, borderRadius: '48% 48% 10% 10%', background: 'linear-gradient(120deg,#aab9c4,#334a5c)'}} />
            <div style={{position: 'absolute', top: 36, left: 31, width: 12, height: 5, background: '#172634', borderRadius: 4}} />
            <div style={{position: 'absolute', top: 36, left: 69, width: 12, height: 5, background: '#172634', borderRadius: 4}} />
          </div>
        </div>
        <div style={{fontFamily: 'Arial', fontSize: 18, letterSpacing: 4, color: CYAN, marginTop: 28}}>THE 1965 BREAKTHROUGH</div>
        <div style={{fontFamily: 'Georgia', fontSize: 46, color: '#fff', marginTop: 12, fontWeight: 700}}>Roger Penrose</div>
        <div style={{width: '100%', marginTop: 38, padding: 30, background: 'linear-gradient(135deg,rgba(239,245,248,.98),rgba(205,220,229,.96))', color: '#142331', boxShadow: '0 18px 55px rgba(0,0,0,.45)', transform: 'rotate(-1deg)'}}>
          <div style={{fontFamily: 'Georgia', fontSize: 27, fontWeight: 700, lineHeight: 1.25}}>Gravitational Collapse and Space-Time Singularities</div>
          <div style={{height: 2, background: '#647b8a', margin: '18px 0'}} />
          <div style={{fontFamily: 'Arial', fontSize: 18, lineHeight: 1.5}}>Physical Review Letters · Volume 14 · Pages 57–59 · 1965</div>
          <div style={{fontFamily: 'Arial', fontSize: 17, marginTop: 12, color: '#36566b'}}>DOI: 10.1103/PhysRevLett.14.57</div>
        </div>
        <div style={{fontFamily: 'Arial', fontSize: 19, color: '#b8cad8', marginTop: 32, textAlign: 'center', lineHeight: 1.45}}>A theorem on gravitational collapse and geodesic incompleteness</div>
      </div>
    </AbsoluteFill>
  );
};

const NarrationCaption: React.FC<{text: string}> = ({text}) => (
  <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', padding: '0 54px 118px', pointerEvents: 'none'}}>
    <div style={{maxWidth: 960, padding: '18px 24px', borderRadius: 16, background: 'rgba(2,8,15,.76)', border: '1px solid rgba(103,232,249,.28)', color: '#fff', fontFamily: 'Arial', fontSize: 29, fontWeight: 700, lineHeight: 1.35, textAlign: 'center', textShadow: '0 2px 8px #000'}}>
      {text}
    </div>
  </AbsoluteFill>
);

export const BlackHoleScene03: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <Sequence from={0} durationInFrames={90}><EquationCard /></Sequence>
      <Sequence from={90} durationInFrames={120}><CollapseAnimation /></Sequence>
      <Sequence from={210} durationInFrames={150}><PenroseResearchCard /></Sequence>
      <Sequence from={0} durationInFrames={90}><NarrationCaption text="In 1965, physicist Roger Penrose proved" /></Sequence>
      <Sequence from={90} durationInFrames={120}><NarrationCaption text="that gravitational collapse can lead to a breakdown in the mathematical description of spacetime —" /></Sequence>
      <Sequence from={210} durationInFrames={150}><NarrationCaption text="a result known as a singularity theorem." /></Sequence>
    </AbsoluteFill>
  );
};
