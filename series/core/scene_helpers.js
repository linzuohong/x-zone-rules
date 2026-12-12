/* ===== decode helpers ===== */
const VSd=()=>CAM.S>100?.11:.2;
function tint(a=1){G.fillStyle=`rgba(40,80,150,${.07*a})`;G.fillRect(0,0,W,H)}
function vArrow(x,y,v,col,lab,{dy=0,lw=4,a=1,above=true}={}){if(Math.abs(v)<.01||a<=0)return;const x0=X(x),y0=Y(y)+dy,x1=x0+L(VSd()*v);arrow2(x0,y0,x1,y0,col,lw,a);ptxt(lab,(x0+x1)/2,y0+(above?-14:30),{f:MONO,w:700,sz:22,c:col,al:'center',a})}
function ghost(x,y,pose,col,a=.8,o={}){return stick2({x,y,j:pose,front:true,col,alpha:a,eyes:'dot',hat:true,core:false,noBloom:true,...o})}
function wheel(cx,cy,r,th,col,a=1,spokes=6){if(a<=0)return;const px=X(cx),py=Y(cy),R=L(r);G.save();G.globalAlpha=a;G.strokeStyle=col;G.lineWidth=2;G.setLineDash([10,7]);G.beginPath();G.arc(px,py,R,0,7);G.stroke();G.setLineDash([]);G.lineWidth=1.3;G.globalAlpha=a*.55;
  for(let i=0;i<spokes;i++){const q=th+i*2*Math.PI/spokes;G.beginPath();G.moveTo(px,py);G.lineTo(px+Math.cos(q)*R,py-Math.sin(q)*R);G.stroke()}G.globalAlpha=a;G.fillStyle=col;G.beginPath();G.arc(px,py,5,0,7);G.fill();G.restore()}
function xbaiAt(tau,o={}){const p=pathAt(P0,[0,0],tau);return xbaiDraw(p[0],p[1]-.95,tau<.05||tau>Math.PI-.05?P_STILL:P_GLIDE,0,{shadow:false,...o})}
function stamp(text,a,y=300){if(a<=0)return;const sc=lerp(1.6,1,backOut(clamp(a/1,0,1)));G.save();G.translate(W/2,y);G.scale(sc,sc);G.globalAlpha=clamp(a*3,0,1);G.strokeStyle=C.gold;G.lineWidth=3;rr(-230,-44,460,82,6);G.stroke();G.restore();G.save();G.translate(W/2,y);G.scale(sc,sc);txt(text,0,13,{f:SERIF,w:900,sz:38,c:C.gold,al:'center',ls:3,a:clamp(a*3,0,1)});G.restore()}
function fullPathAnno(a){if(a<=0)return;G.save();G.globalAlpha=a;trailGlow(s=>pathAt(P0,[0,0],s),0,Math.PI,true);G.restore();physAnno(P0,[0,0],Math.PI,{a:a*.9,dt:.25,forces:false});keyPoints(a);dimH(X(P0[0]),X(RX),Y(2.3),'15.7 m',a*.9);dimV(X(P0[0]+5*Math.PI/2)+L(1.6),Y(.95),Y(-4.05),'5 m',a*.8)}

