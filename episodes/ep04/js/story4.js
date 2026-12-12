/* EP04 「雪夜坠物」 — the whole film as one list of segments. Film seconds throughout. */
const S={FALL:0,LOW:1.0,IMP:1.45,POV:2.8,INS:4.6,PANEL:6.1,TITLE:8.5,CC1:11.2,PACE:15.2,ARR:22.8,WAKE:27.2,BEAM:29.6,TILT:32.4,ACCUSE:35.0,BOARD:37.6,ASK:43.0,RULES:45.6,
  LOBBY:49.0,LOG:52.0,BOOTH:61.4,REPLAY:64.0,STROBE:68.6,DIG:77.0,MUGCU:80.0,UP:82.5,RUN:89.0,ARCH:91.2,FILE:94.0,LOOK:99.0,CUP:104.0,FEIWIN:106.6,FLASH:108.0,THINK:113.0,
  SHOW1:119.0,SHOW2:120.4,S1:122.4,S2:127.0,REACT2:141.0,S3:143.0,S4:149.0,S5A:157.0,REPLAY5:159.0,S5B:163.0,UNMASK:166.0,CRACK:171.0,ICEFRZ:173.6,RUN2:178.6,AFTER:181.0,
  CODEX:188.0,DAWN:192.5,UPWIN:196.0,SYS:197.0,LAST:202.0,END:204.0};
const T_CRACK=171.2;
/* ---------- physics ---------- */
const padAt=t=>{const tau=clamp(t-(S.IMP-2),0,2);return{tau,y:20-5*tau*tau,z:5*tau,x:0}};      /* 7F, v0 = 5 m/s → lands (0,10) at S.IMP */
const iceTau=t=>{if(t<T_CRACK)return null;if(t<S.ICEFRZ)return(t-T_CRACK)*.3;if(t<S.RUN2)return(S.ICEFRZ-T_CRACK)*.3;return Math.min(3,(S.ICEFRZ-T_CRACK)*.3+(t-S.RUN2))};
const T_ICEHIT=S.RUN2+(3-(S.ICEFRZ-T_CRACK)*.3);
const CCTV_CAM={x:23,y:13.5,z:27.5,yaw:-.66,pitch:-.37,f:1180};
function lookAt(px,py,pz,tx,ty,tz,f=1100,o={}){const dx=tx-px,dy=ty-py,dz=tz-pz;cam3({x:px,y:py,z:pz,yaw:Math.atan2(dx,-dz),pitch:Math.atan2(dy,Math.hypot(dx,dz)),f,...o})}
/* walkers on the patrol line (z ≈ 10), stopping at the impact */
const xbX=t=>-.7+1.2*(Math.min(t,S.IMP)-S.IMP),laoX=t=>.7+1.2*(Math.min(t,S.IMP)-S.IMP);
const WANG0=21.0,WANG1=29.6,FEI0=23.4,FEI1=28.7,DOORP=[12,1.6],WANGP=[2.2,9.4],FEIP=[3.6,9.9];
const walkAt=(p0,p1,t0,t1,t)=>{const k=clamp((t-t0)/(t1-t0),0,1);return[lerp(p0[0],p1[0],k),lerp(p0[1],p1[1],k),k]};
const OLDPRINTS=[...walkPrints(-14,10.05,xbX(S.IMP),10.05),...walkPrints(-14,9.75,laoX(S.IMP),9.75)];
function feiPrints(t){const[x,z,k]=walkAt(DOORP,FEIP,FEI0,FEI1,t);if(k<=0)return[];return walkPrints(DOORP[0],DOORP[1],x,z,.9).map(p=>[p[0],p[1],0,1.3])}
/* ---------- dialogue / tags / clues / inner voice ---------- */
const DLG=[['lao',27.4,28.6,'哎哟……我的头……'],['wang',28.7,29.6,'锅炉房都听见了。'],['lao',35.1,36.7,'十四楼……是林！案子破了！'],['wang',36.8,37.6,'老李说得对。'],
  ['fei',49.2,51.6,'我？我在 4 楼泡面！坐电梯下来的！'],['lao',104.9,106.4,'4 楼的！又乱扔！'],['fei',106.7,107.9,'我在 2 楼！'],
  ['lao',141.1,142.8,'可 7 楼没人啊！'],['xb',143.2,145.0,'7 楼下来的人，0.0 公斤。'],['xb',145.2,146.6,'不是阿飞——他 70。'],['wang',146.9,148.8,'那就是林。她也没有重量。'],
  ['xb',149.2,151.4,'同一帧里，墙根也溅起了雪。'],['xb',151.6,153.7,'同时落地，就是同时放手。'],['xb',153.9,155.2,'——还掉下了这个。'],['wang',155.4,156.9,'杯子，谁都能拿。'],
  ['xb',157.1,158.9,'可有一样东西，谁都装不了。'],['xb',163.1,164.5,'你和她一样，没有重量。'],['xb',164.6,166.0,'可从电梯里走出来的，是你。'],
  ['wang',168.3,170.6,'新人……想太多，不好。'],['wang',171.4,173.4,'那就……贴墙，站好。'],['xb',178.6,179.2,'离墙！'],['xb',179.25,179.9,'一……'],['xb',180.0,180.7,'二……'],['xb',181.2,181.9,'三。'],['xb',184.8,186.2,'……果然。']];
const TAGS=[['xb',12.0,'小白','新员工 0417 · 第 4 夜',1],['lao',13.3,'老李','夜班前辈 · 吓晕了',-1],['wang',24.0,'王师傅','抛物区管理员 · 管锅炉',-1],['fei',25.6,'阿飞','冰面区借调 · 夜班',1],['wang',168.0,'老员工','第 3 夜 · 他早就不在了',1]];
const CLUES=[{t0:21.8,n:'①',lab:'离墙 10 m：是扔的',note:['掉下来的，落在墙根（水平速度 = 0）','它飞出去 10 m → 有水平速度 → 有人扔']},
  {t0:34.6,n:'②',lab:'光柱指向 14 楼',note:['顺着锁头砸出的洞往上照','光柱停在 14 楼那扇开着的窗'],open:true,solve:139.0},
  {t0:55.2,n:'③',lab:'7F → 1F · 0.0 kg',note:['电梯里有人，秤却是 0.0','没有重量的人（第 3 夜见过）']},
  {t0:67.6,n:'④',lab:'同一帧：墙根也溅雪',note:['和锁头同一帧落地','同一高度、同一瞬间放手？']},
  {t0:80.8,n:'⑤',lab:'墙根：No.1 杯子',note:['正下方 → 直直掉下来的','第 3 夜：老员工的杯子']},
  {t0:96.2,n:'⑥',lab:'档案：03:00 · 墙根',note:['我的档案：今晚 03:00','地点：抛物区墙根']}];
const INNER=[[19.9,21.2,'掉下来的，落在墙根。',W/2-200,190,54],[43.1,44.3,'……谁告诉我们，',W/2-300,880,60],[44.35,45.5,'该往哪看？',W/2-300,880,60],
  [54.0,55.5,'7 楼下来一个人……',560,760,52],[55.6,57.0,'……零重量。',560,760,52],[58.4,60.9,'可没有人说，自己在 7 楼。',620,760,52],
  [80.9,82.4,'……这杯子，我见过。',W/2-360,960,56],[102.4,103.9,'……墙根。',W/2-300,940,64],[110.4,112.6,'……原来如此。',W/2-320,880,66]];
