/* EP04 · viewer pass 3 — the new first minute (0–48.4 s, its own timeline) + clue moments.
   Rules: one idea per shot, held until it lands; intensity from time (slow motion, silence), not cuts; the viewer's question before any lore;
   physics shown as an instrument (tracker, readouts, dashed paths), never as a lecture. */
const O={SLOW:0,IMP:3.6,LOOK:5.4,POV:6.3,Q:8.4,TITLE:12.0,ARR:13.6,BEAM:19.0,TILT:21.2,ACC:22.6,HOOK2:26.2,PICK:30.7,C1:34.7,SUS:39.4,ASK:45.4,END:48.4};
/* drop the old opening (everything before the lobby) and its text; the new opening lives on 0–48.4 */
for(let i=SEGS.length-1;i>=0;i--)if(SEGS[i].t0<S.LOBBY)SEGS.splice(i,1);
const _keep=(arr,f)=>{for(let i=arr.length-1;i>=0;i--)if(!f(arr[i]))arr.splice(i,1)};
_keep(DLG,d=>d[1]>=S.LOBBY);_keep(TAGS,d=>d[1]>=S.LOBBY);_keep(INNER,d=>d[0]>=S.LOBBY&&!(d[0]>=54&&d[0]<57.5)&&!(d[0]>=80&&d[0]<83));
DLG.push(['lao',14.0,15.4,'哎哟……我的头……'],['wang',17.6,18.8,'锅炉房都听见了。'],['lao',22.7,24.4,'十四楼……是林的窗！'],['wang',25.0,26.1,'老李说得对。']);
TAGS.push(['xb',13.9,'小白','新员工 0417 · 第 4 夜',1],['lao',14.6,'老李','夜班前辈',-1],['wang',16.2,'王师傅','抛物区管理员 · 管锅炉',-1],['fei',17.3,'阿飞','冰面区借调 · 夜班',1]);
INNER.push([32.9,34.6,'……那，是几楼？',W/2-320,900,66],[45.5,46.8,'……谁告诉我们，',W/2-300,880,60],[46.85,48.3,'该往哪看？',W/2-300,880,60]);
const _ct={'①':38.6,'②':26.6,'③':54.0,'④':66.6,'⑤':79.5,'⑥':95.7};for(const c of CLUES)c.t0=_ct[c.n];
/* story-time helpers for the reused cold-open animation (the old timeline put the impact at S.IMP) */
const stOpen=t=>t<O.IMP?(S.IMP-2)+.2+.5*t:S.IMP+(t-O.IMP);
const WP0=[12,1.6],WP1=[2.4,9.2],FP1=[3.8,9.8];const wangAt=t=>walkAt(WP0,WP1,12.6,18.2,t),feiAt=t=>walkAt(WP0,FP1,14.2,18.6,t);
function feiTrail(t){const[x,z,k]=feiAt(t);if(k<=0)return[];return walkPrints(WP0[0],WP0[1],x,z,.9).map(p=>[p[0],p[1],0,1.3])}
let TRACK=null;
/* text with one accent word */
function txtParts(parts,cx,y,sz,a=1,f=SERIF){G.save();G.font=`900 ${sz}px ${f}`;const ws=parts.map(p=>G.measureText(p[0]).width),tw=ws.reduce((x,y)=>x+y,0);G.restore();let x=cx-tw/2;
  parts.forEach((p,i)=>{txt(p[0],x,y,{f,w:900,sz,c:p[1],a});x+=ws[i]})}
