/* EP02 · opening → title → stinger: timeline, shots, physics, cold open, flash-forward, collision freeze, film-time map (f2o/renderE5) and the draw loop. */
/* ===================== EP02 sample v2 — clarity rebuild ===================== */


/* ---- poses ---- */













/* ---- dialogue: [who, t0, t1, text] ---- */
const DLG=[ ['xb',5.75,6.9,'又改？！'],['xb',12.3,13.6,'老李！快划回来！'],['lao',13.75,15.0,'我一直在划啊！！'],
 ['lao',17.3,18.6,'听见没！划就能回去！'],['xb',18.8,19.8,'……不对。'],['xb',24.4,25.8,'划水没用——得从外面撞他。'],
 ['xb',26.4,27.6,'阿飞，全力撞我！'],['af',27.7,29.0,'撞完我也得冲上冰面！'],['xb',29.1,30.3,'不会。停下的是你。'],['lao',31.2,31.85,'冰……要裂了！'],
 ['af',35.1,35.95,'……真对调了？！'],['lao',36.4,37.4,'小白！！'],['lao',40.1,41.0,'……好险。'],
 ['xb',41.1,42.5,'这包，谁扔给你的？'],['lao',42.6,44.0,'灯一黑……它就飞过来了。']];
const TAGS=[['xb',4.3,'小白','新员工 0417 · 上一关：磁场区 ✓',1],['vet',15.25,'老员工','只在半夜出现',-1],['af',25.95,'阿飞','冰面区老员工',1],['lin',44.5,'？？？','',-1]];






/* ---- ice cracks + the break ---- */
const CRK=(()=>{const r=rng(91),out=[];for(let i=0;i<12;i++){const s=i%2?1:-1,a=.05+r()*.55,pts=[[0,0]];let x=0,y=0;const n=6;for(let j=0;j<n;j++){x+=s*(.18+r()*.2);y+=(.04+r()*.12)*(.4+a);pts.push([x+(r()-.5)*.05,y])}out.push({pts,d:i*.06,sub:Math.floor(1+r()*3)})}return out})();
function cracks(x,k,flash=0){if(k<=0)return;const cx=X(x),top=Y(0);glowPool(cx,top+L(.25),L(1.6)*k,'#9FD3F2',.16*k+.25*flash);G.save();G.lineCap='round';G.lineJoin='round';
  for(const c of CRK){const kk=clamp((k-c.d)*1.6,0,1);if(kk<=0)continue;const m=c.pts.length-1,u=kk*m;G.strokeStyle=`rgba(215,240,255,${.55+.4*flash})`;G.lineWidth=Math.max(1.3,L(.014));G.beginPath();G.moveTo(cx,top+2);
    for(let j=1;j<=m;j++){const f=clamp(u-(j-1),0,1);if(f<=0)break;const p0=c.pts[j-1],p1=c.pts[j];G.lineTo(cx+L(lerp(p0[0],p1[0],f)*.9),top+2+L(lerp(p0[1],p1[1],f)*.6))}G.stroke()}G.restore()}
function hole(x,k,t){if(k<=0)return;const cx=X(x),top=Y(0),w=L(.85)*eout(clamp(k/.25,0,1));const r=rng(7);G.save();G.fillStyle='#010203';G.beginPath();G.moveTo(cx-w/2,top);
  for(let i=0;i<=10;i++){const u=i/10;G.lineTo(cx-w/2+u*w+(r()-.5)*L(.06),top+L(.06)+Math.sin(u*Math.PI)*L(.42)+(r()-.5)*L(.05))}G.lineTo(cx+w/2,top);G.closePath();G.fill();G.strokeStyle='rgba(215,240,255,.8)';G.lineWidth=2;G.stroke();
  const r2=rng(13);for(let i=0;i<14;i++){const s=k*2.2,vx=(r2()-.5)*3.2,vy=1.4+r2()*2.6,px=x+vx*s*.5,py=Math.max(-.2,vy*s-4.9*s*s);if(s>1.2)break;G.fillStyle=`rgba(215,240,255,${.85*(1-s/1.2)})`;const sz=L(.03+r2()*.05);G.save();G.translate(X(px),Y(py));G.rotate(s*8+i);G.fillRect(-sz/2,-sz/2,sz,sz*.6);G.restore()}G.restore()}
/* ---- atmosphere: flicker, gloom, fog, breath ---- */
let FLMODE='old';
const FLOLD=[[10.6,10.85],[15.0,15.35],[16.9,17.15],[31.15,31.32],[39.6,39.85],[44.55,44.78],[45.1,45.32]],FLHOOK=[[1.85,1.95],[2.05,2.3],[2.38,2.5]];
let FLREST=[];function darkAt(t){const L_=FLMODE==='hook'?FLHOOK:FLMODE==='rest'?FLREST:FLOLD;if(FLMODE==='rest'){for(const[a,b]of L_)if(t>=a&&t<b)return Math.floor(t*30)%3!==0?1:0;return 0}for(const[a,b]of L_)if(t>=a&&t<b){if(FLMODE==='hook')return 1;return Math.floor(t*30)%3!==0?1:0}return 0}
function LAMPF(lx,t){if(darkAt(t))return .04;const n=Math.sin(lx*12.9898+Math.floor(t*24)*78.233)*43758.5453;const f=n-Math.floor(n);return f>.975?.45:1}



/* ---- game layer: quest tracker, ice meter, achievements, the bet card ---- */

function integ(t){if(t>=39.6)return 0;let v=.34-.006*(t-3.8)-.08*ease((t-31.2)/.3);if(t>37.5)v=Math.min(v,.058*(1-(t-37.5)/2.1));return Math.max(0,v)}

const TOASTS=[[24.2,'识破假规则','内力不改变总动量'],[34.4,'速度对调','等质量 · 弹性碰撞'],[40.45,'动量守恒','撞前总动量 = 撞后总动量']];

