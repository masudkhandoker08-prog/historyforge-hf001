import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
import {words} from './trueCrimeWords';

const scenes = [
  {from:0,duration:210,file:'hotel-corridor.mp4',tag:'ROOM 117'},
  {from:210,duration:300,file:'suburban-night.mp4',tag:'NEWNAN, GEORGIA • 2020'},
  {from:510,duration:300,file:'crime-evidence.mp4',tag:'THE INVESTIGATION'},
  {from:810,duration:270,file:'police-investigation.mp4',tag:'A SECOND LOCATION'},
  {from:1080,duration:330,file:'hotel-corridor.mp4',tag:'ROOM 117'},
  {from:1410,duration:300,file:'forensic-night.mp4',tag:'SIX VICTIMS'},
  {from:1710,duration:300,file:'night-reporter.mp4',tag:'FOLLOWING THE EVIDENCE'},
  {from:2010,duration:229,file:'police-evidence-close.mp4',tag:'THE CASE • 2023'},
] as const;

const Scene: React.FC<{scene:typeof scenes[number]}> = ({scene}) => {
  const frame=useCurrentFrame();
  const fade=interpolate(frame,[0,14,scene.duration-14,scene.duration],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const zoom=interpolate(frame,[0,scene.duration],[1,1.08]);
  return <AbsoluteFill style={{backgroundColor:'#080b10',opacity:fade}}>
    <OffthreadVideo src={staticFile('stock/'+scene.file)} muted startFrom={0}
      style={{width:'100%',height:'100%',objectFit:'cover',transform:'scale('+zoom+')'}} />
    <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(3,7,12,.62),transparent 28%,transparent 68%,rgba(3,7,12,.56))'}}/>
    <div style={{position:'absolute',top:118,left:54,right:54,textAlign:'center',fontFamily:'Arial,sans-serif',color:'#fff',fontWeight:800,fontSize:30,letterSpacing:4,textShadow:'0 2px 12px rgba(0,0,0,.55)'}}>{scene.tag}</div>
  </AbsoluteFill>;
};

const WordCaption:React.FC=()=>{
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const t=frame/fps;
  const active=words.find((w)=>t>=w.start && t<w.end);
  if(!active) return null;
  const local=(t-active.start)*fps;
  const scale=spring({frame:local, fps, config:{damping:15,stiffness:220,mass:.55}});
  const important=/six|murders|room|117|guilty|life|parole|Nicholas|Nelson/i.test(active.text);
  return <div style={{position:'absolute',bottom:235,left:55,right:55,display:'flex',justifyContent:'center',alignItems:'center',transform:'scale('+interpolate(scale,[0,1],[.82,1])+')',fontFamily:'Arial,sans-serif',fontSize:66,fontWeight:900,letterSpacing:.3,color:important?'#f6c96b':'#ffffff',textAlign:'center',textShadow:'0 3px 16px rgba(0,0,0,.75)',textTransform:'uppercase'}}>{active.text}</div>;
};

export const TrueCrimeRoom117:React.FC=()=>(
  <AbsoluteFill style={{backgroundColor:'#05070a'}}>
    <Audio src={staticFile('audio/true-crime-voiceover.wav')} volume={1}/>
    <Audio src={staticFile('audio/true-crime-ambient.wav')} volume={0.22}/>
    {scenes.map((scene)=><Sequence key={scene.file+'-'+scene.from} from={scene.from} durationInFrames={scene.duration}><Scene scene={scene}/></Sequence>)}
    <WordCaption/>
    <AbsoluteFill style={{pointerEvents:'none',border:'1px solid rgba(255,255,255,.08)'}}/>
  </AbsoluteFill>
);
