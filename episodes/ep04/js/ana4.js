/* EP04 · ANA mode: a true-scale side section of the courtyard (wall on the left). Same metres as the 3D world: z = distance from the wall, y = height. */
let SEC={x0:420,gy:940,S:36};
const SX=z=>SEC.x0+z*SEC.S,SY=y=>SEC.gy-y*SEC.S;
function floorName(n){return n===14?'▒▒':n+'F'}
function section(t,a=1,{top=22,rows=null,hl=[],ground=1}={}){if(a<=0)return;G.save();G.globalAlpha*=a;
  /* wall */G.fillStyle='#0E1014';G.fillRect(SEC.x0-70,Math.max(-10,SY(top)),70,SEC.gy-Math.max(-10,SY(top)));G.strokeStyle='rgba(242,239,233,.75)';G.lineWidth=3;G.beginPath();G.moveTo(SEC.x0,Math.max(-10,SY(top)));G.lineTo(SEC.x0,SEC.gy);G.stroke();
  for(let n=1;n<=15;n++){const y=FL(n);if(y>top)break;const yy=SY(y);G.fillStyle='rgba(242,239,233,.18)';G.fillRect(SEC.x0-70,yy,70,2);
    const wy0=SY(y+WIN.y0+WIN.h),wy1=SY(y+WIN.y0);G.fillStyle=hl.includes(n)?'rgba(224,71,58,.55)':'rgba(242,239,233,.1)';G.fillRect(SEC.x0-14,wy0,14,wy1-wy0);
    if(SEC.S*3>34){const lab=floorName(n),hot=hl.includes(n);txt(lab,SEC.x0-92,(wy0+wy1)/2+12,{f:MONO,w:700,sz:Math.min(34,Math.round(SEC.S*.95)),c:hot?C.red:'rgba(242,239,233,.55)',al:'right'})}}
  if(ground){G.strokeStyle='rgba(242,239,233,.75)';G.lineWidth=3;G.beginPath();G.moveTo(SEC.x0,SEC.gy);G.lineTo(W-80,SEC.gy);G.stroke();G.fillStyle='rgba(200,214,228,.08)';G.fillRect(SEC.x0,SEC.gy,W-80-SEC.x0,14)}
  G.restore()}
/* a parabola from height h with horizontal speed v, drawn up to fraction k of the flight */
function arcPath(h,v,k,col,a,{w=5,dash=null}={}){if(a<=0)return;const T=Math.sqrt(h/5);G.save();G.globalAlpha*=a;G.strokeStyle=col;G.lineWidth=w;G.lineCap='round';if(dash)G.setLineDash(dash);G.beginPath();
  for(let i=0;i<=60;i++){const tt=T*k*i/60;const x=SX(v*tt),y=SY(h-5*tt*tt);i?G.lineTo(x,y):G.moveTo(x,y)}G.stroke();G.restore()}
function dot(x,y,r,col,a=1){if(a<=0)return;G.save();G.globalAlpha*=a;glowPool(x,y,r*4,col,.25);G.fillStyle=col;G.beginPath();G.arc(x,y,r,0,7);G.fill();G.restore()}
function dash(x0,y0,x1,y1,col,a,w=3,d=[14,10]){if(a<=0)return;G.save();G.globalAlpha*=a;G.strokeStyle=col;G.lineWidth=w;G.setLineDash(d);G.beginPath();G.moveTo(x0,y0);G.lineTo(x1,y1);G.stroke();G.restore()}
function lineGrow(x0,y0,x1,y1,col,k,a,w=4){if(a<=0||k<=0)return;G.save();G.globalAlpha*=a;G.strokeStyle=col;G.lineWidth=w;G.lineCap='round';G.beginPath();G.moveTo(x0,y0);G.lineTo(lerp(x0,x1,k),lerp(y0,y1,k));G.stroke();G.restore()}
const slot=(v,k,c)=>({v,k,s:'?',c});
/* ④ dropped vs thrown from 20 m — strobe every 0.4 s, equal heights linked */
function anaStrobe(t,u,a=1){if(a<=0)return;SEC={x0:520,gy:960,S:38};Avoid(a,t);Abrk(a,{left:'定格 · 慢放分析',right:'同一高度 · 同一瞬间放手'});section(t,a,{top:22,hl:[7]});
  const T=2,k=clamp((u-.6)/3.2,0,1),tt=T*k;G.save();G.globalAlpha=a;
  arcPath(20,5,k,'rgba(242,196,107,.55)',1,{w:3});lineGrow(SX(0)+12,SY(20),SX(0)+12,SY(20-5*tt*tt),'rgba(159,211,242,.55)',1,1,3);
  for(let i=0;i<=5;i++){const ti=i*.4;if(ti>tt+1e-6)break;const yy=SY(20-5*ti*ti);dash(SX(0)+12,yy,SX(5*ti),yy,'rgba(242,239,233,.35)',1,2,[6,8]);dot(SX(0)+12,yy,9,ICE,1);dot(SX(5*ti),yy,9,CHALK,1)}
  dot(SX(0)+12,SY(20-5*tt*tt),13,ICE,1);dot(SX(5*tt),SY(20-5*tt*tt),13,CHALK,1);G.restore();
  Acap('↓ 掉下去',SX(0)+34,SY(10),a*clamp(u*3,0,1),{c:ICE,sz:36,al:'left'});Acap('扔出去 · 5 m/s →',SX(1.2),SY(22.4),a*clamp(u*3,0,1),{c:CHALK,sz:36,al:'left'});
  const fk=clamp((u-4.2)/.6,0,1);Aform(['t = ',{s:'?',v:'√(2h/g)',k:fk},' = ',{s:'?',v:'2.00 s',k:clamp((u-5)/.6,0,1),c:CHALK}],1430,430,a*clamp((u-3.9)/.4,0,1),{sz:76});
  Acap('落地时间，只看高度',1430,540,a*clamp((u-5.6)/.4,0,1),{sz:40,c:A_W});Acap('同时放手 → 同时落地',1430,610,a*clamp((u-6.3)/.4,0,1),{sz:40,c:CHALK})}