function choiceCard(t){const a=ease((t-28.4)/.25)*(1-ease((t-30.25)/.25));if(a<=0)return;const cx=W/2,y=60,w=1000,h=200,lock=t>=29.15,lk=clamp((t-29.15)/.25,0,1);
  G.save();G.globalAlpha=a;G.fillStyle='rgba(6,9,12,.93)';rr(cx-w/2,y,w,h,14);G.fill();G.strokeStyle='rgba(242,239,233,.3)';G.lineWidth=1.5;rr(cx-w/2,y,w,h,14);G.stroke();
  if(!lock){const k=clamp((t-28.5)/.65,0,1);G.fillStyle=C.red;G.fillRect(cx-w/2+14,y+h-10,(w-28)*(1-k),4)}G.restore();
  txt('撞完会怎样？你押哪个？',cx,y+48,{f:SERIF,w:900,sz:40,c:'#F6F3EC',al:'center',a});
  [['A','阿飞也冲上冰面',-1],['B','阿飞原地停下',1]].forEach(([L_,s_,sd])=>{const bx=cx+sd*240-215,by=y+68,isB=L_==='B',al=a*(lock&&!isB?.35:1),sel=lock&&isB;
    G.save();G.globalAlpha=al;G.fillStyle=sel?'rgba(242,196,107,.16)':'rgba(242,239,233,.05)';rr(bx,by,430,78,10);G.fill();G.strokeStyle=sel?CHALK:'rgba(242,239,233,.4)';G.lineWidth=sel?3:1.5;rr(bx,by,430,78,10);G.stroke();G.restore();
    txt(L_,bx+40,by+53,{f:MONO,w:700,sz:40,c:sel?CHALK:'#F6F3EC',al:'center',a:al});txt(s_,bx+80,by+53,{f:SERIF,w:900,sz:38,c:sel?CHALK:'#F6F3EC',a:al})});
  if(lock){const sc=lerp(1.6,1,backOut(lk));G.save();G.translate(cx,y+178);G.scale(sc,sc);txt('小白押 B —— 押上自己的命',0,4,{f:SERIF,w:900,sz:32,c:CHALK,al:'center',ls:2,a:a*lk});G.restore()}}
/* ---- timing: real time t → physics time (slow-motion through the impact) ---- */
const SL0=33.45,SLF=.3,SLD=1.6;function pt(t){return t<SL0?t:t<SL0+SLD?SL0+(t-SL0)*SLF:SL0+SLD*SLF+(t-SL0-SLD)}
function rt(p){return p<SL0?p:p<SL0+SLD*SLF?SL0+(p-SL0)/SLF:p+SLD-SLD*SLF}
const PUSH=32.4,AF0=-3.8,XB0=-.75,DC=.92,BUMP=PUSH+((XB0-DC)-AF0)/2,LATCH=BUMP+((6-DC)-XB0)/2,VL=120/130,RB=rt(BUMP),RL=rt(LATCH),BRK=39.6;
function afX(r){return r<PUSH?AF0:r<BUMP?AF0+2*(r-PUSH):XB0-DC}function afV(r){return r>=PUSH&&r<BUMP?2:0}
function xbX(r){if(r<25.8)return -1.6;if(r<26.25)return lerp(-1.6,XB0,ease((r-25.8)/.45));if(r<BUMP)return XB0;if(r<LATCH)return XB0+2*(r-BUMP);return 6-DC+VL*(r-LATCH)}
function xbV(r){return r<BUMP?0:r<LATCH?2:VL}
function laoX(r){return r<LATCH?6:6+VL*(r-LATCH)}function laoV(r){return r<LATCH?0:VL}