/* ===== SC11 · rule 1 decoded (40 s) ===== */
function sc11(u,t,fi){let res={},vh=0;
  if(u<1.3){const k=Math.pow(clamp((u-.55)/.75,0,1),2.2);camC(lerp(57.4,60.2,k),lerp(1.2,1.22,k),Math.exp(lerp(Math.log(170),Math.log(2600),k)));world2(t,{});
    stick2({x:57.6,y:0,j:P_SIP,front:true,eyes:'squint',mouth:'flat',core:true,shadow:true});xbaiDraw(56.0,0,P_STILL,t,{look:u<.35?[.6,0]:[1,-.3]});
    if(u>1.1){G.fillStyle=`rgba(255,255,255,${ease((u-1.1)/.2)})`;G.fillRect(0,0,W,H)}hud('REC',70+u,t);return res}
  // replay of zone 1
  let tau=0,mode='▶ 回放',cam=[8.1,-.3,72],showX=true;
  if(u<2.1){tau=Math.PI*(1-(u-1.3)/.8);mode='◀◀ 回放';vh=.9}
  else if(u<5.25)tau=Math.min(Math.PI,u-2.1);
  else if(u<6.0){tau=Math.PI*(1-(u-5.25)/.75);mode='◀◀ 回放';vh=.9}
  else if(u<9.4){tau=0;mode='‖ 暂停';const k=ease((u-6.0)/.6);cam=[lerp(8.1,2.6,k),lerp(-.3,.9,k),Math.exp(lerp(Math.log(72),Math.log(150),k))]}
  else if(u<16.0){tau=0;mode='‖ 拆解';const k=ease((u-9.4)/.6);cam=[lerp(2.6,8.1,k),lerp(.9,-.4,k),Math.exp(lerp(Math.log(150),Math.log(72),k))]}
  else if(u<23.0){const w=u<16.4?0:u<17.97?u-16.4:u<19.4?Math.PI/2:Math.min(Math.PI,Math.PI/2+(u-19.4));tau=w;mode=u>=17.97&&u<19.4?'‖ 暂停':'▶ 合成'}
  else if(u<30.0){const w=u<24?0:u<29?(u-24)*Math.PI/5:Math.PI;tau=w;mode='▶ 跟拍 · 5 m/s';cam=[P0[0]+5*w,-1.0,105]}
  else{tau=Math.PI;mode='▶ 结论';const k=ease((u-30)/.6);cam=[8.1,lerp(-.3,-1.9,k),Math.exp(lerp(Math.log(72),Math.log(56),k))]}
  camC(...cam);const hot=[];const pp=pathAt(P0,[0,0],tau);if(tau>0&&tau<Math.PI)hot.push({x:pp[0],y:pp[1],r:2.4,s:.6});
  world2(t,{hot,fog:.25});tint(1);
  // the subject
  const decompose=u>=6.0&&u<16.0,inWheel=u>=16.0&&u<30.0;
  if(u<6.0){if(tau>0)trailGlow(s=>pathAt(P0,[0,0],s),0,tau,false);if(tau>0&&tau<Math.PI&&u>2.1&&u<5.25)physAnno(P0,[0,0],tau,{dt:.25,forces:false,vs:.09,tauTxt:clamp(CT-(t-u)-2.1,0,Math.PI)});xbaiAt(tau,{eyes:tau>0?'wide':'dot'})}
  if(decompose){xbaiDraw(P0[0],0,P_STILL,t,{shadow:true,eyes:'dot',look:[0,0]});
    if(u<9.4){const a=ease((u-6.6)/.4),b=ease((u-7.4)/.4);vArrow(P0[0],1.15,5,C.green,'v₁ = 5 m/s',{a});vArrow(P0[0],1.15,-5,C.violet,'v₂ = 5 m/s',{a:b,dy:L(.25),above:false})}
    // part 1: v1 alone -> uniform straight line
    if(u>=9.4&&u<16.0){const s1=clamp(u-9.6,0,Math.PI);const a1=ease((u-9.4)/.3)*(u>15.6?1-ease((u-15.6)/.4):1);G.save();G.globalAlpha=a1*.6;G.setLineDash([6,8]);G.strokeStyle=C.green;G.lineWidth=2;G.beginPath();G.moveTo(X(P0[0]),Y(.95));G.lineTo(X(P0[0]+5*s1),Y(.95));G.stroke();G.restore();
      ghost(P0[0]+5*s1,0,walkPose(s1*9.6),C.green,.85*a1,{front:false});vArrow(P0[0]+5*s1,1.2,5,C.green,'v₁',{a:a1});
      if(u>9.8&&u<12.9)ptxt('qv₁B = mg → 匀速直线',X(P0[0]+5*s1),Y(2.3),{f:MONO,w:700,sz:22,c:C.green,al:'center',a:a1*ease((u-9.8)/.3)})}
    // part 2: v2 alone -> uniform circle, r = 2.5 m, T = pi s
    if(u>=12.7&&u<16.0){const s2=clamp(u-12.8,0,Math.PI),a2=ease((u-12.7)/.3)*(u>15.6?1-ease((u-15.6)/.4):1),cx=P0[0],cy=P0[1]-2.5;G.save();G.globalAlpha=a2;G.strokeStyle=C.violet;G.lineWidth=2.2;G.setLineDash([8,7]);G.beginPath();G.arc(X(cx),Y(cy),L(2.5),-Math.PI/2,-Math.PI/2-2*s2,true);G.stroke();G.setLineDash([]);
      G.fillStyle=C.violet;G.beginPath();G.arc(X(cx),Y(cy),5,0,7);G.fill();G.globalAlpha=a2*.6;G.beginPath();G.moveTo(X(cx),Y(cy));G.lineTo(X(cx),Y(cy+2.5));G.stroke();G.restore();
      const q=Math.PI/2+2*s2,gx=cx+2.5*Math.cos(q),gy=cy+2.5*Math.sin(q);ghost(gx,gy-.95,P_GLIDE,C.violet,.85*a2);
      ptxt('r = mv₂/(qB) = 2.5 m',X(cx)+12,Y(cy+1.25),{f:MONO,w:700,sz:20,c:C.violet,a:a2});ptxt('T = 2πm/(qB) = π s',X(cx),Y(cy-2.5)+38,{f:MONO,w:700,sz:20,c:C.violet,al:'center',a:a2*ease((u-13.4)/.3)})}}
  if(inWheel){const cx=P0[0]+5*tau,cy=P0[1]-2.5,th=Math.PI/2+2*tau;
    if(u<23.0){const aw=ease((u-16.0)/.4);G.save();G.globalAlpha=aw*.7;G.setLineDash([3,9]);G.strokeStyle='#F6F3EC';G.lineWidth=1.6;G.beginPath();G.moveTo(X(P0[0]),Y(.95));G.lineTo(X(RX),Y(.95));G.stroke();G.restore();
      trailGlow(s=>pathAt(P0,[0,0],s),0,tau,true);wheel(cx,cy,2.5,th,C.violet,aw);xbaiAt(tau);
      if(u>=17.97&&u<19.4){const a=ease((u-17.97)/.25);const p=pathAt(P0,[0,0],Math.PI/2);vArrow(p[0],p[1]+.25,5,C.green,'v₁',{a});vArrow(p[0]+5*VSd(),p[1]+.25,5,C.violet,'v₂',{a:ease((u-18.25)/.25)});ptxt('最低点：v = v₁ + v₂ = 10 m/s',X(p[0]),Y(p[1])+70,{f:MONO,w:700,sz:24,c:'#F6F3EC',al:'center',a:ease((u-18.5)/.3)})}
      if(u>20.9)ptxt('v₁ = ωr  →  纯滚动',X(cx),Y(cy)-L(2.5)-30,{f:MONO,w:700,sz:22,c:C.violet,al:'center',a:ease((u-20.9)/.3)})}
    else{const fc=[P0[0]+5*tau,cy];G.save();G.globalAlpha=.85;G.strokeStyle=C.violet;G.lineWidth=2.2;G.setLineDash([8,7]);G.beginPath();G.arc(X(fc[0]),Y(fc[1]),L(2.5),0,7);G.stroke();G.restore();
      {G.save();G.strokeStyle='rgba(242,196,107,.85)';G.lineWidth=2.2;G.setLineDash([3,7]);G.beginPath();G.arc(X(fc[0]),Y(fc[1]),L(2.5),-Math.PI/2,-Math.PI/2-2*tau,true);G.stroke();G.restore()}xbaiAt(tau);const v2=[-5*Math.sin(th),5*Math.cos(th)];const p=pathAt(P0,[0,0],tau);arrow2(X(p[0]),Y(p[1]),X(p[0])+L(VSd()*v2[0]),Y(p[1])-L(VSd()*v2[1]),C.violet,4,1);
      ptxt('跟着 v₁ 一起走：他只是在转圈',W/2,1000,{sz:30,w:700,c:'#F6F3EC',al:'center',a:ease((u-23.4)/.4)})}}
  if(u>=30.0){xbaiDraw(RX,0,P_STILL,t,{shadow:true});fullPathAnno(ease((u-30)/.6))}
  // panels
  const P=(open,rows,head)=>{const p=sysPanel(W-470,110,860,rows.h,open,{head,right:'规则 1'});sysRows(p,rows.r,u)};
  if(u>=6.0&&u<16.2)P(clamp((u-6.2)/.3,0,1)*(u>15.8?1-clamp((u-15.8)/.3,0,1):1),{h:250,r:[{t0:6.5,s:'第一步：把 0 拆成两个速度',sz:28,c:'rgba(242,239,233,.85)'},{t0:7.3,s:'v₀ = 0 = v₁ + v₂',f:MONO,sz:40,keep:true},{t0:12.9,s:'v₂ 单独作用 → 匀速圆周',sz:28,c:C.violet,keep:true}]},'SYSTEM · 调监控');
  if(u>=16.2&&u<23.2)P(clamp((u-16.3)/.3,0,1)*(u>22.8?1-clamp((u-22.8)/.3,0,1):1),{h:170,r:[{t0:16.6,s:'第二步：合起来 = 滚动的轮子',sz:32,keep:true}]},'SYSTEM · 调监控');
  if(u>=30.0){const op=clamp((u-30.2)/.3,0,1)*(u>39.4?1-clamp((u-39.4)/.3,0,1):1);const p=sysPanel(W/2,716,1120,330,op,{head:'SYSTEM · 规则变公式',right:'规则 1'});sysRows(p,[{t0:30.4,s:'「去对面，不要跳。直接掉下去。」',sz:26,c:'rgba(242,239,233,.75)',keep:true,gap:46},{t0:31.4,s:'h = 2r = 5 m              t = T = 2πm/(qB) = π s',f:MONO,sz:30,keep:true,gap:52},{t0:33.0,s:'x = v₁T = 5π ≈ 15.7 m      v_max = v₁ + v₂ = 10 m/s',f:MONO,sz:30,keep:true}],u)}
  if(false)P(0,{h:420,r:[{t0:30.4,s:'「去对面，不要跳。直接掉下去。」',sz:26,c:'rgba(242,239,233,.75)',keep:true},{t0:31.4,s:'h = 2r = 5 m',f:MONO,sz:32,keep:true,gap:48},{t0:32.4,s:'t = T = 2πm/(qB) = π s',f:MONO,sz:32,keep:true,gap:48},{t0:33.4,s:'x = v₁T = 5π ≈ 15.7 m',f:MONO,sz:32,keep:true,gap:48},{t0:34.4,s:'v_max = v₁ + v₂ = 10 m/s',f:MONO,sz:32,keep:true,gap:48}]},'SYSTEM · 规则变公式');
  if(u>36.2&&u<39.6)stamp('规则 1 · 已破解',clamp((u-36.2)/.35,0,1)*(1-clamp((u-39.2)/.4,0,1)));
  counterChip(3);hud(mode,(Math.floor(tau/Math.PI*3)+4),t,{dot:'#E8B85A',blink:false});
  if(vh>0)vhs(t,vh,fi);if(u<1.6){G.fillStyle=`rgba(255,255,255,${1-ease((u-1.3)/.3)})`;G.fillRect(0,0,W,H)}
  if(u>39.6)fade((u-39.6)/.4);return res}

