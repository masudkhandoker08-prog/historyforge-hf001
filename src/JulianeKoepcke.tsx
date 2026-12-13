import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, Img, Audio} from 'remotion';

const C={navy:'#071426',deep:'#030b16',blue:'#24c8ef',cyan:'#7be7f5',paper:'#eee9dc',ink:'#172334',yellow:'#f2c65d',red:'#d95b52',white:'#f5f7f8',muted:'#9db3c5'};
const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};

const Fade:React.FC<{children:React.ReactNode}> = ({children})=>{
 const f=useCurrentFrame(); const {durationInFrames}=useVideoConfig();
 const op=interpolate(f,[0,14,durationInFrames-12,durationInFrames],[0,1,1,0],clamp);
 return <AbsoluteFill style={{opacity:op}}>{children}</AbsoluteFill>;
};
const Grain:React.FC=()=> <AbsoluteFill style={{pointerEvents:'none',opacity:.13,backgroundImage:'radial-gradient(rgba(255,255,255,.28) .55px,transparent .7px)',backgroundSize:'5px 5px'}}/>;
const Label:React.FC<{children:string;top?:number;color?:string}> = ({children,top=130,color=C.cyan})=><div style={{position:'absolute',top,left:70,right:70,textAlign:'center',fontFamily:'Arial,sans-serif',fontSize:23,fontWeight:800,letterSpacing:5,color}}>{children}</div>;
const Big:React.FC<{children:React.ReactNode;top?:number;size?:number;color?:string}> = ({children,top=250,size=68,color=C.white})=><div style={{position:'absolute',top,left:65,right:65,textAlign:'center',fontFamily:'Arial,sans-serif',fontWeight:900,fontSize:size,lineHeight:1.05,letterSpacing:-1.5,color}}>{children}</div>;
const Rule:React.FC<{top:number;width?:number}> = ({top,width=150})=><div style={{position:'absolute',top,left:'50%',width,height:4,transform:'translateX(-50%)',background:C.blue,boxShadow:'0 0 18px '+C.blue}}/>;

const PeruMap:React.FC<{route?:boolean}> = ({route=true})=>{
 const f=useCurrentFrame(); const p=interpolate(f,[20,100],[0,1],clamp);
 return <svg viewBox="0 0 800 900" style={{position:'absolute',width:'90%',height:'70%',left:'5%',top:'17%'}}>
  <path d="M185 80 L370 105 450 190 425 290 490 380 420 500 395 620 300 760 235 720 190 590 135 490 160 370 100 260Z" fill="#0c2a40" stroke="#3d7f9b" strokeWidth="5"/>
  <path d="M205 135 L360 165 410 230 385 310 445 390 375 490 355 610 285 700" fill="none" stroke="#1c526c" strokeWidth="3" strokeDasharray="9 13"/>
  <text x="275" y="440" fill="#a6d7e5" fontSize="34" letterSpacing="8" transform="rotate(-65 275 440)">PERU</text>
  <circle cx="300" cy="255" r="9" fill={C.yellow}/><text x="325" y="248" fill={C.white} fontSize="23">LIMA</text>
  <circle cx="395" cy="390" r="9" fill={C.yellow}/><text x="420" y="397" fill={C.white} fontSize="23">PUCALLPA</text>
  {route&&<path d="M300 255 Q410 295 395 390" fill="none" stroke={C.yellow} strokeWidth="5" strokeDasharray="420" strokeDashoffset={420*(1-p)}/>}
  {route&&<circle cx={300+95*p} cy={255+135*p} r="10" fill={C.yellow}/>}
 </svg>;
};
const Plane:React.FC<{x?:number;y?:number;scale?:number}> = ({x=0,y=0,scale=1})=><svg viewBox="0 0 300 150" width={300*scale} height={150*scale} style={{position:'absolute',left:'50%',top:'45%',transform:'translate(-50%,-50%) translate('+x+'px,'+y+'px)'}}>
 <path d="M18 78 L125 60 172 12 197 12 180 57 270 68 287 80 180 91 197 135 172 135 125 96 18 88Z" fill="#d9e5e9" stroke="#71d7ec" strokeWidth="4"/>
 <path d="M25 82 L274 80" stroke="#4a7181" strokeWidth="3"/>
 </svg>;
