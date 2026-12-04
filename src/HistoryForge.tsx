import React from 'react';
import {MotionGraphics} from './MotionGraphics';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';

type SceneData = {
  id: string;
  start: number;
  duration: number;
  voiceDuration: number;
  title: string;
  caption: string;
  audioFile: string;
};

const scenes: SceneData[] = [
  {
    id: '01', start: 0, duration: 180, voiceDuration: 120,
    title: 'WHERE DOES THE LIGHT GO?',
    caption: 'When you turn off a light… where does all that light actually go?',
    audioFile: 'VO_01.mp3',
  },
  {
    id: '02', start: 180, duration: 240, voiceDuration: 210,
    title: 'LIGHT IS MADE OF PHOTONS',
    caption: 'A light bulb produces countless photons — tiny packets of electromagnetic energy — traveling at the speed of light.',
    audioFile: 'VO_02.mp3',
  },
  {
    id: '03', start: 420, duration: 240, voiceDuration: 240,
    title: 'THE BULB STOPS MAKING NEW PHOTONS',
    caption: "The moment you flip the switch, the bulb stops producing new photons. But the photons already released don't suddenly stop.",
    audioFile: 'VO_03.mp3',
  },
  {
    id: '04', start: 660, duration: 300, voiceDuration: 240,
    title: 'REFLECTED • TRANSMITTED • ABSORBED',
    caption: 'They keep traveling, bouncing off surfaces, passing through transparent materials, or getting absorbed by objects around the room.',
    audioFile: 'VO_04.mp3',
  },
  {
    id: '05', start: 960, duration: 300, voiceDuration: 210,
    title: 'ENERGY TRANSFERS TO MATTER',
    caption: 'When a photon is absorbed, its energy transfers to the material. Much of that energy eventually becomes heat.',
    audioFile: 'VO_05.mp3',
  },
  {
    id: '06', start: 1260, duration: 240, voiceDuration: 210,
    title: 'ENERGY CHANGES FORM',
    caption: "So the light hasn't simply vanished. Its energy has been transferred, transformed, or carried somewhere else.",
    audioFile: 'VO_06.mp3',
  },
  {
    id: '07', start: 1500, duration: 180, voiceDuration: 180,
    title: 'LIGHT DOES NOT SIMPLY VANISH',
    caption: "The next time you switch off a lamp, remember: darkness has a story you can't see.",
    audioFile: 'VO_07.mp3',
  },
];

const Scene: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const accentWidth = interpolate(frame, [0, scene.duration - 1], [24, 180], {
    extrapolateRight: 'clamp',
  });
  const captionOpacity = interpolate(
    frame,
    [0, 8, scene.voiceDuration - 8, scene.voiceDuration],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#05090d'}}>
      <OffthreadVideo
        src={staticFile(`videos/Scene_${scene.id}.mp4`)}
        muted
        style={{width: '100%', height: '100%', objectFit: 'cover'}}
      />

      <MotionGraphics sceneId={scene.id} />

      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          paddingLeft: 68,
          paddingRight: 68,
          paddingBottom: 150,
          paddingTop: 120,
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, transparent 28%, transparent 48%, rgba(0,0,0,0.78) 100%)',
        }}
      >
        <div
          style={{
            opacity: titleOpacity,
            color: '#ffffff',
            fontFamily: 'Arial, sans-serif',
            fontSize: 38,
            fontWeight: 800,
            letterSpacing: 1.4,
            lineHeight: 1.18,
            textShadow: '0 3px 18px rgba(0,0,0,0.85)',
            maxWidth: 930,
          }}
        >
          {scene.title}
        </div>
        <div
          style={{
            width: accentWidth,
            height: 5,
            marginTop: 18,
            marginBottom: 24,
            background: '#67e8f9',
            boxShadow: '0 0 18px rgba(103,232,249,0.6)',
          }}
        />
        <div
          style={{
            opacity: captionOpacity,
            color: '#ffffff',
            fontFamily: 'Arial, sans-serif',
            fontSize: 30,
            fontWeight: 600,
            lineHeight: 1.35,
            textShadow: '0 2px 12px rgba(0,0,0,0.95)',
            maxWidth: 940,
            minHeight: 122,
          }}
        >
          {scene.caption}
        </div>
      </AbsoluteFill>

      <Audio src={staticFile(`audio/${scene.audioFile}`)} />
    </AbsoluteFill>
  );
};

export const HistoryForge: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#05090d'}}>
    <Audio src={staticFile('audio/ambient_music.wav')} volume={0.22} />
    {scenes.map((scene) => (
      <Sequence
        key={scene.id}
        from={scene.start}
        durationInFrames={scene.duration}
      >
        <Scene scene={scene} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
