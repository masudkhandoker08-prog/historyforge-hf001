import React from 'react';
import {
  AbsoluteFill,
  Video,
  staticFile,
  Sequence,
  interpolate,
  useCurrentFrame,
  Img,
} from 'remotion';

const BG = '#030912';
const CYAN = '#67e8f9';
const GOLD = '#f5a742';

const EquationCard: React.FC = () => {
  const f = useCurrentFrame();
  const progress = interpolate(f, [0, 14], [0, 1], {extrapolateRight: 'clamp'});
  const scale = interpolate(progress, [0, 1], [0.82, 1]);
  const glow = 0.45 + Math.sin(f / 7) * 0.12;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #123044 0%, #06121f 48%, #02060c 100%)', justifyContent: 'center', alignItems: 'center', padding: 54}}>
      <div style={{position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'linear-gradient(rgba(103,232,249,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,.35) 1px, transparent 1px)', backgroundSize: '70px 70px', transform: 'perspective(700px) rotateX(58deg) scale(1.5)'}} />
      <div style={{width: '100%', maxWidth: 930, padding: '66px 36px', borderRadius: 34, border: '1.5px solid rgba(103,232,249,.65)', background: 'linear-gradient(145deg, rgba(12,35,51,.94), rgba(3,12,23,.96))', boxShadow: `0 0 26px rgba(103,232,249,.22), 0 0 90px rgba(30,170,210,.12), inset 0 0 36px rgba(103,232,249,.07)`, textAlign: 'center', transform: `scale(${scale})`, opacity: progress}}>
        <div style={{fontFamily: 'Arial', fontSize: 25, letterSpacing: 5, color: CYAN, fontWeight: 800}}>EINSTEIN FIELD EQUATION</div>
        <div style={{fontFamily: 'Georgia, serif', fontSize: 53, color: '#fff', marginTop: 42, lineHeight: 1.6, textShadow: `0 0 28px rgba(103,232,249,${glow})`}}>
          G<sub style={{fontSize: 27}}>μν</sub> + Λg<sub style={{fontSize: 27}}>μν</sub>
          <br />= <span style={{color: GOLD}}>8πG</span> / c<sup>4</sup> T<sub style={{fontSize: 27}}>μν</sub>
        </div>
        <div style={{fontFamily: 'Arial', fontSize: 23, color: '#d3e4ee', marginTop: 42, lineHeight: 1.5}}>MATTER &amp; ENERGY SHAPE SPACETIME</div>
        <div style={{width: 145, height: 4, background: CYAN, margin: '24px auto', boxShadow: `0 0 22px ${CYAN}`}} />
        <div style={{fontFamily: 'Arial', fontSize: 18, color: '#8ba5b8'}}>A mathematical description of gravity</div>
      </div>
    </AbsoluteFill>
  );
};

const FlowCollapseClip: React.FC = () => (
  <AbsoluteFill style={{background: '#020812'}}>
    <Video src={staticFile('videos/blackhole_scene03_flow.mp4')} style={{width: '100%', height: '100%', objectFit: 'cover'}} muted pauseWhenBuffering />
    <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 150, pointerEvents: 'none'}}>
      <div style={{fontFamily: 'Arial', fontSize: 20, letterSpacing: 5, color: CYAN, textShadow: '0 2px 12px #000'}}>SPACETIME CURVES</div>
    </AbsoluteFill>
  </AbsoluteFill>
);

