import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  Freeze,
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
  const holdFrames = Math.max(0, segmentFrames - videoFrames);
  return (
    <AbsoluteFill>
      <OffthreadVideo
        src={staticFile(src)}
        muted
        style={{width: '100%', height: '100%', objectFit: 'cover'}}
      />
      {holdFrames > 0 && (
        <Sequence from={videoFrames} durationInFrames={holdFrames}>
          <Freeze frame={videoFrames - 1}>
            <OffthreadVideo
              src={staticFile(src)}
              muted
              style={{width: '100%', height: '100%', objectFit: 'cover'}}
            />
          </Freeze>
        </Sequence>
      )}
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
          video={<VideoWithTail src="videos/scene_03.mp4" videoFrames={360} segmentFrames={SEGMENTS.scene3} />}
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
                <OffthreadVideo
                  src={staticFile('videos/scene_04_shot_2.mp4')}
                  muted
                  style={{width: '100%', height: '100%', objectFit: 'cover'}}
                />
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
      <Audio src={staticFile('audio/ambient_music.wav')} volume={0.13} />
    </AbsoluteFill>
  );
};

export const BLACK_HOLE_EPISODE_01_DURATION = TOTAL;
