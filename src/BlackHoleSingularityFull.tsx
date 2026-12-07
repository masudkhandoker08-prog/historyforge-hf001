import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, useCurrentFrame, staticFile, Easing} from 'remotion';

const W = 1080;
const H = 1920;
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const cyan = '#9adfff';
const gold = '#ffb36b';
const white = '#f4f7ff';
const muted = '#a9b9cc';
const bg = '#030711';

const stars = Array.from({length: 150}, (_, i) => ({
  x: (i * 137.508) % W,
  y: (i * 83.17) % H,
  r: 0.7 + ((i * 17) % 12) / 10,
  a: 0.18 + ((i * 13) % 62) / 100,
}));

const Starfield: React.FC<{seed?: number}> = ({seed = 0}) => {
  const f = useCurrentFrame();
  return <g>{stars.map((s, i) => <circle key={i} cx={(s.x + f * (0.08 + (i % 4) * 0.025)) % W} cy={(s.y + seed * 23) % H} r={s.r} fill={i % 9 === 0 ? cyan : white} opacity={s.a * (0.75 + 0.25 * Math.sin(f / 11 + i))} />)}</g>;
};

const Particles: React.FC<{count?: number; color?: string; speed?: number}> = ({count = 100, color = gold, speed = 1}) => {
  const f = useCurrentFrame();
  return <g>{Array.from({length: count}, (_, i) => {
    const x = (i * 173.3 + f * speed * (0.55 + (i % 7) * 0.17)) % 1180 - 50;
    const y = (i * 97.7 + Math.sin(f / 22 + i) * 24) % H;
    const r = 1.2 + (i % 4) * 0.8;
    return <g key={i}><circle cx={x} cy={y} r={r * 3.8} fill={color} opacity=".10"/><circle cx={x} cy={y} r={r} fill={color} opacity={0.25 + (i % 5) * 0.13}/></g>;
  })}</g>;
};

const Space: React.FC<{seed?: number; children?: React.ReactNode}> = ({seed = 0, children}) => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 46%, #14243a 0%, #07101f 42%, #02040a 100%)', overflow: 'hidden'}}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      <Starfield seed={seed}/>
      {children}
    </svg>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(1,4,11,.08), transparent 38%, rgba(1,4,11,.40))', pointerEvents: 'none'}}/>
  </AbsoluteFill>
);

const Header: React.FC<{eyebrow: string; title: string; subtitle: string}> = ({eyebrow, title, subtitle}) => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [8, 28], [0, 1], clamp);
  const y = interpolate(f, [8, 32], [28, 0], clamp);
  return <div style={{position: 'absolute', top: 130, left: 68, right: 68, textAlign: 'center', opacity, transform: `translateY(${y}px)`}}>
    <div style={{fontFamily: 'Arial, sans-serif', color: cyan, fontSize: 22, fontWeight: 800, letterSpacing: 7}}>{eyebrow}</div>
    <div style={{fontFamily: 'Arial, sans-serif', color: white, fontSize: 57, lineHeight: 1.08, fontWeight: 900, marginTop: 22, textShadow: '0 5px 28px rgba(0,0,0,.7)'}}>{title}</div>
    <div style={{fontFamily: 'Arial, sans-serif', color: muted, fontSize: 26, lineHeight: 1.38, marginTop: 22}}>{subtitle}</div>
  </div>;
};

const GlassPanel: React.FC<{top: number; kicker: string; children: React.ReactNode; accent?: string}> = ({top, kicker, children, accent = cyan}) => (
  <div style={{position: 'absolute', top, left: 54, right: 54, padding: '28px 30px 32px', borderRadius: 24, background: 'linear-gradient(145deg, rgba(8,20,36,.94), rgba(3,8,18,.96))', border: `1.5px solid ${accent}88`, boxShadow: `0 0 32px ${accent}22, inset 0 0 32px rgba(130,190,255,.04)`, textAlign: 'center'}}>
    <div style={{fontFamily: 'Arial, sans-serif', fontSize: 20, fontWeight: 800, letterSpacing: 4, color: accent, marginBottom: 18}}>{kicker}</div>
    {children}
  </div>
);

