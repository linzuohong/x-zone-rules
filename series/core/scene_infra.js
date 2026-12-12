/* ===================== THE REST OF THE FILM ===================== */
const GAPS=[[.2,15.9],[22.0,53.4]],LASER_Y=-.9,LAMPS2=[-1.2,9.4,17.2,26.2,34.6,43.0,51.2,59.6,68];
const OUT3=(()=>{const r=rng(123),a=[];for(let i=0;i<14;i++)a.push({x:23+r()*29,y:5.0+r()*6.5,s:.7+r()*.25,rot:(r()-.5)*1.3+(r()<.5?Math.PI:0)});return a})();
let SCN={exitE:1,exitW:0,eastSign:'出口'};
function fieldReg(hot,xa,xb){const sp=CAM.S>150?.5:CAM.S>95?.75:1.0,x0=Math.max(xa,(-CAM.ox)/CAM.S-1),x1=Math.min(xb,(W-CAM.ox)/CAM.S+1);if(x1<x0)return;const yTop=Math.min(3.75,(CAM.oy+40)/CAM.S),yBot=Math.max(-9,(CAM.oy-H-40)/CAM.S);
  const r=clamp(L(.06),4.5,9),lw=clamp(L(.009),1,1.6);G.save();G.lineWidth=lw;let row=0;
  for(let gy=Math.floor(yTop/sp)*sp;gy>=yBot;gy-=sp,row++)for(let gx=Math.ceil(x0/sp)*sp+(row%2?sp/2:0);gx<=x1;gx+=sp){if(gx<xa||gx>xb)continue;let h=0;for(const o of hot){const d=Math.hypot(gx-o.x,gy-o.y);if(d<o.r)h+=(1-d/o.r)*(o.s??.7)}h=Math.min(1,h);const px=X(gx),py=Y(gy);if(px<-20||px>W+20||py<-20||py>H+20)continue;
    if(h>.15)glowPool(px,py,r*3.2,'#E0473A',h*.22);
    G.strokeStyle=h>0?`rgba(${Math.round(lerp(210,236,h))},${Math.round(lerp(206,90,h))},${Math.round(lerp(198,78,h))},${.22+.66*h})`:'rgba(210,206,198,.22)';
    G.beginPath();G.arc(px,py,r,0,7);G.stroke();const e=r*.6;G.beginPath();G.moveTo(px-e,py-e);G.lineTo(px+e,py+e);G.moveTo(px+e,py-e);G.lineTo(px-e,py+e);G.stroke()}G.restore()}
function door(x,sign,col,a=1,open=0){if(a<=0)return;const x0=X(x-.6),x1=X(x+.6),yb=Y(0),yt=Y(2.3);if(x1<-50||x0>W+50)return;G.save();G.globalAlpha=a;
  if(open>0){const g=G.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'rgba(255,250,238,.95)');g.addColorStop(1,'rgba(255,246,228,.75)');G.fillStyle=g;G.fillRect(x0,yt,(x1-x0)*open,yb-yt);glowPool((x0+x1)/2,(yt+yb)/2,L(3.5)*open,'#FFF6E0',.35*open)}
  G.fillStyle='#0B0B0D';G.fillRect(x0+(x1-x0)*open,yt,(x1-x0)*(1-open),yb-yt);G.strokeStyle='rgba(242,239,233,.7)';G.lineWidth=Math.max(1.5,L(.03));G.strokeRect(x0,yt,x1-x0,yb-yt);
  G.fillStyle='rgba(242,239,233,.6)';G.beginPath();G.arc(x1-L(.15),Y(1.05),Math.max(2,L(.035)),0,7);G.fill();
  const sy=Y(2.75),sw=L(1.1),sh=L(.34);glowPool(X(x),sy,L(1.6),col,.3);G.fillStyle=col;rr(X(x)-sw/2,sy-sh/2,sw,sh,4);G.fill();G.restore();
  txt(sign,X(x),sy+L(.11),{w:900,sz:Math.round(L(.24)),c:'#06140C',al:'center',ls:Math.round(L(.04)),a})}