/* ===== SC12 · rule 4 decoded (30 s) ===== */
const XB_V0=[12,0],XB_CEIL_T=HIT_TAU;
function xbGhostAt(tau,col,a,ceil=true){const p=pathAt(XB_LP,XB_V0,tau);const hit=ceil&&tau>=XB_CEIL_T;return stick2({x:p[0],y:p[1]-.95,j:hit?P_SPLAT:flail(tau*26),front:true,col,alpha:a,eyes:hit?'x':'wide',mouth:'o',glasses:true,core:col===C.white,noBloom:col!==C.white})}
function sc12(u,t,fi){let res={},vh=0,mode='▶ 回放',cam=[4.5,1.9,80],ceilA=1;
  if(u<.6){vh=1;mode='◀◀ 切换录像'}
  let tau=null,run=null;
  if(u<1.9){run=clamp(u-.2,0,1.6)}else if(u<2.6){tau=XB_CEIL_T*(1-(u-1.9)/.7);mode='◀◀ 回放';vh=.8}
  else if(u<6.0){tau=0;mode='‖ 暂停';const k=ease((u-2.6)/.6);cam=[lerp(4.5,2.2,k),lerp(1.9,1.4,k),Math.exp(lerp(Math.log(80),Math.log(140),k))]}
  else if(u<10.5){tau=0;mode='‖ 拆解';const k=ease((u-6.0)/.7);cam=[lerp(2.2,4.0,k),lerp(1.4,3.6,k),Math.exp(lerp(Math.log(140),Math.log(78),k))]}
  else if(u<22.0){mode=u<16.5?'‖ 先猜':'▶ 无天花板';const k=ease((u-10.5)/.7);cam=[lerp(4.0,8.1,k),lerp(3.6,2.2,k),Math.exp(lerp(Math.log(78),Math.log(58),k))];if(u>16.5)ceilA=1-.85*ease((u-16.5)/.5)}
  else{mode='▶ 模拟';cam=[9.6,1.0,62]}
  camC(...cam);world2(t,{fog:.3,ceilA,noXB:true});tint(1);
  // live 学霸 replay
  if(run!=null){const st=drawXBd(run,1);if(!st.hit&&tw1(run)>D_TO){trailGlow(s=>pathAt(XB_LP,XB_V0,s),0,tw1(run)-D_TO)}if(st.hit&&run-D_HIT<.75)rings(X(XB_HITX),Y(4),run-D_HIT-D_STOP,L(3),9)}
  if(tau!=null&&u<10.5){if(tau>0)trailGlow(s=>pathAt(XB_LP,XB_V0,s),0,tau,false);xbGhostAt(tau,C.white,1,true);
    if(u>=2.6&&u<10.5){const a=ease((u-3.1)/.4);vArrow(XB_LP[0],1.15,5,C.green,'v₁ = 5',{a});if(u>3.6){const x0=X(XB_LP[0])+L(VSd()*5),y0=Y(1.15)+L(.22),b=ease((u-3.6)/.4);arrow2(x0,y0,x0+L(VSd()*7),y0,C.violet,4,b);ptxt('v₂ = 7',x0+L(VSd()*3.5),y0+30,{f:MONO,w:700,sz:22,c:C.violet,al:'center',a:b})}}}
  if(u>=6.0&&u<22.0){// the v2 circle: r2 = 3.5 m, centre above the start
    const a=ease((u-6.2)/.4)*(u>21.6?1-ease((u-21.6)/.4):1),cx=XB_LP[0],cy=XB_LP[1]+3.5;G.save();G.globalAlpha=a;G.strokeStyle=C.violet;G.lineWidth=2.2;G.setLineDash([8,7]);G.beginPath();G.arc(X(cx),Y(cy),L(3.5),0,7);G.stroke();G.setLineDash([]);G.fillStyle=C.violet;G.beginPath();G.arc(X(cx),Y(cy),5,0,7);G.fill();G.restore();
    ptxt('r₂ = mv₂/(qB) = 3.5 m',X(cx)+14,Y(cy)-10,{f:MONO,w:700,sz:20,c:C.violet,a});
    const ta=ease((u-7.4)/.4)*(u>21.6?1-ease((u-21.6)/.4):1);G.save();G.globalAlpha=ta;G.strokeStyle='#F6F3EC';G.setLineDash([4,6]);G.lineWidth=1.3;G.beginPath();G.moveTo(X(cx-4.6),Y(XB_LP[1]+7));G.lineTo(X(cx+6),Y(XB_LP[1]+7));G.stroke();G.restore();
    dimV(X(cx-4.3),Y(XB_LP[1]),Y(XB_LP[1]+7),'2r₂ = 7 m',ta);if(u<16.5){G.save();G.globalAlpha=ta;G.strokeStyle=C.red;G.lineWidth=3;G.beginPath();G.moveTo(X(cx-2),Y(4));G.lineTo(X(cx+6),Y(4));G.stroke();G.restore();ptxt('天花板 · 只有 4 m',X(cx+6)+12,Y(4)+8,{sz:22,w:700,c:C.red,a:ta})}}
  if(u>=10.5&&u<22.0){// guess, then reveal
    const opts=[['A','更远',[21.0,0]],['B','掉进坑里',[8.0,-3.4]],['C','和小白同一点',[RX,0]]];const rev=u>15.6;
    opts.forEach(([k,lab,pt],i)=>{const a=ease((u-11.0-i*.15)/.3);const on=rev&&k==='C';G.save();G.globalAlpha=a*(rev&&!on?.3:1);G.strokeStyle=on?C.gold:'#F6F3EC';G.lineWidth=on?3:1.8;G.beginPath();G.arc(X(pt[0]),Y(pt[1]+.95),18,0,7);G.stroke();G.restore();ptxt(k,X(pt[0]),Y(pt[1]+.95)+8,{f:MONO,w:700,sz:22,c:on?C.gold:'#F6F3EC',al:'center',a:a*(rev&&!on?.3:1)});ptxt(lab,X(pt[0]),Y(pt[1]+.95)+48,{sz:20,c:on?C.gold:'rgba(242,239,233,.8)',al:'center',a:a*(rev&&!on?.3:1)})});
    if(u>12.9&&u<15.6){const n=3-Math.floor((u-12.9)/.9);ptxt(String(n),W/2,560,{f:MONO,w:700,sz:120,c:'rgba(246,243,236,.9)',al:'center',a:1-((u-12.9)%.9)/.9*.6})}
    if(u>=16.5){const tg=clamp(u-16.8,0,Math.PI);G.save();G.globalAlpha=.35;G.setLineDash([3,7]);G.strokeStyle='#F6F3EC';G.lineWidth=1.5;G.beginPath();for(let s=0;s<=Math.PI;s+=.02){const p=pathAt(P0,[0,0],s);s?G.lineTo(X(p[0]),Y(p[1])):G.moveTo(X(p[0]),Y(p[1]))}G.stroke();G.restore();
      trailGlow(s=>pathAt(XB_LP,XB_V0,s),0,tg,true);if(tg<Math.PI)xbGhostAt(tg,C.white,.9,false);else stick2({x:RX,y:0,j:P_STILL,front:true,eyes:'wide',mouth:'o',glasses:true,core:true,shadow:true});
      if(u>20.2)ptxt('同一个落点 · 同样 3.14 s',X(RX),Y(2.1),{sz:26,w:700,c:C.gold,al:'center',a:ease((u-20.2)/.3)})}}
  if(u>=22.0){// rule 4 + crash-test dummy at 7 m/s
    const sd=clamp(u-25.8,0,Math.PI),pd=pathAt(P0,[7,0],sd);if(u>25.8){trailGlow(s=>pathAt(P0,[7,0],s),0,sd,true);physAnno(P0,[7,0],sd,{dt:.25,forces:false,vs:.08,tauTxt:clamp(CT-(t-u)-25.8,0,Math.PI)})}
    const P=stick2({x:pd[0],y:pd[1]-.95,j:u>25.8&&sd<Math.PI?P_GLIDE:P_STILL,front:true,eyes:'dot',core:true,shadow:pd[1]-.95===0});extras(P,P_STILL,{dummy:true});
    if(u>29.0)ptxt('7 m/s → 最高 2 m ✓',X(RX),Y(-.9),{f:MONO,w:700,sz:24,c:C.green,al:'center',a:ease((u-29)/.3)})}
  const PN=(open,h,rows,head)=>{const p=sysPanel(W-470,110,860,h,open,{head,right:'规则 4'});sysRows(p,rows,u)};
  if(u>=2.8&&u<10.5)PN(clamp((u-3.0)/.3,0,1)*(u>10.1?1-clamp((u-10.1)/.3,0,1):1),190,[{t0:3.3,s:'v₀ = 12 = v₁ + v₂ = 5 + 7',f:MONO,sz:36,keep:true},{t0:7.0,s:'v₂ 向东 → 圈在头顶，高 2r₂ = 7 m',sz:26,c:C.violet,keep:true}],'SYSTEM · 调监控');
  if(u>=10.6&&u<16.4)PN(clamp((u-10.6)/.3,0,1)*(u>16.0?1-clamp((u-16.0)/.3,0,1):1),150,[{t0:10.9,s:'如果没有天花板，他会落在哪？',sz:32,keep:true}],'SYSTEM · 先猜再看');
  if(u>=22.0)PN(clamp((u-22.0)/.3,0,1)*(u>29.6?1-clamp((u-29.6)/.3,0,1):1),330,[{t0:22.3,s:'跑得越快，越要注意头顶。',sz:34,c:'#F6F3EC',keep:true},{t0:23.6,s:'高出起点 2r₂ = 2m(v₀ − v₁)/(qB)',f:MONO,sz:26,keep:true,gap:44},{t0:24.6,s:'12 m/s → 7 m  ✗',f:MONO,sz:30,c:C.red,keep:true,gap:44},{t0:28.9,s:'7 m/s → 2 m  ✓',f:MONO,sz:30,c:C.green,keep:true}],'SYSTEM · 第 4 条');
  counterChip(u<22.3?3:4);hud(mode,12+Math.floor(u/3),t,{dot:'#E8B85A',blink:false});
  if(vh>0)vhs(t,vh,fi);if(u<.3)fade(1-u/.3);if(u>29.6)fade((u-29.6)/.4);
  if(run!=null&&run>=D_HIT&&run<D_HIT+2/30)res.inv=true;return res}