const PenrosePortrait: React.FC = () => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [0, 10, 78, 90], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const scale = interpolate(f, [0, 90], [0.94, 1.02], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #13283a 0%, #050c16 55%, #01040a 100%)', justifyContent: 'center', alignItems: 'center', padding: 64, opacity}}>
      <div style={{position: 'absolute', inset: 0, opacity: 0.12, backgroundImage: 'linear-gradient(rgba(103,232,249,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,.3) 1px, transparent 1px)', backgroundSize: '80px 80px'}} />
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${scale})`}}>
        <div style={{width: 285, height: 285, borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(103,232,249,.72)', boxShadow: '0 0 40px rgba(103,232,249,.24)'}}>
          <Img src="https://upload.wikimedia.org/wikipedia/commons/3/3f/Roger_Penrose-6Nov2005_%28headshot%29.jpg" style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%'}} />
        </div>
        <div style={{fontFamily: 'Arial', fontSize: 19, letterSpacing: 5, color: CYAN, marginTop: 34}}>THE 1965 BREAKTHROUGH</div>
        <div style={{fontFamily: 'Georgia', fontSize: 49, color: '#fff', marginTop: 14, fontWeight: 700}}>Roger Penrose</div>
        <div style={{fontFamily: 'Arial', fontSize: 21, color: '#c4d5e2', marginTop: 18}}>A new theorem on gravitational collapse</div>
        <div style={{fontFamily: 'Arial', fontSize: 13, color: '#8ba5b8', marginTop: 30}}>Portrait: Festival della Scienza · CC BY-SA 2.0</div>
      </div>
    </AbsoluteFill>
  );
};

const PenroseTheoryVisual: React.FC = () => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [0, 8, 50, 60], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const scale = interpolate(f, [0, 60], [0.9, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #142b3c 0%, #050c16 58%, #01040a 100%)', justifyContent: 'center', alignItems: 'center', padding: 58, opacity}}>
      <div style={{width: '100%', padding: 34, borderRadius: 24, background: 'linear-gradient(145deg, rgba(238,246,250,.98), rgba(197,216,227,.97))', color: '#142331', boxShadow: '0 18px 65px rgba(0,0,0,.5)', transform: `scale(${scale}) rotate(-1deg)`}}>
        <div style={{fontFamily: 'Arial', fontSize: 16, letterSpacing: 4, color: '#28617b', fontWeight: 800}}>PENROSE'S SINGULARITY THEOREM · 1965</div>
        <div style={{fontFamily: 'Georgia', fontSize: 31, fontWeight: 700, lineHeight: 1.22, marginTop: 22}}>Gravitational Collapse and Space-Time Singularities</div>
        <div style={{height: 2, background: '#8299a8', margin: '22px 0'}} />
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: 230, position: 'relative', overflow: 'hidden', background: 'radial-gradient(ellipse at center, #183e58 0%, #071725 68%, #06111d 100%)', borderRadius: 12}}>
          <div style={{position: 'absolute', width: 440, height: 180, border: '2px solid rgba(103,232,249,.7)', borderRadius: '50%', transform: 'perspective(300px) rotateX(62deg)', boxShadow: '0 0 22px rgba(103,232,249,.25)'}} />
          <div style={{position: 'absolute', width: 330, height: 130, border: '2px solid rgba(103,232,249,.5)', borderRadius: '50%', transform: 'perspective(300px) rotateX(62deg) rotateZ(35deg)'}} />
          <div style={{position: 'absolute', width: 190, height: 76, border: '2px solid rgba(103,232,249,.45)', borderRadius: '50%', transform: 'perspective(300px) rotateX(62deg) rotateZ(-35deg)'}} />
          <div style={{width: 28, height: 28, borderRadius: '50%', background: '#fff', boxShadow: '0 0 18px 8px rgba(103,232,249,.8), 0 0 55px 22px rgba(40,145,200,.45)'}} />
        </div>
        <div style={{fontFamily: 'Arial', fontSize: 17, lineHeight: 1.5, marginTop: 20}}>Physical Review Letters · Volume 14 · Pages 57–59 · 1965</div>
        <div style={{fontFamily: 'Arial', fontSize: 15, marginTop: 8, color: '#36566b'}}>DOI: 10.1103/PhysRevLett.14.57</div>
      </div>
      <div style={{position: 'absolute', bottom: 120, fontFamily: 'Arial', fontSize: 19, color: '#c3d7e5', letterSpacing: 2}}>GRAVITATIONAL COLLAPSE → GEODESIC INCOMPLETENESS</div>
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

export const BlackHoleScene03: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: BG}}>
    <Sequence from={0} durationInFrames={90}><EquationCard /></Sequence>
    <Sequence from={90} durationInFrames={120}><FlowCollapseClip /></Sequence>
    <Sequence from={210} durationInFrames={90}><PenrosePortrait /></Sequence>
    <Sequence from={300} durationInFrames={60}><PenroseTheoryVisual /></Sequence>
    <Sequence from={0} durationInFrames={90}><NarrationCaption text="In 1965, physicist Roger Penrose proved" /></Sequence>
    <Sequence from={90} durationInFrames={120}><NarrationCaption text="that gravitational collapse can lead to a breakdown in the mathematical description of spacetime —" /></Sequence>
    <Sequence from={210} durationInFrames={150}><NarrationCaption text="a result known as a singularity theorem." /></Sequence>
  </AbsoluteFill>
);

// Render workflow uses FFmpeg validation in the dedicated Scene 03 runner.
