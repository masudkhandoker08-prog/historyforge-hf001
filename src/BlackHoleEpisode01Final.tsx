import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  Loop,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  interpolate,
} from 'remotion';

const FPS = 30;
const SEGMENTS = {
  scene1: 306,
  scene2: 301,
  scene3: 360,
  scene4: 302,
  scene5: 308,
  scene6: 308,
};
const TOTAL = Object.values(SEGMENTS).reduce((a, b) => a + b, 0);

const Fade: React.FC<{duration: number; children: React.ReactNode}> = ({duration, children}) => {
  const frame = useCurrentFrame();
  const fade = 8;
  const opacity = interpolate(
    frame,
    [0, fade, duration - fade, duration],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

const VideoWithTail: React.FC<{
  src: string;
  videoFrames: number;
  segmentFrames: number;
}> = ({src, videoFrames, segmentFrames}) => {
  return (
    <AbsoluteFill>
      <Loop durationInFrames={segmentFrames}>
        <OffthreadVideo
          src={staticFile(src)}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </Loop>
    </AbsoluteFill>
  );
};

const EinsteinEquationPopup: React.FC = () => {
  const frame = useCurrentFrame();
  const equation = 'Gμν + Λgμν = 8πG/c⁴ Tμν';
  const typed = Math.min(equation.length, Math.max(0, Math.floor(interpolate(frame, [10, 66], [0, equation.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))));
  const opacity = interpolate(frame, [0, 8, 82, 90], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const scale = interpolate(frame, [0, 12], [0.82, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 48, pointerEvents: 'none', background: 'radial-gradient(ellipse at center, rgba(3,18,31,.99) 0%, rgba(1,7,15,.99) 72%)'}}>
      <div style={{
        width: '100%', maxWidth: 960, boxSizing: 'border-box', padding: '46px 24px',
        borderRadius: 28, textAlign: 'center', opacity, transform: `scale(${scale})`,
        background: 'linear-gradient(145deg, rgba(5,22,36,.96), rgba(2,9,19,.97))',
        border: '2px solid rgba(103,232,249,.82)',
        boxShadow: '0 0 24px rgba(103,232,249,.35), 0 0 90px rgba(26,164,210,.2), inset 0 0 32px rgba(103,232,249,.08)',
      }}>
        <div style={{fontFamily: 'Arial, sans-serif', fontSize: 22, fontWeight: 800, letterSpacing: 5, color: '#67e8f9', marginBottom: 30}}>
          EINSTEIN FIELD EQUATION
        </div>
        <div style={{fontFamily: 'Georgia, serif', fontSize: 43, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', minHeight: 62, textShadow: '0 0 20px rgba(103,232,249,.65)'}}>
          {equation.slice(0, typed)}<span style={{color: '#67e8f9', opacity: frame % 18 < 9 ? 1 : 0}}>▌</span>
        </div>
        <div style={{fontFamily: 'Arial, sans-serif', fontSize: 18, letterSpacing: 2, color: '#c5d9e5', marginTop: 26}}>
          MATTER &amp; ENERGY SHAPE SPACETIME
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Segment: React.FC<{
  duration: number;
  video: React.ReactNode;
  voice: string;
}> = ({duration, video, voice}) => (
  <Sequence durationInFrames={duration}>
    <Fade duration={duration}>
      {video}
      <Audio src={staticFile(voice)} volume={1} />
    </Fade>
  </Sequence>
);

export const BlackHoleEpisode01Final: React.FC = () => {
  let cursor = 0;
  const starts = {
    scene1: cursor,
    scene2: (cursor += SEGMENTS.scene1),
    scene3: (cursor += SEGMENTS.scene2),
    scene4: (cursor += SEGMENTS.scene3),
    scene5: (cursor += SEGMENTS.scene4),
    scene6: (cursor += SEGMENTS.scene5),
  };
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Sequence from={starts.scene1} durationInFrames={SEGMENTS.scene1}>
        <Segment
          duration={SEGMENTS.scene1}
          voice="audio/VO_01.mp3"
          video={<VideoWithTail src="videos/scene_01.mp4" videoFrames={241} segmentFrames={SEGMENTS.scene1} />}
        />
      </Sequence>
      <Sequence from={starts.scene2} durationInFrames={SEGMENTS.scene2}>
        <Segment
          duration={SEGMENTS.scene2}
          voice="audio/VO_02.mp3"
          video={<VideoWithTail src="videos/scene_02.mp4" videoFrames={301} segmentFrames={SEGMENTS.scene2} />}
        />
      </Sequence>
      <Sequence from={starts.scene3} durationInFrames={SEGMENTS.scene3}>
        <Segment
          duration={SEGMENTS.scene3}
          voice="audio/VO_03.mp3"
          video={
            <AbsoluteFill>
              <VideoWithTail src="videos/scene_03.mp4" videoFrames={360} segmentFrames={SEGMENTS.scene3} />
              <Sequence from={0} durationInFrames={90}>
                <EinsteinEquationPopup />
              </Sequence>
            </AbsoluteFill>
          }
        />
      </Sequence>
      <Sequence from={starts.scene4} durationInFrames={SEGMENTS.scene4}>
        <Segment
          duration={SEGMENTS.scene4}
          voice="audio/VO_04.mp3"
          video={
            <AbsoluteFill>
              <VideoWithTail src="videos/scene_04_shot_1.mp4" videoFrames={121} segmentFrames={121} />
              <Sequence from={121} durationInFrames={181}>
                <VideoWithTail src="videos/scene_04_shot_2.mp4" videoFrames={181} segmentFrames={181} />
              </Sequence>
            </AbsoluteFill>
          }
        />
      </Sequence>
      <Sequence from={starts.scene5} durationInFrames={SEGMENTS.scene5}>
        <Segment
          duration={SEGMENTS.scene5}
          voice="audio/VO_05.mp3"
          video={<VideoWithTail src="videos/scene_05.mp4" videoFrames={301} segmentFrames={SEGMENTS.scene5} />}
        />
      </Sequence>
      <Sequence from={starts.scene6} durationInFrames={SEGMENTS.scene6}>
        <Segment
          duration={SEGMENTS.scene6}
          voice="audio/VO_06.mp3"
          video={<VideoWithTail src="videos/scene_06.mp4" videoFrames={181} segmentFrames={SEGMENTS.scene6} />}
        />
      </Sequence>
    <Audio src={staticFile('audio/blackhole_music.mp3')} volume={0.07} />
    </AbsoluteFill>
  );
};

export const BLACK_HOLE_EPISODE_01_DURATION = TOTAL;