/* ---------- the clue moment: slow motion, spotlight, a band with the clue and one line of working ---------- */
function clueMoment(u,dur,cfg){const ki=clamp(u/.3,0,1),ko=1-clamp((u-(dur-.35))/.35,0,1),k=Math.min(ki,ko);if(k<=0)return;
  G.save();G.globalCompositeOperation='saturation';G.fillStyle=`rgba(128,128,128,${.85*k})`;G.fillRect(0,0,W,H);G.restore();
  const sp=(cfg.spots?cfg.spots():[]).filter(Boolean),sk=clamp((u-.2)/.3,0,1)*ko;
  G.save();G.beginPath();G.rect(0,0,W,H);for(const s of sp){if(s.r){const[x,y,w,h]=s.r;G.moveTo(x,y);G.lineTo(x,y+h);G.lineTo(x+w,y+h);G.lineTo(x+w,y);G.closePath()}else{G.moveTo(s[0]+s[2],s[1]);G.arc(s[0],s[1],s[2],0,Math.PI*2,true)}}
  G.fillStyle=`rgba(0,0,0,${.5*sk})`;G.fill('evenodd');G.restore();
  for(const s of sp){G.save();G.globalAlpha=sk;G.strokeStyle=CHALK;G.lineWidth=4;G.shadowColor=CHALK;G.shadowBlur=18;if(s.r){const[x,y,w,h]=s.r;rr(x,y,w,h,12);G.stroke()}else{G.beginPath();G.arc(s[0],s[1],s[2]*(1+.04*Math.sin(u*7)),0,7);G.stroke()}G.restore()}
  const bt=80*k;G.fillStyle='#000';G.fillRect(0,0,W,bt);txt('慢放 · 线索',60,bt-28,{f:SANS,w:700,sz:26,c:CHALK,ls:6,a:k});
  const bh=250*eout(clamp((u-.35)/.3,0,1))*ko;G.fillStyle='rgba(3,4,6,.94)';G.fillRect(0,H-bh,W,bh);G.fillStyle=CHALK;G.fillRect(0,H-bh,W,3*(bh>0));
  if(bh>60){const a1=clamp((u-.55)/.25,0,1)*ko,a2=clamp((u-1.25)/.3,0,1)*ko,y0=H-bh;
    txt('线索',110,y0+92,{f:SANS,w:900,sz:30,c:CHALK,ls:8,a:a1});txt(cfg.n,150,y0+196,{f:SERIF,w:900,sz:104,c:CHALK,al:'center',a:a1});
    txt(cfg.title,290,y0+102,{f:SERIF,w:900,sz:58,c:'#F6F3EC',a:a1});txt(cfg.calc,292,y0+190,{f:SANS,w:700,sz:44,c:CHALK,a:a2});if(cfg.sub)txt(cfg.sub,W-80,y0+190,{f:SANS,w:700,sz:30,c:'rgba(242,239,233,.6)',al:'right',a:a2})}}
/* ---------- the opening ---------- */
const OPEN=[];function oseg(a,b,o){OPEN.push({t0:O[a],t1:O[b],out:true,...o})}
function openPlate(st,t,{cam}){cam();courtyard(t,{linA:.5});prints(OLDPRINTS.filter(q=>q[0]<xbX(st)-.3||q[1]>9.9&&q[0]<laoX(st)-.3));
  const p=padAt(st),hit=st>=S.IMP;if(hit)hole(0,10,{spray:clamp(st-S.IMP,0,1.2)});
  const lk=clamp((st-S.IMP-.1)/.85,0,1),lp=st<S.IMP?walkPose(st*7+1.6):lk<.25?P_PANIC:lerpPose(P_PANIC,P_FLAT,ease((lk-.25)/.75));
  const xp=st<S.IMP?walkPose(st*7):st<S.IMP+.5?P_RECOIL:lerpPose(P_RECOIL,P_KNEEL,ease((st-S.IMP-.5)/.6));
  people(t,[{x:xbX(st),z:10.05,fn:()=>xbW(xbX(st),10.05,xp,t,{f:1,eyes:hit?'big':'dot',look:hit?[.6,-.3]:[.5,0]})},{x:laoX(st),z:9.75,fn:()=>laoW(laoX(st),9.75,lp,t,{f:-1,eyes:hit?'big':'dot',mouth:hit?'o':Math.floor(st*11)%2?'o':'flat'})}]);
  if(!hit){const q0=P3(p.x,p.y,p.z);if(q0)padlock2D(q0[0],q0[1],Math.max(q0[3]*2.2,620),st*5.5,1,true,st*9);if(SUB_MID){const q=P3(p.x,p.y,p.z);TRACK=q?{x:q[0],y:q[1],v:Math.hypot(5,10*p.tau)}:null}}else{padlockAt(0,.08,10,{big:1.1,rot:-1.2,tag:false});TRACK=null}}