function laser(t,on=1){if(on<=0)return;const y=Y(LASER_Y),x0=X(22.0),x1=X(53.4);if(x1<0||x0>W)return;const fl=.85+.15*Math.sin(t*53)*Math.sin(t*17);G.save();
  const g=G.createLinearGradient(0,y-L(.25),0,y+L(.25));g.addColorStop(0,'rgba(224,71,58,0)');g.addColorStop(.5,`rgba(224,71,58,${.22*on*fl})`);g.addColorStop(1,'rgba(224,71,58,0)');G.fillStyle=g;G.fillRect(x0,y-L(.25),x1-x0,L(.5));
  G.fillStyle=`rgba(255,120,104,${.95*on*fl})`;G.fillRect(x0,y-1,x1-x0,2.2);for(const ex of[x0,x1]){G.fillStyle='#1A1A1D';G.fillRect(ex-L(.12)*(ex===x0?0:1),y-L(.12),L(.12),L(.24));glowPool(ex,y,L(.4),'#E0473A',.5*on)}G.restore()}
function console2(x,on=1){const x0=X(x-.35),yb=Y(0);G.save();G.strokeStyle='rgba(242,239,233,.55)';G.lineWidth=Math.max(1.4,L(.025));G.beginPath();G.moveTo(X(x),yb);G.lineTo(X(x),Y(1.0));G.stroke();G.fillStyle='#101114';G.fillRect(X(x-.42),Y(1.5),L(.84),L(.56));G.strokeRect(X(x-.42),Y(1.5),L(.84),L(.56));
  glowPool(X(x),Y(1.22),L(.8),'#9FB4D8',.12*on);G.fillStyle=`rgba(159,180,216,${.35*on})`;G.fillRect(X(x-.36),Y(1.44),L(.72),L(.44));G.restore();txt('监控',X(x),Y(1.2),{sz:Math.round(L(.12)),w:700,c:'rgba(6,10,16,.9)',al:'center'})}