/* ---------- segments ---------- */
const SEGS=[];function seg(a,b,o){SEGS.push({t0:S[a],t1:S[b],...o})}
const tc=(h,m,s)=>h*3600+m*60+s;let OUT_NOW=false,CCTV_NOW=false;
function liveUI(t,{clues=true,badge=true,tags=true,breath=true}={}){if(breath&&OUT_NOW){puff('xb',t,.2,.9);puff('lao',t,1.1,.9);puff('fei',t,1.7,.9)}if(badge&&!CCTV_NOW)seriesBadge(1);if(clues)Aclues(t,CLUES,1,{total:6,notes:false});Ainner(t,INNER,1);if(tags)nameTags(t,TAGS);bubbles(t,DLG)}
function people(t,list){/* draw far→near */const d=list.map(p=>({...p,dz:Math.hypot(p.x-C3.x,p.z-C3.z)})).sort((a,b)=>b.dz-a.dz);for(const p of d)p.fn()}
/* cold open ---------------------------------------------------------- */
function fallCamAt(p){const cx=p.x+.75,cy=p.y+2.3,cz=p.z+.4;const a=[p.x-cx,p.y-cy,p.z-cz],b=[-.1-cx,1-cy,10-cz],na=Math.hypot(...a),nb=Math.hypot(...b);const d=[a[0]/na*.55+b[0]/nb*.45,a[1]/na*.55+b[1]/nb*.45,a[2]/na*.55+b[2]/nb*.45];lookAt(cx,cy,cz,cx+d[0],cy+d[1],cz+d[2],1050)}
function fallCam(t){fallCamAt(padAt(t))}
seg('FALL','LOW',{out:true,scene(t){fallCam(t);const p=padAt(t);courtyard(t,{linA:.5,lamp:false});prints(OLDPRINTS.filter(q=>q[0]<xbX(t)));
    people(t,[{x:xbX(t),z:10.05,fn:()=>xbW(xbX(t),10.05,walkPose(t*7),t,{look:[.5,0]})},{x:laoX(t),z:9.75,fn:()=>laoW(laoX(t),9.75,walkPose(t*7+1.6),t,{f:-1,mouth:Math.floor(t*11)%2?'o':'flat'})}]);
    padlockAt(p.x,p.y,p.z,{big:3,rot:t*5.5,tagFlip:t*9});snowfall(t,1,{box:16});return{}}});
seg('LOW','POV',{out:true,scene(t){const sh=t>S.IMP&&t<S.IMP+.5?(1-(t-S.IMP)/.5)*14:0;lookAt(0,.3,15.2,0,3.6,8,1150,{ox:Math.sin(t*90)*sh,oy:Math.cos(t*77)*sh});courtyard(t,{linA:.5});prints(OLDPRINTS);
    const p=padAt(t),hit=t>=S.IMP;if(hit)hole(0,10,{spray:clamp(t-S.IMP,0,1.2)});
    const lk=clamp((t-S.IMP-.1)/.85,0,1),lp=t<S.IMP?walkPose(t*7+1.6):lk<.25?P_PANIC:lerpPose(P_PANIC,P_FLAT,ease((lk-.25)/.75));
    const xp=t<S.IMP?walkPose(t*7):t<S.IMP+.5?P_RECOIL:lerpPose(P_RECOIL,P_KNEEL,ease((t-S.IMP-.5)/.6));
    people(t,[{x:xbX(t),z:10.05,fn:()=>xbW(xbX(t),10.05,xp,t,{f:1,eyes:hit?'big':'dot',look:hit?[.6,-.3]:[.5,0]})},{x:laoX(t),z:9.75,fn:()=>laoW(laoX(t),9.75,lp,t,{f:-1,eyes:hit?'big':'dot',mouth:hit?'o':Math.floor(t*11)%2?'o':'flat',rot:t>S.IMP+.3?-.15*ease((t-S.IMP-.3)/.6):0})}]);
    if(!hit)padlockAt(p.x,p.y,p.z,{big:1.6,rot:t*5.5});else padlockAt(0,.08,10,{big:1.1,rot:-1.2,tag:false});snowfall(t);return{inv:t>=S.IMP&&t<S.IMP+.07}}});
seg('POV','INS',{out:true,scene(t,u){const k=ease(u/1.5),sh=Math.max(0,1-u/1.2)*6;cam3({x:.2,y:1.6,z:10.4,pitch:lerp(.25,1.3,k),f:lerp(900,2100,ease((u-.9)/.9)),ox:Math.sin(t*60)*sh,oy:Math.cos(t*53)*sh});courtyard(t,{linA:.5,swing:1.4});snowfall(t,1.2,{box:14,speed:1.3});return{}}});
seg('INS','PANEL',{out:true,scene(t,u){lookAt(.55,.32,11.15,0,.06,10,1700);courtyard(t,{linA:0});hole(0,10,{rim:1.2});const grab=clamp((u-1.0)/.25,0,1),lift=clamp((u-1.15)/.3,0,1);
    padlockAt(0,.08+lift*.5,10+lift*.3,{big:1.15,rot:-1.2+lift*1.0,tagFlip:t*3});
    if(u>.75){const p=P3(0,.1+lift*.5,10+lift*.3);if(p){const hx=lerp(W+80,p[0]+40,ease((u-.75)/.3)),hy=lerp(H+60,p[1]+40,ease((u-.75)/.3));G.save();G.translate(hx,hy);G.rotate(-.65);G.lineJoin='round';G.lineCap='round';G.fillStyle='#0A0B0E';G.strokeStyle=C.white;
      G.lineWidth=9;G.beginPath();G.moveTo(40,30);G.lineTo(700,30);G.moveTo(40,-30);G.lineTo(700,-30);G.stroke();
      G.beginPath();rr(-70,-46,120,92,40);G.fill();G.stroke();G.beginPath();G.ellipse(-10,-52+grab*18,22,40,-.9+grab*.6,0,7);G.fill();G.stroke();
      for(let i=0;i<3;i++){G.beginPath();G.moveTo(-60,-28+i*26);G.lineTo(-92+grab*26,-26+i*26);G.stroke()}G.restore()}}
    snowfall(t,.9,{box:8});return{}}});
seg('PANEL','TITLE',{scene(t,u){panel2D(t,[{t0:S.PANEL+.25,s:'四、林是凶手。',col:'#FF7A6C',sz:96,rate:10},{t0:S.PANEL+1.05,s:'见到她，立即上报。',sz:64,rate:16}],{});return{}}});
seg('TITLE','CC1',{scene(t,u){if(u>2.05&&u<2.25)flashFwd('ice',t);else if(u>2.35&&u<2.55)flashFwd('face',t);else titleCard(t,u);return{}}});
/* the scene ------------------------------------------------------------ */
seg('CC1','PACE',{out:true,cctv:()=>1,scene(t){cam3(CCTV_CAM);courtyard(t,{linA:1});prints(OLDPRINTS);hole(0,10);people(t,[{x:-1,z:10.4,fn:()=>laoW(-1,10.4,P_FLAT,t,{f:-1,eyes:'dot'})},{x:.7,z:10.3,fn:()=>xbW(.7,10.3,P_KNEEL,t,{f:-1,look:[-.5,.2]})}]);puff('lao',t,0,.8);puff('xb',t,1,.8);snowfall(t);return{}},
  ui(t){Acctvhud(1,t,{cam:'抛物区 · 中庭-01',tc:tc(2,41,5)+t-S.CC1});liveUI(t)}});
