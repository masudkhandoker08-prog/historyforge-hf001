import React from 'react';
import {Composition} from 'remotion';
import {HistoryForge} from './HistoryForge';
import {HistoryForgeMotionGraphics} from './HistoryForgeMotionGraphics';
import {HistoryForgeFullScreen} from './HistoryForgeFullScreen';
import {BlackHoleScene03} from './BlackHoleScene03';
import {BlackHoleEpisode01} from './BlackHoleEpisode01';
import {BlackHoleEpisode01Final} from './BlackHoleEpisode01Final';
import {BlackHoleSingularity2D} from './BlackHoleSingularity2D';
import {BlackHoleSingularityScene01} from './BlackHoleSingularityScene01';
import {BlackHoleSingularityFull} from './BlackHoleSingularityFull';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="BlackHoleSingularityFull" component={BlackHoleSingularityFull} durationInFrames={1800} fps={30} width={1080} height={1920} />
      <Composition id="BlackHoleSingularityScene01" component={BlackHoleSingularityScene01} durationInFrames={180} fps={30} width={1080} height={1920} />
      <Composition id="BlackHoleSingularity2D" component={BlackHoleSingularity2D} durationInFrames={1800} fps={30} width={1080} height={1920} />
      <Composition id="BlackHoleEpisode01Final" component={BlackHoleEpisode01Final} durationInFrames={1885} fps={30} width={1080} height={1920} />
      <Composition
        id="BlackHoleEpisode01"
        component={BlackHoleEpisode01}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
      />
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