function world2(t,{hot=[],fog=.55,laserOn=1,ceilA=1,noXB=false}={}){
  G.fillStyle='#060607';G.fillRect(0,0,W,H);
  G.save();for(let i=-6;i<24;i++){const wx=i*5.5,px=W/2+(X(wx)-W/2)*.55;const w=L(.55)*.55;G.fillStyle='rgba(255,255,255,.018)';G.fillRect(px-w/2,0,w,H)}G.restore();
  bgWater(.016);
  for(const[a,b]of GAPS)fieldReg(hot,a+.25,b-.25);
  G.save();G.setLineDash([6,10]);G.strokeStyle='rgba(224,71,58,.16)';G.lineWidth=1.2;for(const[a,b]of GAPS)for(const bx of[a,b]){const px=X(bx);if(px>-10&&px<W+10){G.beginPath();G.moveTo(px,Math.max(0,Y(4)));G.lineTo(px,H);G.stroke()}}G.restore();
  const cy=Y(4.0);if(cy>-20&&ceilA>0){G.save();G.globalAlpha=ceilA;G.fillStyle='#0C0C0E';G.fillRect(0,-10,W,cy+10);G.strokeStyle='rgba(255,255,255,.028)';G.lineWidth=1;for(let sx=-20;sx<80;sx+=2.5){const px=X(sx);if(px<0||px>W)continue;G.beginPath();G.moveTo(px,Math.max(0,Y(14)));G.lineTo(px,cy);G.stroke()}
    for(const lx of LAMPS2)glowPool(X(lx),cy-L(.5),L(4.6),'#DCE4F0',.08);
    for(const o of[...OUT2,...OUT3]){const sx=X(o.x),sy=Y(o.y);if(sy<-90||sy>cy-L(.4)||sx<-90||sx>W+90)continue;const near=Math.min(...LAMPS2.map(lx=>Math.abs(o.x-lx)))/6;splatOutline(sx,sy,o.s*CAM.S/80,o.rot,(.1+.2*clamp(1-near,0,1)))}
    const g=G.createLinearGradient(0,cy-L(.3),0,cy);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.05)');G.fillStyle=g;G.fillRect(0,cy-L(.3),W,L(.3));G.fillStyle='rgba(242,239,233,.42)';G.fillRect(0,cy-1,W,1.3);G.restore()}
  for(const lx of LAMPS2){const sx=X(lx),sy=Y(4.0)+L(.28);if(sx<-500||sx>W+500||sy>H+40)continue;G.save();G.strokeStyle='rgba(242,239,233,.25)';G.lineWidth=1.2;G.beginPath();G.moveTo(sx,Y(4));G.lineTo(sx,sy);G.stroke();cone(sx,sy,L(1.3),L(6.8),Math.max(10,Y(0)-sy),.065);motes(sx,sy,L(6),Math.max(10,Y(0)-sy),60,Math.round(lx*7)%11+2,t,.45);lamp(sx,sy,L(1.5),1);glowPool(sx,Y(.25),L(3.6),'#D8E2EE',.06);G.restore()}
  const LED=[[-30,.2],[15.9,22.0],[53.4,80]];
  for(const[a,b]of LED){const x0=Math.max(-20,X(a)),x1=Math.min(W+20,X(b)),top=Y(0);if(x1<-20||x0>W+20)continue;G.fillStyle='#0D0D0F';G.fillRect(x0,top,x1-x0,H-top+20);
    const g=G.createLinearGradient(0,top,0,top+L(1.2));g.addColorStop(0,'rgba(242,239,233,.07)');g.addColorStop(1,'rgba(242,239,233,0)');G.fillStyle=g;G.fillRect(x0,top+1,x1-x0,L(1.2));G.fillStyle='rgba(242,239,233,.85)';G.fillRect(x0,top-1,x1-x0,1.6);
    for(const ex of[X(a),X(b)]){if(ex>-5&&ex<W+5&&Math.abs(ex-X(-30))>2&&Math.abs(ex-X(80))>2){const g2=G.createLinearGradient(0,top,0,top+L(5));g2.addColorStop(0,'rgba(242,239,233,.5)');g2.addColorStop(1,'rgba(242,239,233,0)');G.fillStyle=g2;G.fillRect(ex-.75,top,1.5,L(5))}}}
  door(63.0,SCN.eastSign,SCN.eastSign==='出口'?'#3FD08A':'#E0473A',SCN.exitE,0);door(-6.0,'出口','#3FD08A',SCN.exitW,SCN.doorOpen||0);console2(60.2,1);
  for(const[a,b]of GAPS){const x0=X(a),x1=X(b);const y0=Y(-.6),y1=Y(-2.4);const gg=G.createLinearGradient(0,y0,0,y1);gg.addColorStop(0,'rgba(6,6,7,0)');gg.addColorStop(1,`rgba(6,6,7,${.97*fog})`);G.fillStyle=gg;G.fillRect(x0,y0,x1-x0,y1-y0);G.fillStyle=`rgba(6,6,7,${.97*fog})`;G.fillRect(x0,y1,x1-x0,H-y1+10)}
  laser(t,laserOn);
  if(X(XB_HITX)>-200&&X(XB_HITX)<W+200&&ceilA>.5&&!noXB)stick2({x:XB_HITX,y:4.0-1.79,j:P_SPLAT,front:true,eyes:'x',mouth:'o',glasses:true,chalk:1,core:false,noBloom:true});
  for(const[lx]of[[.75],[22.6]]){const px=X(lx),py=Y(3.45);if(px>-200&&px<W&&CAM.S>45){const rr2=clamp(L(.11),6,13);G.save();G.globalAlpha=.6;G.strokeStyle='#E8E4DC';G.lineWidth=1.5;G.beginPath();G.arc(px,py,rr2,0,7);G.stroke();const e=rr2*.62;G.beginPath();G.moveTo(px-e,py-e);G.lineTo(px+e,py+e);G.moveTo(px+e,py-e);G.lineTo(px-e,py+e);G.stroke();G.restore();ptxt('B',px+rr2+8,py+8,{f:'"Latin Modern Roman","DejaVu Serif",serif',w:'italic 400',sz:Math.round(rr2*2),c:'#E8E4DC',a:.6})}}}

