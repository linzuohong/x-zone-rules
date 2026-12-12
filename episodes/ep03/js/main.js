/* EP03 · 《电梯区员工守则》· 失重 — timeline, cast staging, scenes, draw loop.
   Structure: a 3-second free fall replayed as a death loop (回档). LIVE = CCTV horror view; ANA = clean analysis view.
   Every segment = {t0,t1,cctv(u),scene(t,u)->res,ui(t,u,fi)}; cuts are chosen on CT (frame centre), motion uses the subframe t. */
/* ---------- poses ---------- */
const P_COIL=mk({head:[.05,1.28],neck:[.04,1.12],chest:[.03,.92],pelvis:[0,.66],fKn:[.22,.4],bKn:[-.16,.38],fFt:[.1,0],bFt:[-.1,0],fEl:[-.06,.95],fHa:[-.26,.8],bEl:[-.1,.95],bHa:[-.3,.82]});
const P_JUMPUP=mk({fEl:[.18,1.75],fHa:[.2,2.02],bEl:[-.18,1.75],bHa:[-.2,2.02],fKn:[.06,.46],fFt:[.08,-.04],bKn:[-.06,.46],bFt:[-.08,-.04]});
const P_HOLDMUG=mk({fEl:[.26,1.1],fHa:[.32,1.27]});
const P_LOOKUP=mk({head:[.03,1.64]});
const P_SQUAT=mk({head:[.03,1.18],neck:[.02,1.02],chest:[.01,.82],pelvis:[0,.58],fKn:[.24,.36],bKn:[-.24,.36],fFt:[.14,0],bFt:[-.14,0],fEl:[.3,.95],fHa:[.42,.8],bEl:[-.3,.95],bHa:[-.42,.8]});
const P_YANK=mk({head:[-.08,1.58],neck:[-.06,1.42],chest:[-.05,1.17],fEl:[.22,1.24],fHa:[.5,1.2],bEl:[.16,1.2],bHa:[.46,1.15],fKn:[.12,.48],fFt:[.2,0],bKn:[-.12,.48],bFt:[-.18,0]});
const P_KNEELGRAB=mk({head:[.1,1.12],neck:[.08,.98],chest:[.05,.8],pelvis:[0,.56],fKn:[.26,.34],bKn:[-.2,.3],fFt:[.12,0],bFt:[-.3,.02],fEl:[.32,1.0],fHa:[.54,1.16],bEl:[.26,.96],bHa:[.5,1.1]});
const P_GRABLO=mk({fEl:[.3,1.12],fHa:[.56,1.0],bEl:[.22,1.08],bHa:[.52,.96],head:[.05,1.6]});
const P_YANKLO=mk({head:[-.1,1.56],neck:[-.07,1.4],chest:[-.05,1.16],fEl:[.22,1.08],fHa:[.5,1.0],bEl:[.16,1.04],bHa:[.46,.96],fKn:[.14,.48],fFt:[.22,0],bKn:[-.12,.48],bFt:[-.2,0]});
const P_BACKOFF=mk({head:[-.06,1.6],neck:[-.04,1.44],chest:[-.02,1.2],fEl:[.22,1.32],fHa:[.36,1.5],bEl:[-.2,1.22],bHa:[-.2,1.42]});
/* ---------- dialogue & name tags (film seconds) ---------- */
const L2=15.0,WHY=32.3,L2F=36.3,DED=40.9,L3=56.0,CLR=64.6,TW=66.2,CDX=72.6,TAIL=77.0,END=80.4;
const DLG=[['xb',L2+8.6,L2+9.4,'……不对。'],['xb',L2+11.7,L2+13.3,'显示屏在骗人——我们在往上走。'],['lao',L2+15.6,L2+16.5,'那是……林？'],
  ['xb',L2F+.15,L2F+.85,'刹车！'],['lao',L2F+.95,L2F+2.1,'等等……最后一秒再拉！'],
  ['xb',DED+13.4,DED+14.9,'老李，读数一归零——立刻拉。'],
  ['xb',L3+.02,L3+.55,'拉！'],['lao',L3+.65,L3+1.75,'卡、卡住了！！'],['lao',0,0,''],['xb',0,0,''],
  ['lao',63.45,64.5,'……活、活了？'],['xb',TW+2.0,TW+2.9,'……它没在掉。']];
