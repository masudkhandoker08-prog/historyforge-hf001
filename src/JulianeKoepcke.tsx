import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, useVideoConfig, Img, Audio, staticFile} from 'remotion';

const C = {
  navy: '#071426',
  deep: '#030b16',
  cyan: '#7be7f5',
  blue: '#24c8ef',
  yellow: '#f2c65d',
  white: '#f5f7f8',
  muted: '#a9bac6',
};
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const Fade: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const opacity = interpolate(f, [0, 10, durationInFrames - 10, durationInFrames], [0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

const Photo: React.FC<{src: string; dark?: number; position?: string; zoom?: number}> = ({
  src, dark = 0.46, position = 'center', zoom = 1.075,
}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const z = interpolate(f, [0, durationInFrames], [1.015, zoom], clamp);
  return (
    <>
      <Img
        src={src}
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: position,
          filter: `brightness(${dark}) saturate(.78)`,
          transform: `scale(${z})`,
        }}
      />
      <AbsoluteFill style={{
        background: 'linear-gradient(180deg, rgba(3,11,22,.38), rgba(3,11,22,.06) 48%, rgba(3,11,22,.72))',
      }}/>
    </>
  );
};

const Eyebrow: React.FC<{children: string; color?: string}> = ({children, color = C.cyan}) => (
  <div style={{
    position: 'absolute', top: 126, left: 64, right: 64, textAlign: 'center',
    fontFamily: 'Arial,sans-serif', fontSize: 22, fontWeight: 800,
    letterSpacing: 4, color,
  }}>{children}</div>
);

const Headline: React.FC<{children: React.ReactNode; top?: number; size?: number}> = ({
  children, top = 260, size = 76,
}) => (
  <div style={{
    position: 'absolute', top, left: 68, right: 68, textAlign: 'center',
    fontFamily: 'Arial,sans-serif', fontSize: size, lineHeight: 1.06,
    letterSpacing: -1.6, fontWeight: 900, color: C.white,
    textShadow: '0 2px 18px rgba(0,0,0,.34)',
  }}>{children}</div>
);

const SourceLine: React.FC<{children: string}> = ({children}) => (
  <div style={{
    position: 'absolute', bottom: 108, left: 54, right: 54, textAlign: 'center',
    fontFamily: 'Arial,sans-serif', fontSize: 15, lineHeight: 1.35,
    letterSpacing: 1.1, color: 'rgba(245,247,248,.78)',
  }}>{children}</div>
);

const Grain: React.FC = () => (
  <AbsoluteFill style={{
    pointerEvents: 'none', opacity: .055,
    backgroundImage: 'radial-gradient(rgba(255,255,255,.32) .55px,transparent .7px)',
    backgroundSize: '5px 5px',
  }}/>
);

// 00:00–00:04 — Begin with a real 1971 photograph, not an animated scene.
const Hook: React.FC = () => (
  <Fade>
    <Photo src="https://upload.wikimedia.org/wikipedia/commons/1/10/Panguana-1971.jpg" dark={0.54} position="center" zoom={1.045}/>
    <Eyebrow>PERU • CHRISTMAS EVE • 1971</Eyebrow>
    <Headline top={280} size={78}>THE GIRL WHO<br/>FELL FROM THE SKY</Headline>
    <div style={{
      position: 'absolute', bottom: 255, left: 90, right: 90, textAlign: 'center',
      color: C.yellow, fontSize: 24, fontWeight: 800, letterSpacing: 4,
    }}>ONE EXTRAORDINARY SURVIVOR</div>
    <SourceLine>PANGUANA BIOLOGICAL RESEARCH STATION • 1971 ARCHIVAL PHOTOGRAPH</SourceLine>
  </Fade>
);

// 00:04–00:10 — The route is shown as documentary evidence, not a full-screen diagram.
const Flight: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 180], [1.0, 1.09], clamp);
  return (
    <Fade>
      <AbsoluteFill style={{background: C.deep}}/>
      <Eyebrow>LANSA FLIGHT 508</Eyebrow>
      <Headline top={215} size={70}>LIMA TO PUCALLPA</Headline>
      <div style={{
        position: 'absolute', top: 520, left: 66, right: 66, height: 980,
        border: '1px solid rgba(123,231,245,.24)', overflow: 'hidden',
        background: '#0b2032',
      }}>
        <Img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/LANSA-Flug_508.svg" style={{
          width: '100%', height: '100%', objectFit: 'contain',
          transform: `scale(${z})`,
        }}/>
      </div>
      <div style={{
        position: 'absolute', bottom: 215, left: 0, right: 0, textAlign: 'center',
        color: C.white, fontSize: 25, letterSpacing: 3, fontWeight: 700,
      }}>24 DECEMBER 1971</div>
      <SourceLine>APPROXIMATE FLIGHT ROUTE • MAP: URUTSEG / NNW • CC BY-SA 3.0</SourceLine>
    </Fade>
  );
};

