/* EP02 · second half: deduction mode, the trap, rule 4, impulse climax, 0416, STAGE CLEAR, save card, teaser. */
/* ===================== EP02 · the rest: the thrower, the trap, the wall, 0416 ===================== */
const R0X=13.7,BAGHOLD=.92,SW=(19.08-R0X)/VL;
const D1A=3.0,D1B=17.0,TH0=17.0,SLA=17.7,SLB=20.5,F2A=20.5,F2B=31.5,UW=31.5+(SW-4.4),F3A=UW,F3B=UW+3.4,REST_LEN=65.0,REST_NEW=61.6,TOTAL=STG+3.6+REST_NEW;
function sR(u){if(u<D1A)return u;if(u<D1B)return 3;if(u<SLA)return 3+(u-TH0);if(u<SLB)return 3.7+(u-SLA)*.25;if(u<F2B)return 4.4;if(u<UW)return 4.4+(u-F2B);if(u<F3B)return SW;return SW+(u-F3B)}
function lxR(s){return s<SW?R0X+VL*s:R0X+VL*SW+.07*ease(clamp((s-SW)/.15,0,1))}
const LXS=R0X+VL*SW+.07;





const RDLG=[['xb',.3,1.5,'等等……这个包。'],['lao',1.6,2.9,'包怎么了？它自己飞过来的。'],['xb',17.75,18.95,'别接！趴下！！'],
  ['xb',29.7,31.4,'老李！把包顶到前面——当垫子！'],['xb',F3B+.2,F3B+1.05,'上岸！'],['lao',41.4,42.6,'他……人呢？'],['lao',47.8,49.6,'他是……你的上一个新员工。']];
const RTAGS=[['lin',13.3,'林','冰面区员工 · 0416',-1]];
const RTOASTS=[[20.0,'躲过陷阱','不接住 = 不交换动量'],[F3A+2.7,'冲量定理','F · Δt = Δp'],[F3B+2.2,'回到岸边','任务 3 完成']];
FLREST=[[31.5,31.72],[41.0,41.25]];
/* bag 2 (林's 20 kg) */
const TB=3.7,BV=6,BVY=2.6,BY0=1.7,BX0=20.2,TL=(BVY+Math.sqrt(BVY*BVY+4*4.9*(BY0-.2)))/9.8;
function bag2(s){const tau=s-TB;if(tau<0)return null;if(tau<TL)return{x:BX0-BV*tau,y:BY0+BVY*tau-4.9*tau*tau,rot:-tau*5,fly:true};return{x:BX0-BV*TL-BV*(tau-TL),y:.2,rot:-TL*5,fly:false}}
/* overlays */

function minimap(lx,lin_,bg,a){if(a<=0)return;const x0=580,x1=1340,y=78;G.save();G.globalAlpha=a;G.fillStyle='rgba(5,8,11,.85)';rr(x0-30,y-30,x1-x0+60,92,12);G.fill();G.strokeStyle='rgba(159,211,242,.5)';G.lineWidth=2;G.beginPath();G.moveTo(x0,y+8);G.lineTo(x1,y+8);G.stroke();
  const mx=v=>x0+(x1-x0)*clamp(v/20,0,1);G.fillStyle='rgba(242,196,107,.9)';G.fillRect(x1-4,y-12,8,40);
  G.strokeStyle='#FF6A5C';G.lineWidth=3;const hx=mx(6);G.beginPath();G.moveTo(hx-9,y-1);G.lineTo(hx+9,y+17);G.moveTo(hx+9,y-1);G.lineTo(hx-9,y+17);G.stroke();
  G.fillStyle=CHALK;G.beginPath();G.arc(mx(lx),y+8,12,0,7);G.fill();if(lin_){G.fillStyle='#FF6A5C';G.beginPath();G.arc(mx(20.5)+14,y+8,9,0,7);G.fill()}
  if(bg){G.fillStyle='#F6F3EC';G.fillRect(mx(bg.x)-7,y+1,14,14)}G.restore();
  txt('0 m',x0,y+50,{f:MONO,w:700,sz:24,c:'rgba(242,239,233,.6)',al:'center',a});txt('东岸 20 m',x1,y+50,{f:SANS,w:700,sz:26,c:CHALK,al:'center',a});
  txt(`还有 ${Math.max(0,19.08-lxR(sR(CT-(STG+3.6)))).toFixed(1)} m`,mx(lx),y-18,{f:MONO,w:700,sz:30,c:CHALK,al:'center',a})}
