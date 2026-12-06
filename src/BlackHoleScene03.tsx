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

const FlowCollapseClip: React.FC = () => {
  return (
    <AbsoluteFill style={{background: '#020812'}}>
      <Video
        src={staticFile('videos/blackhole_scene03_flow.mp4')}
        style={{width: '100%', height: '100%', objectFit: 'cover'}}
        muted
        pauseWhenBuffering
      />
      <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 150, pointerEvents: 'none'}}>
        <div style={{fontFamily: 'Arial', fontSize: 20, letterSpacing: 5, color: CYAN, textShadow: '0 2px 12px #000'}}>SPACETIME CURVES</div>
      </AbsoluteFill>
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
        <div style={{width: 250, height: 250, borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(103,232,249,.72)', boxShadow: '0 0 40px rgba(103,232,249,.2)'}}>
          <Img
            src="https://upload.wikimedia.org/wikipedia/commons/3/3f/Roger_Penrose-6Nov2005_%28headshot%29.jpg"
            style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%'}}
          />
        </div>
        <div style={{fontFamily: 'Arial', fontSize: 18, letterSpacing: 4, color: CYAN, marginTop: 28}}>THE 1965 BREAKTHROUGH</div>
        <div style={{fontFamily: 'Georgia', fontSize: 46, color: '#fff', marginTop: 12, fontWeight: 700}}>Roger Penrose</div>
        <div style={{width: '100%', marginTop: 38, padding: 30, background: 'linear-gradient(135deg,rgba(239,245,248,.98),rgba(205,220,229,.96))', color: '#142331', boxShadow: '0 18px 55px rgba(0,0,0,.45)', transform: 'rotate(-1deg)'}}>
          <div style={{fontFamily: 'Georgia', fontSize: 27, fontWeight: 700, lineHeight: 1.25}}>Gravitational Collapse and Space-Time Singularities</div>
          <div style={{height: 2, background: '#647b8a', margin: '18px 0'}} />
          <div style={{fontFamily: 'Arial', fontSize: 18, lineHeight: 1.5}}>Physical Review Letters · Volume 14 · Pages 57–59 · 1965</div>
          <div style={{fontFamily: 'Arial', fontSize: 17, marginTop: 12, color: '#36566b'}}>DOI: 10.1103/PhysRevLett.14.57</div>
        </div>
        <div style={{fontFamily: 'Arial', fontSize: 19, color: '#b8cad8', marginTop: 24, textAlign: 'center', lineHeight: 1.45}}>A theorem on gravitational collapse and geodesic incompleteness</div>
        <div style={{fontFamily: 'Arial', fontSize: 13, color: '#8ba5b8', marginTop: 16, textAlign: 'center'}}>Portrait: Festival della Scienza · CC BY-SA 2.0</div>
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
      <Sequence from={90} durationInFrames={120}><FlowCollapseClip /></Sequence>
      <Sequence from={210} durationInFrames={150}><PenroseResearchCard /></Sequence>
      <Sequence from={0} durationInFrames={90}><NarrationCaption text="In 1965, physicist Roger Penrose proved" /></Sequence>
      <Sequence from={90} durationInFrames={120}><NarrationCaption text="that gravitational collapse can lead to a breakdown in the mathematical description of spacetime —" /></Sequence>
      <Sequence from={210} durationInFrames={150}><NarrationCaption text="a result known as a singularity theorem." /></Sequence>
    </AbsoluteFill>
  );
};