/* --- character extras --- */
function extras(P,j,{tie=false,frizz=0,soot=0,cup=false,dummy=false,t=0}={}){
  if(tie){const n=P(j.neck),c=P(j.chest);G.save();G.fillStyle='#C8433A';const dx=(c[0]-n[0])*.55,dy=(c[1]-n[1])*.55;G.beginPath();G.moveTo(n[0]-L(.025),n[1]+L(.02));G.lineTo(n[0]+L(.025),n[1]+L(.02));G.lineTo(n[0]+dx+L(.03),n[1]+dy);G.lineTo(n[0]+dx,n[1]+dy+L(.05));G.lineTo(n[0]+dx-L(.03),n[1]+dy);G.closePath();G.fill();G.restore()}
  if(frizz>0){const h=P(j.head),hr=L(.15);G.save();G.strokeStyle=`rgba(242,239,233,${.85*frizz})`;G.lineWidth=Math.max(1.2,L(.012));for(let i=0;i<9;i++){const a=Math.PI*(1.1+i*.1),r0=hr*1.02,r1=hr*(1.35+.18*Math.sin(i*2.3+t*12));G.beginPath();G.moveTo(h[0]+Math.cos(a)*r0,h[1]+Math.sin(a)*r0);G.lineTo(h[0]+Math.cos(a+.05)*r1,h[1]+Math.sin(a+.05)*r1);G.stroke()}G.restore()}
  if(soot>0){const c=P(j.chest),h=P(j.head),hr=L(.15);G.save();G.fillStyle=`rgba(30,28,26,${.75*soot})`;for(const[ox,oy,r]of[[-.4,.2,.28],[.35,-.1,.22],[.1,.5,.18]]){G.beginPath();G.arc(h[0]+ox*hr,h[1]+oy*hr,r*hr,0,7);G.fill()}G.restore();
    const r=rng(9);for(let i=0;i<6;i++){const s=((t*.5+r())%1.2);const px=h[0]+(r()-.5)*hr*1.5+Math.sin(t*2+i)*L(.05),py=h[1]-hr*1.4-s*L(.9);glowPool(px,py,L(.12+.12*s),'#9A968E',.18*soot*(1-s/1.2))}}
  if(cup){const hp=P(j.fHa);G.save();G.strokeStyle=C.white;G.lineWidth=Math.max(1.4,L(.02));G.beginPath();G.moveTo(hp[0]-L(.05),hp[1]-L(.12));G.lineTo(hp[0]-L(.035),hp[1]+L(.02));G.lineTo(hp[0]+L(.035),hp[1]+L(.02));G.lineTo(hp[0]+L(.05),hp[1]-L(.12));G.closePath();G.stroke();G.restore()}
  if(dummy){const h=P(j.head),hr=L(.15);G.save();G.fillStyle='#E8B85A';G.beginPath();G.moveTo(h[0],h[1]);G.arc(h[0],h[1],hr*.82,-Math.PI/2,0);G.closePath();G.fill();G.beginPath();G.moveTo(h[0],h[1]);G.arc(h[0],h[1],hr*.82,Math.PI/2,Math.PI);G.closePath();G.fill();G.restore()}}
function zapFx(P,j,t,k=1){if(k<=0)return;const h=P(j.head),f=P(j.fFt),r=rng(Math.floor(t*30)*7+3);G.save();G.strokeStyle=`rgba(190,225,255,${.9*k})`;G.lineWidth=2;for(let i=0;i<5;i++){let x=lerp(f[0],h[0],r())+(r()-.5)*L(.6),y=lerp(f[1],h[1],r());G.beginPath();G.moveTo(x,y);for(let s=0;s<5;s++){x+=(r()-.5)*L(.3);y+=(r()-.5)*L(.3);G.lineTo(x,y)}G.stroke()}glowPool((h[0]+f[0])/2,(h[1]+f[1])/2,L(1.3),'#BFE0FF',.25*k);G.restore()}
function bubble(x,y,text,a,tail=-1){if(a<=0)return;G.save();G.globalAlpha=a;G.font=`900 34px ${SERIF}`;const w=G.measureText(text).width+44,h=64;G.fillStyle='rgba(246,243,236,.96)';rr(x-w/2,y-h/2,w,h,22);G.fill();G.beginPath();G.moveTo(x+tail*w*.3,y+h/2-4);G.lineTo(x+tail*w*.5+tail*24,y+h/2+22);G.lineTo(x+tail*w*.18,y+h/2-4);G.fill();G.restore();txt(text,x,y+12,{f:SERIF,w:900,sz:34,c:'#0B0B0D',al:'center',a})}
function gauge(x,y,v,a,ok){if(a<=0)return;G.save();G.globalAlpha=a;G.fillStyle='rgba(10,11,14,.85)';G.fillRect(x,y,300,78);G.strokeStyle=ok?'rgba(63,208,138,.8)':'rgba(242,239,233,.28)';G.lineWidth=ok?2:1;G.strokeRect(x+.5,y+.5,299,77);
  const bx=x+18,bw=264,by=y+56;G.fillStyle='rgba(242,239,233,.12)';G.fillRect(bx,by,bw,6);G.fillStyle=ok?C.green:'#F6F3EC';G.fillRect(bx,by,bw*clamp(v/8,0,1),6);G.fillStyle=C.green;G.fillRect(bx+bw*5/8-1,by-6,2,18);G.restore();
  ptxt('速度',x+18,y+32,{sz:16,c:'rgba(224,71,58,.95)',ls:3,a});ptxt(v.toFixed(2)+' m/s',x+282,y+36,{f:MONO,w:700,sz:26,c:ok?C.green:'#F6F3EC',al:'right',a});ptxt('5.00',x+18+bw*5/8,y+48,{f:MONO,sz:12,c:C.green,al:'center',a})}