seg('PACE','ARR',{out:true,scene(t,u){const wk=clamp((u-.2)/4.2,0,1),zz=lerp(10,.9,wk);lookAt(-7.4,2.2,5.6+lerp(.8,-.8,wk),0,.9,5.6+lerp(.8,-.8,wk),1080);courtyard(t,{linA:.5});prints(OLDPRINTS);prints(walkPrints(.2,10,.2,zz,.75));hole(0,10);
    for(let m=1;m<=10;m++){if(u<.2+(m/10)*4.2)break;const p=P3(.55,0,10-m*.91);if(p&&p[3]>6){G.fillStyle='rgba(242,196,107,.8)';G.fillRect(p[0]-p[3]*.15,p[1],p[3]*.3,2);ptxt(m+' m',p[0]+p[3]*.25,p[1]+8,{f:MONO,w:700,sz:Math.round(clamp(p[3]*.13,20,40)),c:CHALK})}}
    for(const[ts,x]of[[17.6,-.5],[19.0,.9],[20.3,.2],[21.4,-.9]]){const dt=t-ts;if(dt>-1.2&&dt<0){const y=-dt*-dt*5+0;const yy=5*dt*dt;const p=P3(x,yy,.35);if(p){G.fillStyle='rgba(225,236,246,.9)';G.beginPath();G.arc(p[0],p[1],Math.max(2,p[3]*.09),0,7);G.fill()}}if(dt>=0&&dt<.8)hole(x,.35,{spray:dt,a:.7,rim:.6})}
    xbW(.2,zz,u<4.4?walkPose(u*5.4):P_STILL,t,{f:-1,look:u>4.6?[.5,.1]:[-.3,0]});snowfall(t);return{}},ui(t){liveUI(t)}});
seg('ARR','WAKE',{out:true,scene(t){lookAt(5.2,1.9,13.8,9.4,.7,4.2,1150);courtyard(t,{linA:.5});prints(OLDPRINTS);prints(feiPrints(t));hole(0,10);
    const[wx,wz]=walkAt(DOORP,WANGP,WANG0,WANG1,t),[fx,fz,fk]=walkAt(DOORP,FEIP,FEI0,FEI1,t);
    people(t,[{x:-1,z:10.4,fn:()=>laoW(-1,10.4,P_FLAT,t,{f:-1})},{x:.7,z:10.3,fn:()=>xbW(.7,10.3,P_KNEEL,t,{f:1,look:[.6,0]})},{x:wx,z:wz,fn:()=>wangDraw(wx,wz,walkPose(t*4.6),t,{f:-1,steam:true})},
      ...(fk>0?[{x:fx,z:fz,fn:()=>feiW(fx,fz,runPose(t*9),t,{f:-1,front:false})}]:[])]);snowfall(t);return{}},ui(t){liveUI(t)}});
/* the wrong deduction --------------------------------------------------- */
seg('WAKE','BEAM',{out:true,scene(t,u){lookAt(2.2,1.2,15.2,.4,.8,10.2,1150);courtyard(t,{linA:.5});prints(OLDPRINTS);prints(feiPrints(t));hole(0,10);const[wx,wz]=walkAt(DOORP,WANGP,WANG0,WANG1,t),[fx,fz]=walkAt(DOORP,FEIP,FEI0,FEI1,t);
    const sk=ease((u-.2)/.8);people(t,[{x:-1,z:10.4,fn:()=>laoW(-1,10.4,lerpPose(P_FLAT,P_SITUP,sk),t,{f:1,rot:0})},{x:.7,z:10.3,fn:()=>xbW(.7,10.3,P_KNEEL,t,{f:-1,look:[-.6,0]})},
      {x:wx,z:wz,fn:()=>wangDraw(wx,wz,wz<9.3?walkPose(t*4.6):P_THERMOS,t,{f:-1,steam:true})},{x:fx,z:fz,fn:()=>feiW(fx,fz,fz<9.8?runPose(t*9):P_NOODLE,t,{f:-1})}]);puff('lao',t,.3);snowfall(t);return{}},ui(t){liveUI(t)}});
function beam3(a,{len=1}={}){const s=P3(0,.25,9.75),e=P3(0,40*len,10-10*len);if(!s||!e)return;G.save();G.globalCompositeOperation='lighter';const g=G.createLinearGradient(s[0],s[1],e[0],e[1]);g.addColorStop(0,`rgba(255,246,220,${.55*a})`);g.addColorStop(1,`rgba(255,246,220,${.08*a})`);
  const ang=Math.atan2(e[1]-s[1],e[0]-s[0])+Math.PI/2,w0=7,w1=Math.max(10,e[3]*(.2+1.1*len));G.fillStyle=g;G.beginPath();G.moveTo(s[0]+Math.cos(ang)*w0,s[1]+Math.sin(ang)*w0);G.lineTo(e[0]+Math.cos(ang)*w1,e[1]+Math.sin(ang)*w1);G.lineTo(e[0]-Math.cos(ang)*w1,e[1]-Math.sin(ang)*w1);G.lineTo(s[0]-Math.cos(ang)*w0,s[1]-Math.sin(ang)*w0);G.closePath();G.fill();
  if(len>=1)glowPool(e[0],e[1],Math.max(40,e[3]*2.2),'#FFF6DC',.5*a);G.restore()}
seg('BEAM','TILT',{out:true,scene(t,u){lookAt(-2.4,1.0,13.9,0,5.0,6.6,1050);courtyard(t,{linA:.5});prints(OLDPRINTS);hole(0,10);
    people(t,[{x:-.5,z:10.5,fn:()=>laoW(-.5,10.5,P_TORCH,t,{f:-1,look:[-.4,.6]})},{x:.9,z:10.5,fn:()=>xbW(.9,10.5,P_STILL,t,{f:-1,look:[-.4,.5]})},{x:WANGP[0],z:WANGP[1],fn:()=>wangDraw(WANGP[0],WANGP[1],P_THERMOS,t,{f:-1,steam:true})},{x:FEIP[0],z:FEIP[1],fn:()=>feiW(FEIP[0],FEIP[1],P_NOODLE,t,{f:-1})}]);
    beam3(clamp((u-.3)/.3,0,1),{len:ease((u-.4)/1.8)});snowfall(t);return{}},ui(t){liveUI(t)}});
seg('TILT','ACCUSE',{out:true,scene(t,u){const k=ease(u/2.2);cam3({x:.9,y:.7,z:11.8,pitch:lerp(.55,1.2,k),f:950});courtyard(t,{linA:.45});hole(0,10);beam3(1);snowfall(t,1,{box:16});
    const p=P3(0,FL(14)+1.6,0);if(p&&u>1.6){const a=clamp((u-1.6)/.3,0,1);G.save();G.globalAlpha=a;G.strokeStyle=C.red;G.lineWidth=4;G.beginPath();G.arc(p[0],p[1],p[3]*1.8+10*Math.sin(t*8),0,7);G.stroke();G.restore();ptxt('14 楼',p[0]+p[3]*2.2,p[1]+14,{f:SERIF,w:900,sz:48,c:'#FF7A6C',a})}return{}},ui(t){liveUI(t)}});
