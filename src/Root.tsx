import React from 'react';
import {Composition} from 'remotion';
import {HistoryForge} from './HistoryForge';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="HistoryForgeHF001"
      component={HistoryForge}
      durationInFrames={1680}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