function fMeter(F,dt,a,ok){if(a<=0)return;const x=1520,y0=430,y1=860,h=y1-y0,fy=v=>y1-h*clamp(v/7000,0,1);G.save();G.globalAlpha=a;G.fillStyle='rgba(5,8,11,.9)';rr(x-40,y0-120,330,h+170,12);G.fill();
  G.fillStyle='rgba(242,239,233,.12)';G.fillRect(x,y0,60,h);G.fillStyle=F>1000?'#E0473A':C.green;G.fillRect(x,fy(F),60,y1-fy(F));G.setLineDash([10,7]);G.strokeStyle='#F6F3EC';G.lineWidth=2.5;G.beginPath();G.moveTo(x-14,fy(1000));G.lineTo(x+74,fy(1000));G.stroke();G.setLineDash([]);G.restore();
  txt('1000 N',x+84,fy(1000)+10,{f:MONO,w:700,sz:28,c:'#F6F3EC',a});txt('第4条上限',x+84,fy(1000)+42,{f:SANS,w:700,sz:24,c:'rgba(242,239,233,.7)',a});
  txt(`F = ${Math.round(F)} N`,x-20,y0-70,{f:MONO,w:700,sz:38,c:F>1000?'#FF6A5C':C.green,a});txt(`Δt = ${dt.toFixed(2)} s`,x-20,y0-26,{f:MONO,w:700,sz:34,c:'#F6F3EC',a});
  if(ok)txt(F>1000?'✗':'✓',x+150,fy(F)+14,{f:SANS,w:900,sz:56,c:F>1000?'#FF6A5C':C.green,a})}
function ftGraph(u,k){if(k<=0)return;const px=360,py=64,pw=1200,ph=470;G.save();G.globalAlpha=k;G.fillStyle='rgba(5,8,11,.94)';rr(px,py,pw,ph,16);G.fill();G.strokeStyle='rgba(242,239,233,.3)';G.lineWidth=1.5;rr(px,py,pw,ph,16);G.stroke();G.restore();
  txt('同样的 Δp，时间越长，力越小',px+pw/2,py+56,{f:SERIF,w:900,sz:46,c:'#F6F3EC',al:'center',a:k});
  const ox=px+130,oy=py+ph-112,sx=4800,sy=230/7000,X_=t=>ox+t*sx,Y_=f=>oy-f*sy;
  G.save();G.globalAlpha=k;G.strokeStyle='rgba(242,239,233,.8)';G.lineWidth=2.5;G.beginPath();G.moveTo(ox,Y_(7000)-10);G.lineTo(ox,oy);G.lineTo(X_(.2),oy);G.stroke();
  G.setLineDash([10,7]);G.strokeStyle='rgba(242,239,233,.7)';G.lineWidth=2;G.beginPath();G.moveTo(ox,Y_(1000));G.lineTo(X_(.2),Y_(1000));G.stroke();G.setLineDash([]);
  const r=ease((u-.2)/.6);if(r>0){G.fillStyle='rgba(224,71,58,.55)';G.fillRect(X_(0),Y_(6000*r),X_(.02)-X_(0),oy-Y_(6000*r));G.strokeStyle='#FF6A5C';G.lineWidth=3;G.strokeRect(X_(0),Y_(6000*r),X_(.02)-X_(0),oy-Y_(6000*r))}
  const g=ease((u-1.0)/.7);if(g>0){G.fillStyle='rgba(63,208,138,.5)';G.fillRect(X_(0),Y_(800),(X_(.15)-X_(0))*g,oy-Y_(800));G.strokeStyle=C.green;G.lineWidth=3;G.strokeRect(X_(0),Y_(800),(X_(.15)-X_(0))*g,oy-Y_(800))}G.restore();
  txt('F / N',ox-20,Y_(7000)-18,{f:MONO,w:700,sz:26,c:'rgba(242,239,233,.8)',al:'right',a:k});txt('t / s',X_(.2)+10,oy+8,{f:MONO,w:700,sz:26,c:'rgba(242,239,233,.8)',a:k});
  txt('1000 N',ox-16,Y_(1000)+9,{f:MONO,w:700,sz:26,c:'#F6F3EC',al:'right',a:k});
  if(r>0)txt('硬碰：0.02 s · 6000 N',X_(.02)+26,Y_(6000)+30,{f:SANS,w:700,sz:34,c:'#FF6A5C',a:k*r});
  if(g>.9)txt('有包：0.15 s · 800 N',X_(.1),Y_(1000)-22,{f:SANS,w:700,sz:34,c:C.green,al:'center',a:k});
  const e=ease((u-1.9)/.3);if(e>0){txt('两块面积一样大 = Δp = 120 kg·m/s',px+pw/2+40,py+ph-34,{f:SANS,w:700,sz:34,c:CHALK,al:'right',a:k*e})}
  const o=ease((u-2.4)/.3);if(o>0)txt('800 N < 1000 N  ✓  活下来了',px+pw/2+80,py+ph-32,{f:SERIF,w:900,sz:40,c:C.green,a:k*o})}