const groupCam=()=>lookAt(2.6,1.5,16.4,.9,1.15,10,1150);
seg('ACCUSE','BOARD',{out:true,scene(t,u){groupCam();courtyard(t,{linA:.5});prints(OLDPRINTS);prints(feiPrints(t));hole(0,10);
    people(t,[{x:-.5,z:10.5,fn:()=>laoW(-.5,10.5,P_POINTUP,t,{f:-1,eyes:'big'})},{x:.9,z:10.6,fn:()=>xbW(.9,10.6,P_STILL,t,{f:-1,look:[-.6,.2]})},{x:WANGP[0],z:WANGP[1],fn:()=>wangDraw(WANGP[0],WANGP[1],u>1.8?P_NOD:P_THERMOS,t,{f:-1,steam:true})},{x:FEIP[0],z:FEIP[1],fn:()=>feiW(FEIP[0],FEIP[1],P_NOODLE,t,{f:-1})}]);snowfall(t);return{}},ui(t){liveUI(t)}});
seg('BOARD','ASK',{ana:true,scene(t,u){caseBoard(t,u);return{}},ui(t){}});
seg('ASK','RULES',{out:true,scene(t,u){lookAt(1.5,1.52,12.5,.9,1.48,10.6,1500,{ox:-260});courtyard(t,{linA:.5});xbW(.9,10.6,P_STILL,t,{f:-1,look:[-.3,.4]});G.fillStyle='rgba(0,0,0,.25)';G.fillRect(0,0,W,H);snowfall(t,1,{box:8});return{}},ui(t){liveUI(t,{tags:false})}});
seg('RULES','LOBBY',{scene(t,u){panel2D(t,[{t0:S.RULES+.1,s:'一、听到头顶有响动，立刻贴墙站好。',sz:54,rate:40},{t0:S.RULES+.5,s:'二、不要捡从天上掉下来的东西。',sz:54,rate:40,hl:S.RULES+2.2,hlCol:C.red},
    {t0:S.RULES+.9,s:'三、雪停之前，任何人不得离开抛物区。',sz:54,rate:40},{t0:S.RULES,s:'四、林是凶手。见到她，立即上报。',sz:54,rate:200,col:'#FF7A6C'}]);
  if(u>2.2){const k=clamp((u-2.2)/.3,0,1);padlock2D(1560,560,900,-.4,k,true,t*3)}return{}},ui(t){Acap('……我已经捡了。',W/2,1010,clamp((t-S.RULES-2.4)/.3,0,1),{sz:44,c:CHALK})}});
/* lobby + log --------------------------------------------------------------- */
seg('LOBBY','LOG',{scene(t,u){camC(.4,1.25,255);lobby(t);const fp=P_NOODLE;const P=feiDraw2D(-.9,fp,t);G.save();if(u>1.4){const k=clamp((u-1.4)/.5,0,1),x=X(-.75)+k*30,y=lerp(Y(.9),Y(0)-8,k*k);G.fillStyle='#D9D2C2';G.fillRect(x,y-22,30,44);G.fillStyle=C.red;G.fillRect(x,y-8,30,10)}G.restore();
    const xp=xbaiDraw(2.55,0,P_REACH,t,{neg:true,f:1,look:[.4,.1],mouth:mouthOf('xb',t,null,DLG)});rec('xb',xp,P_REACH,false);return{}},ui(t){liveUI(t,{tags:false})}});
function feiDraw2D(x,pose,t){const P=afei(x,pose,t,{front:true,f:1,mouth:mouthOf('fei',t,'smirk',DLG),shadow:true});rec('fei',P,pose,false);cup2D(...P(pose.fHa),L(1.6),0,1);return P}
seg('LOG','BOOTH',{scene(t,u){logScreen(t,[[S.LOG+.2,'02:41:07   7F → 1F     0.0 kg',{hot:true,hotT:S.LOG+1.4}],[S.LOG+.9,'02:43:30   4F → 1F    70.0 kg',{hot:true,hotT:S.LOG+4.2,col:C.green}]],{cam:clamp((u-1.6)/.3,0,1)});return{}},
  ui(t,u){Aclues(t,CLUES,1,{total:6,notes:false});Ainner(t,INNER,1);Acap('阿飞：看，70 公斤，是我！',W/2-200,860,clamp((u-4.6)/.2,0,1)*(1-clamp((u-6.2)/.2,0,1)),{sz:40,c:'#E8B85A'})}});
/* booth + replay + strobe ------------------------------------------------------ */
seg('BOOTH','REPLAY',{scene(t,u){booth(t);camC(-3.2,1.1,300);const P=xbaiDraw(-.6,0,P_LEAN,t,{neg:true,f:1,look:[.3,.4]});rec('xb',P,P_LEAN,false);return{}},ui(t){liveUI(t,{tags:false})}});
function replayTau(u){if(u<.4)return 1.76;const st=Math.min(6,Math.floor((u-.4)/.35));return 1.76+st*.04}
seg('REPLAY','STROBE',{cctv:()=>1,scene(t,u){cam3(CCTV_CAM);const tau=replayTau(u),y=20-5*tau*tau;courtyard(t,{linA:1});prints(OLDPRINTS.filter(q=>q[0]<-.2));
    people(t,[{x:xbX(0)+.0,z:10.05,fn:()=>xbW(-.7,10.05,walkPose(tau*7),t)},{x:.7,z:9.75,fn:()=>laoW(.7,9.75,walkPose(tau*7+1.6),t,{f:-1})}]);
    if(tau<2){padlockAt(0,y,5*tau,{big:3,tag:false});mugWorld(0,y,.35,{a:.9})}else{hole(0,10,{spray:.08});hole(0,.35,{spray:.08,a:.9,rim:.6});
      const a=clamp((u-2.9)/.25,0,1);for(const[x,z,lab]of[[0,10,'锁头'],[0,.35,'墙根？']]){const p=P3(x,.3,z);if(p){G.save();G.globalAlpha=a;G.strokeStyle=C.red;G.lineWidth=5;G.beginPath();G.arc(p[0],p[1],46,0,7);G.stroke();G.restore();ptxt(lab,p[0]+56,p[1]-40,{f:SERIF,w:900,sz:44,c:'#FF7A6C',a})}}}
    return{}},ui(t,u){const tau=replayTau(u);Acctvhud(1,t,{cam:'回放 · 中庭-01',tc:tc(2,40,52)+tau,blink:false});txt('02:40:5'+(tau<2?'3.':'4.')+String(Math.round(((tau+52)%1)*100)%100).padStart(2,'0')+'   逐帧 ▶|',W-90,H-150,{f:MONO,w:700,sz:40,c:'#F6F3EC',al:'right'});Aclues(t,CLUES,1,{total:6,notes:false})}});