function counterChip(n,a=1){if(a<=0)return;const yy=H-128;G.save();G.globalAlpha=a;G.fillStyle='rgba(10,11,14,.7)';G.fillRect(W-232,yy,160,34);G.strokeStyle='rgba(242,239,233,.22)';G.strokeRect(W-231.5,yy+.5,159,33);for(let i=0;i<7;i++){G.fillStyle=i<n?C.gold:'rgba(242,239,233,.2)';G.fillRect(W-220+i*14,yy+12,9,9)}G.restore();txt(`${n}/7`,W-84,yy+23,{f:MONO,w:700,sz:15,c:'#F6F3EC',al:'right',a})}
// generic System text block: rows [{t0, s, f, sz, c}] typed at 30 cps; older rows dim
function sysRows(p,rows,t){if(!p||!p.ready)return;let y=p.y+96;rows.forEach((r,i)=>{if(t<r.t0)return;const n=(t-r.t0)*30;const s=[...r.s].slice(0,Math.floor(n)).join('');const next=rows[i+1],dim=next&&t>=next.t0&&!r.keep?.5:1;
  txt(s,p.x+26+(r.dx||0),y+(r.dy||0),{f:r.f||SERIF,w:r.w||900,sz:r.sz||34,c:r.c||'#F6F3EC',ls:r.ls??1,a:dim});y+=(r.gap||((r.sz||34)+20))})}
function vetDraw(x,t,{pose=P_STILL,look=[-.5,.3],a=1,glitch=0,mugOn=true}={}){const P=stick2({x,y:0,j:breathe(pose,t+1),front:true,eyes:'creepy',mouth:glitch>0?'grin':'smile',core:true,look,glint:.8+.6*glitch,alpha:a,shadow:true});if(mugOn){const hp=P(pose.fHa);G.save();G.globalAlpha=a;mug(hp[0]+L(.04),hp[1]+L(.03),clamp(CAM.S/330,.3,1));G.restore()}return P}
function xbaiDraw(x,y,pose,t,o={}){const P=stick2({x,y,j:breathe(pose,t),front:true,eyes:'dot',hat:true,core:true,badgeOn:true,blink:blinkAt(t,1),shadow:y===0,...o});if(o.neg){const c=P(pose.chest),w=Math.max(8,L(.1)),h=Math.max(10,L(.12)),bx=c[0]+(o.f||1)*L(.07),by=c[1]-L(.02);G.save();G.fillStyle='#BFD3EE';rr(bx-w/2,by-h/2,w,h,2);G.fill();G.fillStyle='#1E4FA0';G.fillRect(bx-w*.28,by-Math.max(1,w*.07),w*.56,Math.max(2,w*.14));G.restore()}return P}
function camPath(u,keys){let c=keys[0][1];for(let i=1;i<keys.length;i++){const[t0,v,d=0]=keys[i];if(u<t0-d)break;if(d<=0){c=v;continue}const k=ease((u-(t0-d))/d);c=[lerp(c[0],v[0],k),lerp(c[1],v[1],k),Math.exp(lerp(Math.log(c[2]),Math.log(v[2]),k))]}return c}
function fade(a){if(a>0){G.fillStyle=`rgba(0,0,0,${clamp(a,0,1)})`;G.fillRect(0,0,W,H)}}