const BH: React.FC<{cx?: number; cy?: number; scale?: number; rotation?: number}> = ({cx = 540, cy = 940, scale = 1, rotation = -13}) => {
  const f = useCurrentFrame();
  const pulse = 1 + Math.sin(f / 13) * 0.018;
  return <g transform={`translate(${cx} ${cy}) rotate(${rotation}) scale(${scale * pulse})`}>
    <ellipse rx="380" ry="148" fill="none" stroke="#ff7134" strokeWidth="72" opacity=".15"/>
    <ellipse rx="350" ry="132" fill="none" stroke="#ff9c50" strokeWidth="34" opacity=".48"/>
    <ellipse rx="330" ry="119" fill="none" stroke="#ffe2b1" strokeWidth="8" opacity=".9"/>
    <ellipse rx="300" ry="102" fill="none" stroke="#ff6c2d" strokeWidth="4" opacity=".8" strokeDasharray="4 13" strokeDashoffset={-f * 2}/>
    <ellipse rx="190" ry="190" fill="#000" stroke="#b4ddff" strokeWidth="4" opacity=".98"/>
    <ellipse rx="205" ry="205" fill="none" stroke="#9adfff" strokeWidth="5" opacity=".48"/>
    <path d="M-180 -45 C-150 -245 150 -245 180 -45" fill="none" stroke="#e4f4ff" strokeWidth="8" opacity=".58"/>
    {Array.from({length: 90}, (_, i) => {
      const a = i * 2.399 + f * .012;
      const r = 220 + (i % 17) * 8;
      return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r * .36} r={1.4 + (i % 3)} fill={i % 4 === 0 ? white : gold} opacity=".65"/>;
    })}
  </g>;
};

const SceneOne: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 300], [.78, 1.08], clamp);
  return <Space seed={1}><Particles count={120}/><g transform={`translate(540 930) scale(${zoom})`}><BH cx={0} cy={0}/></g>
    <path d="M150 1180 C300 1320 780 1320 930 1180" fill="none" stroke={cyan} strokeWidth="2" opacity=".3"/>
    <path d="M170 690 C340 530 740 530 910 690" fill="none" stroke={cyan} strokeWidth="2" opacity=".25"/>
  </Space>;
};

const SceneTwo: React.FC = () => {
  const f = useCurrentFrame();
  const orbit = f * .012;
  return <Space seed={2}><Particles count={80} color={cyan} speed={.7}/>
    <g transform="translate(540 950)">
      <ellipse rx="360" ry="135" fill="none" stroke={gold} strokeWidth="5" opacity=".65" strokeDasharray="12 18" transform="rotate(-14)"/>
      <circle r="225" fill="#010207" stroke={cyan} strokeWidth="4" opacity=".98"/>
      <circle r="250" fill="none" stroke="#d9efff" strokeWidth="2" opacity=".42"/>
      {Array.from({length: 12}, (_, i) => {const a = i * Math.PI / 6 + orbit; const x = Math.cos(a) * 430; const y = Math.sin(a) * 300; return <g key={i}><path d={`M ${x} ${y} Q ${Math.cos(a + .8) * 300} ${Math.sin(a + .8) * 220} ${Math.cos(a + 1.5) * 235} ${Math.sin(a + 1.5) * 190}`} fill="none" stroke={i % 2 ? cyan : gold} strokeWidth="4" opacity=".75"/><circle cx={x} cy={y} r="8" fill={white}/></g>;})}
    </g>
  </Space>;
};

const SceneThree: React.FC = () => {
  const f = useCurrentFrame();
  const reveal = interpolate(f, [25, 100], [0, 1], clamp);
  return <Space seed={3}><g opacity=".55" fill="none" stroke={cyan} strokeWidth="2">
    {Array.from({length: 17}, (_, i) => <path key={'v'+i} d={`M ${i * 75 - 60} 0 Q ${540 + (i - 8) * 20} 960 ${i * 75 - 60} 1920`}/>)}
    {Array.from({length: 25}, (_, i) => <path key={'h'+i} d={`M0 ${i * 80} Q540 ${i * 80 + Math.sin(i) * 90} 1080 ${i * 80}`}/>)}
  </g>
  <g transform="translate(540 1040)"><circle r="210" fill="#02050c" stroke={gold} strokeWidth="4"/><circle r="300" fill="none" stroke={cyan} strokeWidth="3" opacity=".4"/><path d="M-430 -280 Q-200 -100 0 0 Q200 100 430 280" fill="none" stroke={white} strokeWidth="6" opacity={reveal}/><path d="M430 -280 Q200 -100 0 0 Q-200 100 -430 280" fill="none" stroke={gold} strokeWidth="6" opacity={reveal}/></g>
  </Space>;
};