function crackK(t){return t<3.0?.32+.05*t:t<BRK?.62+.004*(t-3)+.13*ease((t-31.2)/.3):1}
/* ---- shots ---- */
const END=48.0;
let TCO=null,FRZ=0;
function renderE3(t,fi){let res={};const r=pt(t);const tc=TCO!==null?TCO:CT-.6;for(const k in HD)delete HD[k];
  /* ===== S2: corridor, the reroute (3.8–8.4) ===== */
  if(tc>=3.8&&tc<8.4){const u=t-3.8;camC(1.4,1.25,250);G.fillStyle='#060607';G.fillRect(0,0,W,H);bgWater(.014);
    for(const lx of[-2.5,2.6]){const sx=X(lx),sy=Y(3.6);cone(sx,sy,L(1.2),L(6),Y(0)-sy,.06);lamp(sx,sy,L(1.4),1)}
    G.fillStyle='#0D0D0F';G.fillRect(0,Y(0),W,H);G.fillStyle='rgba(242,239,233,.85)';G.fillRect(0,Y(0)-1,W,1.6);
    const flip=u>1.6,gl=u>1.5&&u<1.8&&Math.floor(u*30)%2,op=u>3.4?ease((u-3.4)/.4):0;
    if(op>0)glowPool(X(2.6),Y(1.1),L(2.4),ICE,.25*op);door(2.6,flip&&!gl?'冰面区':'电场区',flip&&!gl?ICE:'#E8B85A',1,op);
    const x=u<1.0?lerp(-2.2,.6,ease(u/1.0)):u<3.6?.6:lerp(.6,2.6,ease((u-3.6)/.8));const walk=u<1.0||u>3.6;
    let pose=walk?walkPose(u*11):P_STILL,eyes='dot',mouth=null,look=[.5,-.3],y=0;
    if(u>1.6&&u<1.95){look=Math.floor(u*14)%2?[1,-.4]:[-.6,0];eyes='wide';y=hopY(u,1.6,.3,.08)}
    else if(u>=1.95&&u<3.1){pose=SHRUG;eyes='wide';look=[0,-.2]}else if(u>=3.1&&u<3.6){pose=SIGH;eyes='closed'}
    mouth=mouthOf('xb',t,u>=1.95&&u<3.1?'o':null);
    const P=xbaiDraw(x,y,pose,t,{front:!walk,f:1,look,eyes,mouth,neg:true,alpha:u>3.95?1-ease((u-3.95)/.3):1});rec('xb',P,pose,false);
    const pa=u<.55?0:clamp((u-.55)/.3,0,1)*(u>3.5?1-clamp((u-3.5)/.3,0,1):1);const p=sysPanel(430,70,700,180,pa,{head:'SYSTEM · 调度',right:'员工 0417'});
    sysRows(p,[{t0:.8,s:'电场区 · 维护中',sz:48,keep:true},{t0:1.5,s:'改派 → 冰面区',sz:48,c:ICE,keep:true}],CT-3.8);
    gloom(.45);hud('REC',3*3600+4+u,t);if(u<.12)fade(1-u/.12);if(u>4.3)fade((u-4.3)/.3);nameTags(t);bubbles(t);return res}
  /* ===== title (45.8–48) ===== */
  if(tc>=45.8){camC(9,1.3,150);G.fillStyle='#04060A';G.fillRect(0,0,W,H);snow(t,.6);glowPool(W/2,560,700,'#9FD3F2',.06);const k=t-45.8,a=clamp(k/.08,0,1),sc=lerp(1.5,1,backOut(clamp(k/.3,0,1)));
    G.save();G.translate(W/2,500);G.scale(sc,sc);txt('《冰面区员工守则》',0,0,{f:SERIF,w:900,sz:120,c:'#F6F3EC',al:'center',ls:8,a});G.globalAlpha=a;G.fillStyle=ICE;G.fillRect(-36,46,72,6);G.restore();
    txt('EP.02  ·  动量',W/2,620,{sz:36,c:'rgba(242,239,233,.8)',al:'center',ls:10,a:clamp((k-.25)/.3,0,1)});if(k<2/30)res.inv=true;if(t>END-.25)fade((t-(END-.25))/.25);return res}
  /* ===== the rink: camera per shot ===== */
  let cam,shot;
  if(tc<3.8){shot='hook';cam=[6,1.2,lerp(300,330,t/3.8)]}
  else if(tc<13.6){shot='wide';cam=[lerp(4.6,5.3,ease((t-8.4)/5.2)),lerp(1.75,1.55,ease((t-8.4)/5.2)),lerp(106,132,ease((t-8.4)/5.2))]}
  else if(tc<15.0){shot='lao';cam=[6,1.2,290]}
  else if(tc<17.2){shot='dock';cam=[-2.2,1.25,240]}
  else if(tc<18.6){shot='lao';cam=[6,1.2,lerp(290,310,(t-17.2)/1.4)]}
  else if(tc<19.8){shot='xbc';cam=[-1.6,1.35,320]}
  else if(tc<24.3){shot='ded';cam=[6.5,1.2,250]}
  else if(tc<25.8){shot='xbc';cam=[-1.6,1.35,320]}
  else if(tc>=31.15&&tc<31.85){shot='lao';cam=[6,1.2,lerp(300,340,(t-31.15)/.7)]}
  else if(tc<35.9){shot='rail';const k=t>RB?ease((t-RB)/1.0):0;cam=[-2.15+.3*k,1.3,230+20*(t>SL0?ease((t-SL0)/.4):0)-20*k]}
  else if(tc<36.45){shot='pan';const k=ease((t-35.9)/.55);cam=[lerp(-1.85,xbX(r)+1.3,k),1.3,lerp(230,240,k)]}
  else if(tc<44.0){shot='track';const s=t<41.0?240:lerp(240,275,ease((t-41)/.6));const lb=t>BRK-.15&&t<BRK+1.5?Math.sin(Math.PI*clamp((t-BRK+.15)/1.65,0,1)):0;cam=[xbX(r)+(t<41?1.35:.55)-1.7*lb,1.25,s]}
  else{shot='lin';cam=[20.9,1.3,lerp(210,250,(t-44)/1.8)]}
  let sh=0;if(t>2.98&&t<3.3)sh=Math.pow(1-(t-2.98)/.32,2);if(t>RB&&t<RB+.6)sh=Math.pow(1-(t-RB)/.6,2)*1.2;if(t>BRK&&t<BRK+.35)sh=Math.pow(1-(t-BRK)/.35,2)*.7;if(t>RL&&t<RL+.25)sh=.5*Math.pow(1-(t-RL)/.25,2);
  camC(cam[0],cam[1],cam[2],Math.sin(t*93)*12*sh,Math.cos(t*71)*9*sh);
  const lx=laoX(r),xx=xbX(r),ax=afX(r);
  const sqB=Math.abs(r-BUMP)<.07?1-Math.abs(r-BUMP)/.07:0,sqL=Math.abs(r-LATCH)<.07?1-Math.abs(r-LATCH)/.07:0;
  /* --- 老李 --- */
  function drawLao(refl){let pose,eyes='squint',mouth='wobble',look=[0,0],sweat=1,rot=0;const ph=t*(t>17.2&&t<18.6?15:10);
    if(t<2.98||(t>=3.35&&t<36.3&&t<RL)){pose=PAD(ph)}else if(t<3.35){pose=LOOKDN;eyes='wide';mouth='o';look=[0,1]}else pose=PAD(ph);
    if(t>=36.3&&r<LATCH){pose=flail(t*13);eyes='wide';mouth='o';look=[-1,0]}
    if(r>=LATCH){pose=HOLDBAG;eyes=t>BRK&&t<41.0?'wide':'dot';mouth=null;sweat=t<BRK+1?1:0;look=t>BRK&&t<41.0?[-1,.2]:t>=42.5?[1,-.1]:[-1,0];rot=damp(r-LATCH,.18,10,4);if(t>=42.6){eyes='wide';look=[1,0]}}
    if(t>=13.6&&t<15.0)look=[-1,-.3];if(t>=31.15&&t<31.85){pose=LOOKDN;eyes='wide';mouth='o';look=[0,1]}
    mouth=mouthOf('lao',t,mouth);
    sledBack(lx);const P=laoli(lx,0,pose,t,{eyes,mouth,sweat,look,rot,noBloom:refl});rec('lao',P,pose,refl);sledFront(lx,1,sqL,0);if(r<LATCH||true)bag(lx+.04,.62,0,1,!refl&&CAM.S>200)}
  /* --- 小白 --- */
  function drawXb(refl){const inSled=r>=26.05;let pose=P_STILL,eyes='dot',mouth=null,look=[.6,0],front=true,y=0,rot=0,sweat=0;
    if(t>=8.4&&t<13.6){look=[1,0];if(t>12.2)pose=CUP,look=[1,-.2],mouth='o'}
    else if(t<17.2&&t>=15.0){look=t<15.6?[-1,0]:t<16.3?[-1,.1]:[1,0];eyes=t>15.6?'squint':'dot'}
    else if(t>=18.6&&t<19.8){pose=THINK;eyes='squint';look=[.8,-.4]}
    else if(t>=24.3&&t<25.8){pose=t>24.5?POINT:THINK;eyes='dot';mouth='smirk';look=[1,0]}
    else if(t>=25.8&&r<BUMP){y=hopY(r,25.8,.45,.35);if(t>=26.4&&t<27.6){look=[-1,0];pose=FIST}else if(t>=27.6&&t<29.1){look=[-1,0];eyes='wide'}else if(t>=29.1&&t<30.4){look=[-1,0];mouth='smirk';pose=WAVE(0)}else{look=[-1,0];eyes='squint'}}
    else if(r>=BUMP&&r<LATCH){const dt=r-BUMP;rot=damp(dt,.32,8,3.5);eyes=dt<.5?'wide':'dot';mouth=dt<.5?'o':'grin';look=[1,0];pose=dt<.6?mk({fEl:[.3,1.5],fHa:[.36,1.82],bEl:[-.3,1.5],bHa:[-.36,1.82]}):t>36.6?GRAB:P_STILL;sweat=0}
    else if(r>=LATCH){pose=GRAB;rot=damp(r-LATCH,-.2,10,4);eyes=t>BRK&&t<41?'wide':'dot';look=t>BRK&&t<41?[-1,.2]:t>41?[.6,.5]:[1,0];if(t>=42.6){eyes='wide';look=[1,0]}}
    mouth=mouthOf('xb',t,mouth);if(inSled)sledBack(xx);const P=xbaiDraw(xx,y,pose,t,{front,f:1,look,eyes,mouth,rot,sweat,neg:true,shadow:!inSled&&!refl,noBloom:refl});rec('xb',P,pose,refl);
    if(inSled)sledFront(xx,1,sqB,sqL)}
  /* --- 阿飞 --- */
  function drawAf(refl){let pose=P_STILL,rot=0,eyes='dot',mouth='smirk',front=true,look=[1,0],y=0;
    if(t>=27.7&&t<29.0){eyes='wide';mouth='o';pose=SHRUG;look=[1,0]}else if(t>=29.0&&t<31.9){look=[1,0];mouth='flat'}
    if(t>=31.9&&r<PUSH){front=false;pose=PUSHP(0);rot=.08}
    if(r>=PUSH&&r<BUMP){front=false;pose=PUSHP(clamp((r-PUSH)/.35,0,1));rot=damp(r-PUSH,.2,6,3);mouth='grin'}
    if(r>=BUMP){const dt=r-BUMP;front=dt>.9;rot=damp(dt,-.42,9,3.2);pose=dt<.9?flail(t*16):t>=35.1&&t<36.3?SHRUG:P_STILL;eyes='wide';mouth=dt<.9?'o':'o';look=[1,0];y=hopY(t,35.1,.3,.12)}
    mouth=mouthOf('af',t,mouth);sledBack(ax);const P=afei(ax,pose,t,{front,eyes,mouth,look,rot,noBloom:refl,y});rec('af',P,pose,refl);sledFront(ax,1,0,sqB)}
  const showAf=shot==='rail'||shot==='pan',showXb=shot!=='lin'&&!(shot==='hook')&&!(shot==='lao'&&r<LATCH)&&!(shot==='ded'),showLao=true;
  const scene=(refl)=>{
    if(BRK<t)hole(6,clamp((t-BRK)/.8,0,1),t);
    if(t<BRK)cracks(6,crackK(t),t>2.98&&t<3.3?1-(t-2.98)/.32:t>BRK-.3?(t-(BRK-.3))/.3:0);
    if(shot==='dock'&&t<17.15){const a=t<15.4?(Math.floor(t*30)%3?.85:.2):t>16.9?(Math.floor(t*30)%2?.7:.1):1;const pose=t>15.5?POINT:P_STILL;const P=vetDraw(-2.95,t,{a,look:t>15.5?[1,0]:[1,.2],pose,glitch:t>15.5?1:0});rec('vet',P,pose,refl)}
    if(r<26.05&&shot!=='hook'&&shot!=='lao'&&shot!=='ded'&&shot!=='lin'){sledBack(XB0);sledFront(XB0)}if(showLao)drawLao(refl);if(showAf)drawAf(refl);if(showXb)drawXb(refl);
    if(shot==='lin'){const lxp=t<44.55?21.0:t<45.1?20.6:20.25,tl=t>45.1?.35:0;const P=lin(lxp,P_STILL,.95,{tilt:tl});rec('lin',P,P_STILL,refl)}};
  iceWorld(t,{refl:()=>scene(true),sign:false});
  // the push-off wall at the west end of the launch rail
  {const wx=X(-4.5),top=Y(0);if(wx>-60&&wx<W+60){G.fillStyle='#14181D';G.fillRect(wx-L(.1),Y(1.5),L(.2),top-Y(1.5));G.strokeStyle='rgba(242,239,233,.6)';G.lineWidth=1.5;G.strokeRect(wx-L(.1),Y(1.5),L(.2),top-Y(1.5));G.fillStyle=C.gold;for(let i=0;i<5;i++)G.fillRect(wx-L(.1),Y(.2+i*.28),L(.2),L(.06))}}
  if(shot==='lin'){const fl=darkAt(t)?.03:1;const sx=X(20.5),sy=Y(4.2);cone(sx,sy,L(.9),L(3.5),Y(0)-sy,.12*fl);lamp(sx,sy,L(1.1),fl)}
  scene(false);
  fog(t);
  if(t>=17.35&&t<18.6){const a=.6*ease((t-17.35)/.4);G.save();G.beginPath();G.rect(0,Y(0)+1,W,H);G.clip();G.translate(0,2*Y(0));G.scale(1,-1);glowPool(X(7.35),Y(.9),L(.9),'#BFE3F7',.14*a/.6);lin(7.35,P_STILL,a);G.restore()}
  {const dk=darkAt(t);if(dk){G.fillStyle='rgba(0,0,0,.86)';G.fillRect(0,0,W,H);if(shot==='lin')glowPool(X(20.5),Y(2.6),L(1.4),'#3FD08A',.12)}}
  gloom(shot==='lin'?.75:.55);
  /* --- overlays per shot --- */
  if(shot==='hook'||shot==='lao'){vtag(lx,'x = 6.00 m',0,1,t>17.2&&t<18.6&&Math.floor(t*4)%2?CHALK:'#F6F3EC')}
  if(shot==='wide'){const a=ease((t-8.6)/.4);const p0=X(0),p6=X(6),y=Y(-.75);G.save();G.globalAlpha=a;G.strokeStyle='rgba(159,211,242,.8)';G.lineWidth=2;G.beginPath();G.moveTo(p0,y);G.lineTo(p6,y);G.moveTo(p0,y-12);G.lineTo(p0,y+12);G.moveTo(p6,y-12);G.lineTo(p6,y+12);G.stroke();G.restore();ptxt('6 m 冰面',(p0+p6)/2,y+50,{sz:40,w:700,c:ICE,al:'center',a});
    const pr=(t*1.2)%1;G.save();G.strokeStyle=`rgba(224,71,58,${.8*(1-pr)*a})`;G.lineWidth=3;G.beginPath();G.arc(X(6),Y(.9),L(.9+.6*pr),0,7);G.stroke();G.restore();ptxt('老李',X(6),Y(2.15),{f:SERIF,w:900,sz:42,c:'#F6F3EC',al:'center',a});ptxt('出口 14 m →',W-60,Y(1.0),{f:SERIF,w:900,sz:40,c:C.green,al:'right',a});ptxt('小白',X(-1.6),Y(2.15),{f:SERIF,w:900,sz:42,c:CHALK,al:'center',a:a*(t<12.2?1:0)});
    const p=sysPanel(W/2,56,1180,262,clamp((t-8.9)/.3,0,1),{head:'SYSTEM · STAGE 02 · 冰面区 · 员工守则',right:'第 1 条'});sysRows(p,[{t0:9.25,s:'冰面没有摩擦。',sz:52,keep:true},{t0:10.55,s:'停在冰上的人，冰会裂开。',sz:52,c:'#FF6A5C',keep:true},{t0:11.95,s:'任务：天亮前，把老李带回岸边。',sz:40,c:CHALK,keep:true}],CT)}
  if(shot==='dock'){const op=t<15.35?0:clamp((t-15.35)/.25,0,1);const gl=Math.floor(CT*30)%6===0;const p=sysPanel(W/2-110+(gl?8:0),60,1040,170,op,{head:'SYSTEM · 第 2 条 · 老员工补充 · ▒▒',right:'▒▒'});
    if(p&&p.ready)txt([...'被困时，原地划水，就能慢慢回到岸边。'].slice(0,Math.max(0,Math.floor((CT-15.6)*24))).join(''),p.x+30,p.y+118,{f:SERIF,w:900,sz:50,c:'#F6F3EC',ls:1})}
  if(shot==='xbc'){chalkTag(80,110,1)}
  if(shot==='ded'){const a=ease((t-19.85)/.3),bx=X(6),w=L(1.75),top=Y(2.12),bot=Y(-.06);chalkTag(80,110,1);
    G.save();G.globalAlpha=a;G.setLineDash([12,9]);G.strokeStyle=CHALK;G.lineWidth=3;rr(bx-w/2,top,w,bot-top,12);G.stroke();G.setLineDash([]);G.restore();ptxt('老李 + 雪橇 + 包',bx,top-18,{sz:40,w:900,c:CHALK,al:'center',a});
    const ph=t*10,b=ease((t-20.3)/.3),c=Math.cos(ph);const hx=X(6.3+.3*c),hy=Y(1.25);if(b>0){arrow2(X(6.25),hy,X(6.25)+L(.45),hy,CHALK,5,b);arrow2(X(5.75),hy+L(.2),X(5.75)-L(.45),hy+L(.2),CHALK,5,b);ptxt('F',X(6.25)+L(.55),hy+10,{f:MATH,w:'italic 400',sz:48,c:CHALK,a:b});ptxt('−F',X(5.75)-L(.55),hy+L(.2)+14,{f:MATH,w:'italic 400',sz:48,c:CHALK,al:'right',a:b})}
    const ca=1-ease((t-22.35)/.25);chalk('手推身体，身体推手——',1150,400,(CT-20.5)*14,50,'left',ca);chalk('一对内力，全在框里，抵消。',1150,480,(CT-21.4)*14,50,'left',ca);
    const fa=ease((t-22.45)/.3)*(1-ease((t-23.45)/.25));if(fa>0){glowPool(1480,420,520,'#000000',.7*fa);txt('p总 = 0',1480,440,{f:MATH,w:'italic 400',sz:96,c:CHALK,al:'center',a:fa});chalk('永远 = 0 → 永远划不回去',1480,535,99,48,'center',fa)}
    vtag(6,'x = 6.00 m',0,1,t>22.45&&t<23.5?CHALK:'#F6F3EC');
    const pa=t<23.45?0:clamp((t-23.45)/.25,0,1);if(pa>0){const p=sysPanel(W/2-110,60,1040,150,pa,{head:'SYSTEM · 第 2 条 · 老员工补充 · ▒▒',right:'▒▒'});if(p&&p.ready){txt('被困时，原地划水，就能慢慢回到岸边。',p.x+30,p.y+110,{f:SERIF,w:900,sz:50,c:'#F6F3EC',ls:1});
      if(t>23.8){const k=clamp((t-23.8)/.16,0,1);G.save();G.strokeStyle=C.red;G.lineWidth=6;G.beginPath();G.moveTo(p.x+26,p.y+94);G.lineTo(p.x+26+(p.w-52)*k,p.y+94);G.stroke();G.restore();
        const sc=lerp(1.9,1,backOut(clamp((t-23.95)/.25,0,1)));G.save();G.translate(p.x+p.w-150,p.y+92);G.rotate(-.12);G.scale(sc,sc);G.globalAlpha=clamp((t-23.95)/.06,0,1);G.strokeStyle=C.red;G.lineWidth=5;rr(-110,-52,220,96,10);G.stroke();txt('假规则',0,16,{f:SERIF,w:900,sz:50,c:C.red,al:'center',ls:4});G.restore()}}}}
  if((shot==='rail'||shot==='pan')&&!FFM){vtag(ax,afV(r)>0?'2.0 m/s':'0 m/s',afV(r),1,'#F6F3EC');vtag(xx,xbV(r)>0?'2.0 m/s':'0 m/s',xbV(r),r>=26.05?1:0,CHALK)}
  if(shot==='rail'&&t>=30.35&&!FFM){const a=ease((t-30.35)/.25)*(1-ease((t-35.0)/.3));const hA=HD.af,hX=HD.xb;chalkTag(80,110,a);
    const close=hA&&hX&&Math.abs(hX.x-hA.x)<460,mid=hA&&hX?(hA.x+hX.x)/2:0;const tag=(h,s,c,ok,dx=0)=>{if(!h||FRZ>.98)return;const a0=a;{const a=a0*(1-FRZ);const x=close?mid+(dx<0?-210:210):h.x+dx,y=h.y-h.r-120;G.save();G.font=`700 38px ${MONO}`;const w=G.measureText(s).width+40;G.globalAlpha=a;G.fillStyle='rgba(6,9,12,.9)';rr(x-w/2,y-40,w,62,10);G.fill();G.strokeStyle=c;G.lineWidth=2;rr(x-w/2,y-40,w,62,10);G.stroke();G.restore();txt(s,x,y+5,{f:MONO,w:700,sz:38,c,al:'center',a});
      if(ok>0){const sc=lerp(2,1,backOut(clamp(ok/.25,0,1)));G.save();G.translate(x+w/2+40,y-8);G.scale(sc,sc);G.globalAlpha=clamp(ok/.1,0,1)*a;G.fillStyle=C.green;G.beginPath();G.arc(0,0,26,0,7);G.fill();G.strokeStyle='#04140B';G.lineWidth=6;G.beginPath();G.moveTo(-11,1);G.lineTo(-3,9);G.lineTo(12,-9);G.stroke();G.restore()}}};
    tag(hA,'阿飞 2 → 0 m/s','#F6F3EC',t-(RB+.25),-30);tag(hX,'小白 0 → 2 m/s',CHALK,t-(RB+.55),40);
    if(t<RB){const b=ease((t-30.6)/.3)*a;glowPool(W/2,175,560,'#000000',.6*b);chalk('都是 60 kg + 弹簧  →  速度对调',W/2,190,99,54,'center',b)}}
  if(shot==='rail'&&t>SL0&&t<SL0+SLD&&!FFM){const a=Math.min(ease((t-SL0)/.15),1-ease((t-SL0-SLD+.15)/.15));txt('慢放 ×0.3',W-90,H-110,{f:MONO,w:700,sz:38,c:'rgba(242,239,233,.7)',al:'right',a})}
  if(shot==='pan'||shot==='track'){if(r<LATCH){vtag(xx,'2.0 m/s',2,1,CHALK);vtag(lx,'0 m/s',0,1)}else vtag((xx+lx)/2,'0.92 m/s',VL,1,CHALK)}
  if(shot==='track'&&t>RL+.15&&t<BRK+.1){const a=ease((t-RL-.15)/.25)*(1-ease((t-BRK+.15)/.25));glowPool(W/2,200,700,'#000000',.7*a);txt('60 × 2  =  130 × v',W/2,165,{f:MATH,w:'italic 400',sz:86,c:'#F6F3EC',al:'center',a});
    txt('小白',W/2-250,216,{sz:34,w:700,c:CHALK,al:'center',a});txt('小白 + 老李 + 包',W/2+140,216,{sz:34,w:700,c:CHALK,al:'center',a});
    const b=ease((t-RL-.95)/.25)*a;if(b>0){txt('v ≈ 0.92 m/s',W/2,295,{f:MATH,w:'italic 400',sz:64,c:C.green,al:'center',a:b});chalk('撞前总动量 = 撞后总动量',W/2,360,99,40,'center',b)}}
  if(shot==='track'&&t>RL&&t<RL+.4){const k=(t-RL)/.4;G.save();G.strokeStyle=`rgba(255,255,255,${.8*(1-k)})`;G.lineWidth=4;G.beginPath();G.arc(X(xx+DC/2),Y(.9),L(.3+1.4*eout(k)),0,7);G.stroke();G.restore()}
  if(shot==='lin'){const a=ease((t-44.6)/.4);chalk('……他们正滑向出口。停不下来。',W/2,H-120,(CT-44.7)*16,52,'center',a)}
  if(t>=RB&&t<RB+2/30)res.inv=true;
  if((shot==='rail'||shot==='pan'||shot==='track')&&r>=BUMP)speedLines(X(xx),Y(.95),1,0,r<LATCH?.6:.3,fi,150);
  if(!FFM){if(shot==='rail')choiceCard(t);if(t>=13.6&&shot!=='wide'&&shot!=='lin')tracker(t);toasts(t);nameTags(t);bubbles(t)}breath(t);
  hud(t>SL0&&t<SL0+SLD?'‖ 慢放':'REC',56+t,t);
  if(t>=44.0&&t<44.25)fade(1-(t-44)/.25);if(t>8.4&&t<8.6)fade(1-(t-8.4)/.2);if(t>3.62&&t<3.8)fade((t-3.62)/.18);if(t>45.6)fade((t-45.6)/.2);
  return res}