// 00:10–00:16 — A real photograph of a surviving aircraft part replaces the invented crash graphic.
const Storm: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 180], [1.0, 1.08], clamp);
  return (
    <Fade>
      <AbsoluteFill style={{background: C.deep}}/>
      <Eyebrow color={C.yellow}>THE STORM</Eyebrow>
      <Headline top={215} size={76}>THE AIRCRAFT<br/>BROKE APART</Headline>
      <div style={{
        position: 'absolute', top: 610, left: 70, right: 70, height: 780,
        overflow: 'hidden', border: '1px solid rgba(123,231,245,.3)',
      }}>
        <Img src="https://upload.wikimedia.org/wikipedia/commons/6/62/LANSA-Flight_508-door-1.jpg" style={{
          width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center',
          transform: `scale(${z})`,
        }}/>
      </div>
      <div style={{
        position: 'absolute', bottom: 210, left: 80, right: 80, textAlign: 'center',
        fontSize: 18, lineHeight: 1.4, color: C.white,
      }}>A door from the crashed aircraft, later reused in a building. Photographed in 2004.</div>
      <SourceLine>PHOTO: SCHOENITZER • CC BY-SA 3.0</SourceLine>
    </Fade>
  );
};

// 00:16–00:22 — The fall is carried by a still image and one factual callout.
const Fall: React.FC = () => (
  <Fade>
    <Photo src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Amazonian_rainforest.JPG" dark={0.50} position="center" zoom={1.12}/>
    <Eyebrow>THE FALL</Eyebrow>
    <Headline top={350} size={100}>NEARLY<br/>3,000 METRES</Headline>
    <div style={{
      position: 'absolute', bottom: 260, left: 90, right: 90, textAlign: 'center',
      color: C.white, fontSize: 25, lineHeight: 1.5,
    }}>Still attached to her seat as the aircraft broke apart.</div>
    <SourceLine>AMAZON RAINFOREST PHOTOGRAPH • SHAO • CC BY-SA 3.0</SourceLine>
  </Fade>
);

// 00:22–00:29 — Documentary stills remain the main visual; no drawn jungle character or leaf animation.
const Alone: React.FC = () => (
  <Fade>
    <Photo src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Amazonie_jt01.png" dark={0.56} position="center" zoom={1.1}/>
    <Eyebrow>THE NEXT MORNING</Eyebrow>
    <Headline top={285} size={88}>SHE WOKE UP<br/>ALONE</Headline>
    <div style={{
      position: 'absolute', bottom: 275, left: 78, right: 78,
      display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap',
    }}>
      {['17 YEARS OLD', 'INJURED', 'WITHOUT HER GLASSES'].map((item) => (
        <div key={item} style={{
          border: '1px solid rgba(123,231,245,.65)', padding: '13px 16px',
          color: C.white, fontSize: 17, fontWeight: 800, letterSpacing: 1.5,
          background: 'rgba(3,11,22,.48)',
        }}>{item}</div>
      ))}
    </div>
    <SourceLine>AMAZON RAINFOREST & RIVER • AERIAL PHOTO • JOEL TAKV • CC BY-SA 2.5</SourceLine>
  </Fade>
);

// 00:29–00:36 — Use a real river photograph; the narration explains the advice.
const Water: React.FC = () => (
  <Fade>
    <Photo src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Tahuayo_river.jpg" dark={0.47} position="center" zoom={1.1}/>
    <Eyebrow>HER FATHER'S ADVICE</Eyebrow>
    <Headline top={300} size={94}>FOLLOW<br/>THE WATER</Headline>
    <div style={{
      position: 'absolute', bottom: 255, left: 92, right: 92, textAlign: 'center',
      color: C.white, fontSize: 25, lineHeight: 1.45,
    }}>A small stream could lead to a larger river — and eventually to people.</div>
    <SourceLine>TAHUAYO RIVER PHOTOGRAPH • VRATISLAV S • CC0</SourceLine>
  </Fade>
);

// 00:36–00:43 — One still, a restrained time reference, and room for the voiceover.
const Days: React.FC = () => (
  <Fade>
    <Photo src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Amazonian_rainforest.JPG" dark={0.44} position="center" zoom={1.13}/>
    <Eyebrow>ALONE IN THE RAINFOREST</Eyebrow>
    <Headline top={330} size={116}>11 DAYS</Headline>
    <div style={{
      position: 'absolute', bottom: 270, left: 100, right: 100, textAlign: 'center',
      color: C.white, fontSize: 27, lineHeight: 1.5,
    }}>Injured, exhausted, and still following the water.</div>
    <SourceLine>RAINFOREST STILL • SHA0 • CC BY-SA 3.0</SourceLine>
  </Fade>
);