const SceneFour: React.FC = () => {
  const f = useCurrentFrame();
  const glow = .7 + Math.sin(f / 10) * .1;
  return <Space seed={4}><g transform="translate(540 860)">
    <circle r="330" fill="none" stroke={cyan} strokeWidth="2" opacity=".25"/>
    <circle r="255" fill="none" stroke={gold} strokeWidth="2" opacity=".5" strokeDasharray="8 15"/>
    <circle r="190" fill="#010207" stroke={white} strokeWidth="3" opacity=".9"/>
    {Array.from({length: 16}, (_, i) => {const a = i * Math.PI / 8; const x1 = Math.cos(a) * 460; const y1 = Math.sin(a) * 460; const x2 = Math.cos(a) * 200; const y2 = Math.sin(a) * 200; return <g key={i}><path d={`M ${x1} ${y1} Q ${Math.cos(a) * 310} ${Math.sin(a) * 310} ${x2} ${y2}`} stroke={i % 2 ? cyan : gold} strokeWidth="4" fill="none" opacity={glow}/><path d={`M ${x2} ${y2} l ${-Math.cos(a) * 28} ${-Math.sin(a) * 28}`} stroke={white} strokeWidth="4"/></g>;})}
  </g></Space>;
};

const SceneFive: React.FC = () => {
  const f = useCurrentFrame();
  const expand = interpolate(f, [0, 190], [.7, 1.1], clamp);
  return <Space seed={5}><g transform={`translate(540 890) scale(${expand})`}>
    <circle r="240" fill="#010207" stroke={gold} strokeWidth="4"/>
    <circle r="268" fill="none" stroke={cyan} strokeWidth="4" opacity=".6"/>
    {Array.from({length: 20}, (_, i) => {const a = i * Math.PI / 10; const x1 = Math.cos(a) * 440; const y1 = Math.sin(a) * 330; const x2 = Math.cos(a) * 240; const y2 = Math.sin(a) * 240; return <g key={i}><path d={`M ${x1} ${y1} Q ${Math.cos(a) * 300} ${Math.sin(a) * 300} ${x2} ${y2}`} fill="none" stroke={i % 2 ? gold : cyan} strokeWidth="3.5" opacity=".82"/><circle cx={x1} cy={y1} r="5" fill={white}/></g>;})}
  </g></Space>;
};

const SceneSix: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + Math.sin(f / 9) * .025;
  return <Space seed={6}><Particles count={90} color={cyan}/>
    <g transform={`translate(540 900) scale(${pulse})`}><circle r="215" fill="#010207" stroke={gold} strokeWidth="4"/><circle r="250" fill="none" stroke={cyan} strokeWidth="3" strokeDasharray="10 14"/><path d="M-350 -350 L350 350 M350 -350 L-350 350" stroke={white} strokeWidth="2" opacity=".18"/></g>
    <g fill="none" stroke={gold} strokeWidth="3" opacity=".6"><path d="M100 1260 Q540 1080 980 1260"/><path d="M130 1320 Q540 1150 950 1320"/></g>
  </Space>;
};

const SceneWrap: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [0, 16, 284, 300], [0, 1, 1, 0], {...clamp, easing: Easing.inOut(Easing.quad)});
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

const LowerCaption: React.FC<{text: string; accent?: string}> = ({text, accent = cyan}) => (
  <div style={{position: 'absolute', left: 70, right: 70, bottom: 150, textAlign: 'center', color: accent, fontFamily: 'Arial, sans-serif', fontSize: 23, fontWeight: 800, letterSpacing: 3, textShadow: '0 2px 18px #000'}}>{text}</div>
);

const EquationScene: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [18, 55], [0, 1], clamp);
  const pulse = .75 + Math.sin(f / 12) * .08;
  return <Space seed={7}><Particles count={60} color={cyan}/>
    <g transform="translate(540 760)"><g opacity=".8" fill="none" stroke={cyan} strokeWidth="2">
      <ellipse rx="340" ry="145" transform="rotate(-16)"/><ellipse rx="280" ry="112" transform="rotate(22)"/><ellipse rx="210" ry="90" transform="rotate(-42)"/>
    </g><circle r="125" fill="#02050b" stroke={gold} strokeWidth="3" opacity=".95"/><circle r="18" fill={white} opacity=".8"/></g>
    <g opacity={p}><path d="M540 910 L540 1040" stroke={gold} strokeWidth="3"/><path d="M525 1020 L540 1045 L555 1020" stroke={gold} strokeWidth="3" fill="none"/></g>
  </Space>;
};