/* ===== SC8 · the goal (9 s) ===== */
function sc8(u,t,fi){const c=u<6.5?camPath(u,[[0,[18.7,1.3,190]],[6.2,[41.0,.6,42],2.8]]):[20.3,1.2,175];camC(...c);world2(t,{});
  // the veteran pats 小白's badge (setup for rule 7)
  let vx=u<1.9?17.2:u<2.2?lerp(17.2,16.75,ease((u-1.9)/.3)):u<3.2?16.75:lerp(16.75,17.2,ease((u-3.2)/.4));let vpose=P_STILL;if(u>2.2&&u<3.0)vpose=lerpPose(P_STILL,mk({bEl:[-.3,1.26],bHa:[-.6,1.2]}),ease((u-2.2)/.18)*(1-ease((u-2.8)/.2)));
  if(u<6.5){vetDraw(vx,t,{pose:vpose,look:u>2.2&&u<3.4?[-1,.2]:[-.5,.3]});const lk=u<2.6?[.6,0]:u<3.0?[0,1]:u<3.6?[1,0]:[.8,-.2];xbaiDraw(16.0,0,u>2.7&&u<3.0?mk({head:[0,1.58]}):P_STILL,t,{look:lk,eyes:u>3.0&&u<3.6?'wide':'dot',mouth:u>3.0&&u<3.6?'o':null,neg:u>2.56&&u<2.63})}
  else{const k=u-6.5;vetDraw(17.2,t,{pose:k>1.1&&k<2.0?lerpPose(P_STILL,P_TOAST,ease((k-1.1)/.15)*(1-ease((k-1.8)/.2))):P_STILL,look:[1,0]});
    xbaiDraw(21.2,0,k<.5?P_STILL:k<1.0?lerpPose(P_STILL,P_PEEK,ease((k-.5)/.2)):k<1.8?lerpPose(P_PEEK,P_STILL,ease((k-1.0)/.2)):k>1.8&&k<2.1?P_NOD:P_STILL,t,{front:!(k>.5&&k<1.0),look:k<1.0?[.5,1]:k<1.8?[-1,0]:[.6,0],eyes:k>.5&&k<1.2?'wide':'dot',mouth:k>.9&&k<1.4?'wobble':k>1.9?'flat':null,sweat:k>.9&&k<1.6?ease((k-.9)/.2)*(1-ease((k-1.4)/.2)):0});
    glowPool(X(21.2),Y(-.2),L(1.2),'#E0473A',.12)}
  const op=u<1.0?0:clamp((u-1.0)/.3,0,1)*(u>5.4?1-clamp((u-5.4)/.35,0,1):1);const p=sysPanel(W/2,110,640,170,op,{head:'SYSTEM · 任务',right:'02:14 → 06:00'});sysRows(p,[{t0:1.3,s:'天亮之前，抵达出口。',sz:42}],u);
  if(u>6.5)counterChip(1,ease((u-6.6)/.3));
  hud('REC',41+u,t);fade(1-u/.6);return{}}

/* ===== SC9 · rule 2 + rule 3 (20.5 s) ===== */
const LI0=[22.1,.95],LI_T=3.2,XB_L=11.44,XB_P=[22.1,.95];
function liAt(u){if(u<LI_T){const x=u<1.0?15.5:lerp(15.5,22.1,clamp((u-1.0)/2.2,0,1));return{x,y:0,walk:u>1.0,air:false}}const s=u-LI_T;if(s<2*Math.PI){const p=pathAt(LI0,[3,0],s);return{x:p[0],y:p[1]-.95,air:true,s}}const k=s-2*Math.PI;return{x:k<1?LI0[0]+10*Math.PI+3*k-1.5*k*k:Math.min(57.6,LI0[0]+10*Math.PI+1.5+1.2*(k-1)),y:0,air:false,landed:true,k}}
function xbAt9(u){if(u<.2)return{x:21.2,y:0,v:0};if(u<.8)return{x:lerp(21.2,19.6,ease((u-.2)/.6)),y:0,v:0};if(u<9.6)return{x:19.6,y:0,v:0};if(u<10.0)return{x:lerp(19.6,17.325,ease((u-9.6)/.4)),y:0,v:0,back:true};
  if(u<XB_L){const k=u-10.0,x0=17.325;let x,v;if(k<1){v=5.12*k;x=x0+2.56*k*k}else if(k<1.25){const q=k-1;v=5.12-.48*q;x=x0+2.56+5.12*q-.24*q*q}else{v=5;x=x0+3.825+5*(k-1.25)}return{x,y:0,v}}
  const s=u-XB_L;if(s<2*Math.PI)return{x:XB_P[0]+5*s,y:0,v:5,air:true,s};const k=s-2*Math.PI;return{x:k<1?XB_P[0]+10*Math.PI+5*k-2.5*k*k:XB_P[0]+10*Math.PI+2.5,y:0,v:Math.max(0,5-5*k),landed:true,k}}