seg('STROBE','DIG',{ana:true,scene(t,u){anaStrobe(t,u,1);return{}},ui(t){Aclues(t,CLUES,1,{total:6,notes:false})}});
/* wall foot: the mug ----------------------------------------------------------- */
seg('DIG','MUGCU',{out:true,scene(t,u){lookAt(2.4,1.0,3.9,.1,.55,.4,1250);courtyard(t,{linA:.5});prints(walkPrints(.4,9.6,.5,1.2,.75));const dp=u<2.4?(Math.floor(u*4)%2?P_DIG:P_KNEEL):P_KNEEL;
    const P=xbW(.55,.95,dp,t,{f:-1,look:[-.6,.6]});if(u<2.4){const r=rng(Math.floor(t*10));for(let i=0;i<5;i++){const p=P3(.1+r()*.5,r()*.6,.4+r()*.4);if(p){G.fillStyle='rgba(230,240,250,.7)';G.beginPath();G.arc(p[0],p[1],3+r()*4,0,7);G.fill()}}}
    if(u>=2.4&&P){const h=P(P_KNEEL.fHa);mug2D(h[0],h[1]-20,L(1.4),-.2,1,1)}snowfall(t);return{}},ui(t){liveUI(t,{tags:false})}});
seg('MUGCU','UP',{scene(t,u){G.fillStyle='#07090C';G.fillRect(0,0,W,H);glowPool(W/2,H/2,700,'#3A4A60',.35);snow2D(t,.6,60);const ms=3600+u*120;mug2D(W/2+120,H/2-10,ms,-.12,1,1);G.fillStyle='rgba(226,236,246,.85)';G.beginPath();G.ellipse(W/2+80,H/2-10-ms*.06,ms*.05,ms*.012,-.12,0,7);G.fill();return{}},ui(t){liveUI(t,{tags:false})}});
seg('UP','RUN',{out:true,scene(t,u){const k=ease(u/3.4),z2=ease((u-3.2)/2.6);cam3({x:.4,y:1.0,z:lerp(3,18,k),pitch:lerp(.12,.92,k)+lerp(0,.25,z2),f:lerp(780,4200,z2*z2)});courtyard(t,{linA:.45,icicles:1});snowfall(t,1,{box:12});
    const la=clamp((u-2.4)/.3,0,1)*(1-clamp((u-3.5)/.3,0,1));for(const[n,lab,col]of[[7,'7F · 锁头的窗',CHALK],[14,'14 楼 · 开着的窗',C.red]]){const p=P3(1.3,FL(n)+1.6,0);if(p&&p[1]>40&&p[1]<H-40)ptxt(lab,p[0],p[1],{f:SERIF,w:900,sz:44,c:col,a:la})}
    if(u>5.2){const p=P3(0,ROOF-2.4,.5);if(p)ptxt('冰柱 · 离地 45 m',p[0]-330,p[1]+260,{f:SERIF,w:900,sz:60,c:ICE,a:clamp((u-5.2)/.3,0,1)})}return{}},ui(t){liveUI(t,{tags:false})}});
/* archive ---------------------------------------------------------------------- */
seg('RUN','ARCH',{scene(t,u){stairs(t,u,{from:1,to:7,dur:2.2});camC(0,1.0,300);const P=xbaiDraw(-2.2+u*.6,0,runPose(t*10),t,{neg:true,f:1});rec('xb',P,runPose(t*10),false);return{}},ui(t){liveUI(t,{tags:false})}});
seg('ARCH','FILE',{scene(t,u){archive(t,{open16:clamp((u-.4)/.3,0,1),open17:clamp((u-1.4)/.3,0,1)});camC(-1.6,1.05,280);const P=xbaiDraw(-.45,0,u<1.6?P_STILL:P_REACH,t,{neg:true,f:-1,look:[-.6,.2]});rec('xb',P,P_STILL,false);return{}},ui(t){liveUI(t,{tags:false})}});
seg('FILE','LOOK',{scene(t,u){fileInsert(t,u,{stamp:clamp((u-1.2)/.5,0,1)});return{}},ui(t){Aclues(t,CLUES,1,{total:6,notes:false});seriesBadge(1)}});
function gatherZ(t){return lerp(6,.75,ease((t-S.LOOK)/3.2))}
seg('LOOK','CUP',{out:true,scene(t,u){cam3({x:1.2,y:1.1,z:16.5,yaw:-.05,pitch:lerp(.5,.62,u/5),f:680});courtyard(t,{linA:.4,archLit:1});prints(OLDPRINTS);hole(0,10);const gz=gatherZ(t);
    people(t,[{x:-1,z:gz,fn:()=>laoW(-1,gz,walkPose(t*4),t,{f:-1})},{x:.4,z:gz+.2,fn:()=>wangDraw(.4,gz+.2,P_HANDSBACK,t,{f:1})},{x:1.6,z:gz,fn:()=>feiW(1.6,gz,walkPose(t*4+2),t,{f:-1})}]);const wq=P3(0,FL(7)+WIN.y0,.05);if(wq){CAM={ox:wq[0],oy:wq[1],S:wq[3],sx:0,sy:0};stick2({x:0,y:-.2,j:P_STILL,front:true,hat:true,eyes:'dot',lwM:.06,col:'#101216'})}
    const la=clamp((u-.8)/.4,0,1),pg=P3(.3,.9,gz),pe=P3(.3,ROOF-1,.5),pw=P3(0,FL(7)+1.6,0);if(pg&&pe&&la>0){dash(pe[0],pe[1]+30,pg[0],pg[1]-60,'rgba(159,211,242,.7)',la,3,[10,12]);ptxt('冰柱 · 45 m',pe[0]+30,pe[1]+60,{f:SERIF,w:900,sz:46,c:ICE,a:la});ptxt('墙根',pg[0]+70,pg[1]+10,{f:SERIF,w:900,sz:46,c:'#FF7A6C',a:la});if(pw)ptxt('7F · 小白',pw[0]+40,pw[1]+10,{f:SERIF,w:900,sz:36,c:CHALK,a:la})}
    snowfall(t,1,{box:14});return{}},ui(t){liveUI(t,{tags:false})}});
/* the flash ------------------------------------------------------------------------ */
const CUP_T=S.CUP+.35;function cupAt(t){const tau=clamp(t-(CUP_T-1),0,1);return{x:-4,y:5-5*tau*tau,z:2*tau}}
seg('CUP','FEIWIN',{out:true,scene(t,u){lookAt(-.4,1.35,7.6,-2.6,1.0,1.2,1150);courtyard(t,{linA:.4,stairLit:1});prints(walkPrints(-1,6,-1,.8,.75));const c=cupAt(t);
    if(t<CUP_T){const p=P3(c.x,c.y,c.z);if(p)cup2D(p[0],p[1],p[3]*1.6,t*6,1)}else{hole(-4,2,{spray:clamp(t-CUP_T,0,1),rim:.7});const p=P3(-4,.08,2);if(p)cup2D(p[0],p[1],p[3]*1.2,-1.3,1)}
    people(t,[{x:.4,z:.75,fn:()=>wangDraw(.4,.75,P_HANDSBACK,t,{f:-1})},{x:1.6,z:.75,fn:()=>feiW(1.6,.75,P_STILL,t,{f:-1,alpha:0})},{x:-2.1,z:.9,fn:()=>laoW(-2.1,.9,u>.6?P_POINTUP:P_RECOIL,t,{f:-1,eyes:'big'})}]);snowfall(t);return{}},ui(t){liveUI(t,{tags:false})}});
