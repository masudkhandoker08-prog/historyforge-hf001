import React from 'react';
import {Composition} from 'remotion';
import {HistoryForge} from './HistoryForge';
import {HistoryForgeMotionGraphics} from './HistoryForgeMotionGraphics';
import {HistoryForgeFullScreen} from './HistoryForgeFullScreen';
import {BlackHoleScene03} from './BlackHoleScene03';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BlackHoleScene03"
        component={BlackHoleScene03}
        durationInFrames={360}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HistoryForgeHF001"
        component={HistoryForge}
        durationInFrames={1680}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HistoryForgeHF001FullScreen"
        component={HistoryForgeFullScreen}
        durationInFrames={1680}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HistoryForgeHF001MotionGraphics"
        component={HistoryForgeMotionGraphics}
        durationInFrames={1680}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
