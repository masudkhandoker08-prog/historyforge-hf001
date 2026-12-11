import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile} from 'remotion';

const FPS = 30;
const scenes = [
  {from:0, duration:180, file:'emu-close.mp4', title:'THE EMU WAR', subtitle:'AUSTRALIA • 1932', position:'center'},
  {from:180, duration:240, file:'outback.mp4', title:'AFTER THE GREAT WAR', subtitle:'VETERANS WERE GIVEN FARMLAND', position:'center'},
  {from:420, duration:270, file:'wheat-aerial.mp4', title:'THEN CAME THE EMUS', subtitle:'THOUSANDS DESCENDED ON THE WHEAT FIELDS', position:'center'},
  {from:690, duration:300, file:'soldier-drill.mp4', title:'THE GOVERNMENT SENT SOLDIERS', subtitle:'A MILITARY CAMPAIGN IN WESTERN AUSTRALIA', position:'center'},
  {from:990, duration:300, file:'machine-gun.mp4', title:'THEY BROUGHT MACHINE GUNS', subtitle:'THE PLAN WAS TO DRIVE THE BIRDS AWAY', position:'center'},
  {from:1290, duration:360, file:'emu-walking.mp4', title:'BUT THE EMUS SCATTERED', subtitle:'FAST, UNPREDICTABLE, AND HARD TO STOP', position:'center'},
  {from:1650, duration:390, file:'military-vehicle.mp4', title:'THE CAMPAIGN KEPT GOING', subtitle:'THE BIRDS WERE STILL EVERYWHERE', position:'center'},
  {from:2040, duration:390, file:'wheat-field.mp4', title:'THE SOLDIERS FINALLY WITHDREW', subtitle:'THE OPERATION HAD FAILED', position:'center'},
  {from:2430, duration:271, file:'emu-final.mp4', title:'THE EMUS WON.', subtitle:'THE GREAT EMU WAR • 1932', position:'center'},
] as const;

const StockScene: React.FC<{scene: typeof scenes[number]}> = ({scene}) => (
  <AbsoluteFill style={{backgroundColor:'#101010'}}>
    <OffthreadVideo
      src={staticFile('stock/' + scene.file)}
      muted
      startFrom={0}
      style={{width:'100%',height:'100%',objectFit:'cover'}}
    />
    <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(0,0,0,.58) 0%,rgba(0,0,0,0) 32%,rgba(0,0,0,0) 65%,rgba(0,0,0,.58) 100%)'}} />
    <div style={{position:'absolute',top:150,left:64,right:64,textAlign:'center',fontFamily:'Arial,sans-serif'}}>
      <div style={{color:'#fff',fontSize:56,fontWeight:900,letterSpacing:1.5,lineHeight:1.08,textTransform:'uppercase'}}>{scene.title}</div>
      <div style={{height:3,width:110,background:'#fff',margin:'24px auto 0',opacity:.85}} />
    </div>
    <div style={{position:'absolute',bottom:190,left:70,right:70,textAlign:'center',fontFamily:'Arial,sans-serif',color:'#fff',fontSize:30,fontWeight:700,letterSpacing:2,lineHeight:1.35,textTransform:'uppercase'}}>
      {scene.subtitle}
    </div>
  </AbsoluteFill>
);

export const EmuWar: React.FC = () => (
  <AbsoluteFill style={{backgroundColor:'#000'}}>
    <Audio src={staticFile('audio/emu-war-voiceover.wav')} volume={1}/>
    {scenes.map((scene) => (
      <Sequence key={scene.file} from={scene.from} durationInFrames={scene.duration}>
        <StockScene scene={scene}/>
      </Sequence>
    ))}
  </AbsoluteFill>
);

// Stock-footage-only cut: real video clips, hard cuts, no animation or illustrated scenes.