const Seat:React.FC<{y:number}> = ({y})=><svg viewBox="0 0 240 260" width="240" height="260" style={{position:'absolute',left:'50%',top:y,transform:'translateX(-50%)'}}>
 <path d="M75 30 Q45 30 45 65 L45 130 Q45 150 68 150 L155 150 Q185 150 185 122 L185 65 Q185 30 155 30Z" fill="#d3e0e4" stroke={C.blue} strokeWidth="5"/>
 <path d="M55 150 L48 218 M175 150 L188 218 M48 218 L190 218" stroke="#d3e0e4" strokeWidth="8" strokeLinecap="round"/>
 <path d="M75 88 L155 88 M115 55 L115 145" stroke="#7897a5" strokeWidth="5"/>
 <path d="M82 95 L150 140 M150 95 L82 140" stroke={C.yellow} strokeWidth="5"/>
 </svg>;

const Hook:React.FC=()=>{
 const f=useCurrentFrame(); const y=interpolate(f,[0,80],[0,370],clamp);
 return <Fade><Img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Panguana-1971.jpg" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'brightness(.38) saturate(.65)'}}/><AbsoluteFill style={{background:'linear-gradient(180deg,rgba(3,11,22,.7),rgba(3,11,22,.12) 48%,#071426 100%)'}}/><Label>AN INCREDIBLE TRUE STORY</Label><Big top={245} size={76}>THE GIRL WHO<br/>FELL FROM THE SKY</Big>
 <div style={{position:'absolute',top:610,left:0,right:0,height:750,background:'linear-gradient(180deg,transparent,#092a3a 60%,#071426)'}}/>
 <Seat y={690+y}/><div style={{position:'absolute',top:1420,left:0,right:0,textAlign:'center',fontSize:26,color:C.yellow,letterSpacing:5,fontWeight:800}}>AND SOMEHOW… SHE LIVED</div>
 </Fade>;
};
const Flight:React.FC=()=> <Fade><Label>CHRISTMAS EVE • 1971</Label><Big top={220} size={78}>LANSA FLIGHT 508</Big>
 <div style={{position:'absolute',top:570,left:95,width:890,height:700,overflow:'hidden',border:'2px solid rgba(123,231,245,.35)',background:'#0c2a40'}}>
  <Img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/LANSA-Flug_508.svg" style={{width:'100%',height:'100%',objectFit:'contain'}}/>
 </div>
 <div style={{position:'absolute',bottom:200,left:0,right:0,textAlign:'center',fontSize:28,color:C.white,letterSpacing:3}}>LIMA → PUCALLPA</div>
 <div style={{position:'absolute',bottom:125,left:0,right:0,textAlign:'center',fontSize:14,color:C.muted}}>APPROXIMATE ROUTE • MAP: URUTSEG / NNW • CC BY-SA 3.0</div></Fade>;