function sc9(u,t,fi){const li=liAt(u),xb=xbAt9(u);let res={};
  // camera
  let c;if(u<3.2)c=[20.4,1.2,175];else if(u<4.2){const k=ease((u-3.2)/1.0);c=[lerp(20.4,li.x+.6,k),lerp(1.2,.3,k),Math.exp(lerp(Math.log(175),Math.log(120),k))]}
  else if(u<9.6){const k=ease((u-4.2)/1.0);const a=liAt(4.2);c=[lerp(a.x+.6,37.7,k),lerp(.3,-.2,k),Math.exp(lerp(Math.log(120),Math.log(58),k))]}
  else if(u<XB_L)c=[Math.max(19.8,xb.x+1.2),1.1,150];
  else if(u<XB_L+2*Math.PI)c=[xb.x+1.0,1.1,150];
  else{const k=ease((u-XB_L-2*Math.PI)/1.2);c=[lerp(xb.x+1,56.6,k),1.1,lerp(150,165,k)]}
  camC(...c);
  const hot=[];if(li.air)hot.push({x:li.x,y:li.y+.95,r:2.4,s:.6});if(xb.air)hot.push({x:xb.x,y:.95,r:2.4,s:.6});world2(t,{hot});
  // 老李
  {const zap=li.air&&(li.y<LASER_Y&&li.y+1.77>LASER_Y);const fried=li.air&&li.s>.9||li.landed;let pose=li.air?(zap?flail(t*40):lerpPose(walkPose(t*9),P_GLIDE,ease(((li.s||0)-.05)/.3))):li.landed?(li.k<.8?walkPose(t*9):P_SIP):li.walk?walkPose(t*9):P_STILL;
    const jit=zap?[(rng(fi*3+1)()-.5)*.05,0]:[0,0];const P=stick2({x:li.x+jit[0],y:li.y,j:pose,front:li.air||li.landed,f:1,eyes:zap?'x':fried?'squint':'dot',blink:fried?0:.45,mouth:zap?'o':fried?'flat':'flat',core:true,shadow:li.y===0,look:li.air?[0,1]:[1,0]});
    extras(P,pose,{tie:true,cup:!zap,frizz:fried?1:0,soot:fried?1:0,t});if(zap){zapFx(P,pose,t,1)}
    if(li.air&&u<9.5){trailGlow(s=>pathAt(LI0,[3,0],s),0,li.s,false);physAnno(LI0,[3,0],li.s,{tauTxt:clamp(CT-(t-u)-LI_T,0,2*Math.PI),a:ease(li.s/.2),dt:.25,vs:CAM.S>90?.08:.12,fs:CAM.S>90?.4:.55})}
    if(li.air&&li.s<1.0&&CAM.S>90){ptxt('v₀ = 3 m/s < 5 m/s',X(LI0[0])+L(.3),Y(2.0),{f:MONO,w:700,sz:22,c:'#F6F3EC',a:ease(li.s/.2)});ptxt('qvB < mg',X(LI0[0])+L(.3),Y(2.0)+30,{f:MONO,w:700,sz:20,c:C.gold,a:ease(li.s/.2)})}
    if(u>5.2&&u<9.6){const a=ease((u-5.4)/.4)*(1-ease((u-9.2)/.3));const lo=pathAt(LI0,[3,0],Math.PI/2);dimV(X(lo[0])-L(1.1),Y(.95),Y(lo[1]),'下沉 2 m',a)}
    if(li.landed)res.liLanded=true}
  // 小白
  {let pose=P_STILL,front=true,f=1,look=[.6,0],eyes='dot',mouth=null,sweat=0,y=0;
    if(u<9.6){look=u<3.2?[.3,-1]:u<4.0?[1,.3]:[.8,0];eyes=u>3.6&&u<5?'wide':'dot';mouth=u>3.6&&u<4.6?'o':null;if(u>.2&&u<.8){front=false;f=-1;pose=walkPose(u*14)}}
    else if(u<XB_L){front=false;pose=u<10?walkPose(u*12):runPose((xb.x)*4.8);look=[1,0]}
    else if(u<XB_L+2*Math.PI){const s=u-XB_L;if(u<14.4){front=false;pose=walkPose(s*9.6)}else if(u<14.9){front=false;f=-1;pose=P_STILL;look=[1,0]}else if(u<15.3){pose=P_STILL;look=[0,1];eyes='wide';mouth='o'}else if(u<16.1){front=false;f=1;pose=walkPose(-s*22);eyes='wide';sweat=1}else{pose=mk({fEl:[.24,1.22],fHa:[.36,1.36],bEl:[-.24,1.22],bHa:[-.36,1.36]});eyes='dot';mouth='flat';sweat=1-ease((u-16.1)/.4)}}
    else{const k=u-XB_L-2*Math.PI;front=k>1.1;pose=k<1.0?runPose(xb.x*4.8):P_STILL;look=k>1.3?[1,0]:[.6,0];eyes=k>1.6?'wide':'dot'}
    const P=xbaiDraw(xb.x,y,pose,t,{front,f,look,eyes,mouth,sweat})}
  if(xb.air){const s=u-XB_L;physAnno(XB_P,[5,0],s,{tauTxt:clamp(CT-(t-u)-XB_L,0,7),dt:.5,vs:.11,fs:.55,a:ease(s/.25)});ptxt('qv₁B = mg',X(xb.x)+L(.7),Y(.95)-L(.7),{f:MONO,w:700,sz:22,c:C.gold,a:ease(s/.3)})}
  if(u>14.9&&u<16.6&&xb.air)ptxt('合力为零 → 匀速直线',X(xb.x),Y(-.5),{sz:24,w:700,c:'#F6F3EC',al:'center',a:ease((u-14.9)/.2)*(1-ease((u-16.3)/.3))});
  if(u>9.7&&u<XB_L+.6)gauge(X(xb.x)-150,Y(2.7)-40,xb.v,ease((u-9.7)/.2)*(1-ease((u-XB_L-.3)/.3)),u>11.2);
  // panels
  {const op=u<.2?0:clamp((u-.2)/.3,0,1)*(u>9.2?1-clamp((u-9.2)/.35,0,1):1);const p=sysPanel(520,120,780,160,op,{right:'第 2 条'});sysRows(p,[{t0:.5,s:'请只向东、以 5 m/s 行走。',sz:40}],u)}
  {const op=u<11.8?0:clamp((u-11.8)/.3,0,1)*(u>14.25?1-clamp((u-14.25)/.3,0,1):1);const p=sysPanel(560,110,860,250,op,{head:'SYSTEM · 规则变公式',right:'第 2 条'});sysRows(p,[{t0:12.1,s:'「以 5 m/s 行走」',sz:30,c:'rgba(242,239,233,.8)'},{t0:12.7,s:'qv₁B = mg',f:MONO,sz:40,c:C.gold},{t0:13.3,s:'v₁ = mg / qB = 5 m/s',f:MONO,sz:40,c:C.green,keep:true}],u)}
  {const op=u<14.3?0:clamp((u-14.3)/.3,0,1)*(u>18.6?1-clamp((u-18.6)/.35,0,1):1);const p=sysPanel(W-470,110,820,170,op,{head:'SYSTEM · 员工守则',right:'第 3 条'});sysRows(p,[{t0:14.55,s:'若看见同事一直悬浮平移，请勿叫住他。',sz:32}],u)}
  if(u>14.1&&u<15.2)bubble(130,330,'喂——！',ease((u-14.1)/.1)*(1-ease((u-14.95)/.25)),-1);
  counterChip(u<XB_L?1:u<17.7?2:3);
  hud('REC',50+u,t);return res}