/* ===== new cold open (0–4.4) ===== */
const HDLG=[['lao',.35,1.8,'划了三小时……一厘米都没动。'],['lao',2.75,3.6,'……谁在那儿？']];
const HTAG=[['lao',.55,'老李','被困员工 · 已困 3 小时',-1]];
function hookNew(t){const res={};FLMODE='hook';for(const k in HD)delete HD[k];
  const S=lerp(360,405,ease(t/4.4)),hb=Math.exp(-((t*1.7)%1)*7);let sh=0;if(t>3.6&&t<4.0)sh=Math.pow(1-(t-3.6)/.4,2)*1.3;
  camC(6+.06*Math.sin(t*.7),1.28+.02*Math.sin(t*1.1),S,Math.sin(t*93)*12*sh,Math.cos(t*71)*9*sh);
  const k=t<3.6?.3+.04*t:.62+.14*ease((t-3.6)/.3),fl=t>3.6&&t<3.9?1-(t-3.6)/.3:0,paddling=t<1.95;
  const scene=refl=>{cracks(6,k,Math.max(fl,.45));let pose=paddling?PAD(t*10):LOOKDN,eyes=paddling?'squint':'wide',mouth=paddling?'wobble':'flat',look=paddling?[0,0]:[.9,-.1],tilt=0;
    if(t>=2.65&&t<3.6){pose=mk({head:[.04,1.6],fEl:[.24,1.18],fHa:[.3,1.0],bEl:[-.22,1.18],bHa:[-.28,1.0]});look=[1,-.15];eyes='wide';tilt=-.08}
    if(t>=3.6){pose=flail(t*16);mouth='o';look=[0,1];eyes='wide'}
    mouth=mouthOf('lao',t,mouth,HDLG);sledBack(6);const P=laoli(6,0,pose,t,{eyes,mouth,sweat:1,look,tilt,noBloom:refl});rec('lao',P,pose,refl);sledFront(6,1,t>3.6&&t<3.7?1-(t-3.6)/.1:0,0);bag(6.04,.62,0,1,!refl)};
  iceWorld(t,{refl:()=>scene(true),sign:false});scene(false);fog(t);
  const dk=darkAt(t);
  const COUNTERS=()=>{if(t>=3.6||dk)return;const n=18432+Math.floor(CT*12);G.save();G.fillStyle='rgba(4,7,10,.85)';rr(70,150,400,190,14);G.fill();rr(W-470,150,400,190,14);G.fill();G.restore();
    txt('划水次数',100,205,{f:SANS,w:700,sz:34,c:ICE});txt(n.toLocaleString('en-US'),100,300,{f:MONO,w:700,sz:84,c:'#F6F3EC'});
    txt('位置',W-440,205,{f:SANS,w:700,sz:34,c:'#FF6A5C'});txt('6.00 m',W-440,300,{f:MONO,w:700,sz:84,c:'#FF6A5C'})};
  if(dk){G.fillStyle='rgba(0,0,0,.93)';G.fillRect(0,0,W,H);cracks(6,k*.9,.35);glowPool(X(7.5),Y(1.0),L(1.5),'#9FC6E0',.16);lin(7.5,P_STILL,.72,{col:'rgba(200,225,242,.8)',tilt:.12})}
  gloom(.62+.1*hb);COUNTERS();
  if(t>=3.6&&t<3.6+2/30)res.inv=true;
  if(t>4.0){G.fillStyle=`rgba(0,0,0,${ease((t-4.0)/.28)})`;G.fillRect(0,0,W,H);cracks(6,k,.5*(1-ease((t-4.05)/.35)))}
  if(!dk&&t<4.0){breath(t);nameTags(t,HTAG);bubbles(t,HDLG)}
  hud('REC',3*3600+t,t);return res}