/* S1: throw vs drop landing spots */
function anaS1(t,u,a=1){if(a<=0)return;SEC={x0:520,gy:960,S:38};Avoid(a,t);Abrk(a,{left:'推理 · 1',right:'锁头离墙 10 m'});section(t,a,{top:22,hl:[7]});
  const k=clamp((u-.4)/1.6,0,1);arcPath(20,5,k,CHALK,a,{w:5});lineGrow(SX(0)+12,SY(20),SX(0)+12,SY(0),ICE,k,a,4);
  if(k>=1){dot(SX(10),SY(0),12,CHALK,a);dot(SX(0)+12,SY(0),12,ICE,a);Aarrow(SX(0),SY(0)+60,SX(10),SY(0)+60,'#F6F3EC','x = 10 m',a*clamp((u-2.1)/.4,0,1),{w:4,lsz:40,side:1,math:false})}
  Acap('掉：水平速度 = 0 → 落在墙根',1400,420,a*clamp((u-2.4)/.4,0,1),{c:ICE,sz:40});Acap('飞出 10 m → 有水平速度 → 是扔的',1400,500,a*clamp((u-3)/.4,0,1),{c:CHALK,sz:40})}
/* S2: the sightline. phase A (S=38) the real arc; phase B zoom out (S→19) to show the sightline hitting the wall at 2h; then the formula + midpoint */
function anaS2(t,u,a=1){if(a<=0)return;const z=ease((u-4.2)/1.4);SEC={x0:lerp(520,560,z),gy:lerp(960,990,z),S:lerp(38,20.5,z)};Avoid(a,t);Abrk(a,{left:'推理 · 2',right:'光柱为什么指错了楼'});
  section(t,a,{top:lerp(22,46,z),hl:u>8.6?[7,14]:[14]});
  arcPath(20,5,1,CHALK,a,{w:5});dot(SX(10),SY(0),11,CHALK,a);
  /* impact velocity components */const vk=clamp((u-.5)/.5,0,1),va=a*vk*(1-clamp((u-3.6)/.4,0,1)),ox=SX(10)+90,oy=SY(0)-330,k5=9;
  if(va>0){G.save();G.globalAlpha=va;G.fillStyle='rgba(6,9,12,.9)';rr(ox-40,oy-60,360,300,14);G.fill();G.restore();dash(SX(10),SY(0)-10,ox-40,oy+200,'rgba(242,239,233,.35)',va,2,[5,7]);
    Aarrow(ox,oy,ox+5*k5,oy,ICE,'',va,{w:6,math:false});Aarrow(ox,oy,ox,oy+20*k5,A_G,'',va,{w:6,math:false});Aarrow(ox,oy,ox+5*k5,oy+20*k5,'#F6F3EC','',va,{w:6,math:false});
    dash(ox+5*k5,oy,ox+5*k5,oy+20*k5,'rgba(242,239,233,.4)',va,2,[6,6]);Acap('落地速度',ox+140,oy-20,va,{c:'rgba(242,239,233,.7)',sz:28});
    Acap('v₀ = 5',ox+5*k5+16,oy+12,va,{c:ICE,sz:32,al:'left'});Acap('gt = 20',ox+5*k5+16,oy+20*k5-4,va,{c:'#FF8C80',sz:32,al:'left'});Acap('θ',ox+20,oy+62,va,{c:CHALK,sz:34,al:'left'})}
  Aform(['tan',' θ = ',{s:'?',v:'gt',k:clamp((u-1.3)/.5,0,1)},' / ',{s:'?',v:'v₀',k:clamp((u-1.6)/.5,0,1)},' = ',{s:'?',v:'20 / 5 = 4',k:clamp((u-2.1)/.5,0,1),c:CHALK}],1360,300,a*clamp((u-1)/.3,0,1)*(1-clamp((u-6.0)/.3,0,1)),{sz:64});
  /* the sightline back along the hole: climbs 4 m per metre → reaches the wall at 40 m */
  const sk=clamp((u-3)/2.6,0,1);lineGrow(SX(10),SY(0),SX(0),SY(40),'rgba(242,239,233,.9)',sk,a,4);if(sk>0){glowPool(SX(10-10*sk),SY(40*sk),60,'#F6F3EC',.25*a)}
  if(sk>=1){dot(SX(0),SY(40),12,A_G,a);Acap('老李的光柱 → 40 m（▒▒）',SX(0)+40,SY(40)+12,a*clamp((u-5.6)/.4,0,1),{c:A_G,sz:38,al:'left'})}
  Acap('锁头 · 真实高度 20 m（7F）',SX(0)+40,SY(20)-20,a*clamp((u-5.9)/.4,0,1),{c:CHALK,sz:38,al:'left'});
  /* formula: tanθ = 2h/x ; midpoint */
  Aform(['tan',' θ = ',{s:'?',v:'gt/v₀',k:clamp((u-6.6)/.4,0,1)},' = ',{s:'?',v:'2h / x',k:clamp((u-7.1)/.5,0,1),c:CHALK}],1360,300,a*clamp((u-6.4)/.3,0,1),{sz:72});
  Acap('顺着落地方向看回去 → 看到 2 倍高度',1360,400,a*clamp((u-7.6)/.4,0,1),{sz:40,c:A_W});
  const mk=clamp((u-8.4)/.6,0,1);if(mk>0){dash(SX(5),SY(0),SX(5),SY(20),CHALK,a*mk,3);dash(SX(0),SY(20),SX(5),SY(20),CHALK,a*mk,3);dot(SX(5),SY(20),10,CHALK,a*mk);Acap('x/2 处，正好是真实高度',SX(5)+30,SY(20)+60,a*mk,{c:CHALK,sz:34,al:'left'})}
  Acap('（速度的反向延长线，过水平位移的中点）',1360,470,a*clamp((u-9.2)/.4,0,1),{sz:30,c:'rgba(242,239,233,.6)'});
  /* cup proof + verdict */const ck=clamp((u-10.2)/.4,0,1);if(ck>0){const bx=1100,by=560;G.save();G.globalAlpha=a*ck;G.fillStyle='rgba(242,239,233,.05)';rr(bx,by,620,170,12);G.fill();G.restore();
    Acap('阿飞的泡面碗：2 楼（5 m）扔的',bx+310,by+62,a*ck,{sz:34,c:A_W});Acap('顺着碗的坑看 → 像 4 楼（10 m）',bx+310,by+122,a*ck,{sz:34,c:CHALK})}
  Aform(['40 ÷ 2 = ',{s:'?',v:'20 m',k:clamp((u-12)/.5,0,1),c:CHALK},' → ',{s:'?',v:'7F',k:clamp((u-12.5)/.5,0,1),c:CHALK}],1410,870,a*clamp((u-11.7)/.3,0,1),{sz:76})}