// 00:43–00:52 — The actual 1972 newspaper page replaces the fabricated clipping.
const Newspaper: React.FC = () => {
  const f = useCurrentFrame();
  const pageOpacity = interpolate(f, [0, 80, 92], [1, 1, 0], clamp);
  const articleOpacity = interpolate(f, [80, 92, 270], [0, 1, 1], clamp);
  const pageZoom = interpolate(f, [0, 80], [1.0, 1.08], clamp);
  const articleZoom = interpolate(f, [92, 270], [1.0, 1.04], clamp);
  return (
    <Fade>
      <AbsoluteFill style={{background: '#101b27'}}/>
      <Eyebrow>THE STORY REACHED THE PRESS</Eyebrow>
      <div style={{
        position: 'absolute', top: 280, left: 55, right: 55, bottom: 260,
        overflow: 'hidden', background: '#e8e4d9',
        boxShadow: '0 22px 70px rgba(0,0,0,.48)',
      }}>
        <Img src={staticFile('archive/times-news-1972-01-06.png')} style={{
          position: 'absolute', width: '100%', height: '100%',
          objectFit: 'contain', opacity: pageOpacity, transform: `scale(${pageZoom})`,
        }}/>
        <Img src={staticFile('archive/times-news-article.png')} style={{
          position: 'absolute', width: '100%', height: '100%',
          objectFit: 'contain', opacity: articleOpacity, transform: `scale(${articleZoom})`,
        }}/>
      </div>
      <SourceLine>TIMES-NEWS • TWIN FALLS, IDAHO • 6 JANUARY 1972 • PAGE 1 • UPI</SourceLine>
    </Fade>
  );
};

// 00:52–00:57 — A clearly labelled present-day photograph, not passed off as a 1971 image.
const Ending: React.FC = () => (
  <Fade>
    <AbsoluteFill style={{background: C.deep}}/>
    <div style={{
      position: 'absolute', top: 230, left: 70, right: 70, height: 650,
      overflow: 'hidden', border: '1px solid rgba(123,231,245,.32)',
    }}>
      <Img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Ceremonia_de_condecoraci%C3%B3n_a_la_doctora_Juliane_Koepcke_-_46808727544.jpg" style={{
        width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%',
      }}/>
    </div>
    <div style={{
      position: 'absolute', top: 900, left: 0, right: 0, textAlign: 'center',
      color: C.cyan, fontSize: 17, letterSpacing: 4, fontWeight: 800,
    }}>JULIANE KOEPCKE • 2019</div>
    <Headline top={1020} size={80}>SHE SURVIVED<br/>THE FALL.</Headline>
    <div style={{
      position: 'absolute', top: 1280, left: 75, right: 75, textAlign: 'center',
      color: C.yellow, fontSize: 34, fontWeight: 800, lineHeight: 1.25,
    }}>THEN SHE FOUGHT<br/>HER WAY OUT.</div>
    <div style={{
      position: 'absolute', bottom: 62, left: 34, right: 34, textAlign: 'center',
      color: 'rgba(245,247,248,.72)', fontSize: 11, lineHeight: 1.45,
    }}>
      PANGUANA 1971: MARIA / HANS-WILHELM KOEPCKE, CC BY-SA 3.0 • ROUTE MAP: URUTSEG / NNW, CC BY-SA 3.0 • AIRCRAFT DOOR: SCHOENITZER, CC BY-SA 3.0 • RAINFOREST: SHAO, CC BY-SA 3.0 • RIVER: VRATISLAV S, CC0 • JULIANE 2019: CANCILLERÍA DEL PERÚ, CC BY-SA 2.0 • NEWSPAPER: ELK CITY DAILY NEWS, 5 JAN 1972
    </div>
  </Fade>
);

const scenes = [
  {id: 'hook', from: 0, duration: 120, Comp: Hook},
  {id: 'flight', from: 110, duration: 190, Comp: Flight},
  {id: 'storm', from: 290, duration: 190, Comp: Storm},
  {id: 'fall', from: 470, duration: 190, Comp: Fall},
  {id: 'alone', from: 650, duration: 220, Comp: Alone},
  {id: 'water', from: 860, duration: 220, Comp: Water},
  {id: 'days', from: 1070, duration: 220, Comp: Days},
  {id: 'newspaper', from: 1280, duration: 280, Comp: Newspaper},
  {id: 'ending', from: 1550, duration: 160, Comp: Ending},
];

export const JulianeKoepcke: React.FC = () => (
  <AbsoluteFill style={{background: C.navy, fontFamily: 'Arial,sans-serif', overflow: 'hidden'}}>
    {scenes.map(({id, from, duration, Comp}) => (
      <Sequence key={id} from={from} durationInFrames={duration}>
        <Comp/>
      </Sequence>
    ))}
    <Audio
      src="https://raw.githubusercontent.com/masudkhandoker08-prog/historyforge-hf001/juliane-koepcke-documentary/Generated%20Audio%20December%2013%2C%202026%20-%201_47PM.wav"
      volume={1.08}
    />
    <Audio src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Uniq_-_Art_Of_Silence_V2.ogg" volume={0.055}/>
    <Sequence from={300} durationInFrames={360}>
      <Audio src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Rain_and_thunder.ogg" volume={0.12}/>
    </Sequence>
    <Sequence from={660} durationInFrames={630}>
      <Audio src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Walk_in_the_rainforest.ogg" volume={0.045}/>
    </Sequence>
    <Grain/>
    <AbsoluteFill style={{pointerEvents: 'none', border: '1px solid rgba(255,255,255,.08)'}}/>
  </AbsoluteFill>
);