/* ===== post-title stinger: rule 3 (48.6–52.2) ===== */
const STG=43.7643;
function stinger(t){const u=t-STG;G.fillStyle='#030405';G.fillRect(0,0,W,H);
  const op=u<.25?0:clamp((u-.25)/.2,0,1),gl=Math.floor(CT*30)%7===0?12:0;
  if(u<3.15){const p=sysPanel(W/2+gl,390,1240,210,op,{head:'SYSTEM · 冰面区 · 员工守则',right:'第 3 条 · 新增'});
    if(p&&p.ready){const n=Math.max(0,Math.floor((CT-STG-.35)*14));txt([...'不要接住任何飞过来的东西。'].slice(0,n).join(''),p.x+34,p.y+128,{f:SERIF,w:900,sz:60,c:'#FF6A5C',ls:2})}}
  else{const k=eout(clamp((u-3.15)/.12,0,1)),r=rng(5);G.save();G.strokeStyle=`rgba(225,240,250,${1-ease((u-3.3)/.3)})`;G.lineWidth=2.5;
    for(let i=0;i<14;i++){let x=W/2,y=H/2;const a=i/14*6.283+r()*.3;G.beginPath();G.moveTo(x,y);for(let j=0;j<7;j++){const d=(60+r()*120)*k;x+=Math.cos(a+(r()-.5)*.7)*d;y+=Math.sin(a+(r()-.5)*.7)*d;G.lineTo(x,y)}G.stroke()}G.restore();
    if(u<3.15+2/30)return{inv:true}}
  if(u>3.3)fade(ease((u-3.3)/.3));return{}}

