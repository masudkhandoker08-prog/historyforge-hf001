import React from 'react';
import {Composition} from 'remotion';
import {HistoryForge} from './HistoryForge';
import {HistoryForgeMotionGraphics} from './HistoryForgeMotionGraphics';
import {HistoryForgeFullScreen} from './HistoryForgeFullScreen';
import {BlackHoleScene01} from './BlackHoleScene01';
import {BlackHoleScene02} from './BlackHoleScene02';
import {BlackHoleScene03} from './BlackHoleScene03';
import {BlackHoleReal3DTest} from './BlackHoleReal3DTest';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="HistoryForgeHF001" component={HistoryForge} durationInFrames={1680} fps={30} width={1080} height={1920}/>
      <Composition id="HistoryForgeHF001FullScreen" component={HistoryForgeFullScreen} durationInFrames={1680} fps={30} width={1080} height={1920}/>
      <Composition id="HistoryForgeHF001MotionGraphics" component={HistoryForgeMotionGraphics} durationInFrames={1680} fps={30} width={1080} height={1920}/>
      <Composition id="BlackHoleScene01" component={BlackHoleScene01} durationInFrames={240} fps={30} width={1080} height={1920}/>
      <Composition id="BlackHoleScene02" component={BlackHoleScene02} durationInFrames={300} fps={30} width={1080} height={1920}/>
      <Composition id="BlackHoleScene03" component={BlackHoleScene03} durationInFrames={300} fps={30} width={1080} height={1920}/>
      <Composition id="BlackHoleReal3DTest" component={BlackHoleReal3DTest} durationInFrames={240} fps={30} width={1080} height={1920}/>
    </>
  );
};