seg('FEIWIN','FLASH',{out:true,scene(t,u){lookAt(-4,4.3,4.6,-4,4.6,0,1300);courtyard(t,{linA:0,stairLit:1});const q=winQuad(-4,2);G.save();if(poly3(q)){G.fillStyle='rgba(236,226,196,.6)';G.fill();G.clip();at3(-4,-.15,FL(2));const P=afei(0,P_LEAN,t,{front:true,f:-1,mouth:mouthOf('fei',t,'smirk',DLG)});rec('fei',P,P_LEAN,false);
      const h=P(P_LEAN.fHa);G.strokeStyle='#F2EFE9';G.lineWidth=5;G.beginPath();G.moveTo(h[0],h[1]);G.lineTo(h[0]-26,h[1]-6);G.stroke();glowPool(h[0]-28,h[1]-6,20,'#FF7A4A',.9)}G.restore();snowfall(t);return{}},ui(t){liveUI(t,{tags:false})}});
seg('FLASH','THINK',{out:true,scene(t,u){lookAt(10.6,1.5,4.2,11.6,1.45,1.6,1500,{ox:-220});courtyard(t,{linA:.4});xbW(11.6,1.6,P_STILL,t,{f:-1,eyes:u>.4?'big':'dot',look:[-.3,.2]});snowfall(t,1,{box:8});
    if(u>.4){const r=rng(5);for(const[s,x,y]of[['tanθ',1200,300],['2h / x',1430,520],['× 2',1180,760],['x / 2',1560,330]]){const k=clamp((u-.6-r()*.6)/.4,0,1);txt(s,x+Math.sin(t+x)*10,y-(u-.6)*14,{f:MATH,w:'italic 400',sz:64,c:CHALK,a:k*.8})}}return{}},
  ui(t,u){flashFX(u-.4,clamp((u-.4)*10,0,1)*(1-clamp((u-4.4)/.4,0,1)));liveUI(t,{tags:false})}});
seg('THINK','SHOW1',{ana:true,scene(t,u){thinkCard(t,u,CLUES);return{}},ui(){}});
/* the deduction show -------------------------------------------------------------------- */
const LINE=[{k:'lao',x:-1.2},{k:'wang',x:.3},{k:'fei',x:1.7}];
function wallGroup(t,{flat=0,poses={},drag=0,wangA=1,unmask=0}={}){const L1=[{x:-1.2,z:.75-0,fn:()=>laoW(-1.2+drag*.2,.75+drag*2.3,poses.lao||(flat?P_WALLFLAT:P_STILL),t,{f:1,eyes:flat?'big':'dot'})},
    {x:.3,z:.75,fn:()=>wangDraw(.3,.75,poses.wang||P_HANDSBACK,t,{f:1,alpha:wangA,unmask,mouth:'smile',thermos:poses.therm!==false})},{x:1.7,z:.75,fn:()=>feiW(1.7,.75+(poses.feiZ||0),poses.fei||(flat?P_WALLFLAT:P_STILL),t,{f:-1})}];return L1}
const showCam=()=>lookAt(-.9,1.6,7.6,.9,1.15,1.6,1120);const XBS=[2.9,3.9];
seg('SHOW1','SHOW2',{out:true,scene(t,u){lookAt(1.0,1.6,9.6,.3,1.2,.8,1150);courtyard(t,{linA:.45});people(t,[...wallGroup(t),{x:.6,z:4.2,fn:()=>xbW(.6,4.2,P_STILL,t,{f:-1,alpha:1})}]);snowfall(t);return{}},ui(t){liveUI(t,{tags:false})}});
seg('SHOW2','S1',{out:true,scene(t,u){lookAt(.6,1.55,2.0,.6,1.45,4.2,1500,{ox:380});courtyard(t,{linA:.45});xbW(.6,4.2,P_PRESENT,t,{f:1,look:[0,0]});snowfall(t,1,{box:8});return{}},
  ui(t,u){liveUI(t,{tags:false});chalk('物理，',W/2-470,470,(u-.15)*16,110,'center',clamp((u-.15)/.15,0,1));chalk('不会说谎。',W/2-470,620,(u-.55)*16,110,'center',clamp((u-.55)/.15,0,1))}});
seg('S1','S2',{ana:true,scene(t,u){anaS1(t,u);return{}},ui(t){Aclues(t,CLUES,1,{total:6,notes:false})}});
seg('S2','REACT2',{ana:true,scene(t,u){anaS2(t,u);return{}},ui(t){Aclues(t,CLUES,1,{total:6,notes:false,pulse:t>138.6?['②']:[]})}});
const S3P=()=>[...wallGroup(T_),{x:XBS[0],z:XBS[1],fn:()=>xbW(XBS[0],XBS[1],XBP,T_,{f:-1,look:[-.4,0]})}];let T_=0,XBP=P_STILL;
seg('REACT2','S3',{out:true,scene(t,u){showCam();courtyard(t,{linA:.45});T_=t;XBP=P_STILL;people(t,[...wallGroup(t,{poses:{lao:P_PANIC}}),{x:XBS[0],z:XBS[1],fn:()=>xbW(XBS[0],XBS[1],P_STILL,t,{f:-1,look:[-.5,0]})}]);snowfall(t);return{}},ui(t){liveUI(t,{tags:false})}});
seg('S3','S4',{out:true,scene(t,u){showCam();courtyard(t,{linA:.45});people(t,[...wallGroup(t,{poses:{fei:u>2.4&&u<4?P_RELIEF:P_STILL,wang:u>3.9?P_THERMOS:P_HANDSBACK}}),{x:XBS[0],z:XBS[1],fn:()=>xbW(XBS[0],XBS[1],P_GESTURE,t,{f:-1})}]);snowfall(t);return{}},
  ui(t,u){liveUI(t,{tags:false});const k=clamp((u-.3)/.3,0,1)*(1-clamp((u-3.6)/.3,0,1));G.save();G.globalAlpha=k;G.fillStyle='rgba(3,5,7,.92)';rr(W-860,120,760,96,12);G.fill();G.restore();txt('02:41:07   7F → 1F    0.0 kg',W-830,182,{f:MONO,w:700,sz:38,c:'#FF8C80',a:k})}});
seg('S4','S5A',{out:true,scene(t,u){showCam();courtyard(t,{linA:.45});people(t,[...wallGroup(t,{poses:{wang:u>6.3?P_THERMOS:P_HANDSBACK}}),{x:XBS[0],z:XBS[1],fn:()=>{const P=xbW(XBS[0],XBS[1],u>4.9?P_POINTB:P_GESTURE,t,{f:-1});if(P&&u>4.9){const h=P(P_POINTB.fHa);mug2D(h[0],h[1]-24,L(1.5),.1,1,1)}}}]);snowfall(t);
    if(u<2.4){/* mini strobe inset */const a=clamp(u/.3,0,1)*(1-clamp((u-2.1)/.3,0,1));G.save();G.globalAlpha=a;G.fillStyle='rgba(3,5,7,.9)';rr(120,140,520,360,14);G.fill();G.restore();const sv=SEC;SEC={x0:200,gy:460,S:14};arcPath(20,5,1,CHALK,a,{w:3});lineGrow(SX(0)+6,SY(20),SX(0)+6,SY(0),ICE,1,a,3);dot(SX(10),SY(0),8,CHALK,a);dot(SX(0)+6,SY(0),8,ICE,a);Acap('同一帧落地',420,190,a,{sz:30});SEC=sv}return{}},ui(t){liveUI(t,{tags:false})}});