let FFM=false;
const SEG=[[6.2,8.6,3.8,8.4],[8.6,13.0,8.4,13.6],[13.0,18.0,13.6,18.6],[18.0,22.0179,19.8,24.3],[22.0179,27.4643,25.8,31.9],[27.4643,29.0643,31.9,33.5]];
const FZN=29.0643,FD=2.4,POST0=FZN+FD;
function f2o(f){if(f<6.2)return 3.8;for(const[a,b,c,d]of SEG)if(f<b)return c+(f-a)*(d-c)/(b-a);if(f<POST0)return 33.5;return 33.5+(f-POST0)}
function rinv(u){if(u<50)return u;if(u<52)return 50+(u-50)*1.75;if(u<58)return 53.5+(u-52);return 59.5+(u-58)*(5.5/3.6)}

function flashFwd(t){const u=t-4.4,uc=CT-4.4;let res={};if(uc<.95){FLMODE='old';FFM=true;FRZ=1;const oc=34.05+uc*.9;TCO=oc;res=withCT(oc+.6,()=>renderE3(34.05+u*.9,0))||{};FFM=false;FRZ=0;TCO=null}else POST=[];
  if(uc<.95){G.save();G.globalCompositeOperation='saturation';G.globalAlpha=.75;G.fillStyle='hsl(0,0%,50%)';G.fillRect(0,0,W,H);G.restore();G.fillStyle='rgba(120,10,10,.3)';G.fillRect(0,0,W,H);
    G.fillStyle='rgba(255,255,255,.05)';for(let y=(Math.floor(CT*60)*7)%9;y<H;y+=9)G.fillRect(0,y,W,2);
    G.save();G.fillStyle='rgba(5,8,11,.9)';rr(60,96,330,64,10);G.fill();G.restore();txt('▶▶  25 秒后',86,140,{f:SANS,w:900,sz:36,c:'#FF6A5C',ls:2});
    glowPool(W/2,215,620,'#000000',.7);txt('他押上了自己的命',W/2,240,{f:SERIF,w:900,sz:76,c:'#F6F3EC',al:'center',ls:6});res.inv=uc<2/30}
  else{const k=uc-.95,gl=Math.floor(CT*30)%3===0?14:0;G.setTransform(1,0,0,1,0,0);G.fillStyle='#030405';G.fillRect(0,0,W,H);snow(t,.5);
    const sc=lerp(1.4,1,backOut(clamp(k/.25,0,1)));G.save();G.translate(W/2+gl,470);G.scale(sc,sc);txt('《冰面区员工守则》',0,0,{f:SERIF,w:900,sz:112,c:'#F6F3EC',al:'center',ls:8});G.restore();
    txt('EP.02  ·  动量',W/2,570,{sz:38,c:'rgba(242,239,233,.85)',al:'center',ls:10});txt('◀◀  倒回 25 秒',W/2,700,{f:SANS,w:700,sz:34,c:ICE,al:'center',ls:4,a:clamp((k-.2)/.15,0,1)});res.inv=k<1/30}
  return res}
