import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile} from 'remotion';

const scenes = [
  {id: '01', start: 0, duration: 180, title: 'WHERE DOES THE LIGHT GO?'},
  {id: '02', start: 180, duration: 240, title: 'LIGHT IS MADE OF PHOTONS'},
  {id: '03', start: 420, duration: 240, title: 'THE BULB STOPS MAKING NEW PHOTONS'},
  {id: '04', start: 660, duration: 300, title: 'REFLECTED • TRANSMITTED • ABSORBED'},
  {id: '05', start: 960, duration: 300, title: 'ENERGY TRANSFERS TO MATTER'},
  {id: '06', start: 1260, duration: 240, title: 'ENERGY CHANGES FORM'},
  {id: '07', start: 1500, duration: 180, title: 'LIGHT DOES NOT SIMPLY VANISH'},
] as const;

const Scene: React.FC<{id: string; title: string}> = ({id, title}) => {
  return (
    <AbsoluteFill>
      <OffthreadVideo
        src={staticFile(`videos/Scene_${id}.mp4`)}
        style={{width: '100%', height: '100%', objectFit: 'cover'}}
      />
      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          padding: 72,
          paddingBottom: 150,
          background: 'linear-gradient(transparent 55%, rgba(0,0,0,0.58))',
        }}
      >
        <div
          style={{
            color: 'white',
            fontFamily: 'Arial, sans-serif',
            fontSize: 38,
            fontWeight: 800,
            letterSpacing: 1.5,
            lineHeight: 1.2,
            textShadow: '0 3px 18px rgba(0,0,0,0.8)',
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: 90,
            height: 5,
            marginTop: 22,
            background: '#67e8f9',
            boxShadow: '0 0 16px rgba(103,232,249,0.55)',
          }}
        />
      </AbsoluteFill>
      <Audio src={staticFile(`audio/VO_${id}.mp3`)} />
    </AbsoluteFill>
  );
};

export const HistoryForge: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#05090d'}}>
      {scenes.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.start}
          durationInFrames={scene.duration}
        >
          <Scene id={scene.id} title={scene.title} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