const TAGS=[['xb',L2+.6,'小白','新员工 0417 · 来自冰面区',-1],['lao',L2+.95,'老李','夜班老员工',1],['vet',L2+4.9,'老员工','只在半夜出现',1],['lin',L2+15.25,'林','员工 0416 · 已"转岗"',1]];
/* slow-motion map for the last try: physics τ from film u = t - L3 */
const TAU3=[[0,.3],[.25,.55],[5.25,2.05],[7.25,4.05]];
function tau3(u){if(u<=0)return .3;for(let i=1;i<TAU3.length;i++){const[a,p]=TAU3[i-1],[b,q]=TAU3[i];if(u<=b)return lerp(p,q,(u-a)/(b-a))}return 4.05+(u-7.25)}
function u3(tau){for(let i=1;i<TAU3.length;i++){const[a,p]=TAU3[i-1],[b,q]=TAU3[i];if(tau<=q)return lerp(a,b,(tau-p)/(q-p))}return 7.25}
DLG[8]=['lao',L3+u3(1.5),L3+u3(1.5)+.95,'时间过半了……完了！'];DLG[9]=['xb',L3+u3(1.5)+1.0,L3+u3(2.0)-.08,'还没！才掉了 ¼！'];
const TOASTS=[[12.6,'谣言粉碎','最后一秒起跳：只抵掉 3 m/s'],[WHY+2.9,'完全失重','读数 0：人、杯子、电梯一起以 g 下落'],[DED+8.2,'时间过半 ≠ 路程过半','1.5 s 只掉了 ¼'],[CLR+.4,'超重看 a，不看 v','下降中刹车 → 读数 120 kg']];
/* ---------- the cab scene: state -> picture ---------- */
const CAM_LIVE=[0,1.05,300],CAM_ANA=[1.0,1.42,250];
function setCam(c,sh=[0,0]){camC(c[0],c[1],c[2],sh[0],sh[1])}
function camMix(a,b,k){return[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)]}
function leverPos(live){if(live){const R=roomGeom();return[lerp(R.near.r,R.back.r,.47),Y(1.0)]}return[X(1.06),Y(1.0)]}
const Xi=px=>(px-CAM.ox-CAM.sx)/CAM.S;
function drawCab(st,t){const live=st.mode==='live';setCam(st.cam,st.shake||[0,0]);for(const k in HD)delete HD[k];let geo=null;G.save();if(live&&st.tilt){G.translate(W/2,H/2);G.rotate(st.tilt);G.scale(1.06,1.06);G.translate(-W/2,-H/2)}
  if(live)geo=roomLive(t,st.room||{});else{Avoid(1,t);cabSection(1,{cut:st.cut,glowFloor:st.glowFloor||0})}
  const fig=(refl)=>{// 老李
    const lo=st.lao;if(lo){const P=laoli(lo.x,lo.y||0,lo.pose,t,{eyes:lo.eyes||'dot',mouth:mouthOf('lao',t,lo.mouth||null),look:lo.look||[0,0],rot:lo.rot||0,sweat:lo.sweat||0,front:refl?false:true,noBloom:refl,alpha:lo.a??1});if(!refl)rec('lao',P,lo.pose,false)}
    const xb=st.xb;if(xb){const P=xbaiDraw(xb.x,xb.y,xb.pose,t,{eyes:xb.eyes||'dot',mouth:mouthOf('xb',t,xb.mouth||null),look:xb.look||[0,0],rot:xb.rot||0,neg:!refl,front:refl?false:true,noBloom:refl,shadow:false,alpha:xb.a??1});if(!refl)rec('xb',P,xb.pose,false)}
    if(st.lin){const P=lin(st.lin.x,P_STILL,st.lin.a??1,{y:st.lin.y||0});if(!refl)rec('lin',P,P_STILL,false)}};
  if(live&&geo){const shut=1-clamp((st.room&&st.room.doorOpen||0)*3,0,1);inDoors(geo,()=>fig(true),.16*shut);if(st.vet)inDoors(geo,()=>vetDraw(.1,t,{a:1,look:[0,-.2],mugOn:true,glitch:1}),.75*st.vet*shut)}
  if(st.scale!=null)scaleProp(XB_X,0,st.scale,1);
  const lp=leverPos(live);if(st.lever)leverProp(lp[0],lp[1],st.lever.k,1,{jam:st.lever.jam||0,sc:live?.9:1});
  for(const c of[st.xb,st.lao,st.lin]){if(!c)continue;const gy=Y(0),h=Math.max(0,(c.y||0)-(c===st.xb||c===st.lin?SCALE_H:0));const a=.55*Math.exp(-h*3);const g=G.createRadialGradient(X(c.x),gy,0,X(c.x),gy,L(.4));g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');G.fillStyle=g;G.beginPath();G.ellipse(X(c.x),gy+2,L(.4),L(.07),0,0,7);G.fill()}
  fig(false);
  if(st.mug&&st.mug.a>0)mugAt(st.mug.x,st.mug.y,st.mug.rot||0,st.mug.a,st.mug.drops||0,t);
  if(st.sparks>0&&live){const g=geo.door;const r=rng(Math.floor(t*30));for(let i=0;i<26;i++){const x=g.dl+g.dw/2+(r()-.5)*24,y=g.dt+r()*(g.db-g.dt);G.fillStyle=`rgba(255,${180+r()*60},90,${st.sparks*r()})`;G.fillRect(x+(r()-.5)*80*st.sparks,y,3,10+r()*30)}glowPool(g.dl+g.dw/2,(g.dt+g.db)/2,420,'#FFB060',.25*st.sparks)}
  if(st.dust){const r=rng(808);for(let i=0;i<46;i++){const x=-1.25+r()*2.5,y=.2+r()*2.2,ph=r()*6;const px=X(x+.03*Math.sin(t*.7+ph)),py=Y(y+.03*Math.cos(t*.5+ph)),sz=1+r()*2.4;G.fillStyle=`rgba(235,240,245,${(.25+.45*r())*st.dust})`;G.beginPath();G.arc(px,py,sz,0,7);G.fill()}}
  G.restore();if(live&&st.room&&st.room.flash)G.fillStyle=`rgba(255,255,255,${st.room.flash})`,G.fillRect(0,0,W,H);
  return{geo,lp}}
/* ---------- the cold-open fall (loop 1) as a pure function of physics time τ ---------- */
const MUG0=[.74,1.3];
function stCold(tau,t){const fs=fallState(tau),hit=tau>=3,dt=Math.max(0,tau-.18);
  const lao={x:.36,y:.04+.11*dt,pose:tau<.3?P_HOLDMUG:flail(t*9),eyes:'wide',mouth:'o',look:[0,-.4],rot:-.05*dt,sweat:1};
  let xb={x:XB_X,y:SCALE_H,pose:P_STILL,eyes:'wide',look:[.8,-.5]};
  if(tau>.9&&tau<1.3){xb.pose=LOOKDN;xb.look=[0,1]}else if(tau>=1.3&&tau<2.85){xb.pose=kf(tau,[[1.3,LOOKDN],[1.32,P_COIL,.4]]);xb.look=[0,-.4];xb.eyes='squint'}
  else if(tau>=2.85){xb.pose=kf(tau,[[2.85,P_COIL],[2.85,P_JUMPUP,.08]]);xb.y=SCALE_H+3*(tau-2.85);xb.eyes='wide';xb.mouth='o'}
  const light=t>.6&&(Math.floor(t*17)%7===0||Math.floor(t*23)%11===0)?.35:1;
  return{mode:'live',cam:[0,1.05,lerp(300,330,clamp(tau/3,0,1))],shake:[Math.sin(t*61)*5,Math.cos(t*53)*4],
    room:{light,disp:String(floorOf(fs.h)),dispDir:-1},tilt:-.035,dust:1,xb,lao,mug:{x:MUG0[0],y:MUG0[1],rot:.25*dt,a:1,drops:1},scale:0,lever:{k:0}}}
/* ---------- helpers for UI ---------- */
function lives(t){return t<2.7?3:t<39.13?2:t<TAIL+2?1:0}
function speakUI(t){nameTags(t);bubbles(t)}
/* ---------- SEGMENTS ---------- */
const SEGS=[];const seg=(t0,t1,o)=>SEGS.push({t0,t1,...o});
/* 0 · cold open: the mug that doesn't fall (τ .30 → 3.0, real time) */
seg(0,2.7,{cctv:()=>1,scene(t){const tau=.3+t;const st=stCold(tau,t);drawCab(st,t);return{}},
  ui(t){Acctvhud(1,t);heroScale(0,1,{pulse:.5+.5*Math.sin(t*14)})}});
/* 1 · impact → signal lost */
seg(2.7,3.4,{badge:false,cctv:()=>0,scene(t){G.fillStyle='#000';G.fillRect(0,0,W,H);return{inv:t<2.7+2/30}},ui(t,u,fi){Alost(u,1,'员工 0417 · 死亡',fi)}});
/* 2 · rewind to the snap, LOAD 2/3 */
seg(3.4,4.2,{cctv:()=>1,scene(t,u){const tau=lerp(3.0,.3,eout(u/.75));drawCab(stCold(tau,t),t);return{}},
  ui(t,u,fi){Arewind(1-ease((u-.6)/.2),t,fi);Acctvhud(1,t);Aload(u-.12,2,3,1-ease((u-.62)/.18))}});
/* 3 · freeze: CCTV → analysis, the viewer's own question */
seg(4.2,6.2,{cctv:u=>1-ease(u/.45),scene(t,u){const k=ease(u/.45);const st=stCold(.3,4.2);st.cam=camMix(st.cam,CAM_ANA,ease((u-.1)/.7));st.shake=[0,0];
    if(k<1){drawCab(st,t)}Alayer(k,()=>{st.mode='ana';drawCab(st,t)});return{inv:u<1/30}},
  ui(t,u){Abrk(ease((u-.3)/.3),{left:'定格 · 慢放分析',right:'t = 0.30 s'});Ahead('最后一秒跳起来——为什么没用？',190,ease((u-.45)/.2),{sz:64,acc:'没用',k:(u-.45)/.5});
    heroScale(0,ease((u-.3)/.3),{x:1440,y:680,lab:'秤 · 读数'})}});
/* 4 · myth bust on the shaft map (u 0–6.4), then the ceiling bonk in the section view */
seg(6.2,15.0,{cctv:()=>0,scene(t,u){Avoid(1,t);
    if(u<6.6){const a=1-ease((u-6.3)/.3);const tau=clamp(u*.92,0,3),fs=fallState(tau);Alayer(a,()=>{
      shaftMap(380,150,930,1,{...fs,v:fs.v},{ghost:u>4.6?[{h:SHAFT_H*.81,lab:'≈ 12F',c:CHALK,a:ease((u-4.6)/.3)},{h:SHAFT_H,lab:'15F',a:.5}]:[]});
      if(tau>=3&&u<3.6){glowPool(380,930,300,'#FFFFFF',.4*(1-(u-3.26)/.35))}});return{inv:Math.abs(u-3.26)<1/30}}
    const v=u-6.6,st=stCold(.3,0);st.mode='ana';st.cam=camMix(CAM_ANA,[.6,1.3,270],ease(v/.4));st.shake=[0,0];st.lao.pose=flail(t*3);st.mug.drops=1;
    const jt=v-.5;if(jt>0){const y=SCALE_H+Math.min(3*jt,CAB_H-SCALE_H-1.9);st.xb.y=y;st.xb.pose=kf(jt,[[0,P_COIL],[0,P_JUMPUP,.1]]);st.xb.mouth='o';if(3*jt>=CAB_H-SCALE_H-1.9){st.xb.eyes='x';st.xb.rot=damp(jt-.2,.18,14,5);st.xb.pose=flail(t*6)}}else{st.xb.pose=P_COIL}
    Alayer(ease(v/.35),()=>{drawCab(st,t);if(jt>.2){const P=HD.xb;if(P)for(let i=0;i<5;i++){const a=t*4+i*1.256;txt('✦',P.x+Math.cos(a)*60,P.y-70+Math.sin(a)*14,{sz:30,c:CHALK,al:'center',a:clamp((jt-.2)/.2,0,1)})}}});return{inv:Math.abs(jt-.2)<1/30}},
  ui(t,u){Abrk(1,{left:'定格 · 慢放分析',right:u<3.3?`t = ${clamp(u*.92,0,3).toFixed(2)} s`:'t = 3.00 s'});
    if(u<6.6){const a=1-ease((u-6.2)/.3),x=1250;
      Aform(['v',' = ','√(2 × ',{s:'g',v:'10',k:(u-1.0)/.3},' × ',{s:'h',v:'45',k:(u-1.4)/.3},')',...(u>2.0?[' = ',{s:'?',v:'30 m/s',k:(u-2.0)/.3,c:A_G}]:[])],x,300,a,{sz:70});
      Acap('≈ 108 km/h · 相当于高速路上的车撞墙',x,372,ease((u-2.5)/.3)*a,{sz:32});
      if(u>3.6){const b=ease((u-3.6)/.3)*a;Aform([{s:'v',v:'30',k:9,c:A_G},' − ',{s:'v跳',v:'3',k:(u-3.9)/.3,c:CHALK},' = ',{s:'?',v:'27 m/s',k:(u-4.3)/.3}],x,540,b,{sz:70});
        Acap('最用力的起跳 ≈ 3 m/s',x,612,b,{sz:30,c:CHALK});
        if(u>4.6){const c=ease((u-4.6)/.3)*a;Aform(['h',' = ','v²','/2g',' = ',{s:'?',v:'36 m',k:(u-4.8)/.3}],x,780,c,{sz:64});Ahead('只是从 15 楼，换成 12 楼',900,c,{sz:52,acc:'12 楼',x})}}}
    else{const v=u-6.6;chalk('失重时起跳——只会飘向天花板',W/2+40,190,(v-.9)*18,54,'center',ease((v-.9)/.2))}
    toasts(t)}});
/* 5 · loop 2: 30 s earlier — boarding, the rules, the lying display, the ▒▒ floor, the snap */
function stL2(u,t){const st={mode:'live',cam:CAM_LIVE.slice(),room:{light:1,disp:'1',dispDir:0,doorOpen:0,corridor:null},scale:0,lever:{k:0},
    xb:{x:XB_X,y:SCALE_H,pose:P_STILL,look:[.3,0]},lao:{x:.6,y:0,pose:P_HOLDMUG,look:[-.4,0]},mug:null};
  // boarding: doors open on a lit lobby, 小白 steps on the scale
  st.room.doorOpen=u<1.4?1:u<2.4?1-ease((u-1.4)/1.0):0;st.room.corridor=(x,y,w,h)=>{G.fillStyle='#1A1D20';G.fillRect(x,y,w,h);glowPool(x+w/2,y+h*.3,w,'#E8EEF2',.25);G.fillStyle='rgba(232,238,242,.12)';G.fillRect(x,y+h*.78,w,h*.22)};
  if(u<.95){const k=ease(u/.95);st.xb.x=lerp(-1.0,XB_X,k);st.xb.y=u>.7?SCALE_H*ease((u-.7)/.2):0;st.xb.pose=walkPose(u*11);st.scale=0}else st.scale=60+(u<1.6?damp(u-.95,.6,16,6):0);
  // the camera tilts up while the rules are on screen
  const tilt=ease((u-2.6)/.5)*(1-ease((u-8.1)/.5));st.cam=[0,lerp(1.05,1.62,tilt),300];
  if(u>2.9&&u<8.4){st.xb.look=[0,-.6];st.lao.look=[-.2,-.6]}
  // the scale tells the truth: 72 (accelerating up from rest) → 60 (cruising) → 48 (slowing) → 60 (stopped)
  if(u>=8.3){const r=u<13.3?72:u<13.9?60:u<14.5?48:60;st.scale=r+damp(u-(u<13.3?8.3:u<13.9?13.3:u<14.5?13.9:14.5),2,16,6);st.room.dispDir=-1}
  if(u>=8.5&&u<9.6){st.xb.pose=LOOKDN;st.xb.look=[0,1];st.xb.eyes='squint'}
  if(u>=11.6&&u<13.3){st.xb.pose=POINT;st.xb.look=[1,-.2];st.xb.mouth='smirk'}
  if(u>=13.6&&u<14.5)st.room.dispGlitch=1,st.room.disp=Math.floor(t*14)%2?'▒▒':'1';
  if(u>=14.5){st.room.disp='15';st.room.dispDir=0}
  // ▒▒ floor: doors open on darkness, 林 at the end of the corridor
  if(u>=15.0&&u<16.9){st.room.doorOpen=u<15.6?ease((u-15.0)/.6):1-ease((u-16.5)/.35);st.room.corridor=(x,y,w,h,tt)=>{corridorDark(x,y,w,h,tt,false)};st.xb.look=[.2,-.5];st.lao.look=[-.3,-.5];st.lao.eyes='wide'}
  if(u>=15.0&&u<16.6){const cor=st.room.corridor;st.room.corridor=(x,y,w,h,tt)=>{cor(x,y,w,h,tt);const lx=x+w*.6,ly=y+h*.78,s=h*.00075;G.save();G.translate(lx,ly);G.scale(s,s);G.translate(-X(0),-Y(0));glowPool(X(0),Y(1),L(2.2),'#DCE8F0',.55);lin(0,P_STILL,1,{col:'rgba(225,235,242,.85)',lwM:.075,noBloom:true});lin(0,P_STILL,1,{col:'#050607',lwM:.05,noBloom:true});G.restore();HD.lin={x:lx,y:ly-h*.3,r:12}}}
  if(u>=4.8&&u<6.4){const k=Math.sin(Math.PI*clamp((u-4.8)/1.6,0,1));st.vet=Math.floor(t*24)%5?k:0}
  if(u>=17.1){const tau=.3+(u-17.1)*.6;Object.assign(st,stCold(Math.min(tau,.42),t));st.cam=CAM_LIVE.slice();st.room.disp='15';st.room.flash=u<17.2?.6:0}
  return st}
seg(L2,WHY,{cctv:()=>1,scene(t,u){const st=stL2(u,t);const r=drawCab(st,t);
    if(u>=4.8&&u<7.4)HD.vet={x:roomGeom().vp[0]+40,y:r.geo.door.dt+30,r:20};
    return{inv:Math.abs(u-17.1)<1/30}},
  ui(t,u,fi){if(u<.4)Arewind(1-u/.4,t,fi);Acctvhud(1,t,{tc:3*3600+13*60+37});Alives(2,3,1);
    if(u>.15&&u<1.8)Achips([['◀◀  30 秒前',1]],W/2,150,ease((u-.15)/.2)*(1-ease((u-1.5)/.3)),{sz:32});
    const st=stL2(u,t);heroScale(st.scale,u<17.1?1:1,{pulse:u>=8.3&&u<9.0?1-ease((u-8.3)/.6):u>=17.1?.5+.5*Math.sin(t*14):0});
    // SYSTEM rules on a red panel
    const pk=clamp((u-2.9)/.5,0,1)*(1-ease((u-8.2)/.3));if(pk>0){const p=sysPanel(W/2,62,1240,318,pk,{head:'SYSTEM · 电梯区 · 员工守则',right:'员工 0417'});
      sysRows(p,[{t0:3.15,s:'一、本电梯没有窗。楼层显示，不一定是真的。',sz:42,keep:true},{t0:3.95,s:'二、请站在秤上。秤上的数字，不会说谎。',sz:42,keep:true},{t0:4.75,s:'三、若读数归零——落地前最后一秒，起跳。',sz:42,keep:true,c:'#E9DDBF',dx:Math.sin(t*31)*1.5}],u);
      if(p&&p.ready&&u>5.4){G.save();G.globalAlpha=.35*clamp((u-5.4)/.4,0,1);G.strokeStyle='#8A6A44';G.lineWidth=7;G.beginPath();G.arc(p.x+p.w-150,p.y+250,44,.3,5.9);G.stroke();G.restore()}}
    // deduction freeze: 72 kg from rest → accelerating UP
    if(u>=9.4&&u<11.7){const k=ease((u-9.4)/.25)*(1-ease((u-11.45)/.25));G.save();G.globalCompositeOperation='saturation';G.globalAlpha=.8*k;G.fillStyle='hsl(0,0%,50%)';G.fillRect(0,0,W,H);G.restore();G.fillStyle=`rgba(3,5,8,${.62*k})`;G.fillRect(0,0,W,H);
      Abrk(k,{left:'推理模式 · 时间冻结',col:'rgba(242,196,107,.8)'});Aform(['读数',' = ','m','(','g',' + ',{s:'a',v:'a',k:9,c:CHALK},')',' / g'],W/2,330,k,{sz:76});
      Aform([{s:'72',v:'72',k:9,c:CHALK},' = ','60(10',' + ',{s:'a',v:'2',k:(u-9.9)/.3,c:CHALK},')/10'],W/2,450,k*ease((u-9.6)/.3),{sz:56});
      Achips([['显示：往下',2],['从静止出发，a 向上 → 往上走',u>10.4?1:0]],W/2,580,k*ease((u-10.2)/.3),{sz:32});if(u>10.8)chalk('我们在往上走。',W/2,760,(u-10.8)*18,76,'center',k)}
    if(u>=14.6&&u<15.5)stamp('✓ 预测成立 · 15 楼',ease((u-14.6)/.3)*(1-ease((u-15.25)/.25)),205);
    if(u>=17.1)Abrk(0);speakUI(t)}});
/* 6 · why the scale reads 0: all three fall together (analysis) */
seg(WHY,L2F,{cctv:()=>0,scene(t,u){const st=stCold(.42,t);st.mode='ana';st.cam=CAM_ANA;st.shake=[0,0];st.room.flash=0;st.lao.pose=flail(t*2);drawCab(st,t);
    const P=HD.xb;if(P){const fx=X(XB_X),cy=Y(1.05);const nk=1-ease((u-.9)/.8);Aarrow(fx-60,cy,fx-60,cy+L(.95),A_G,'G',ease((u-.3)/.3),{side:-1});Aarrow(fx+60,Y(SCALE_H),fx+60,Y(SCALE_H)-L(.95)*nk,A_N,nk>.1?'N':'',ease((u-.4)/.3),{side:1})}
    if(u>2.0){const a=ease((u-2.0)/.3);const mx=X(MUG0[0]),my=Y(MUG0[1]);Aarrow(mx,my+18,mx,my+18+L(.6),A_G,'g',a,{lsz:34});Aarrow(X(.95),Y(.3),X(.95),Y(.3)+L(.6),A_G,'g',a,{lsz:34})}
    return{inv:u<1/30}},
  ui(t,u){Abrk(1,{left:'定格 · 慢放分析',right:'第 2 次 · t = 0.42 s'});const x=1490;
    Aform(['N',' = ','m','(','g',' + ','a',')'],x,300,ease((u-.5)/.3),{sz:72});Achips([['自由落体  a = −g',u>.9?4:0]],x,390,ease((u-.8)/.3),{sz:30});Aform(['= 60 × (10 ',{s:'a',v:'− 10',k:(u-1.2)/.3,c:A_G},') = ',{s:'?',v:'0',k:(u-1.6)/.3,c:A_G}],x,480,ease((u-1.1)/.3),{sz:60});
    Achips([['人  a = g',u>2.2?1:0],['杯子  a = g',u>2.4?1:0],['电梯  a = g',u>2.6?1:0]],x,620,ease((u-2.1)/.3),{sz:30,gap:10});
    chalk('杯子没飘——它只是和你一起掉',W/2,170,(u-2.6)*20,52,'center',ease((u-2.6)/.2));heroScale(0,1,{x:1290,y:900,big:80});toasts(t)}});
/* 7 · loop 2 continues: 老李 waits for "the last second" → too late → death 2 */
function stL2F(u,t){const tau=.42+u;const fs=fallState(tau,2.5);const st=stCold(Math.min(tau,2.5),t);st.cam=CAM_LIVE.slice();st.room.disp=String(floorOf(fs.h));st.room.flash=0;
  st.xb.pose=u<.9?POINT:P_STILL;st.xb.look=[1,0];st.xb.eyes='wide';st.xb.y=SCALE_H;st.mouth=null;
  const lp=leverPos(true);st.lao.x=Xi(lp[0])-.56;st.lao.y=0;st.lao.pose=P_GRABLO;st.lao.rot=0;st.lao.look=[1,0];st.lao.eyes='squint';st.lever={k:0};
  if(tau>=2.5){const k=ease((tau-2.5)/.08);st.lever.k=k;st.lao.pose=P_KNEELGRAB;st.scale=120;st.sparks=1;st.xb.pose=P_SQUAT;st.mug.y=Math.max(.05,MUG0[1]-10*(tau-2.5)**2);st.room.light=Math.floor(t*30)%3?1:.4;st.shake=[Math.sin(t*90)*12,Math.cos(t*77)*9]}
  return{st,fs,tau}}
seg(L2F,DED,{cctv:u=>u<2.71?1:0,scene(t,u){if(u>=2.71){G.fillStyle='#000';G.fillRect(0,0,W,H);return{inv:u<2.71+2/30}}const{st,tau}=stL2F(u,t);drawCab(st,t);return{inv:Math.abs(tau-2.5)<1/30}},
  ui(t,u,fi){if(u>=2.71){Alost(u-2.71,1,'员工 0417 · 死亡',fi);Aload(u-3.45,3,3,1,{sub:'最后一次'});return}
    const{st,fs,tau}=stL2F(u,t);Acctvhud(1,t,{tc:3*3600+14*60+4});Alives(2,3,1);heroScale(st.scale,1,{pulse:tau>=2.5?1-ease((tau-2.5)/.4):.5+.5*Math.sin(t*14)});
    Aclock(W/2+60,968,tau,1,{span:3.2,big:72});
    if(u>1.0){const a=ease((u-1.0)/.3),py=shaftMap(1600,250,880,a,{...fs},{fall:Math.min(SHAFT_H-fs.h,31.25),brake:tau>=2.5?31.25:null,over:tau>=2.5?17.5:null,wide:96,label:false,vlab:false})}speakUI(t)}});
/* 8 · deduction for the last life (analysis): brake symmetry → the bet → s–t graph → prediction */
seg(DED,L3,{cctv:()=>0,scene(t,u){Avoid(1,t);
    if(u<5.4){const tp=u<.9?.8:u<3.9?lerp(.8,2.5,ease((u-.9)/3.0)):lerp(2.5,Math.sqrt(4.5),ease((u-3.9)/.8));const s=5*tp*tp,over=Math.max(0,2*s-SHAFT_H);const a=1-ease((u-5.1)/.3);
      shaftMap(470,170,930,a,{h:SHAFT_H-s,v:10*tp,cut:true},{fall:s,brake:Math.min(s,SHAFT_H-s),over:over>0?over:null,vlab:false});
      if(u>4.6){const k=ease((u-4.6)/.3)*a;G.save();G.globalAlpha=k;G.setLineDash([12,10]);G.strokeStyle=CHALK;G.lineWidth=3;const y=lerp(930,170,.5);G.beginPath();G.moveTo(300,y);G.lineTo(700,y);G.stroke();G.restore();txt('22.5 m · 一半高度',720,y+12,{f:SANS,w:700,sz:32,c:CHALK,a:k})}return{}}
    if(u>=8.6&&u<12.6){return{}}
    if(u>=12.6){const v=u-12.6;const st=stCold(.3,t);st.mode='ana';st.cam=CAM_ANA;st.shake=[0,0];st.lao.pose=P_GRABLO;st.lao.y=0;const lp=leverPos(false);st.lao.x=Xi(lp[0])-.56;st.lao.look=[1,0];st.lao.eyes='dot';st.lever={k:0};st.xb.look=[1,-.2];st.xb.eyes='dot';st.room.flash=0;
      Alayer(ease(v/.3),()=>{drawCab(st,t);const cx=X(-1.55),a=ease((v-.3)/.3);Aarrow(cx,Y(2.0),cx,Y(2.0)+L(1.0),A_W,'v ↓',a,{side:-1,math:false,lsz:34});Aarrow(cx-90,Y(.4),cx-90,Y(.4)-L(1.0),CHALK,'a ↑',ease((v-.6)/.3),{side:-1,math:false,lsz:34})})}
    return{}},
  ui(t,u){Abrk(1,{left:'推理模式 · 时间冻结 · 最后一条命',right:'第 3 次',col:'rgba(242,196,107,.8)'});Alives(1,3,1);
    if(u<5.4){const a=1-ease((u-5.1)/.3),x=1280;const tp=u<.9?.8:u<3.9?lerp(.8,2.5,ease((u-.9)/3.0)):lerp(2.5,Math.sqrt(4.5),ease((u-3.9)/.8));
      Achips([['刹车 a = g ↑',1]],x,180,a*ease((u-.1)/.3),{sz:32});
      Aform(['v²',' = ','2',{s:'g',v:'g',k:9,c:A_G},{s:'s',v:'s',k:9,c:A_G}],x,320,a*ease((u-.4)/.3),{sz:68});Acap('掉下去',x+260,320,a*ease((u-.4)/.3),{c:A_G,sz:30,al:'left'});
      Aform(['v²',' = ','2',{s:'a',v:'g',k:(u-1.4)/.3,c:CHALK},{s:'d',v:'d',k:9,c:CHALK}],x,440,a*ease((u-1.2)/.3),{sz:68});Acap('刹住它',x+260,440,a*ease((u-1.2)/.3),{c:CHALK,sz:30,al:'left'});
      if(u>2.0)chalk('刹车距离 = 下落距离',x,580,(u-2.0)*18,56,'center',a);
      Achips([[`拉闸时刻  ${tp.toFixed(2)} s`,tp>2.13?2:tp>2.1?3:1]],x,700,a*ease((u-.9)/.3),{sz:34});
      if(u>4.2){Aform(['2s',' ≤ ','45 m','  →  ','s',' ≤ ',{s:'?',v:'22.5 m',k:(u-4.4)/.3,c:CHALK}],x,840,a*ease((u-4.2)/.3),{sz:60})}}
    // the bet (5.4–8.6)
    Abet(t,DED+5.4,DED+7.2,DED+8.55,'掉到一半高度（22.5 m），要几秒？','1.5 秒（时间的一半）','2.1 秒','B',1,{y:380});
    if(u>=5.4&&u<8.6&&u<7.2)Acap('评论区押一个 · 3 秒后揭晓',W/2,700,ease((u-5.6)/.3),{sz:32,c:'rgba(242,239,233,.7)'});
    // the s–t graph (8.6–12.6)
    if(u>=8.6&&u<12.6){const a=ease((u-8.6)/.3)*(1-ease((u-12.3)/.3));Agraph(380,300,820,600,a,{marks:[{t:1.5,k:(u-9.3)/.3,c:A_G,lab:'1.5 s → 11.25 m · 才 ¼',sl:'11.25'},{t:Math.sqrt(4.5),k:(u-10.4)/.3,c:CHALK,lab:'2.12 s → 22.5 m · 一半',sl:'22.5'}]});
      Aform(['s',' = ','½','g','t²'],1540,330,a,{sz:80});Acap('g = 10 m/s²',1540,390,a,{sz:30});Aform(['t',' = ','√(2s/g)',' = ','√4.5'],1540,480,a*ease((u-10.6)/.3),{sz:50});Aform([' ≈ ',{s:'?',v:'2.12 s',k:(u-11.0)/.3,c:CHALK}],1540,560,a*ease((u-10.8)/.3),{sz:56});
      if(u>11.3)Ahead('截止：2.12 秒',900,a*ease((u-11.3)/.3),{sz:64,col:CHALK,x:1540})}
    // the prediction (12.6–15.1)
    if(u>=12.6){const v=u-12.6,x=1490;Achips([['拉闸后  a = 10 ↑',1]],x,200,ease((v-.1)/.3),{sz:30});Aform(['N',' = ','m','(','g',' + ','a',')'],x,330,ease((v-.3)/.3),{sz:72});
      Aform(['= 60 × (10 + ',{s:'a',v:'10',k:(v-.6)/.3,c:CHALK},') / 10'],x,440,ease((v-.5)/.3),{sz:56});Aform(['读数',' = ',{s:'?',v:'120 kg',k:(v-1.0)/.3,c:CHALK}],x,570,ease((v-.8)/.3),{sz:72});
      Acap('预测：一边往下掉，一边超重',x,650,ease((v-1.3)/.3),{c:CHALK,sz:34})}
    toasts(t);speakUI(t)}});
/* 9 · the last try: jammed lever, slow motion, pull at 2.00 s, 120 kg, stop 5 m above the pit */
function stL3(u,t){const tau=tau3(u),PULL=2.0;const fs=fallState(tau,PULL);const st=stCold(Math.min(tau,.42),t);st.cam=CAM_LIVE.slice();st.room.disp=String(floorOf(fs.h));st.room.dispDir=fs.v>.1?-1:0;st.room.flash=0;
  st.xb.pose=P_STILL;st.xb.look=[1,-.1];st.xb.eyes='wide';st.xb.y=SCALE_H;
  const lp=leverPos(true);st.lao.x=Xi(lp[0])-.56;st.lao.y=.02;st.lao.rot=0;st.lao.look=[1,0];st.lao.eyes='wide';st.lao.mouth='o';
  const jam=tau<1.97;st.lao.pose=tau<.42?P_GRABLO:jam?lerpPose(P_GRABLO,P_YANKLO,.5+.5*Math.sin(t*(tau>1?7:10))):GRAB;st.lever={k:jam?.04+.03*Math.sin(t*40):ease((tau-1.97)/.05),jam:jam?1:clamp(1-(tau-1.97)/.06,0,1)};
  st.mug={x:MUG0[0]-.1,y:MUG0[1],rot:.2*(tau-.3),a:1,drops:1};
  if(u>=1.0&&u<4.0){st.xb.look=[1,0]}
  if(tau>=PULL&&!fs.stop){st.scale=120;st.sparks=1;st.xb.pose=P_SQUAT;st.lao.pose=P_KNEELGRAB;st.lao.y=0;st.mug.y=Math.max(.06,MUG0[1]-10*(tau-PULL)**2);st.mug.rot=tau-PULL>.5?1.4:st.mug.rot;st.room.light=Math.floor(t*30)%3?1:.45;st.shake=[Math.sin(t*90)*14,Math.cos(t*77)*10]}
  if(fs.stop){const s=tau-4.0;st.scale=60+damp(s,6,14,4);st.xb.pose=s<1.2?P_SQUAT:P_STILL;st.xb.eyes=s<1.5?'wide':'closed';st.lao.pose=s<.6?P_KNEELGRAB:SIGH;st.lao.x-=.1;st.mug.y=.06;st.mug.rot=1.4;st.sparks=0;st.lever={k:1};st.shake=[Math.sin(t*50)*4*Math.exp(-s*4),0];st.room.light=1}
  return{st,fs,tau}}
seg(L3,CLR,{cctv:()=>1,scene(t,u){const{st,tau}=stL3(u,t);const r=drawCab(st,t);return{inv:Math.abs(tau-2.0)<1/30*.3}},
  ui(t,u){const{st,fs,tau}=stL3(u,t);Acctvhud(1,t,{tc:3*3600+14*60+4});Alives(1,3,1);heroScale(st.scale,1,{pulse:tau>=2&&tau<2.4?1-ease((tau-2)/.4):tau<2?.5+.5*Math.sin(t*14):0});
    const slow=u>.25&&u<5.25;if(slow)Achips([['慢放 ×0.3',1]],210,182,1,{sz:28});
    if(!fs.stop||tau<4.3)Aclock(W/2+60,968,Math.min(tau,4.0),1-ease((tau-4.2)/.3),{span:3.2,dead:Math.sqrt(4.5),col:tau>=2?CHALK:A_W,big:72});
    // the jam: a lens on the lever shows the wedged 0416 badge (series clue)
    if(u>1.9&&u<3.6){const k=ease((u-1.9)/.3)*(1-ease((u-3.3)/.3)),lp=leverPos(true),cx=lp[0]+260,cy=lp[1]+120;G.save();G.globalAlpha=k;G.strokeStyle=CHALK;G.lineWidth=2;G.beginPath();G.moveTo(lp[0]+20,lp[1]);G.lineTo(cx-110,cy);G.stroke();G.fillStyle='rgba(6,8,10,.92)';G.beginPath();G.arc(cx,cy,110,0,7);G.fill();G.stroke();G.beginPath();G.arc(cx,cy,110,0,7);G.clip();leverProp(cx-10,cy+20,0,1,{jam:1,sc:2.2});G.restore();txt('卡住闸的：0416 工牌',cx,cy+156,{f:SANS,w:700,sz:30,c:CHALK,al:'center',a:k})}
    if(tau>=2.0){Achecks([['读数 120 kg · 下降却超重',L3+u3(2.05)+.2],['刹车距离 20 m',L3+u3(2.05)+1.0],['离底 5 m · 活下来了',L3+u3(4.05)]],90,330,t,1-ease((u-8.4)/.3),{sz:38})}
    if(tau>=2.0&&u<8.6){const a=ease((tau-2.0)/.2)*(1-ease((u-8.3)/.3));shaftMap(1620,330,860,a,{...fs},{fall:20,brake:Math.min(20,20-fs.h+25),wide:80,label:false,vlab:false})}
    speakUI(t)}});
/* 10 · STAGE CLEAR */
seg(CLR,TW,{cctv:()=>1,scene(t,u){const{st}=stL3(9+u,t);st.xb.pose=P_STILL;st.xb.eyes='dot';st.xb.mouth='grin';st.lao.pose=P_RELIEF;st.lao.eyes='closed';drawCab(st,t);return{}},
  ui(t,u){Acctvhud(1,t);const k=eout(clamp(u/.25,0,1))*(1-ease((u-1.35)/.25));G.save();G.globalAlpha=k;G.fillStyle='rgba(3,5,8,.75)';G.fillRect(0,H/2-130,W,260);G.restore();
    const sc=lerp(1.4,1,backOut(clamp(u/.3,0,1)));G.save();G.translate(W/2,H/2+20);G.scale(sc,sc);txt('STAGE CLEAR',0,0,{f:MONO,w:700,sz:120,c:C.green,al:'center',ls:16,a:k});G.restore();txt('电梯区 · 第 3 次回档通关',W/2,H/2+92,{f:SANS,w:700,sz:34,c:A_W,al:'center',ls:6,a:k});toasts(t)}});
/* 11 · the twist: between floors, the lights die, 林 is on the scale — and it still reads 0.0 */
function stTw(u,t){const st={mode:'live',cam:CAM_LIVE.slice(),room:{light:1,disp:'▒▒',dispDir:0,doorOpen:0,between:true},scale:60,lever:{k:1},xb:{x:XB_X,y:SCALE_H,pose:P_STILL,look:[.2,-.3]},lao:{x:.5,y:0,pose:SIGH,eyes:'closed',look:[0,0]},mug:{x:.95,y:.06,rot:1.4,a:1}};
  st.room.doorOpen=u<.5?0:ease((u-.5)/.9);if(u<.5)st.room.light=Math.floor(t*20)%2?.15:.6;
  if(u>=.6){const k=ease((u-.6)/.5);st.xb.x=lerp(XB_X,-.98,k);st.xb.y=u<.75?SCALE_H:0;st.xb.pose=P_BACKOFF;st.scale=u<.8?60*(1-ease((u-.6)/.2)):0;st.lao.eyes='wide';st.lao.pose=P_STILL;st.lao.look=[1,-.3]}
  if(u>=1.5&&u<1.9)st.room.light=.04;
  if(u>=1.9){st.lin={x:XB_X,y:SCALE_H,a:1};st.scale=0;st.xb.eyes='wide';st.xb.look=[.6,.6];st.lao.look=[-1,0];st.lao.mouth='o'}
  return st}
seg(TW,CDX,{cctv:u=>u<2.9?1:u<5.0?1-ease((u-2.9)/.3):1,scene(t,u){const st=stTw(u,t);if(u>=2.9&&u<5.0){const k=ease((u-2.9)/.3);st.mode='ana';st.cam=camMix(CAM_LIVE,CAM_ANA,k);st.lever=null;st.mug.a=0}drawCab(st,t);return{inv:Math.abs(u-1.9)<1/30}},
  ui(t,u){const st=stTw(u,t);if(u<2.9||u>=5.0)Acctvhud(1,t);heroScale(st.scale,1,{pulse:u>=1.95&&u<2.9?.5+.5*Math.sin(t*12):0,x:u>=2.9&&u<5.0?1290:96,y:u>=2.9&&u<5.0?930:H-150});
    if(u>=2.9&&u<5.0){const k=ease((u-2.9)/.3)*(1-ease((u-4.75)/.25)),x=1490;Abrk(k,{left:'定格 · 慢放分析',right:'电梯静止'});Achips([['电梯静止  a = 0',1]],x,200,k,{sz:32});
      Aform(['N',' = ','m','(','g',' + ',{s:'a',v:'0',k:9,c:CHALK},')',' = ',{s:'?',v:'0',k:(u-3.3)/.3,c:A_G}],x,340,k,{sz:68});Aform(['→ ','m',' = ',{s:'?',v:'0 ?',k:(u-3.8)/.3,c:A_G}],x,470,k*ease((u-3.6)/.3),{sz:72});
      if(u>4.1)chalk('林……没有重量。',1490,660,(u-4.1)*16,64,'center',k)}
    if(u>=5.0){const p=sysPanel(W/2,120,900,180,clamp((u-5.0)/.4,0,1),{head:'SYSTEM',right:'员工 0417'});sysRows(p,[{t0:5.3,s:'秤上的数字，不会说谎。',sz:52}],u)}
    speakUI(t)}});
/* 12 · the save card */
seg(CDX,TAIL,{badge:false,cctv:()=>0,scene(t){Avoid(1,t);return{}},ui(t,u){Acodex(u,1-ease((u-4.15)/.25),{title:'守则图鉴',right:'电梯区员工守则 · EP.03 失重',
  entries:[{n:'规则 ① · 超重与失重',title:'秤读的是 N',f:'N = m(g + a)',lines:['a 向上 → 读数变大','a 向下 → 读数变小','a = g 向下 → 读数 0','只看 a，不看 v']},
    {n:'规则 ② · 自由落体',title:'45 米只要 3 秒',f:'s = ½gt²',c:A_N,lines:['落地 v = √(2gh) = 30 m/s','1.5 s 只掉 ¼ 高度','掉一半要 2.12 s','起跳只抵 3 m/s']},
    {n:'规则 ③ · 刹车',title:'刹车 = 倒放的坠落',f:'v² = 2ad',c:C.green,lines:['a = g 时 d = s','最晚在一半高度拉闸','刹车读数 120 kg','下降减速 = 超重']}],
  foot:'取 g = 10 m/s²，m = 60 kg，h = 45 m（15 层 × 3 m）。现实中电梯有多根钢索、限速器、安全钳和缓冲器。'})}});
/* 13 · tail: it starts again. LOAD 4/3 */
seg(TAIL,END,{cctv:u=>u<2.0?1:0,scene(t,u){if(u>=2.6){G.fillStyle='#000';G.fillRect(0,0,W,H);return{}}const st={mode:'live',cam:[0,1.05,lerp(300,340,ease(u/2.4))],room:{light:1,disp:'▒▒',dispDir:-1},scale:0,lever:{k:0},
    xb:{x:XB_X,y:SCALE_H,pose:P_STILL,look:[0,.8],eyes:'wide'},lao:{x:.6,y:0,pose:P_HOLDMUG,eyes:'wide',look:[-.3,.2]},mug:null};
    const r=u<.4?60:u<.9?60-12*ease((u-.4)/.2):u<1.3?48-26*ease((u-.9)/.2):u<1.7?22-22*ease((u-1.3)/.2):0;st.scale=r;
    if(u>=1.7){Object.assign(st,{...stCold(.3+(u-1.7),t),cam:st.cam});st.xb.eyes='wide'}
    drawCab(st,t);return{inv:Math.abs(u-1.7)<1/30}},
  ui(t,u,fi){if(u>=2.0){Aload(u-2.0,4,3,1-ease((u-2.55)/.1),{sub:'▒▒'});return}Acctvhud(1,t,{tc:3*3600+21*60});const r=u<.4?60:u<.9?60-12*ease((u-.4)/.2):u<1.3?48-26*ease((u-.9)/.2):u<1.7?22-22*ease((u-1.3)/.2):0;heroScale(r,1,{pulse:u>1.7?.5+.5*Math.sin(t*14):0})}});
/* ---------- draw loop: 6-sample motion blur, CCTV post on the accumulated frame, crisp UI once ---------- */
function segAt(c){for(const s of SEGS)if(c>=s.t0&&c<s.t1)return s;return SEGS[SEGS.length-1]}
const SHUT_E3=.4,ACC_E3=document.createElement('canvas');ACC_E3.width=W;ACC_E3.height=H;const AG_E3=ACC_E3.getContext('2d');
window.draw=(fi)=>{const t0=fi/30;CT=t0;POST=[];const S=segAt(CT),N=6;let res={};
  for(let k=0;k<N;k++){const t=clamp(t0+(k/(N-1)-.5)*(SHUT_E3/30),S.t0,S.t1-1e-4);G=M;M.setTransform(1,0,0,1,0,0);M.globalAlpha=1;M.globalCompositeOperation='source-over';M.filter='none';
    SUB_MID=k===Math.floor(N/2);const r=S.scene(t,t-S.t0)||{};if(SUB_MID)res=r;AG_E3.globalAlpha=1/(k+1);AG_E3.drawImage(cv,0,0)}
  M.setTransform(1,0,0,1,0,0);M.globalAlpha=1;M.drawImage(ACC_E3,0,0);G=M;SUB_MID=true;
  const ck=S.cctv?S.cctv(t0-S.t0):0;if(ck>0)Acctv(ck,t0,fi);
  for(const[q,x,y,o]of POST)txt(q,x,y,o);
  if(t0>=4.2&&S.badge!==false){const a=ease((t0-4.2)/.4)*.7;txt('《电梯区员工守则》',78,136,{f:SERIF,w:900,sz:24,c:A_W,ls:2,a});txt('EP.03 · 失重',78,166,{f:MONO,w:700,sz:18,c:'rgba(242,239,233,.7)',ls:3,a})}
  if(S.ui)S.ui(t0,t0-S.t0,fi);
  finish(fi);if(res.inv){M.save();M.globalCompositeOperation='difference';M.fillStyle='#fff';M.fillRect(0,0,W,H);M.restore()}return true};