function freezeX(u){const k=ease(u/.2)*(1-ease((u-2.15)/.25));if(k<=0)return;G.fillStyle=`rgba(0,6,14,${.5*k})`;G.fillRect(0,0,W,H);
  const hA=HD.af,hX=HD.xb;if(!hA||!hX)return;const cxp=X(afX(BUMP)+.62),cyp=Y(.3);
  glowPool(cxp,cyp,L(.5)*(1+.25*Math.sin(u*20)),CHALK,.55*k);
  txt('⏸  碰撞瞬间 · 时间冻结',W/2,104,{f:SANS,w:700,sz:34,c:ICE,al:'center',ls:3,a:k});
  txt('弹簧压紧，把阿飞的动量整个推给小白',W/2,166,{f:SERIF,w:900,sz:50,c:'#F6F3EC',al:'center',a:k*ease((u-.25)/.25)});
  const f=1-ease((u-.6)/1.0);
  const mid=(hA.x+hX.x)/2,byy=Math.min(hA.y,hX.y)-hA.r-96;const bar=(h,lab,val,frac,col)=>{const bw=330,cx=mid+(h===hA?-200:200),bx=cx-bw/2,by=byy;txt(`${lab}  p = ${val}`,cx,by-14,{f:MONO,w:700,sz:36,c:col,al:'center',a:k});
    G.save();G.globalAlpha=k;G.fillStyle='rgba(242,239,233,.15)';G.fillRect(bx,by,bw,22);G.fillStyle=col;G.fillRect(bx,by,bw*frac,22);G.strokeStyle='rgba(242,239,233,.5)';G.lineWidth=1.5;G.strokeRect(bx,by,bw,22);G.restore()};
  bar(hA,'阿飞',Math.round(120*f),f,'#F6F3EC');bar(hX,'小白',Math.round(120*(1-f)),1-f,CHALK);
  if(u>.6&&u<1.6){const q=ease((u-.6)/1.0),x0=hA.x,y0=hA.y-hA.r-85,x2=hX.x,y2=hX.y-hX.r-85;const x=(1-q)*(1-q)*x0+2*q*(1-q)*cxp+q*q*x2,y=(1-q)*(1-q)*y0+2*q*(1-q)*cyp+q*q*y2;glowPool(x,y,60,CHALK,.9*k);G.save();G.globalAlpha=k;G.fillStyle='#FFF4D6';G.beginPath();G.arc(x,y,11,0,7);G.fill();G.restore()}
  const fa=k*ease((u-1.35)/.3);if(fa>0){glowPool(W/2,230,560,'#000000',.5*fa);txt('60×2 + 60×0  =  60×0 + 60×2',W/2,236,{f:MATH,w:'italic 400',sz:54,c:'#F6F3EC',al:'center',a:fa})}}