const Storm:React.FC=()=>{
 const f=useCurrentFrame(); const flash=f%75<5;
 return <Fade><Img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Amazonian_rainforest.JPG" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'brightness(.28) saturate(.55)'}}/><AbsoluteFill style={{background:'linear-gradient(180deg,rgba(3,11,22,.65),rgba(3,11,22,.18),#071426)'}}/><Label color={C.yellow}>A VIOLENT STORM</Label><Big top={230}>THE AIRCRAFT<br/>BROKE APART</Big>
 <svg viewBox="0 0 900 750" style={{position:'absolute',top:600,width:'100%',height:800}}>
 <path d="M90 160 Q110 40 250 90 Q300 -10 440 75 Q560 10 660 110 Q810 100 820 220 Q860 330 720 360 L160 360 Q30 330 90 160Z" fill="#18364b" stroke="#4b8298" strokeWidth="8"/>
 <path d="M490 350 L400 490 L485 475 L420 640 L610 430 L510 450 L590 350Z" fill={C.yellow} stroke="#fff0b0" strokeWidth="8"/>
 <path d="M120 500 L300 470 365 440 335 500 170 535Z M560 500 L720 460 760 490 610 540Z" fill="#dbe6e9" stroke={C.blue} strokeWidth="5"/>
 </svg>
 {flash&&<AbsoluteFill style={{background:'#fff',opacity:.3}}/>}</Fade>;
};
const Fall:React.FC=()=>{
 const f=useCurrentFrame(); const y=interpolate(f,[0,100],[180,1120],clamp); const a=interpolate(f,[0,100],[1,.35],clamp);
 return <Fade><Img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Amazonie_jt01.png" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'brightness(.3) saturate(.7)'}}/><AbsoluteFill style={{background:'linear-gradient(180deg,rgba(3,11,22,.72),rgba(3,11,22,.08) 55%,#071426)'}}/><Label>THE FALL</Label><Big top={230} size={82}>NEARLY 3,000<br/>METRES</Big><Seat y={y} /><div style={{position:'absolute',top:1300,left:0,right:0,textAlign:'center',fontSize:24,color:C.cyan,letterSpacing:4,opacity:a}}>STILL STRAPPED TO HER SEAT</div></Fade>;
};
const Jungle:React.FC=()=>{
 const f=useCurrentFrame(); const sway=Math.sin(f/16)*14;
 return <Fade><Img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Amazonian_rainforest.JPG" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'brightness(.32) saturate(.72)'}}/><AbsoluteFill style={{background:'linear-gradient(180deg,rgba(3,11,22,.65),rgba(3,11,22,.05) 48%,#071426)'}}/><Label>THE AMAZON RAINFOREST</Label><Big top={220} size={76}>SHE WOKE UP<br/>ALONE</Big>
 <svg viewBox="0 0 1080 1100" style={{position:'absolute',bottom:0,width:'100%',height:'72%'}}>
 {Array.from({length:13},(_,i)=><g key={i} transform={'translate('+(i*95-40+sway*(i%2?1:-1))+',0)'}>
 <path d={'M40 1100 Q'+(10+i*2)+' 650 25 220'} stroke="#2c7180" strokeWidth="20" fill="none"/>
 <path d="M20 420 Q-90 340 -60 230 Q45 190 80 320 Q130 180 180 250 Q190 390 20 420Z" fill={i%2?'#135443':'#0c493e'} stroke="#2a8b78" strokeWidth="4"/>
 <path d="M20 610 Q-95 540 -65 440 Q35 380 80 500 Q135 390 180 465 Q190 590 20 610Z" fill="#0e604b" stroke="#2a8b78" strokeWidth="4"/>
 </g>)}
 <path d="M0 1040 Q240 900 440 1030 T1080 1010" stroke="#2b91b4" strokeWidth="22" fill="none"/>
 </svg>
 <div style={{position:'absolute',bottom:185,left:0,right:0,textAlign:'center',fontSize:25,color:C.yellow,letterSpacing:4}}>INJURED • WITHOUT HER GLASSES</div></Fade>;
};
const Stream:React.FC=()=>{
 const f=useCurrentFrame(); const p=interpolate(f,[0,85],[0,1],clamp);
 return <Fade><Img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Tahuayo_river.jpg" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'brightness(.34) saturate(.68)'}}/><AbsoluteFill style={{background:'linear-gradient(180deg,rgba(3,11,22,.68),rgba(3,11,22,.08) 50%,#071426)'}}/><Label>HER FATHER'S ADVICE</Label><Big top={230} size={80}>FOLLOW<br/>THE WATER</Big>
 <svg viewBox="0 0 900 900" style={{position:'absolute',top:590,left:'5%',width:'90%',height:900}}>
 <path d="M60 120 Q330 210 260 390 T500 650 Q660 760 820 820" fill="none" stroke="#174a58" strokeWidth="82" strokeLinecap="round"/>
 <path d="M60 120 Q330 210 260 390 T500 650 Q660 760 820 820" fill="none" stroke={C.blue} strokeWidth="8" strokeDasharray="1100" strokeDashoffset={1100*(1-p)} strokeLinecap="round"/>
 <circle cx={60+760*p} cy={120+700*p} r="17" fill={C.yellow}/>
 <text x="75" y="90" fill={C.white} fontSize="28" letterSpacing="3">SMALL STREAM</text>
 <text x="560" y="780" fill={C.white} fontSize="28" letterSpacing="3">RIVER</text>
 </svg></Fade>;
};
const Days:React.FC=()=>{
 const f=useCurrentFrame(); const day=Math.min(11,Math.floor(f/18)+1);
 return <Fade><Img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Amazonian_rainforest.JPG" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'brightness(.25) saturate(.6)'}}/><AbsoluteFill style={{background:'linear-gradient(180deg,rgba(3,11,22,.7),rgba(3,11,22,.08) 50%,#071426)'}}/><Label>ELEVEN DAYS ALONE</Label><Big top={230} size={82}>ONE STEP<br/>AT A TIME</Big>
 <div style={{position:'absolute',top:780,left:100,right:100,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
 {Array.from({length:11},(_,i)=><div key={i} style={{width:22,height:22,borderRadius:20,background:i<day?C.yellow:'#244357',boxShadow:i<day?'0 0 18px '+C.yellow:'none'}}/>)}
 </div>
 <div style={{position:'absolute',top:900,left:0,right:0,textAlign:'center',fontSize:100,fontWeight:900,color:C.yellow}}>{String(day).padStart(2,'0')}<span style={{fontSize:28,color:C.white,letterSpacing:5}}> / 11 DAYS</span></div>
 <div style={{position:'absolute',bottom:300,left:90,right:90,textAlign:'center',fontSize:28,lineHeight:1.5,color:C.muted}}>Through thick forest, exhaustion and uncertainty, she kept moving beside the water.</div></Fade>;
};
const Shelter:React.FC=()=>{
 const f=useCurrentFrame(); const scale=interpolate(f,[0,90],[.86,1.06],clamp);
 return <Fade><Label>THE TURNING POINT</Label><Big top={225} size={78}>A SHELTER<br/>BY THE RIVER</Big>
 <svg viewBox="0 0 900 650" style={{position:'absolute',top:690,left:'8%',width:'84%',height:700,transform:'scale('+scale+')'}}>
 <path d="M100 500 L440 160 800 500" fill="none" stroke="#b7cbd0" strokeWidth="26" strokeLinejoin="round"/>
 <path d="M180 480 L440 235 720 480" fill="#173e49" stroke={C.blue} strokeWidth="7"/>
 <path d="M220 480 L220 600 M680 480 L680 600 M220 600 L680 600" stroke="#9eb9c1" strokeWidth="16"/>
 <path d="M0 620 Q230 570 440 630 T900 620" stroke="#24a9ca" strokeWidth="22" fill="none"/>
 <circle cx="440" cy="420" r="20" fill={C.yellow}/>
 </svg><div style={{position:'absolute',bottom:200,left:0,right:0,textAlign:'center',fontSize:25,color:C.yellow,letterSpacing:4}}>HELP WAS CLOSE</div></Fade>;
};
const Rescue:React.FC=()=>{
 const f=useCurrentFrame(); const p=interpolate(f,[0,70],[0,1],clamp);
 return <Fade><Label>THE RESCUE</Label><Big top={240} size={82}>FOUND ALIVE</Big>
 <div style={{position:'absolute',top:560,left:55,right:55,transform:'rotate(-1deg)',background:'#e9e4d8',color:'#172334',padding:'34px 38px 40px',boxSizing:'border-box',boxShadow:'0 30px 80px rgba(0,0,0,.55)',borderTop:'12px solid #b89d66'}}>
 <div style={{display:'flex',justifyContent:'space-between',fontFamily:'Georgia,serif',fontSize:18,letterSpacing:2,borderBottom:'2px solid #172334',paddingBottom:13}}><span>THE TIMES-NEWS</span><span>JANUARY 6, 1972</span></div>
 <div style={{fontFamily:'Georgia,serif',fontSize:17,marginTop:20,letterSpacing:2}}>PERUVIAN AIRLINER CRASH SURVIVOR</div>
 <div style={{fontFamily:'Georgia,serif',fontWeight:900,fontSize:48,lineHeight:1.02,marginTop:12}}>SURVIVES KIN HACK<br/>TO PLANE IN JUNGLE</div>
 <div style={{height:3,background:'#172334',marginTop:18}}/>
 <div style={{fontFamily:'Georgia,serif',fontSize:22,lineHeight:1.42,marginTop:18}}>The only known survivor of the Christmas Eve LANSA crash was 17-year-old Juliane Koepcke. After days in the Peruvian rainforest, she was found alive and taken for medical care.</div>
 <div style={{display:'flex',gap:14,marginTop:22,alignItems:'center'}}><div style={{width:105,height:7,background:'#b89d66'}}/><div style={{fontSize:13,fontWeight:900,letterSpacing:2}}>DIGITIZED ARCHIVE REPORT</div></div>
 <div style={{fontSize:12,marginTop:18,letterSpacing:1.5,color:'#5a6065'}}>TYPESET EDITORIAL RECONSTRUCTION • NOT A PHOTOGRAPH OF THE ORIGINAL PAGE</div>
 </div>
 <div style={{position:'absolute',top:1160,left:0,right:0,textAlign:'center',fontSize:30,color:C.white,letterSpacing:3,opacity:p}}>LOCAL WORKERS BROUGHT HER TO SAFETY</div>
 <div style={{position:'absolute',top:1300,left:0,right:0,textAlign:'center',fontSize:24,color:C.yellow,letterSpacing:5}}>AFTER ELEVEN DAYS</div>
 <div style={{position:'absolute',top:650,right:46,width:340,minHeight:330,background:C.paper,color:C.ink,padding:'24px 22px',boxSizing:'border-box',transform:'rotate(4deg)',boxShadow:'0 16px 34px rgba(0,0,0,.38)',borderTop:'8px solid '+C.red}}>
  <div style={{fontSize:15,fontWeight:900,letterSpacing:3,borderBottom:'2px solid '+C.ink,paddingBottom:9}}>THE AMAZON • ARCHIVE FILE</div>
  <div style={{fontSize:28,fontWeight:900,lineHeight:1.02,marginTop:17}}>GIRL FOUND<br/>ALIVE AFTER<br/>11 DAYS</div>
  <div style={{height:4,width:80,background:C.red,marginTop:16}}/>
  <div style={{fontSize:13,lineHeight:1.4,marginTop:13}}>A newspaper-style editorial recreation. Not an original 1971 newspaper clipping.</div>
  <div style={{fontSize:11,letterSpacing:1.5,marginTop:18,color:'#59616b'}}>VISUAL RECREATION • NOT A SOURCE DOCUMENT</div>
 </div></Fade>;
};
const Ending:React.FC=()=> <Fade><Img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Ceremonia_de_condecoraci%C3%B3n_a_la_doctora_Juliane_Koepcke_-_46808727544.jpg" style={{position:'absolute',top:160,left:100,width:880,height:570,objectFit:'cover',border:'2px solid rgba(123,231,245,.55)',filter:'saturate(.82)'}}/><div style={{position:'absolute',top:750,left:0,right:0,textAlign:'center',fontSize:18,color:C.cyan,letterSpacing:4}}>JULIANE DILLER • 2019</div><Label>JULIANE KOEPCKE</Label><Big top={900} size={82}>SHE SURVIVED<br/>THE FALL.</Big><Rule top={760} width={190}/><div style={{position:'absolute',top:850,left:90,right:90,textAlign:'center',fontSize:42,fontWeight:800,lineHeight:1.25,color:C.cyan}}>HER KNOWLEDGE OF THE JUNGLE<br/>HELPED SAVE HER LIFE.</div><div style={{position:'absolute',bottom:205,left:0,right:0,textAlign:'center',fontSize:22,letterSpacing:5,color:C.muted}}>A TRUE STORY • PERU • 1971</div>
 <div style={{position:'absolute',bottom:92,left:42,right:42,textAlign:'center',fontSize:12,lineHeight:1.5,color:'#9db3c5'}}>IMAGE CREDITS: SCHOENITZER (AIRCRAFT DOOR), URUTSEG / NNW (ROUTE MAP) • CC BY-SA 3.0 • CHANGES: CROPPED / SCALED</div></Fade>;

const scenes=[{id:'hook',from:0,duration:90,Comp:Hook},{id:'flight',from:90,duration:180,Comp:Flight},{id:'storm',from:270,duration:150,Comp:Storm},{id:'fall',from:420,duration:150,Comp:Fall},{id:'jungle',from:570,duration:210,Comp:Jungle},{id:'stream',from:780,duration:180,Comp:Stream},{id:'days',from:960,duration:210,Comp:Days},{id:'shelter',from:1170,duration:150,Comp:Shelter},{id:'rescue',from:1320,duration:180,Comp:Rescue},{id:'ending',from:1500,duration:210,Comp:Ending}];

export const JulianeKoepcke:React.FC=()=> <AbsoluteFill style={{background:C.navy,fontFamily:'Arial,sans-serif',overflow:'hidden'}}>
 {scenes.map(({id,from,duration,Comp})=><Sequence key={id} from={from} durationInFrames={duration}><Comp/></Sequence>)}
 <Audio src="https://raw.githubusercontent.com/masudkhandoker08-prog/historyforge-hf001/juliane-koepcke-documentary/Generated%20Audio%20December%2013%2C%202026%20-%201_47PM.wav" volume={1.08} />
 <Audio src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Uniq_-_Art_Of_Silence_V2.ogg" volume={0.14} />
 <Sequence from={270} durationInFrames={510}><Audio src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Rain_and_thunder.ogg" volume={0.18}/></Sequence>
 <Sequence from={570} durationInFrames={900}><Audio src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Walk_in_the_rainforest.ogg" volume={0.10}/></Sequence>
 <Grain/>
 <AbsoluteFill style={{pointerEvents:'none',border:'1px solid rgba(255,255,255,.08)'}}/>
 </AbsoluteFill>;