const EquationExplainer: React.FC = () => {
  const f = useCurrentFrame();
  const items = [
    {symbol: 'Gμν', meaning: 'Spacetime curvature — the geometry of spacetime'},
    {symbol: 'Λgμν', meaning: 'The cosmological-constant term in the equation'},
    {symbol: '8πG', meaning: 'A factor containing Newton’s gravitational constant'},
    {symbol: 'c⁴', meaning: 'The speed of light, c, raised to the fourth power'},
    {symbol: 'Tμν', meaning: 'Matter, energy, momentum and pressure'},
  ];
  const start = 12;
  const step = 36;
  return <div style={{position:'absolute',left:48,right:48,top:690,padding:'26px 28px 30px',borderRadius:26,background:'linear-gradient(145deg,rgba(8,20,36,.96),rgba(3,8,18,.97))',border:'1.5px solid '+gold+'99',boxShadow:'0 0 38px '+gold+'22, inset 0 0 30px rgba(130,190,255,.05)'}}>
    <div style={{fontFamily:'Arial,sans-serif',fontSize:21,fontWeight:800,letterSpacing:4,color:gold,textAlign:'center',marginBottom:22}}>WHAT EACH SYMBOL MEANS</div>
    {items.map((item,i) => {
      const progress = interpolate(f,[start+i*step,start+i*step+29],[0,1],clamp);
      return <div key={item.symbol} style={{display:'flex',alignItems:'center',minHeight:76,borderBottom:i===items.length-1?'none':'1px solid rgba(255,255,255,.13)',gap:18}}>
        <div style={{width:150,flexShrink:0,fontFamily:'Georgia,serif',fontSize:37,fontWeight:700,color:i===2?gold:cyan,textAlign:'left'}}>{item.symbol}</div>
        <div style={{flex:1,minWidth:0,overflow:'hidden',fontFamily:'Arial,sans-serif',fontSize:24,lineHeight:1.25,color:white,whiteSpace:'nowrap',clipPath:'inset(0 '+((1-progress)*100)+'% 0 0)'}}>{item.meaning.slice(0, Math.floor(progress * item.meaning.length))}</div>
      </div>;
    })}
    <div style={{height:1,background:'rgba(255,255,255,.22)',margin:'20px 0 22px'}}/>
    <div style={{fontFamily:'Arial,sans-serif',fontSize:18,fontWeight:800,letterSpacing:4,color:gold,textAlign:'center',marginBottom:14}}>THE COMPLETE EINSTEIN FIELD EQUATION</div>
    <div style={{textAlign:'center',fontFamily:'Georgia,serif',fontSize:42,fontWeight:700,color:white,whiteSpace:'nowrap',opacity:interpolate(f,[222,252],[0,1],clamp),transform:'translateY('+interpolate(f,[222,252],[18,0],clamp)+'px)',textShadow:'0 0 22px rgba(154,223,255,.35)'}}>
      G<sub>μν</sub> + Λg<sub>μν</sub> = <span style={{color:gold}}>(8πG / c⁴)</span> T<sub>μν</sub>
    </div>
  </div>;
};


const PenroseTheoryTyping: React.FC = () => {
  const f = useCurrentFrame();
  const lines = [
    {text: 'TRAPPED SURFACE: BOTH FUTURE LIGHT CONGRUENCES FOCUS INWARD', start: 18},
    {text: 'THEOREM: FUTURE NULL GEODESIC INCOMPLETENESS', start: 91},
    {text: 'BLACK-HOLE FORMATION IS A ROBUST PREDICTION OF GENERAL RELATIVITY', start: 164},
  ];
  return <div style={{position:'absolute',left:48,right:48,top:650,padding:'30px 30px 34px',borderRadius:26,background:'linear-gradient(145deg,rgba(8,20,36,.96),rgba(3,8,18,.97))',border:'1.5px solid '+gold+'99',boxShadow:'0 0 38px '+gold+'22, inset 0 0 30px rgba(130,190,255,.05)'}}>
    <div style={{fontFamily:'Arial,sans-serif',fontSize:21,fontWeight:800,letterSpacing:4,color:gold,textAlign:'center',marginBottom:24}}>PENROSE'S THEOREM — THE CORE IDEA</div>
    {lines.map((line,i) => {
      const p = interpolate(f,[line.start,line.start+63],[0,1],clamp);
      const shown = line.text.slice(0,Math.floor(p*line.text.length));
      return <div key={line.text} style={{minHeight:i===2?130:116,padding:'20px 4px',borderBottom:i===2?'none':'1px solid rgba(255,255,255,.16)',fontFamily:'Arial,sans-serif',fontSize:27,lineHeight:1.38,fontWeight:800,color:i===1?gold:white,textAlign:'left',overflowWrap:'anywhere'}}>
        <span style={{color:cyan,marginRight:12}}>{i+1}.</span>{shown}<span style={{opacity:p<1?(.35+.65*Math.sin(f/4)):0,color:cyan}}>▍</span>
      </div>;
    })}
    <div style={{fontFamily:'Arial,sans-serif',fontSize:19,lineHeight:1.4,color:muted,textAlign:'center',marginTop:14}}>A result under specific physical and geometric assumptions — not a direct proof of infinite density</div>
  </div>;
};