const TRK_D=[TRK_HEAD,TRK_ROWS,TRK_BAR,TRK_INTEG,TRK_VAL];
function renderE5(t,fi){FRZ=0;TCO=null;DOOROPEN=0;FFM=false;const ct=CT;if(ct<STG+3.6){[TRK_HEAD,TRK_ROWS,TRK_BAR,TRK_INTEG,TRK_VAL]=TRK_D}
  if(ct<4.4)return hookNew(t);
  if(ct<6.2)return flashFwd(t);
  if(ct<FZN||(ct>=POST0&&ct<STG)){FLMODE='old';const oc=f2o(ct);TCO=oc;const r=withCT(oc+.6,()=>renderE3(f2o(t),fi))||{};if(ct>=POST0&&ct<POST0+.2)r.inv=false;return r}
  if(ct<POST0){FLMODE='old';const u=ct-FZN;TCO=33.5;FRZ=ease(u/.2)*(1-ease((u-2.15)/.25));const res=withCT(34.1,()=>renderE3(33.5,fi))||{};res.inv=u<2/30;freezeX(u);return res}
  if(ct<STG+3.6)return stinger(t);
  const R0=STG+3.6;return withCT(R0+rinv(ct-R0),()=>renderR(rinv(t-R0),fi))}

const SHUT3=.4,ACC3=document.createElement('canvas');ACC3.width=W;ACC3.height=H;const AG3=ACC3.getContext('2d');
window.draw=(fi)=>{const t0=fi/30;CT=t0;POST=[];const N=6;let res=null;
  for(let k=0;k<N;k++){const t=t0+(k/(N-1)-.5)*(SHUT3/30);G=M;M.setTransform(1,0,0,1,0,0);M.globalAlpha=1;M.globalCompositeOperation='source-over';M.filter='none';
    SUB_MID=k===Math.floor(N/2);const r=renderE5(Math.max(0,t),fi)||{};if(SUB_MID)res=r;AG3.globalAlpha=1/(k+1);AG3.drawImage(cv,0,0)}
  M.setTransform(1,0,0,1,0,0);M.globalAlpha=1;M.drawImage(ACC3,0,0);G=M;SUB_MID=true;for(const[q,x,y,o]of POST)txt(q,x,y,o);
  finish(fi);if(res.inv){M.save();M.globalCompositeOperation='difference';M.fillStyle='#fff';M.fillRect(0,0,W,H);M.restore()}return true};