seg('S5A','REPLAY5',{out:true,scene(t,u){showCam();courtyard(t,{linA:.45});people(t,[...wallGroup(t),{x:XBS[0],z:XBS[1],fn:()=>xbW(XBS[0],XBS[1],P_STILL,t,{f:-1,look:[-.5,.1]})}]);snowfall(t);return{}},ui(t){liveUI(t,{tags:false})}});
seg('REPLAY5','S5B',{cctv:()=>1,scene(t,u){cam3(CCTV_CAM);courtyard(t,{linA:1});prints(OLDPRINTS);hole(0,10);const k=clamp(u/3.6,0,1),wx=lerp(DOORP[0],7.0,k),wz=lerp(DOORP[1],4.6,k);
    people(t,[{x:-1,z:10.4,fn:()=>laoW(-1,10.4,P_FLAT,t,{f:-1})},{x:.7,z:10.3,fn:()=>xbW(.7,10.3,P_KNEEL,t,{f:-1})},{x:wx,z:wz,fn:()=>wangDraw(wx,wz,walkPose(t*4.6),t,{f:-1})}]);
    if(u>.8){const a=clamp((u-.8)/.3,0,1);for(let i=1;i<=5;i++){const kk=k-i*.08;if(kk<0)continue;const p=P3(lerp(DOORP[0],7,kk),0,lerp(DOORP[1],4.6,kk));if(p){G.save();G.globalAlpha=a;G.strokeStyle=C.red;G.lineWidth=3;G.beginPath();G.arc(p[0],p[1],12,0,7);G.stroke();G.restore()}}
      const p=P3(wx,0,wz);if(p)ptxt('脚印：0',p[0]+30,p[1]+60,{f:SERIF,w:900,sz:48,c:'#FF7A6C',a})}
    if(u>1.9){const a=clamp((u-1.9)/.3,0,1),p=P3(0,FL(14)+1.6,0);if(p){G.save();G.globalAlpha=a;G.strokeStyle=ICE;G.lineWidth=3;G.strokeRect(p[0]-30,p[1]-40,60,70);G.restore();ptxt('林 · 一直在 14 楼窗口',p[0]+46,p[1]+10,{f:SERIF,w:900,sz:40,c:ICE,a})}}snowfall(t);return{}},
  ui(t,u){Acctvhud(1,t,{cam:'回放 · 中庭-01',tc:tc(2,41,20)+u,blink:false});Aclues(t,CLUES,1,{total:6,notes:false})}});
seg('S5B','UNMASK',{out:true,scene(t,u){showCam();courtyard(t,{linA:.45});people(t,[...wallGroup(t),{x:XBS[0],z:XBS[1],fn:()=>xbW(XBS[0],XBS[1],u>1.6?P_POINTB:P_STILL,t,{f:-1})}]);snowfall(t);return{}},ui(t){liveUI(t,{tags:false})}});
seg('UNMASK','CRACK',{out:true,scene(t,u){lookAt(.9,1.58,2.9,.3,1.5,.75,1600,{ox:-180});courtyard(t,{linA:.45});const um=ease((u-.5)/1.4);wangDraw(.3,.75,P_HANDSBACK,t,{f:1,unmask:um,mouth:'smile',look:[.3,0]});G.fillStyle=`rgba(0,0,0,${.2*um})`;G.fillRect(0,0,W,H);snowfall(t,.8,{box:6});return{}},
  ui(t,u){liveUI(t);txt('02:59:57',150,1010,{f:MONO,w:700,sz:44,c:'rgba(242,239,233,.75)',al:'center',a:clamp((u-3.4)/.3,0,1)})}});
/* climax ------------------------------------------------------------------------------- */
function iceSpears(a=1){G.save();G.globalAlpha*=a;for(const ic of ICE_L){if(Math.abs(ic.x)>9)continue;const p=P3(ic.x,0,.45+(hash(ic.x)-.5)*.3);if(!p)continue;const s=p[3];G.fillStyle='rgba(206,226,240,.8)';G.beginPath();G.moveTo(p[0]-s*ic.w,p[1]-s*ic.len*.55);G.lineTo(p[0]+s*ic.w,p[1]-s*ic.len*.5);G.lineTo(p[0],p[1]+s*.05);G.closePath();G.fill()}G.restore()}
seg('CRACK','ICEFRZ',{out:true,scene(t,u){const sh=t>T_CRACK&&t<T_CRACK+.4?6:0;cam3({x:1.2,y:1.1,z:16.5,yaw:-.05,pitch:.6,f:680,ox:Math.sin(t*80)*sh});const tau=iceTau(t);courtyard(t,{linA:.45,iceFall:tau});
    if(t>T_CRACK){for(const ic of ICE_L){if(Math.abs(ic.x)>8)continue;const p=P3(ic.x,ROOF-.1,.45);if(p){G.strokeStyle=`rgba(255,255,255,${.6*Math.max(0,1-(t-T_CRACK)/.6)})`;G.lineWidth=2;G.beginPath();G.moveTo(p[0]-6,p[1]);G.lineTo(p[0]+6,p[1]+3);G.stroke()}}}
    people(t,wallGroup(t,{flat:u>1.2?1:0}));snowfall(t);if(t>T_CRACK&&t<T_CRACK+.3){G.fillStyle='rgba(230,240,250,.25)';G.fillRect(0,0,W,H)}return{}},ui(t,u){liveUI(t,{tags:false});if(t>T_CRACK)Acap('慢放 ×0.3',W/2,90,1,{c:CHALK,sz:34})}});
seg('ICEFRZ','RUN2',{ana:true,scene(t,u){anaIce(t,u);return{}},ui(t,u){Abet(t,S.ICEFRZ+2.9,S.ICEFRZ+4.3,S.RUN2+.1,'冰柱断了。你押哪个？','贴墙站好（守则一）','离开墙根','B',1,{y:720})}});
seg('RUN2','AFTER',{out:true,scene(t,u){const hit=t>=T_ICEHIT,sh=hit&&t<T_ICEHIT+.45?(1-(t-T_ICEHIT)/.45)*18:0;lookAt(3.0,1.35,7.8,.2,1.4,1.2,1100,{ox:Math.sin(t*90)*sh,oy:Math.cos(t*70)*sh});const tau=iceTau(t);
    courtyard(t,{linA:.45,iceFall:hit?null:tau,icicles:hit?0:1});if(hit){iceSpears();for(let x=-3;x<=3;x+=1.5)hole(x,.45,{spray:clamp(t-T_ICEHIT,0,1.2),a:.8,rim:.5})}
    const dk=ease(u/1.6);people(t,[...wallGroup(t,{flat:1,drag:dk,poses:{lao:dk>0?P_RECOIL:P_WALLFLAT,fei:dk>.45?P_SITUP:dk>0?P_RECOIL:P_WALLFLAT,feiZ:2.1*dk}}),{x:-.6,z:3.2,fn:()=>xbW(-1.2+dk*.2+.62,.75+dk*2.3+.35,P_DRAG,t,{f:1})}]);
    snowfall(t);return{inv:hit&&t<T_ICEHIT+.07}},ui(t){liveUI(t,{tags:false})}});