const SceneTitle: React.FC<{eyebrow: string; title: string; subtitle: string}> = ({eyebrow, title, subtitle}) => <Header eyebrow={eyebrow} title={title} subtitle={subtitle}/>;

export const BlackHoleSingularityFull: React.FC = () => (
  <AbsoluteFill style={{background: bg}}>
    <Sequence from={0} durationInFrames={300}><SceneWrap><SceneOne/><SceneTitle eyebrow="A COSMIC COLLAPSE" title="WHEN A STAR FALLS INWARD" subtitle="Gravity crushes a massive star beyond any known resistance"/><LowerCaption text="THE BIRTH OF A BLACK HOLE"/></SceneWrap></Sequence>
    <Sequence from={300} durationInFrames={300}><SceneWrap><SceneTwo/><SceneTitle eyebrow="THE EVENT HORIZON" title="THE POINT OF NO RETURN" subtitle="Cross this boundary, and every future path leads inward"/><GlassPanel top={1330} kicker="EVENT HORIZON"> <div style={{fontFamily:'Arial',fontSize:25,color:white,lineHeight:1.4}}>Not a solid surface — a boundary in spacetime beyond which light cannot escape</div></GlassPanel></SceneWrap></Sequence>
    <Sequence from={600} durationInFrames={300}><SceneWrap><SceneThree/><SceneTitle eyebrow="EINSTEIN'S REVOLUTION" title="GRAVITY IS CURVED SPACETIME" subtitle="Matter and energy shape the geometry of the universe"/><EquationExplainer/></SceneWrap></Sequence>
    <Sequence from={900} durationInFrames={300}><SceneWrap><SceneFour/><SceneTitle eyebrow="ROGER PENROSE · 1965" title="THE TRAPPED SURFACE" subtitle="A new geometric idea made realistic black-hole formation provable"/><GlassPanel top={1280} kicker="THE KEY CONDITION" accent={gold}>
      <div style={{fontFamily:'Georgia,serif',fontSize:48,color:white}}>θ₊ &lt; 0  AND  θ₋ &lt; 0</div>
      <div style={{fontFamily:'Arial',fontSize:23,color:cyan,lineHeight:1.4,marginTop:20}}>Both families of future-directed light rays converge inward — even the rays that would normally travel outward.</div>
    </GlassPanel></SceneWrap></Sequence>
    <Sequence from={1200} durationInFrames={300}><SceneWrap><SceneFive/><SceneTitle eyebrow="THE PENROSE SINGULARITY THEOREM" title="A MATHEMATICAL BREAKTHROUGH" subtitle="Under its physical and geometric assumptions, trapped surfaces imply future null geodesic incompleteness"/><GlassPanel top={1230} kicker="NULL CONVERGENCE CONDITION" accent={gold}>
      <div style={{fontFamily:'Georgia,serif',fontSize:43,color:white}}>R<sub>μν</sub> k<sup>μ</sup> k<sup>ν</sup> ≥ 0</div>
      <div style={{fontFamily:'Arial',fontSize:21,color:muted,marginTop:16}}>Together with the theorem's other assumptions, this condition helps establish the result.</div>
      <div style={{height:1,background:'rgba(255,255,255,.2)',margin:'20px 0'}}/>
      <div style={{fontFamily:'Arial',fontSize:24,color:cyan,fontWeight:800}}>TRAPPED SURFACE → INCOMPLETE LIGHTLIKE PATH</div>
    </GlassPanel><LowerCaption text="NOBEL PRIZE IN PHYSICS · 2020" accent={gold}/></SceneWrap></Sequence>
    <Sequence from={1500} durationInFrames={300}><SceneWrap><SceneSix/><SceneTitle eyebrow="ROGER PENROSE'S 1965 THEOREM" title="WHAT THE THEOREM SHOWS" subtitle="A landmark result about the limits of classical spacetime"/><PenroseTheoryTyping/><LowerCaption text="THE CENTRE STILL REQUIRES QUANTUM GRAVITY" accent={gold}/></SceneWrap></Sequence>
    <Audio src={staticFile('audio/singularity_vo.mp3')} volume={1}/>
  </AbsoluteFill>
);