const lowCam=st=>()=>{const mx=(xbX(st)+laoX(st))/2,sh=st>S.IMP&&st<S.IMP+.5?(1-(st-S.IMP)/.5)*14:0;const dk=ease((st-S.IMP-.35)/.7);cam3({x:mx,y:lerp(.35,1.6,dk),z:13.6,pitch:lerp(.62,-.2,dk),f:950,ox:Math.sin(st*90)*sh,oy:Math.cos(st*77)*sh})};
oseg('SLOW','IMP',{scene(t){const st=stOpen(t);openPlate(st,t,{cam:lowCam(st)});snowfall(t*.5,1,{box:12});return{}},
  ui(t,u){if(TRACK&&u>.3){const k=eout(clamp((u-.3)/.35,0,1)),r=lerp(170,46,k),x=TRACK.x,y=TRACK.y;G.save();G.strokeStyle=`rgba(255,96,80,${.9*k})`;G.lineWidth=3;
      for(const[sx,sy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){G.beginPath();G.moveTo(x+sx*r,y+sy*r*.6);G.lineTo(x+sx*r,y+sy*r);G.lineTo(x+sx*r*.6,y+sy*r);G.stroke()}G.restore();
      txt('↓ '+TRACK.v.toFixed(1)+' m/s',x+r+16,y-r+30,{f:MONO,w:700,sz:38,c:'#FF7A6C',a:k});txt('慢放 ×0.5',W-60,70,{f:SANS,w:700,sz:26,c:'rgba(242,239,233,.55)',al:'right',ls:4,a:clamp(u*3,0,1)})}}});
oseg('IMP','LOOK',{scene(t){const st=stOpen(t);openPlate(st,t,{cam:lowCam(st)});snowfall(t,1,{box:12});return{inv:st>=S.IMP&&st<S.IMP+.07}}});
oseg('LOOK','POV',{scene(t,u){lookAt(.1,.55,11.6,-.7,1.35,10.05,1400,{ox:-240});courtyard(t,{linA:.5});hole(0,10);padlockAt(0,.08,10,{big:1.1,rot:-1.2,tag:false});
    xbW(-.7,10.05,P_KNEEL,t,{f:1,eyes:'big',look:[.15,lerp(-.3,.45,ease((u-.2)/.5))]});snowfall(t,1,{box:8});return{}},ui(t){if(HD.xb)puff('xb',t,.4,1)}});
oseg('POV','Q',{scene(t,u){const k=ease(u/1.4);cam3({x:-.6,y:1.25,z:10.1,pitch:lerp(.3,1.322,k),f:lerp(900,4200,ease((u-1.0)/.95)),ox:0});courtyard(t,{linA:.6,swing:1.3,openGlow:1});snowfall(t,1.1,{box:14,speed:1.2});return{}}});
const qCam=()=>lookAt(-13,5.2,19.5,0,12,5.6,820);
function arcs3(k,a){for(let n=2;n<=15;n++){const kk=clamp(k*14-(n-2),0,1);if(kk<=0)continue;const h=FL(n)+2,T=Math.sqrt(h/5),v=10/T,pts=[];for(let i=0;i<=24;i++){const tt=T*i/24;const p=P3(0,h-5*tt*tt,v*tt);if(p)pts.push(p)}
    G.save();G.globalAlpha=a*kk*(n===14?1:.75);G.strokeStyle=n===14?'#FF7A6C':CHALK;G.lineWidth=2.5;G.setLineDash([7,9]);G.beginPath();pts.forEach((p,i)=>i?G.lineTo(p[0],p[1]):G.moveTo(p[0],p[1]));G.stroke();G.restore();
    if(pts[0])dot(pts[0][0],pts[0][1],5,n===14?'#FF7A6C':CHALK,a*kk)}}
oseg('Q','TITLE',{scene(t,u){qCam();courtyard(t,{linA:.5});prints(OLDPRINTS);hole(0,10,{rim:1.4});people(t,[{x:-1,z:10.4,fn:()=>laoW(-1,10.4,P_FLAT,t,{f:-1})},{x:-.7,z:10.05,fn:()=>xbW(-.7,10.05,P_KNEEL,t,{f:1,look:[.3,.9]})}]);
    arcs3(clamp((u-.2)/1.8,0,1),1);const p=P3(0,0,10);if(p&&u>.2){G.save();G.globalAlpha=clamp((u-.2)/.3,0,1);G.strokeStyle='#FF7A6C';G.lineWidth=3;G.beginPath();G.arc(p[0],p[1],22+4*Math.sin(t*6),0,7);G.stroke();G.restore()}snowfall(t);return{}},
  ui(t,u){const a=clamp((u-1.7)/.3,0,1);if(a>0){G.save();G.globalAlpha=a*.7;const g=G.createLinearGradient(0,0,0,320);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');G.fillStyle=g;G.fillRect(0,0,W,320);G.restore()}
    txtParts([['从','#F6F3EC'],['几楼','#FF5A48'],['扔下来的？','#F6F3EC']],W/2,190,108,a);txt('每一层，都扔得到这里',W/2,268,{f:SANS,w:700,sz:34,c:'rgba(242,239,233,.7)',al:'center',a:clamp((u-2.5)/.3,0,1)})}});
oseg('TITLE','ARR',{scene(t,u){lookAt(.55,.32,11.15,0,.06,10,1700);courtyard(t,{linA:0});hole(0,10,{rim:1.2});padlockAt(0,.08,10,{big:1.15,rot:-1.2,tagFlip:t*3});snowfall(t,.9,{box:8});G.fillStyle='rgba(0,0,0,.5)';G.fillRect(0,0,W,H);return{}},
  ui(t,u){const k=eout(clamp(u/.3,0,1)),z=lerp(1.25,1,k);txt('小白上班记 · 第 4 夜 · 抛物区',W/2,370,{f:SANS,w:700,sz:34,c:'rgba(224,71,58,.95)',al:'center',ls:8,a:k});
    G.save();G.translate(W/2,560);G.scale(z,z);txt('雪夜坠物',0,0,{f:SERIF,w:900,sz:170,c:'#F4F1EA',al:'center',a:k});G.restore();txt('用物理，找出凶手。',W/2,690,{f:SERIF,w:900,sz:52,c:CHALK,al:'center',a:clamp((u-.4)/.3,0,1)})}});
const arrCam=()=>lookAt(-2.6,1.45,15.8,4.6,.9,6.4,1080);
oseg('ARR','BEAM',{scene(t,u){arrCam();courtyard(t,{linA:.5});prints(OLDPRINTS);prints(feiTrail(t));hole(0,10);const[wx,wz,wk]=wangAt(t),[fx,fz,fk]=feiAt(t);
    const sk=ease((u-.2)/.8);people(t,[{x:-1,z:10.4,fn:()=>laoW(-1,10.4,lerpPose(P_FLAT,P_SITUP,sk),t,{f:1})},{x:-.6,z:10.4,fn:()=>xbW(-.3,10.5,u<1.2?P_KNEEL:P_STILL,t,{f:1,look:[.6,0]})},
      {x:wx,z:wz,fn:()=>wangDraw(wx,wz,wk<1?walkPose(t*4.6):P_THERMOS,t,{f:-1,steam:true})},...(fk>0?[{x:fx,z:fz,fn:()=>feiW(fx,fz,fk<1?runPose(t*9):P_NOODLE,t,{f:-1,front:fk>=1})}]:[])]);snowfall(t);return{}},ui(t){liveUI(t)}});
oseg('BEAM','TILT',{scene(t,u){lookAt(-2.4,1.0,13.9,0,5.0,6.6,1050);courtyard(t,{linA:.5});prints(OLDPRINTS);hole(0,10);
    people(t,[{x:-.5,z:10.5,fn:()=>laoW(-.5,10.5,P_TORCH,t,{f:-1,look:[-.4,.6]})},{x:.9,z:10.5,fn:()=>xbW(.9,10.5,P_STILL,t,{f:-1,look:[-.4,.5]})},{x:WP1[0],z:WP1[1],fn:()=>wangDraw(WP1[0],WP1[1],P_THERMOS,t,{f:-1,steam:true})},{x:FP1[0],z:FP1[1],fn:()=>feiW(FP1[0],FP1[1],P_NOODLE,t,{f:-1})}]);
    beam3(clamp((u-.3)/.3,0,1),{len:ease((u-.4)/1.6)});snowfall(t);return{}},ui(t){liveUI(t,{tags:false})}});
oseg('TILT','ACC',{scene(t,u){const k=ease(u/1.2);cam3({x:.9,y:.7,z:11.8,pitch:lerp(.55,1.2,k),f:950});courtyard(t,{linA:.45});hole(0,10);beam3(1);snowfall(t,1,{box:16});
    const p=P3(0,FL(14)+1.6,0);if(p&&u>.9){const a=clamp((u-.9)/.25,0,1);G.save();G.globalAlpha=a;G.strokeStyle=C.red;G.lineWidth=4;G.beginPath();G.arc(p[0],p[1],p[3]*1.8+10*Math.sin(t*8),0,7);G.stroke();G.restore();ptxt('14 楼',p[0]+p[3]*2.2,p[1]+14,{f:SERIF,w:900,sz:52,c:'#FF7A6C',a})}return{}},ui(t){liveUI(t,{tags:false})}});
oseg('ACC','HOOK2',{scene(t,u){groupCam();courtyard(t,{linA:.5});prints(OLDPRINTS);prints(feiTrail(t));hole(0,10);
    people(t,[{x:-.5,z:10.5,fn:()=>laoW(-.5,10.5,P_POINTUP,t,{f:-1,eyes:'big'})},{x:.9,z:10.6,fn:()=>xbW(.9,10.6,P_STILL,t,{f:-1,look:[-.6,.2]})},{x:WP1[0],z:WP1[1],fn:()=>wangDraw(WP1[0],WP1[1],u>2.3?P_NOD:P_THERMOS,t,{f:-1,steam:true})},{x:FP1[0],z:FP1[1],fn:()=>feiW(FP1[0],FP1[1],P_NOODLE,t,{f:-1})}]);snowfall(t);return{}},
  ui(t,u){liveUI(t,{tags:false});const k=eout(clamp((u-1.3)/.3,0,1));if(k>0){G.save();G.globalAlpha=k;G.translate(0,-(1-k)*60);G.fillStyle='rgba(16,6,6,.95)';rr(W/2-420,110,840,150,12);G.fill();G.fillStyle='#C3352A';G.fillRect(W/2-420,110,840,44);G.restore();
    txt('SYSTEM · 抛物区员工守则',W/2-396,142,{f:SANS,w:900,sz:24,c:'#FFF4EE',ls:4,a:k});typed('四、林是凶手。',W/2-390,230,(u-1.55)*9,{f:SERIF,w:900,sz:64,c:'#FF7A6C'})}}});
/* hook 2: physics says no */
function anaHook(t,u){SEC={x0:560,gy:990,S:20.5};Avoid(1,t);Abrk(1,{left:'定格',right:'老李的答案：14 楼'});section(t,1,{top:46,hl:[14]});
  dot(SX(10),SY(0),11,CHALK,1);const sk=clamp((u-.2)/.8,0,1);lineGrow(SX(10),SY(0),SX(0),SY(40),'rgba(242,239,233,.9)',sk,1,4);if(sk>=1)dot(SX(0),SY(40),11,A_G,1);
  Acap('顺着坑往上 → 14 楼',SX(5)+60,SY(22),clamp((u-.6)/.3,0,1)*(1-clamp((u-1.4)/.3,0,1)),{c:'rgba(242,239,233,.8)',sz:36,al:'left'});
  const xk=backOut(clamp((u-1.15)/.25,0,1));if(xk>0){G.save();G.translate(SX(0)+6,SY(40));G.scale(xk,xk);G.strokeStyle='#FF4B3A';G.lineWidth=12;G.lineCap='round';G.beginPath();G.moveTo(-46,-46);G.lineTo(46,46);G.moveTo(46,-46);G.lineTo(-46,46);G.stroke();G.restore()}
  const ak=clamp((u-1.25)/.3,0,1);txt('物理说：',1300,470,{f:SERIF,w:900,sz:84,c:'#F6F3EC',al:'center',a:ak});txt('不是 14 楼。',1300,590,{f:SERIF,w:900,sz:110,c:'#FF5A48',al:'center',a:ak});
  const tk=clamp((u-2.3)/.3,0,1);if(tk>0){const r=60;G.save();G.globalAlpha=tk;G.strokeStyle=CHALK;G.lineWidth=4;G.beginPath();G.arc(SX(10),SY(0),r,Math.PI,Math.PI+Math.atan(4),false);G.stroke();G.restore();txt('θ ?',SX(10)-r-70,SY(0)-26,{f:MATH,w:'italic 400',sz:52,c:CHALK,a:tk})}
  txt('答案，藏在坑的角度里。',1300,720,{f:SERIF,w:700,sz:46,c:CHALK,al:'center',a:tk})}
oseg('HOOK2','PICK',{ana:true,out:false,scene(t,u){anaHook(t,u);return{}},ui(t){Aclues(t,CLUES,1,{total:6,notes:false})}});
oseg('PICK','C1',{scene(t,u){lookAt(.55,.32,11.15,0,.06,10,1700);courtyard(t,{linA:0});hole(0,10,{rim:1.2});const grab=clamp((u-.3)/.25,0,1),lift=clamp((u-.45)/.4,0,1);
    padlockAt(0,.08+lift*.6,10+lift*.3,{big:1.15,rot:-1.2+lift*1.0,tagFlip:t*3});const p=P3(0,.1+lift*.6,10+lift*.3);
    if(p){const hx=lerp(W+80,p[0]+40,ease(u/.35)),hy=lerp(H+60,p[1]+40,ease(u/.35));G.save();G.translate(hx,hy);G.rotate(-.65);G.lineJoin='round';G.lineCap='round';G.fillStyle='#0A0B0E';G.strokeStyle=C.white;
      G.lineWidth=9;G.beginPath();G.moveTo(40,30);G.lineTo(700,30);G.moveTo(40,-30);G.lineTo(700,-30);G.stroke();G.beginPath();rr(-70,-46,120,92,40);G.fill();G.stroke();G.beginPath();G.ellipse(-10,-52+grab*18,22,40,-.9+grab*.6,0,7);G.fill();G.stroke();
      for(let i=0;i<3;i++){G.beginPath();G.moveTo(-60,-28+i*26);G.lineTo(-92+grab*26,-26+i*26);G.stroke()}G.restore()}snowfall(t,.9,{box:8});return{}},
  ui(t,u){liveUI(t,{tags:false});const k=clamp((u-1.15)/.2,0,1)*(1-clamp((u-2.9)/.3,0,1));if(k>0){const fl=.6+.4*Math.abs(Math.sin(u*9));G.save();G.globalAlpha=k;G.fillStyle='rgba(20,4,4,.92)';rr(W/2-520,120,1040,120,12);G.fill();G.strokeStyle=`rgba(255,75,58,${fl})`;G.lineWidth=4;rr(W/2-520,120,1040,120,12);G.stroke();G.restore();
      txt('⚠ 二、不要捡从天上掉下来的东西。',W/2,200,{f:SERIF,w:900,sz:54,c:'#FF7A6C',al:'center',a:k})}}});
/* clue ① as a real slow-motion moment (no pacing): eave snow drops at the wall foot; the lock is 10 m out */
const C1_SLOW=35.4,C1_K=.12,C1_LAND=35.47;const c1st=t=>t<C1_SLOW?t:t<38.9?C1_SLOW+(t-C1_SLOW)*C1_K:C1_SLOW+(38.9-C1_SLOW)*C1_K+(t-38.9);
const c1Cam=()=>lookAt(-7.6,2.3,5.4,0,1.0,5.4,1060);
oseg('C1','SUS',{scene(t,u){const st=c1st(t);c1Cam();courtyard(t,{linA:.5});prints(OLDPRINTS);hole(0,10);people(t,[{x:.3,z:9.4,fn:()=>xbW(.3,9.4,P_STILL,t,{f:-1,look:[-.6,.2]})},{x:-.4,z:10.6,fn:()=>laoW(-.4,10.6,P_STILL,t,{f:-1})}]);
    const dt=C1_LAND-st;if(dt>0&&dt<.3){const y=30*dt-5*dt*dt;const p=P3(.2,y,.35);if(p){G.fillStyle='rgba(232,240,248,.95)';G.beginPath();G.ellipse(p[0],p[1],Math.max(4,p[3]*.18),Math.max(6,p[3]*.3),0,0,7);G.fill()}}
    if(dt<=0)hole(.2,.35,{spray:Math.min(1.1,-dt*6),a:.9,rim:.8});snowfall(st,1,{box:14});return{}},
  ui(t,u){liveUI(t,{tags:false});const cu=t-C1_SLOW;if(cu<0)return;const rk=clamp((cu-.95)/.35,0,1);
    clueMoment(cu,38.9-C1_SLOW+.35,{n:'①',title:'掉下来的，落在墙根。它，飞出去 10 米。',calc:'掉：x = 0   ·   锁头：x = 10 m → 有水平速度 → 是被人扔出来的',spots:()=>{const a=P3(.2,.3,.35),b=P3(0,.2,10);return[a&&[a[0],a[1],70],b&&[b[0],b[1],70]]}});
    const a=P3(0,.05,.35),b=P3(0,.05,10);if(a&&b&&rk>0){G.save();G.globalAlpha=rk;G.strokeStyle=CHALK;G.lineWidth=5;G.beginPath();G.moveTo(a[0],a[1]);G.lineTo(lerp(a[0],b[0],rk),lerp(a[1],b[1],rk));G.stroke();for(const q of[a,b]){G.beginPath();G.moveTo(q[0],q[1]-18);G.lineTo(q[0],q[1]+18);G.stroke()}G.restore();
      txt('10 m',(a[0]+b[0])/2,(a[1]+b[1])/2-24,{f:MONO,w:700,sz:46,c:CHALK,al:'center',a:rk})}}});
oseg('SUS','ASK',{scene(t,u){groupCam();courtyard(t,{linA:.5});prints(OLDPRINTS);prints(feiTrail(t));hole(0,10);
    people(t,[{x:-.5,z:10.5,fn:()=>laoW(-.5,10.5,P_STILL,t,{f:-1})},{x:.9,z:10.6,fn:()=>xbW(.9,10.6,P_THINK2,t,{f:-1,look:[-.5,.1]})},{x:WP1[0],z:WP1[1],fn:()=>wangDraw(WP1[0],WP1[1],P_THERMOS,t,{f:-1,steam:true})},{x:FP1[0],z:FP1[1],fn:()=>feiW(FP1[0],FP1[1],P_NOODLE,t,{f:-1})}]);snowfall(t);
    const g=G.createLinearGradient(W*.5,0,W,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.35,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,.85)');G.fillStyle=g;G.fillRect(W*.5,0,W*.5,H);return{}},
  ui(t,u){liveUI(t,{tags:false});txt('嫌疑人',1240,150,{f:SERIF,w:900,sz:56,c:'#F6F3EC',a:clamp((u-.2)/.3,0,1)});SUS.forEach((s,i)=>{const a=(u-.6-i*1.4)/.3;if(a<=0)return;G.save();G.translate((1-eout(clamp(a,0,1)))*200,0);suspectCard(s,1240,190+i*250,a);G.restore()});
    txt('雪停之前，谁都不能离开。',1240,1000,{f:SANS,w:700,sz:30,c:'rgba(242,239,233,.6)',a:clamp((u-4.6)/.3,0,1)})}});
const P_THINK2=mk({fEl:[.18,1.2],fHa:[.1,1.48],bEl:[-.14,1.12],bHa:[.06,1.2]});
oseg('ASK','END',{scene(t,u){lookAt(1.5,1.52,12.5,.9,1.48,10.6,1500,{ox:-260});courtyard(t,{linA:.5});xbW(.9,10.6,P_STILL,t,{f:-1,look:[-.3,.4]});G.fillStyle='rgba(0,0,0,.25)';G.fillRect(0,0,W,H);snowfall(t,1,{box:8});return{}},ui(t){liveUI(t,{tags:false})}});
SEGS.push(...OPEN);SEGS.sort((a,b)=>a.t0-b.t0);
/* ---------- clue moments ③–⑥ as inserted shots (story time frozen at `at`, drifting at ×0.06) ---------- */
function segAtStory(t){for(const s of SEGS)if(t>=s.t0&&t<s.t1)return s;return null}
function clueInsert(at,dur,cfg){const s=segAtStory(at);return{dur,cctv:s.cctv?()=>1:null,out:!!s.out,scene(u){return s.scene(at+u*.06,at-s.t0+u*.06)||{}},ui(u){if(s.ui)s.ui(at+u*.06,at-s.t0+u*.06,0);clueMoment(u,dur,cfg)}}}
const INSERTS={
  c3:clueInsert(54.0,4.0,{n:'③',title:'7 楼 → 1 楼：电梯里明明有人。',calc:'载重 0.0 kg → 这个人，没有重量',sub:'（第 3 夜：0.0 = 没有重量的人）',spots:()=>[{r:[140,262,1330,84]},[1320,685,190]]}),
  c4:clueInsert(66.6,4.2,{n:'④',title:'同一帧：锁头落地，墙根也溅起了雪。',calc:'同时落地 → 同一高度、同一瞬间放手   t = √(2h/g)',spots:()=>{const a=P3(0,.3,10),b=P3(0,.3,.35);return[a&&[a[0],a[1],58],b&&[b[0],b[1],58]]}}),
  c5:clueInsert(79.5,4.0,{n:'⑤',title:'墙根正下方：一只 No.1 杯子。',calc:'掉落 → x = 0 → 从它头顶那一列直直掉下来',sub:'第 3 夜：老员工的杯子',spots:()=>{const a=P3(.1,.62,.95);return[a&&[a[0],a[1],130]]}}),
  c6:clueInsert(95.7,3.8,{n:'⑥',title:'我的档案：今晚 03:00 · 抛物区墙根。',calc:'墙根头顶：45 m 的冰柱',spots:()=>[{r:[760,560,720,280]}]})};
/* rule 一 shows when 王师傅 herds everyone to the wall */
const _look=segAtStory(S.LOOK+1),_lookUI=_look.ui;_look.ui=(t,u,fi)=>{_lookUI(t,u,fi);const k=clamp((u-.3)/.3,0,1)*(1-clamp((u-2.9)/.3,0,1));if(k>0){G.save();G.globalAlpha=k;G.fillStyle='rgba(16,6,6,.95)';rr(W/2-560,110,1120,120,12);G.fill();G.restore();txt('一、听到头顶有响动，立刻贴墙站好。',W/2,192,{f:SERIF,w:900,sz:52,c:'#FF7A6C',al:'center',a:k})}};
