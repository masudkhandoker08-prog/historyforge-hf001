import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Img, Sequence, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
import {words} from './trueCrimeWords';

type SceneDef = {
  from:number;
  duration:number;
  file:string;
  kind:'video'|'image';
  tag:string;
};

const scenes:SceneDef[] = [
  {from:0,duration:210,file:'hotel-corridor.mp4',kind:'video',tag:'ROOM 117'},
  {from:210,duration:210,file:'motel-sign.jpg',kind:'image',tag:'NEWNAN, GEORGIA • 2020'},
  {from:420,duration:240,file:'suburban-night.mp4',kind:'video',tag:'A QUIET CITY'},
  {from:660,duration:240,file:'crime-scene-night.jpg',kind:'image',tag:'THE FIRST CRIME SCENE'},
  {from:900,duration:210,file:'police-investigation.mp4',kind:'video',tag:'THE INVESTIGATION'},
  {from:1110,duration:240,file:'motel-corridor-still.jpg',kind:'image',tag:'ROOM 117'},
  {from:1350,duration:240,file:'forensic-night.mp4',kind:'video',tag:'SIX VICTIMS'},
  {from:1590,duration:270,file:'forensic-evidence-still.jpg',kind:'image',tag:'FOLLOWING THE EVIDENCE'},
  {from:1860,duration:180,file:'night-reporter.mp4',kind:'video',tag:'A CRUCIAL LEAD'},
  {from:2040,duration:199,file:'gray-sedan-still.jpg',kind:'image',tag:'THE CASE • 2023'},
];

const SceneMedia:React.FC<{scene:SceneDef; background?:boolean}> = ({scene,background=false}) => {
  const src=staticFile('stock/'+scene.file);
  const style:React.CSSProperties = background
    ? {width:'100%',height:'100%',objectFit:'cover',objectPosition:'center',filter:'blur(30px) brightness(.38)',transform:'scale(1.08)'}
    : {width:'100%',height:'100%',objectFit:'contain',objectPosition:'center',maxWidth:'100%',maxHeight:'100%'};
  if(scene.kind==='image') return <Img src={src} style={style}/>;
  return <OffthreadVideo src={src} muted volume={0} style={style}/>;
};

const Scene: React.FC<{scene:SceneDef}> = ({scene}) => {
  const frame=useCurrentFrame();
  const fade=interpolate(frame,[0,12,scene.duration-12,scene.duration],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <AbsoluteFill style={{backgroundColor:'#080b10',opacity:fade,overflow:'hidden'}}>
    <AbsoluteFill><SceneMedia scene={scene} background/></AbsoluteFill>
    <AbsoluteFill><SceneMedia scene={scene}/></AbsoluteFill>
    <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(3,7,12,.58),transparent 26%,transparent 70%,rgba(3,7,12,.48))'}}/>
    <div style={{position:'absolute',top:118,left:54,right:54,textAlign:'center',fontFamily:'Arial,sans-serif',color:'#fff',fontWeight:800,fontSize:28,letterSpacing:3.5,textShadow:'0 2px 12px rgba(0,0,0,.55)'}}>{scene.tag}</div>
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