function badgeCard(cx,cy,name,no,col,a,sc=1){if(a<=0)return;G.save();G.translate(cx,cy);G.scale(sc,sc);G.globalAlpha=a;G.fillStyle='#E9E4D8';rr(-260,-170,520,340,18);G.fill();G.fillStyle=col;G.fillRect(-260,-170,520,64);
  G.fillStyle='#1A1D22';rr(-220,-80,150,190,8);G.fill();G.strokeStyle='#9AA0A8';G.lineWidth=3;G.beginPath();G.arc(-145,-14,38,0,7);G.stroke();G.beginPath();G.moveTo(-200,100);G.quadraticCurveTo(-145,30,-90,100);G.stroke();G.restore();
  G.save();G.translate(cx,cy);G.scale(sc,sc);txt('冰面区 · 员工证',0,-126,{f:SANS,w:700,sz:32,c:'#F6F3EC',al:'center',ls:4,a});txt(name,-40,0,{f:SERIF,w:900,sz:72,c:'#14161A',a});txt(`No. ${no}`,-40,82,{f:MONO,w:700,sz:56,c:'#14161A',a});G.restore()}
/* ---------------- renderR ---------------- */
function renderR(u,fi){const res={};FLMODE='rest';for(const k in HD)delete HD[k];const t=u;const uc=CT-(STG+3.6);
  /* STAGE CLEAR, save card, teaser */
  if(uc>=50){G.fillStyle='#04060A';G.fillRect(0,0,W,H);snow(u,.5);
    if(uc<53.5){const k=u-50,a=clamp(k/.1,0,1)*(1-ease((u-53.25)/.25));glowPool(W/2,400,800,'#F2C46B',.08*a);txt('STAGE 02',W/2,300,{f:MONO,w:700,sz:64,c:ICE,al:'center',ls:12,a});
      const sc=lerp(1.8,1,backOut(clamp((k-.2)/.35,0,1)));G.save();G.translate(W/2,450);G.scale(sc,sc);txt('CLEAR',0,0,{f:SERIF,w:900,sz:150,c:CHALK,al:'center',ls:16,a:a*clamp((k-.2)/.1,0,1)});G.restore();
      [['存活','小白 ✓   老李 ✓'],['识破假规则','1'],['躲过陷阱','1'],['用到的公式','4']].forEach(([l,v],i)=>{const b=a*ease((k-.9-i*.25)/.25);txt(l,W/2-40,580+i*64,{f:SANS,w:700,sz:40,c:'rgba(242,239,233,.75)',al:'right',a:b});txt(v,W/2+40,580+i*64,{f:SERIF,w:900,sz:42,c:'#F6F3EC',a:b})});
      if(k<2/30)res.inv=true;return res}
    if(uc<59.5){const k=u-53.5,a=clamp(k/.3,0,1)*(1-ease((u-59.25)/.25));G.save();G.globalAlpha=a;G.fillStyle='rgba(12,15,19,.96)';rr(110,60,W-220,H-120,22);G.fill();G.strokeStyle=CHALK;G.lineWidth=3;rr(110,60,W-220,H-120,22);G.stroke();G.restore();
      txt('高中物理 · 选择性必修一 · 动量',W/2,206,{f:SANS,w:700,sz:30,c:ICE,al:'center',ls:4,a});txt('《冰面区员工守则》· 真相版',W/2,150,{f:SERIF,w:900,sz:58,c:'#F6F3EC',al:'center',ls:4,a});
      const R=[['第1条  冰面没有摩擦','没有外力 → 总动量守恒'],['第2条  原地划水能回岸（假）','划水是内力 → 总动量不变'],['第3条  不要接住飞来的东西','接住 = 交换动量 → 可能让你停下'],['第4条  受力超 1000 N 会碎','F·Δt = Δp → 拉长时间，力就变小']];
      R.forEach(([l,v],i)=>{const b=a*ease((k-.3-i*.3)/.3),y=300+i*114;G.save();G.globalAlpha=b*.5;G.fillStyle='rgba(242,239,233,.08)';rr(170,y-62,W-340,96,12);G.fill();G.restore();txt(l,210,y,{f:SERIF,w:900,sz:40,c:i===1?'rgba(242,239,233,.6)':'#F6F3EC',a:b});txt(v,W-210,y,{f:SANS,w:700,sz:40,c:CHALK,al:'right',a:b})});
      const f=a*ease((k-1.8)/.4);txt("p = mv     ·     m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'     ·     FΔt = Δp",W/2,800,{f:MATH,w:'italic 400',sz:46,c:'#F6F3EC',al:'center',a:f});
      const c=a*ease((k-2.4)/.3);G.save();G.globalAlpha=c;G.fillStyle=CHALK;rr(W/2-230,860,460,64,32);G.fill();G.restore();txt('截图收藏 · 考试直接用',W/2,903,{f:SANS,w:900,sz:32,c:'#14110A',al:'center',a:c});return res}
    {const k=u-59.5,a=clamp(k/.2,0,1),gl=Math.floor(CT*30)%6===0?10:0;const p=sysPanel(W/2+gl,330,1180,250,a,{head:'SYSTEM · 人事调度',right:'▒▒▒'});
      if(p&&p.ready){txt([...'员工 0416 · 状态：已转岗 → ▒▒区'].slice(0,Math.max(0,Math.floor((CT-(STG+3.6)-59.8)*16))).join(''),p.x+34,p.y+112,{f:SERIF,w:900,sz:48,c:'#FF6A5C',a});
        txt([...'员工 0417 · 下一站：▒▒区'].slice(0,Math.max(0,Math.floor((CT-(STG+3.6)-62.3)*16))).join(''),p.x+34,p.y+196,{f:SERIF,w:900,sz:48,c:CHALK,a})}
      txt('EP.03',W/2,760,{f:MONO,w:700,sz:44,c:'rgba(242,239,233,.8)',al:'center',ls:14,a:ease((k-4.2)/.3)});if(k>4.4&&k<4.4+2/30)res.inv=true;if(u>REST_LEN-.35)fade((u-(REST_LEN-.35))/.35);return res}}
  const s=sR(u),lx=lxR(s),xx=lx-DC;
  /* ---- camera ---- */
  let cam,shot;
  if(uc<D1A){shot='track';cam=[lx-.45,1.25,270]}
  else if(uc<3.5){shot='track';cam=[lx-.45,1.25,270]}
  else if(uc<4.2){shot='ghost';const k=ease((u-3.5)/.7);cam=[lerp(lxR(3)-.45,6.6,k),1.2,lerp(270,240,k)]}
  else if(uc<11.0){shot='ghost';cam=[6.6,1.2,240]}
  else if(uc<12.6){shot='ghost';const k=ease((u-11)/1.6);cam=[lerp(8.0,20.3,k),1.25,lerp(240,290,k)]}
  else if(uc<D1B){shot='linc';cam=[20.35,1.3,lerp(290,330,(u-12.6)/4.4)]}
  else if(uc<F2A){shot='wide';cam=[18.3,1.35,205]}
  else if(uc<24.4){shot='wide';cam=[18.3,1.35,205]}
  else if(uc<F2B){shot='plan';cam=[18.4,1.25,235]}
  else if(uc<F3B){shot='app';cam=[lx-.2,1.45,250]}
  else if(uc<41){shot='land';cam=[19.7,1.3,240]}
  else{shot='exit';cam=[21.0,1.3,250]}
  let sh=0;if(u>UW&&u<UW+.08)sh=1.2;if(u>F3B&&u<F3B+.5)sh=Math.pow(1-(u-F3B)/.5,2)*.8;if(u>F3B+1.9&&u<F3B+2.4)sh=Math.pow(1-(u-F3B-1.9)/.5,2)*.8;
  camC(cam[0],cam[1],cam[2],Math.sin(u*93)*12*sh,Math.cos(u*71)*9*sh);
  const frozen=(uc>=D1A&&uc<D1B)||(uc>=F2A&&uc<F2B)||(uc>=F3A&&uc<F3B);
  const b2=bag2(s),onDock=u>=F3B+1.0;
  const sinkK=clamp((u-(F3B+1.9))/1.2,0,1);
  DOOROPEN=u>31.7?.24+.05*Math.sin(u*1.3):0;
  function drawLao(refl){let pose=HOLDBAG,eyes='dot',mouth=null,look=[1,0],rot=0,x=lx,y=0;
    if(uc<3){look=uc<1.6?[-1,0]:[-1,-.1]}
    if(uc>=TH0&&uc<F2A){eyes='wide';look=[1,0];if(s>3.78){const k=ease((s-3.78)/.08);pose=lerpPose(HOLDBAG,CROUCH,k)}}
    if(uc>=F2A&&uc<F2B){pose=CROUCH;eyes='wide';look=[-1,0];if(uc>29.9)pose=lerpPose(CROUCH,HOLDBAG,ease((u-29.9)/.4))}
    if(uc>=F2B&&s<SW){pose=lerpPose(HOLDBAG,HOLDOUT,ease((u-F2B)/.35));eyes='squint';mouth='flat';look=[1,.2]}
    if(s>=SW&&!onDock){pose=HOLDOUT;rot=uc<F3B?-.3:-damp(u-F3B,.3,9,3.2);eyes='wide';mouth='o'}
    if(onDock){const j=clamp((u-(F3B+1.0))/.5,0,1);x=lerp(LXS,20.45,ease(j));y=j<1?.7*Math.sin(Math.PI*j):0;pose=j<1?flail(u*14):P_STILL;eyes='wide';look=uc>41.3?[1,-.1]:[-1,.2];mouth=null;if(uc>47.6){eyes='dot';look=[1,0]}}
    mouth=mouthOf('lao',u,mouth,RDLG);const drop=Math.pow(sinkK,2)*L(.9);
    if(!onDock||sinkK<1){G.save();G.translate(0,drop);G.globalAlpha*=1-sinkK*.9;sledBack(onDock?LXS:lx);G.restore()}
    const P=laoli(x,y,pose,t,{eyes,mouth,look,rot,sweat:1,noBloom:refl});rec('lao',P,pose,refl);
    if(!onDock||sinkK<1){G.save();G.translate(0,drop);G.globalAlpha*=1-sinkK*.9;sledFront(onDock?LXS:lx,1,0,0);G.restore()}
    if(!onDock){const out=uc>=F2B||s>=SW;const sq=s>=SW?(uc<F3B?.62:lerp(.62,1,ease((u-F3B)/.4))):1;
      if(out){const k=ease((u-F2B)/.35);bag(lerp(lx+.04,lx+.72,k),lerp(.62,.32,k),0,1,!refl&&CAM.S>200,{sx:sq,sy:2-sq})}else bag(lx+.04,uc>=TH0&&s>3.78&&uc<29.9?.5:.62,0,1,!refl&&CAM.S>200)}}
  function drawXb(refl){let pose=GRAB,eyes='dot',mouth=null,look=[1,0],rot=0,x=xx,y=0;
    if(uc<3){look=[.6,.6];eyes=uc>.3?'squint':'dot'}
    if(uc>=TH0&&uc<F2A){eyes='wide';look=[1,-.1];if(s>3.78){const k=ease((s-3.78)/.08);pose=lerpPose(GRAB,CROUCH,k)}}
    if(uc>=F2A&&uc<F2B){pose=CROUCH;eyes='squint';look=[1,0];if(uc>29.5){pose=lerpPose(CROUCH,GRAB,ease((u-29.5)/.3));eyes='dot';mouth='o'}}
    if(uc>=F2B&&s<SW){pose=BRACE;eyes='squint';look=[1,0]}
    if(s>=SW&&!onDock){pose=BRACE;rot=uc<F3B?-.28:-damp(u-F3B,.28,9,3.2);eyes='wide'}
    if(onDock){const j=clamp((u-(F3B+1.15))/.5,0,1);x=lerp(LXS-DC,20.95,ease(j));y=j<1?.8*Math.sin(Math.PI*j):0;pose=j<1?mk({fEl:[.3,1.5],fHa:[.36,1.82],bEl:[-.3,1.5],bHa:[-.36,1.82]}):P_STILL;eyes='dot';look=[-1,.2];
      if(uc>41.3)look=[1,0];if(uc>=43.0&&uc<43.8){x=lerp(20.95,21.32,ease((u-43)/.8));pose=walkPose(u*11)}else if(uc>=43.8){x=21.32;pose=uc<44.25?lerpPose(P_STILL,PICKUP,ease((u-43.8)/.3)):HOLDCARD;look=uc<44.25?[1,1]:[0,.4];eyes=uc>45.6?'wide':'dot'}}
    mouth=mouthOf('xb',u,mouth,RDLG);const drop=Math.pow(sinkK,2)*L(.9);
    if(!onDock||sinkK<1){G.save();G.translate(0,drop);G.globalAlpha*=1-sinkK*.9;sledBack(onDock?LXS-DC:xx);G.restore()}
    const P=xbaiDraw(x,y,pose,t,{front:true,f:1,look,eyes,mouth,rot,neg:true,noBloom:refl});rec('xb',P,pose,refl);
    if(!onDock||sinkK<1){G.save();G.translate(0,drop);G.globalAlpha*=1-sinkK*.9;sledFront(onDock?LXS-DC:xx,1,0,0);G.restore()}}
  const linGone=uc>=31.6;
  function drawLin(refl){if(linGone)return;let pose=P_STILL,o={},x=20.5;
    if(uc>=15.0&&uc<D1B){o={front:true,tilt:.22};if(Math.floor(CT*30)%9===0)return}
    if(uc>=TH0&&s<TB){pose=P_THROW(ease((s-3.0)/.7))}else if(s>=TB&&s<TB+.25)pose=P_THROW(1-ease((s-TB)/.12));
    const P=lin(x,pose,.95,o);rec('lin',P,pose,refl);
    if(s<TB&&uc>=TH0){const hx=x-pose.bHa[0],hy=pose.bHa[1];bag(hx,hy-.12,0,1,!refl,{k:1.35,txt:'20kg'})}}
  const scene=refl=>{hole(6,1,t);
    if(!onDock&&uc>=F3B)cracks((lx+xx)/2,clamp((u-F3B)/1.8,0,1),0);
    if(onDock&&sinkK>0)hole((LXS+LXS-DC)/2,clamp((u-(F3B+1.9))/.6,0,1),t);
    drawLin(refl);
    if(!(shot==='ghost'||shot==='linc')||true){drawXb(refl);drawLao(refl)}
    if(b2)bag(b2.x,b2.y,b2.rot,1,!refl&&CAM.S>180,{k:1.35,txt:'20kg'})};
  iceWorld(t,{refl:()=>scene(true),sign:false});scene(false);fog(t);
  if(shot==='linc'||(shot==='wide'&&!linGone)){const sx=X(20.5),sy=Y(4.2),fl=darkAt(t)?.03:1;cone(sx,sy,L(.9),L(3.5),Y(0)-sy,.1*fl)}
  {const dk=darkAt(t);if(dk){G.fillStyle='rgba(0,0,0,.86)';G.fillRect(0,0,W,H)}}
  gloom(.55);
  /* ---- deduction 1: the ghost re-enactment ---- */
  const dk1=uc>=D1A&&uc<D1B?ease((u-D1A)/.35)*(uc>16.6?0:1):0;
  if(dk1>0)dedOverlay(dk1);
  if(shot==='ghost'&&uc>=4.2){const gk=dk1;
    const gx=uc<6.6?6-(6.6-u)*1:6;const gp=stick2({x:gx,y:0,j:uc<6.6?walkPose(u*3):P_CATCH,front:true,col:'rgba(242,196,107,.9)',eyes:'none',core:false,noBloom:true,alpha:gk*.9});
    G.save();G.globalAlpha=gk*.8;G.strokeStyle=CHALK;G.lineWidth=2.5;G.setLineDash([8,6]);G.beginPath();G.moveTo(X(gx-.46),Y(.6));G.lineTo(X(gx+.46),Y(.6));G.lineTo(X(gx+.4),Y(.04));G.lineTo(X(gx-.4),Y(.04));G.closePath();G.stroke();G.setLineDash([]);G.restore();
    txt('老李  60 kg × 1 m/s →',X(gx),Y(2.15),{f:SANS,w:700,sz:38,c:CHALK,al:'center',a:gk*(1-ease((u-6.75)/.25))});
    if(uc>=6.1&&uc<6.6){const bx=9-6*(u-6.1);bag(bx,1.05,0,gk*.9,false);txt('10 kg  ←  ?',X(bx),Y(1.55),{f:SANS,w:700,sz:36,c:'#F6F3EC',al:'center',a:gk})}
    if(uc>=6.6&&uc<7.2){const k=(u-6.6)/.6;G.save();G.strokeStyle=`rgba(255,244,214,${1-k})`;G.lineWidth=4;G.beginPath();G.arc(X(6.2),Y(1.05),L(.2+1.2*k),0,7);G.stroke();G.restore()}
    const e1=gk*ease((u-7.0)/.25)*(1-ease((u-9.3)/.25));if(e1>0){glowPool(W/2,250,640,'#000000',.6*e1);txt('60 × 1  =  10 × v',W/2,240,{f:MATH,w:'italic 400',sz:78,c:'#F6F3EC',al:'center',a:e1});chalk('接住包，他停了——包的动量正好抵消他的',W/2,320,(CT-(STG+3.6)-7.3)*20,40,'center',e1);
      if(uc>8.1){txt('v = 6 m/s',W/2-120,420,{f:MATH,w:'italic 400',sz:66,c:C.green,al:'center',a:e1});txt('← 包从东边飞来',W/2+200,416,{f:SERIF,w:900,sz:42,c:CHALK,al:'center',a:e1})}}
    if(uc>=9.2){const tx=uc<11?9.4+(uc>9.6?(u-9.6)*.6:0):9.4+.84+(u-11)*(20.5-10.24)/1.6;const ta=gk*clamp((u-9.2)/.3,0,1)*(uc>12.5?1-clamp((u-12.5)/.3,0,1):1);
      stick2({x:tx,y:0,j:uc<9.6?P_THROW(0):P_STILL,front:false,f:-1,col:'rgba(220,235,245,.75)',eyes:'none',core:false,noBloom:true,alpha:ta});
      if(uc<11)arrow2(X(tx)+L(.3),Y(1.1),X(tx)+L(1.1),Y(1.1),'#F6F3EC',4,ta*ease((u-9.6)/.2));
      const e2=gk*ease((u-9.6)/.25)*(1-ease((u-11.0)/.25));if(e2>0){glowPool(W/2,250,640,'#000000',.6*e2);txt("10 × 6  =  60 × v'",W/2,240,{f:MATH,w:'italic 400',sz:78,c:'#F6F3EC',al:'center',a:e2});chalk('扔包的人，会被反推回去',W/2,320,(CT-(STG+3.6)-9.8)*20,40,'center',e2);
        if(uc>10.3)txt("v' = 1 m/s  → 往东退",W/2,420,{f:MATH,w:'italic 400',sz:62,c:C.green,al:'center',a:e2})}
      if(uc>=11.0&&uc<12.6){const a=ease((u-11)/.2)*(1-ease((u-12.4)/.2));G.save();G.globalAlpha=a;G.fillStyle='rgba(5,8,11,.9)';rr(W/2-430,170,860,74,12);G.fill();G.restore();txt('▶▶ 往东 1 m/s 退走的人……去哪了？',W/2,220,{f:SERIF,w:900,sz:40,c:'#F6F3EC',al:'center',a})}}}
  if(shot==='linc'){const a=dk1;if(uc>=13.0)chalk('是你。',560,H-190,(CT-(STG+3.6)-13.0)*6,96,'center',a*(uc<15?1:1-ease((u-15)/.3)));
    if(uc>=16.0&&uc<16.6){const k=ease((u-16)/.6),r=rng(9);G.save();G.strokeStyle='rgba(242,239,233,.9)';G.lineWidth=3;for(let i=0;i<12;i++){let x=W*.62,y=H*.45;const an=i/12*6.283+r()*.4;G.beginPath();G.moveTo(x,y);for(let j=0;j<6;j++){const d=(70+r()*110)*k;x+=Math.cos(an+(r()-.5)*.6)*d;y+=Math.sin(an+(r()-.5)*.6)*d;G.lineTo(x,y)}G.stroke()}G.restore()}
    if(uc>=16.6){txt('推理模式 · 被强制中断',W/2,H/2,{f:SERIF,w:900,sz:60,c:'#FF6A5C',al:'center',ls:4,a:1-ease((u-16.85)/.15)});if(uc<16.6+2/30)res.inv=true}}
  if(dk1>0&&uc<16.6){G.save();G.globalAlpha=dk1;G.fillStyle='rgba(5,8,11,.9)';rr(560,96,440,60,10);G.fill();G.restore();txt(`距离东岸 ${(19.08-lxR(3)).toFixed(1)} m · 已冻结`,582,138,{f:SANS,w:700,sz:30,c:ICE,a:dk1})}
  /* ---- the throw + slow motion ---- */
  if(shot==='wide'&&uc<F2A){
    if(uc>=17.15&&sR(uc)<TB){const hx=X(20.5-.36),hy=Y(1.55);G.save();G.strokeStyle='#FF6A5C';G.lineWidth=3;G.beginPath();G.arc(hx,hy,L(.42)+6*Math.sin(u*20),0,7);G.stroke();G.restore();txt('⚠ 20 kg',hx,hy-L(.62),{f:SANS,w:900,sz:38,c:'#FF6A5C',al:'center'})}
    if(b2&&b2.fly){const bx=X(b2.x),by=Y(b2.y);G.save();G.strokeStyle='#FF6A5C';G.lineWidth=3;G.beginPath();G.arc(bx,by,L(.4),0,7);G.stroke();G.restore();txt('20 kg × 6 m/s',bx,by+L(.62),{f:MONO,w:700,sz:36,c:'#FF6A5C',al:'center'})}
    if(uc>=SLA){const a=ease((u-SLA)/.15)*(1-ease((u-SLB+.15)/.15));txt('慢放 ×0.25',W-90,H-110,{f:MONO,w:700,sz:38,c:'rgba(242,239,233,.75)',al:'right',a})}
    const r3=ease((u-18.0)/.25)*(1-ease((u-SLB+.2)/.2));if(r3>0){G.save();G.globalAlpha=r3;G.fillStyle='rgba(30,6,6,.9)';rr(W/2-560,66,1120,70,12);G.fill();G.strokeStyle='#E0473A';G.lineWidth=2;rr(W/2-560,66,1120,70,12);G.stroke();G.restore();txt('第 3 条：不要接住任何飞过来的东西',W/2,114,{f:SERIF,w:900,sz:40,c:'#FF6A5C',al:'center',a:r3})}
    const r4=ease((u-18.5)/.25)*(1-ease((u-SLB+.2)/.2));if(r4>0){glowPool(W/2-200,250,560,'#000000',.6*r4);chalk('接住：120 − 120 = 0',W/2-200,225,99,54,'center',r4);chalk('→ 停在冰上 → 冰裂 ✗',W/2-200,300,99,46,'center',r4)}}
  /* ---- freeze 2: rule 4 + the plan ---- */
  if(uc>=F2A&&uc<F2B){const fk=ease((u-F2A)/.3);dedOverlay(fk*(uc<24.4?1:0),'SYSTEM · 时间暂停','#FF6A5C');if(uc>=24.4)dedOverlay(ease((u-24.4)/.3),'推理模式 · 时间冻结');
    if(uc<24.4){const p=sysPanel(W/2-110,200,1040,200,clamp((u-20.8)/.3,0,1)*(1-ease((u-24.1)/.3)),{head:'SYSTEM · 冰面区 · 员工守则',right:'第 4 条 · 新增'});sysRows(p,[{t0:21.0,s:'撞击时受力超过 1000 N 的人，',sz:52,c:'#FF6A5C',keep:true},{t0:21.9,s:'会碎。',sz:52,c:'#FF6A5C',keep:true}],CT-(STG+3.6))}
    else{const L1=ease((u-24.5)/.25),L2=ease((u-25.6)/.25),L3=ease((u-26.9)/.25),out=1-ease((u-29.45)/.25);
      chalk('撞上岸边：动量 120 → 0',820,222,99,50,'center',L1*out);chalk('硬碰 Δt = 0.02 s → F = 6000 N ✗',820,292,99,46,'center',L2*out);
      if(L3>0){glowPool(820,370,560,'#000000',.6*L3*out);txt('F = Δp ÷ Δt',820,388,{f:MATH,w:'italic 400',sz:80,c:CHALK,al:'center',a:L3*out});chalk('时间拉长，力就变小',820,450,99,44,'center',L3*out)}
      const sl=ease((uc-27.8)/1.5),dt=uc<25.6?.02:Math.round(lerp(.02,.15,sl)*100)/100,F=120/dt;fMeter(F,dt,L2*(1-ease((u-31.2)/.3)),uc>25.8)}
    txt(`撞上东岸：${((19.08-lxR(4.4))/VL).toFixed(1)} s`,582,138,{f:SANS,w:700,sz:30,c:'#FF6A5C',a:fk*(uc<24.4?1:0)})}
  /* ---- approach + impact ---- */
  if(uc>=F2B&&uc<UW){const left=Math.max(0,(UW-uc));glowPool(W/2,120,320,'#000000',.6);txt(left.toFixed(1),W/2,150,{f:MONO,w:700,sz:96,c:'#FF6A5C',al:'center'});txt('撞上东岸',W/2,200,{f:SANS,w:700,sz:30,c:'rgba(242,239,233,.8)',al:'center'})}
  if(uc>=F3A&&uc<F3B){const k=ease((u-F3A)/.2)*(1-ease((u-F3B+.25)/.25));G.fillStyle=`rgba(0,6,14,${.5*k})`;G.fillRect(0,0,W,H);ftGraph(u-F3A,k);if(u-F3A<2/30)res.inv=true}
  /* ---- the exit + the badges ---- */
  if(shot==='exit'&&uc<44.2&&uc>=42.6){const bx=X(21.55),by=Y(.04);glowPool(bx,by,60+20*Math.sin(u*8),'#F6F3EC',.5);G.save();G.fillStyle='#E9E4D8';G.translate(bx,by);G.rotate(.2);G.fillRect(-L(.12),-L(.04),L(.24),L(.08));G.restore()}
  if(uc>=44.2&&uc<47.6){const k=ease((u-44.2)/.25)*(1-ease((u-47.35)/.25));G.fillStyle=`rgba(0,0,0,${.75*k})`;G.fillRect(0,0,W,H);
    const two=ease((u-45.5)/.4);badgeCard(lerp(W/2,W/2-300,two),H/2-30,'林','0416','#6E1F1A',k,lerp(1.15,1,two));if(two>0)badgeCard(W/2+300,H/2-30,'小白','0417','#1F4E6E',k*two,1);
    if(uc>=46.1)chalk('0416……我是 0417。',W/2,H-120,(CT-(STG+3.6)-46.1)*10,56,'center',k)}
  /* ---- HUD ---- */
  const showTrk=(shot==='track'&&uc<D1A)||(shot==='app'&&!(uc>=F3A&&uc<F3B))||shot==='land';
  if(showTrk){TRK_ROWS=[['划水到底有没有用？',-1],['让老李动起来',-1],['回到岸边',1000-(u-(F3B+2.0))]];TRK_BAR='距离东岸';TRK_INTEG=()=>.34*Math.max(0,19.08-lx)/5.4;TRK_VAL=()=>onDock?'已上岸':`${Math.max(0,19.08-lxR(sR(uc))).toFixed(1)} m`;tracker(1000)}
  if((shot==='track'&&uc<D1A)||(shot==='wide'&&uc<SLA))minimap(lx,!linGone,b2,1);
  if(shot==='track'||shot==='app')vtag((lx+xx)/2,s<SW?'0.92 m/s':'0 m/s',s<SW?VL:0,1,CHALK);
  if(shot==='plan'||(shot==='wide'&&uc>=F2A))chalkTag(80,176,uc>=24.4?1:0);
  if(shot==='ghost'||shot==='linc')chalkTag(80,176,dk1);
  toasts(u,RTOASTS);breath(t);nameTags(u,RTAGS);bubbles(u,RDLG);
  hud(frozen?'‖ 冻结':(uc>=SLA&&uc<SLB?'‖ 慢放':'REC'),3*3600+70+u,t);
  if(u<.15)fade(1-u/.15);if(uc>=49.7)fade(ease((u-49.7)/.3));
  return res}

window.FRAMES=Math.round(TOTAL*30);
