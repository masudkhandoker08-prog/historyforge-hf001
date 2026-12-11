import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Img, Sequence, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
import {words} from './trueCrimeWords';

type SceneDef = {from:number;duration:number;file:string;kind:'video'|'image';tag:string};
const scenes:SceneDef[] = [
  {from:0,duration:210,file:'hotel-corridor.mp4',kind:'video',tag:'ROOM 117'},
  {from:210,duration:210,file:'motel-sign.jpg',kind:'image',tag:'NEWNAN, GEORGIA • 2020'},
  {from:420,duration:240,file:'suburban-night.mp4',kind:'video',tag:'A QUIET CITY'},
  {from:660,duration:240,file:'crime-scene-night.jpg',kind:'image',tag:'THE FIRST CRIME SCENE'},
  {from:900,duration:210,file:'police-investigation.mp4',kind:'video',tag:'THE INVESTIGATION'},
  {from:1110,duration:240,file:'motel-corridor-still.jpg',kind:'image',tag:'ROOM 117'},
  {from:1350,duration:240,file:'forensic-night.mp4',kind:'video',tag:'SIX VICTIMS'},
  {from:1590,duration:270,file:'forensic-night.mp4',kind:'video',tag:'FOLLOWING THE EVIDENCE'},
  {from:1860,duration:180,file:'night-reporter.mp4',kind:'video',tag:'A CRUCIAL LEAD'},
  {from:2040,duration:199,file:'police-investigation.mp4',kind:'video',tag:'THE CASE • 2023'},
];

const SceneMedia:React.FC<{scene:SceneDef;background?:boolean}> = ({scene,background=false}) => {
  const src=staticFile('stock/'+scene.file);
  const style:React.CSSProperties=background
    ? {width:'100%',height:'100%',objectFit:'cover',objectPosition:'center',filter:'blur(30px) brightness(.38)',transform:'scale(1.08)'}
    : {width:'100%',height:'100%',objectFit:'contain',objectPosition:'center'};
  if(scene.kind==='image') return <Img src={src} style={style}/>;
  return <OffthreadVideo src={src} muted volume={0} style={style}/>;
};
const Scene:React.FC<{scene:SceneDef}> = ({scene}) => {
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
  const frame=useCurrentFrame(); const {fps}=useVideoConfig(); const t=frame/fps;
  if(frame<210) return null; // Keep word captions clear of the map zoom labels.
  const active=words.find((w)=>t>=w.start&&t<w.end);
  if(!active) return null;
  const local=(t-active.start)*fps;
  const scale=spring({frame:local,fps,config:{damping:15,stiffness:220,mass:.55}});
  const important=/six|murders|room|117|guilty|life|parole|Nicholas|Nelson/i.test(active.text);
  return <div style={{position:'absolute',bottom:235,left:55,right:55,display:'flex',justifyContent:'center',alignItems:'center',transform:'scale('+interpolate(scale,[0,1],[.82,1])+')',fontFamily:'Arial,sans-serif',fontSize:66,fontWeight:900,letterSpacing:.3,color:important?'#f6c96b':'#fff',textAlign:'center',textShadow:'0 3px 16px rgba(0,0,0,.75)',textTransform:'uppercase'}}>{active.text}</div>;
};

const Panel:React.FC<{children:React.ReactNode;accent?:string}> = ({children,accent='#d9b66d'}) => (
  <div style={{position:'absolute',left:78,right:78,top:270,height:560,border:'2px solid rgba(39,66,101,.55)',backgroundColor:'#f2f0e8',backgroundImage:'linear-gradient(rgba(80,125,175,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(80,125,175,.13) 1px,transparent 1px)',backgroundSize:'26px 26px',borderRadius:4,padding:26,boxSizing:'border-box',display:'flex',flexDirection:'column',justifyContent:'center',color:'#26384f',fontFamily:'Arial,sans-serif',boxShadow:'0 8px 24px rgba(0,0,0,.22)'}}>
    <div style={{height:4,width:72,background:accent,marginBottom:22}}/>{children}
  </div>
);