seg('AFTER','CODEX',{out:true,scene(t,u){lookAt(3.0,1.35,7.8,.2,1.4,1.2,1100);courtyard(t,{linA:.45,icicles:0});iceSpears();const va=1-clamp((u-.6)/2,0,1);
    people(t,[{x:-1.5,z:3.0,fn:()=>laoW(-1.5,3.0,P_HUDDLE,t,{f:1,eyes:'big'})},{x:1.7,z:2.85,fn:()=>feiW(1.7,2.85,P_SITUP,t,{f:-1})},{x:.3,z:.75,fn:()=>{if(va>0)wangDraw(.3,.75,P_HANDSBACK,t,{f:1,unmask:1,alpha:va,thermos:u<1.6})}},{x:-.2,z:3.4,fn:()=>xbW(-.2,3.4,u>3.6?P_STILL:P_RELIEF,t,{f:1,look:[.5,0]})}]);
    if(u>1.6){const p=P3(.35,.05,.85);if(p){G.fillStyle='#C9CED6';G.save();G.translate(p[0],p[1]);G.rotate(1.3);rr(-p[3]*.05,-p[3]*.12,p[3]*.1,p[3]*.24,4);G.fill();G.restore()}}puff('xb',t,.2,1);puff('lao',t,1.1,1);snowfall(t);return{}},ui(t){liveUI(t,{tags:false})}});
seg('CODEX','DAWN',{ana:true,scene(t,u){Avoid(1,t);codex(u);return{}},ui(){}});
/* sting ------------------------------------------------------------------------------- */
function dawnSky(){G.save();G.globalCompositeOperation='screen';const g=G.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(70,86,110,.35)');g.addColorStop(1,'rgba(30,36,46,0)');G.fillStyle=g;G.fillRect(0,0,W,H);G.restore()}
function coatOn(P,pose,a=1){if(!P)return;const n=P(pose.neck),c=P(pose.chest),p=P(pose.pelvis),hr=L(.15);G.save();G.globalAlpha*=a;G.fillStyle='rgba(30,34,42,.92)';G.strokeStyle='rgba(242,239,233,.55)';G.lineWidth=2;G.beginPath();G.moveTo(n[0]-hr*1.4,n[1]+hr*.2);G.lineTo(n[0]+hr*1.4,n[1]+hr*.2);G.lineTo(p[0]+hr*1.7,p[1]);G.lineTo(p[0]-hr*1.7,p[1]);G.closePath();G.fill();G.stroke();
  G.fillStyle='#F2EFE9';rr(c[0]+hr*.6,c[1],hr*.9,hr*.5,3);G.fill();if(hr>18)txt('0416',c[0]+hr*1.05,c[1]+hr*.38,{f:MONO,w:700,sz:Math.round(hr*.32),c:'#B3261E',al:'center'});G.restore()}
const P_SITSTEP=mk({head:[.04,1.2],neck:[.03,1.05],chest:[.02,.82],pelvis:[0,.55],fKn:[.4,.6],fFt:[.44,.05],bKn:[.34,.56],bFt:[.4,.03],fEl:[.22,.72],fHa:[.38,.66],bEl:[-.1,.7],bHa:[.14,.62]});
seg('DAWN','UPWIN',{out:true,scene(t,u){lookAt(14.6,1.0,5.4,12.3,.8,1.6,1250);courtyard(t,{linA:0,lobbyLit:.6});dawnSky();prints(walkPrints(.0,2.8,12.2,1.7,.8));const P=xbW(12.3,1.6,P_SITSTEP,t,{f:1,look:u>1.4?[.4,.7]:[.4,0]});coatOn(P,P_SITSTEP);snowfall(t,.35);
    if(u>1.8&&u<3.2){const a=clamp((u-1.8)/.2,0,1)*(1-clamp((u-3.0)/.2,0,1));G.save();G.globalAlpha=a;G.fillStyle='rgba(0,0,0,.55)';G.fillRect(0,0,W,H);G.translate(W/2,H/2);G.rotate(-.05);G.fillStyle='#F2EFE9';rr(-260,-130,520,260,18);G.fill();txt('0416',0,60,{f:MONO,w:700,sz:170,c:'#B3261E',al:'center'});G.restore()}return{}},ui(t){liveUI(t,{tags:false,clues:false})}});
seg('UPWIN','SYS',{scene(t,u){lookAt(1.2,1.4,24,0,FL(14)+1.6,0,3400);courtyard(t,{linA:clamp(1-u*1.4,0,1)*.7,swing:Math.max(0,1-u*1.2),lobbyLit:.6,closeWin:ease(u/.9)});dawnSky();snowfall(t,.3);return{}},ui(){}});
seg('SYS','LAST',{scene(t,u){const e=t-S.SYS;panel2D(t,[{t0:S.SYS,s:'二、不要捡从天上掉下来的东西。',sz:62,rate:400,hl:S.SYS+3.4,hlCol:C.red},{t0:S.SYS,s:e<1.4?'四、林是凶手。':e<2.0?'四、　 是凶手。':'四、0417 是凶手。',sz:84,rate:e<2.0?400:400,col:'#FF7A6C',glitch:tt=>tt-S.SYS>1.1&&tt-S.SYS<2.1?1:0},{t0:S.SYS+2.6,s:'证物：锁头 · 指纹 0417',sz:56,rate:16}]);
    return{inv:e>1.95&&e<2.02}},ui(){}});
seg('LAST','END',{out:true,scene(t,u){const tt=-.55+u*.275;const pt=t=>({x:0,y:20-5*Math.max(0,t+.55)**2,z:5*Math.max(0,t+.55)});/* frame-0 continuity: the same falling camera, starting at the release */
    const tau=u*.275,p={x:0,y:20-5*tau*tau,z:5*tau};fallCamAt(p);courtyard(t,{linA:.5,lamp:false});
    people(t,[{x:xbX(S.IMP-2+tau),z:10.05,fn:()=>xbW(xbX(S.IMP-2+tau),10.05,walkPose(t*7),t)},{x:laoX(S.IMP-2+tau),z:9.75,fn:()=>laoW(laoX(S.IMP-2+tau),9.75,walkPose(t*7+1.6),t,{f:-1})}]);
    padlockAt(p.x,p.y,p.z,{big:3,rot:t*5.5,tagFlip:t*9});if(u<.6){const q=P3(0,FL(7)+1.4,.1);if(q){G.strokeStyle=C.white;G.lineWidth=Math.max(3,q[3]*.04);G.lineCap='round';G.beginPath();G.moveTo(q[0],q[1]);G.lineTo(q[0]+q[3]*.35*(1-u),q[1]+q[3]*.2);G.stroke()}}snowfall(t,1,{box:16});return{}}});
