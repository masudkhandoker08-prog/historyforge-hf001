import React from 'react';
import {Composition} from 'remotion';
import {HistoryForge} from './HistoryForge';
import {HistoryForgeMotionGraphics} from './HistoryForgeMotionGraphics';
import {HistoryForgeFullScreen} from './HistoryForgeFullScreen';
import {SunVanished2D} from './SunVanished2D';
import {SunVanishedBlueprint} from './SunVanishedBlueprint';
import {TheLastPhoneCall} from './TheLastPhoneCall';
import {EmuWar} from './EmuWar';
import {TrueCrimeRoom117} from './TrueCrimeRoom117';
import {JulianeKoepcke} from './JulianeKoepcke';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="JulianeKoepcke" component={JulianeKoepcke} durationInFrames={1710} fps={30} width={1080} height={1920} />
      <Composition
        id="TrueCrimeRoom117"
        component={TrueCrimeRoom117}
        durationInFrames={2239}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EmuWar"
        component={EmuWar}
        durationInFrames={2701}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TheLastPhoneCall"
        component={TheLastPhoneCall}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SunVanishedBlueprint"
        component={SunVanishedBlueprint}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SunVanished2D"
        component={SunVanished2D}
        durationInFrames={1800}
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