const MapZoomIntro:React.FC=()=>{
  const frame=useCurrentFrame();
  const levels=[2,4,6,8,11,14];
  const segment=210/levels.length;
  return <AbsoluteFill style={{background:'#e7e5df',overflow:'hidden',fontFamily:'Arial,sans-serif'}}>
    {levels.map((z,i)=>{
      const opacity=interpolate(frame,[i*segment-5,i*segment+7,(i+1)*segment-7,(i+1)*segment+5],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
      const scale=interpolate(frame,[i*segment,(i+1)*segment],[1.08,1.0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
      return <AbsoluteFill key={z} style={{opacity,transform:'scale('+scale+')'}}>
        <Img src={staticFile('mapzoom/map-z'+z+'.jpg')} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
      </AbsoluteFill>;
    })}
    <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(5,12,20,.48),transparent 24%,transparent 72%,rgba(5,12,20,.55))'}}/>
    <div style={{position:'absolute',top:125,left:35,right:35,textAlign:'center',color:'#fff',fontSize:22,fontWeight:800,letterSpacing:5,textShadow:'0 2px 12px #101820'}}>CASE LOCATION • NOVEMBER 2020</div>
    {[
      {at:0,label:'NORTH AMERICA'},
      {at:35,label:'UNITED STATES'},
      {at:70,label:'GEORGIA'},
      {at:105,label:'NEWNAN, GEORGIA'},
    ].map(({at,label},i)=>{
      const opacity=interpolate(frame,[at,at+9,at+27,at+37],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
      return <div key={label} style={{position:'absolute',left:35,right:35,top:570,textAlign:'center',opacity,color:'#fff',fontSize:i===3?42:48,fontWeight:900,letterSpacing:3,textShadow:'0 2px 14px #101820'}}>{label}</div>;
    })}
    <div style={{position:'absolute',left:38,right:38,bottom:135,textAlign:'center',color:'#fff',fontSize:19,fontWeight:700,letterSpacing:2,textShadow:'0 2px 10px #101820'}}>MAP DATA © OPENSTREETMAP CONTRIBUTORS • CARTO</div>
  </AbsoluteFill>;
};
const GeorgiaMap:React.FC=()=>(
  <Panel>
    <div style={{fontSize:23,letterSpacing:5,color:'#234f82',fontWeight:800}}>LOCATION</div>
    <div style={{fontSize:62,fontWeight:900,marginTop:18}}>GEORGIA</div>
    <div style={{fontSize:34,color:'#2d4057',marginTop:8}}>UNITED STATES</div>
    <div style={{height:2,background:'rgba(39,66,101,.22)',margin:'28px 0',position:'relative'}}>
      <div style={{position:'absolute',left:'58%',top:-9,width:20,height:20,borderRadius:20,background:'#d9b66d',boxShadow:'0 0 22px #d9b66d'}}/>
    </div>
    <div style={{fontSize:42,fontWeight:800}}>NEWNAN</div>
    <div style={{fontSize:22,letterSpacing:2,color:'#43566d',marginTop:8}}>NOVEMBER 2020</div>
    <div style={{fontSize:16,color:'#53647a',marginTop:22}}>LOCATION GRAPHIC • NOT A POLICE MAP</div>
  </Panel>
);
const Memorial:React.FC=()=>(
  <Panel accent="#d5dce5">
    <div style={{fontSize:22,letterSpacing:5,color:'#234f82',fontWeight:800,textAlign:'center'}}>REMEMBERING THE VICTIMS</div>
    <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:14,marginTop:28}}>
      {Array.from({length:6},(_,i)=><div key={i} style={{height:150,border:'1px solid rgba(255,255,255,.24)',background:'rgba(255,255,255,.34)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:8}}>
        <svg width="54" height="68" viewBox="0 0 54 68"><circle cx="27" cy="16" r="12" fill="#aab4c0"/><path d="M7 64 C8 39 16 32 27 32 C38 32 46 39 47 64Z" fill="#687586"/></svg>
        <div style={{fontSize:15,letterSpacing:3,color:'#263d5b'}}>VICTIM {String(i+1).padStart(2,'0')}</div>
      </div>)}
    </div>
    <div style={{textAlign:'center',fontSize:20,letterSpacing:3,color:'#263d5b',marginTop:22}}>SIX LIVES LOST</div>
    <div style={{textAlign:'center',fontSize:14,color:'#53647a',marginTop:10}}>RESPECTFUL MEMORIAL GRAPHIC • NOT PHOTOGRAPHS</div>
  </Panel>
);
const EvidenceBoard:React.FC=()=>(
  <Panel>
    <div style={{fontSize:22,letterSpacing:5,color:'#234f82',fontWeight:800}}>THE INVESTIGATION</div>
    <div style={{display:'grid',gridTemplateColumns:'1fr 30px 1fr',alignItems:'center',gap:12,marginTop:30}}>
      {['SURVEILLANCE','WITNESS ACCOUNTS','FORENSIC EVIDENCE','GRAY FORD CROWN VICTORIA'].map((label,i)=><React.Fragment key={label}>
        <div style={{border:'1px solid rgba(39,66,101,.28)',padding:'20px 12px',minHeight:82,display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',fontSize:19,fontWeight:800,letterSpacing:1,color:i===3?'#a36b24':'#263d5b'}}>{label}</div>
        <div style={{height:2,background:'#b98d4c',opacity:.85}}/>
      </React.Fragment>)}
    </div>
    <div style={{fontSize:14,color:'#53647a',marginTop:26,textAlign:'center'}}>EDITORIAL EXPLANATION • NOT ACTUAL CASE EVIDENCE</div>
  </Panel>
);
const IdentityReveal:React.FC=()=>(
  <Panel accent="#b98d4c">
    <div style={{display:'flex',justifyContent:'center',marginBottom:22}}>
      <svg width="160" height="190" viewBox="0 0 160 190"><circle cx="80" cy="48" r="31" fill="#647181"/><path d="M18 182 C20 111 43 88 80 88 C117 88 140 111 142 182Z" fill="#303b49"/><path d="M0 184 H160" stroke="#b98d4c" strokeWidth="2"/></svg>
    </div>
    <div style={{textAlign:'center',fontSize:18,letterSpacing:4,color:'#234f82',fontWeight:800}}>THE INVESTIGATION POINTED TO</div>
    <div style={{textAlign:'center',fontSize:40,fontWeight:900,marginTop:18,lineHeight:1.15}}>NICHOLAS<br/>MARTEZ NELSON</div>
    <div style={{textAlign:'center',fontSize:14,letterSpacing:2,color:'#53647a',marginTop:18}}>ILLUSTRATIVE SILHOUETTE • NOT A REAL PHOTO</div>
  </Panel>
);
const Verdict:React.FC=()=>(
  <Panel>
    <div style={{fontSize:20,letterSpacing:4,color:'#234f82',fontWeight:800,textAlign:'center'}}>FEBRUARY 2023</div>
    <div style={{fontSize:56,fontWeight:900,textAlign:'center',marginTop:24}}>GUILTY</div>
    <div style={{fontSize:25,fontWeight:700,textAlign:'center',marginTop:12,color:'#34465d'}}>SIX MURDERS</div>
    <div style={{height:1,background:'rgba(255,255,255,.22)',margin:'26px 0'}}/>
    <div style={{fontSize:30,fontWeight:800,textAlign:'center'}}>LIFE IN PRISON</div>
    <div style={{fontSize:18,color:'#43566d',textAlign:'center',marginTop:12}}>WITHOUT THE POSSIBILITY OF PAROLE</div>
  </Panel>
);

const GraphicSequence:React.FC<{from:number;duration:number;children:React.ReactNode}> = ({from,duration,children})=>{
  const f=useCurrentFrame();
  const opacity=interpolate(f,[0,10,duration-10,duration],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <AbsoluteFill style={{opacity,pointerEvents:'none'}}>{children}</AbsoluteFill>;
};

export const TrueCrimeRoom117:React.FC=()=>(
  <AbsoluteFill style={{backgroundColor:'#05070a'}}>
    <Audio src={staticFile('audio/true-crime-voiceover.wav')} volume={1}/>
    <Audio src={staticFile('audio/true-crime-ambient.wav')} volume={0.38}/>
    <Audio src={staticFile('audio/true-crime-sfx.wav')} volume={0.72}/>
    {scenes.map(scene=><Sequence key={scene.file+'-'+scene.from} from={scene.from} durationInFrames={scene.duration}><Scene scene={scene}/></Sequence>)}
    <Sequence from={0} durationInFrames={210}><MapZoomIntro/></Sequence>
    <Sequence from={1260} durationInFrames={150}><GraphicSequence from={1260} duration={150}><Memorial/></GraphicSequence></Sequence>
    <Sequence from={1470} durationInFrames={210}><GraphicSequence from={1470} duration={210}><EvidenceBoard/></GraphicSequence></Sequence>
    <Sequence from={1800} durationInFrames={150}><GraphicSequence from={1800} duration={150}><IdentityReveal/></GraphicSequence></Sequence>
    <Sequence from={1980} durationInFrames={150}><GraphicSequence from={1980} duration={150}><Verdict/></GraphicSequence></Sequence>
    <WordCaption/>
    <AbsoluteFill style={{pointerEvents:'none',border:'1px solid rgba(255,255,255,.08)'}}/>
  </AbsoluteFill>
);