/* the icicle freeze: v₀ = 0 → x = 0, t = 3.00 s */
function anaIce(t,u,a=1){if(a<=0)return;SEC={x0:560,gy:990,S:20.5};Avoid(a,t);Abrk(a,{left:'定格 · 03:00:00',right:'冰柱从 45 m 断开'});section(t,a,{top:46,hl:[]});
  G.save();G.globalAlpha=a;G.fillStyle='rgba(206,226,240,.85)';for(let i=0;i<4;i++){const x=SX(.25)+i*5,y=SY(45);G.beginPath();G.moveTo(x-5,y);G.lineTo(x+5,y);G.lineTo(x,y+38+i*6);G.closePath();G.fill()}G.restore();
  const k=clamp((u-.3)/1.4,0,1);lineGrow(SX(.25),SY(45),SX(.25),SY(0),ICE,k,a,4);if(k>=1)dot(SX(.25),SY(0),12,A_G,a);
  Aform(['v₀ = 0  →  x = ',{s:'?',v:'0',k:clamp((u-1)/.4,0,1),c:A_G}],1300,330,a*clamp((u-.6)/.3,0,1),{sz:72});Acap('冰柱是"掉"，不是"扔" → 正落在墙根',1300,420,a*clamp((u-1.4)/.4,0,1),{sz:38,c:A_W});
  Aform(['t = √(2·45/10) = ',{s:'?',v:'3.00 s',k:clamp((u-2)/.4,0,1),c:CHALK}],1300,560,a*clamp((u-1.8)/.3,0,1),{sz:66});Acap('声音 0.13 s 就到 → 还剩 2.87 s',1300,640,a*clamp((u-2.6)/.4,0,1),{sz:36,c:'rgba(242,239,233,.7)'})}
