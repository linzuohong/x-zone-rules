/* EP03 v2 · 「他来电了」 opening sample: phone close-up → pull back (老李 is standing right there) → the call → CCTV 「谁啊？」 → title card.
   Uses episodes/ep03/js/world.js (roomLive) + series engine. Film seconds. */
const T_LIT=.55,T_PULL=1.60,T_WIDE=2.00,T_ANS=3.95,T_VO0=4.30,T_VO1=5.95,T_SIP=6.0,T_VO2=6.55,T_VO2E=7.75,T_CCTV=8.25,T_WHO=8.45,T_TURN=9.35,T_DARK=10.05,T_BLACK=10.30,T_TITLE=10.45,END_OPEN=14.7;
const DLG=[['lao',T_WHO,T_WHO+.95,'谁啊？']];
const TAGS=[['xb',2.15,'小白','新员工 0417 · 试用期第 3 晚',-1],['lao',2.75,'老李','夜班前辈 · 入职 9 年',1]];
const PHONE_LINES=[[T_VO0,T_VO1,'小白？你人呢？我在 B2 等你半天了。'],[T_VO2,T_VO2E,'……你旁边，谁在喝东西？']];
const XB0=-.38,LAO0=.46;
const P_PLOOK=mk({head:[.03,1.57],neck:[.02,1.42],fEl:[.2,1.06],fHa:[.15,1.2],bEl:[-.12,1.0],bHa:[-.1,.86]});
const P_PEAR=mk({head:[0,1.61],fEl:[.25,1.33],fHa:[.11,1.56],bEl:[-.12,1.0],bHa:[-.1,.86]});
const P_MUG2=mk({fEl:[.22,1.1],fHa:[.08,1.24],bEl:[-.2,1.1],bHa:[-.04,1.24]});
const P_SIP2=mk({head:[-.01,1.62],fEl:[.18,1.3],fHa:[.06,1.48],bEl:[-.13,1.18],bHa:[.0,1.38]});
/* phone: world-anchored rounded slab; screen content legible only in close-up */
function phone(px,py,s,rot,t,{ring=true,call=false,off=0}={}){const w=78*s,h=160*s;G.save();G.translate(px,py);G.rotate(rot);
  if(off>0){G.fillStyle='#0C0E11';rr(-w/2-4*s,-h/2-4*s,w+8*s,h+8*s,12*s);G.fill();G.fillStyle='#07090B';rr(-w/2,-h/2,w,h,9*s);G.fill();G.save();rr(-w/2,-h/2,w,h,9*s);G.clip();G.globalAlpha=.16*off;G.strokeStyle='#DDE6EE';G.lineWidth=3*s;
    G.beginPath();G.arc(-8*s,18*s,17*s,0,7);G.stroke();G.beginPath();G.arc(-8*s,12*s,19*s,Math.PI*1.05,Math.PI*1.95);G.lineTo(13*s,8*s);G.moveTo(-29*s,8*s);G.lineTo(13*s,8*s);G.stroke();
    G.fillStyle='#DDE6EE';for(const ex of[-14,-2])G.fillRect((ex-1)*s,16*s,2.4*s,2.4*s);
    G.globalAlpha=.2*off;G.beginPath();G.arc(22*s,-30*s,12*s,0,7);G.stroke();for(let i=0;i<6;i++){const an=Math.PI*(1.15+i*.14);G.beginPath();G.moveTo(22*s+Math.cos(an)*13*s,-30*s+Math.sin(an)*13*s);G.lineTo(22*s+Math.cos(an)*18*s,-30*s+Math.sin(an)*18*s);G.stroke()}
    G.beginPath();G.arc(22*s,-29*s,6*s,.15*Math.PI,.85*Math.PI);G.stroke();for(const ex of[18,26])G.fillRect((ex-1)*s,-33*s,2*s,2*s);
    const gl=G.createLinearGradient(-w/2,-h/2,w/2,h/2);gl.addColorStop(0,'rgba(255,255,255,.0)');gl.addColorStop(.45,'rgba(255,255,255,.05)');gl.addColorStop(.5,'rgba(255,255,255,.0)');G.globalAlpha=1;G.fillStyle=gl;G.fillRect(-w/2,-h/2,w,h);G.restore();G.restore();return}
  glowPool(0,0,h*1.6,'#BFE3FF',.25*(ring?1:.5));G.fillStyle='#0C0E11';rr(-w/2-4*s,-h/2-4*s,w+8*s,h+8*s,12*s);G.fill();
  const g=G.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,'#1B2633');g.addColorStop(1,'#0E141C');G.fillStyle=g;rr(-w/2,-h/2,w,h,9*s);G.fill();
  if(s>.6){txt('03:02',0,-h/2+16*s,{f:MONO,w:700,sz:Math.round(8*s),c:'rgba(230,240,250,.7)',al:'center'});
    const ar=16*s,pulse=ring?1+.08*Math.sin(t*18):1;G.save();G.translate(0,-h*.18);G.scale(pulse,pulse);G.fillStyle='#3A4A5C';G.beginPath();G.arc(0,0,ar,0,7);G.fill();G.restore();
    txt('李',0,-h*.18+6*s,{f:SERIF,w:900,sz:Math.round(17*s),c:'#F6F3EC',al:'center'});
    txt('老李',0,h*.07,{f:SERIF,w:900,sz:Math.round(17*s),c:'#F6F3EC',al:'center'});txt(call?'通话中 00:0'+Math.min(9,Math.floor(Math.max(0,t-T_ANS))):'来电',0,h*.07+15*s,{f:SANS,w:700,sz:Math.round(7.5*s),c:'rgba(200,220,240,.75)',al:'center'});
    if(!call)for(const[dx,c]of[[-18,'#E0473A'],[18,'#3FD08A']]){G.fillStyle=c;G.beginPath();G.arc(dx*s,h*.34,9*s,0,7);G.fill()}}
  G.restore()}
/* the hand holding the phone in close-up (line-art, same language as the rig) */
function closeHand(px,py,s,t){G.save();G.strokeStyle=C.white;G.lineCap='round';G.lineJoin='round';const lw=22;
  glowPool(px+250,py+380,420,'#FFFFFF',.05);G.globalAlpha=.08;G.lineWidth=lw*3.4;G.beginPath();G.moveTo(px+330,H+40);G.quadraticCurveTo(px+250,py+330,px+170,py+190);G.stroke();
  G.globalAlpha=1;G.lineWidth=lw;G.beginPath();G.moveTo(px+330,H+40);G.quadraticCurveTo(px+250,py+330,px+170,py+190);G.stroke();
  // thumb over the right edge, fingers wrapped behind the left edge
  G.beginPath();G.moveTo(px+170,py+190);G.quadraticCurveTo(px+175,py+60,px+120,py+10);G.stroke();
  G.lineWidth=lw*.8;for(const dy of[150,210,270]){G.beginPath();G.moveTo(px-150,py+dy);G.quadraticCurveTo(px-185,py+dy+18,px-165,py+dy+40);G.stroke()}G.restore()}
/* the cab, cinematic (no CCTV): characters, phone in 小白's hand */
function cabShot(t,{cam,cctv=false}){ROOM_NEAR=cctv?1.62:2.5;camC(cam[0],cam[1],cam[2]);for(const k in HD)delete HD[k];
  const lt=t<T_DARK?1:t<T_DARK+.08?.3:t<T_DARK+.12?.8:0;roomLive(t,{light:lt,disp:'1',dispDir:0});
  // a cold top light + darker grade for the cinematic shots
  if(!cctv){G.fillStyle='rgba(0,0,0,.28)';G.fillRect(0,0,W,H)}
  // 老李: both hands on the mug, smiling straight ahead; one sip during the call
  const sip=t>T_SIP&&t<T_SIP+.45?Math.sin(Math.PI*(t-T_SIP)/.45):0;const lp=lerpPose(P_MUG2,P_SIP2,sip);const turn=ease((t-T_TURN)/.6);
  const PL=laoli(LAO0,0,lp,t,{eyes:turn>.6?'creepy':'dot',glint:1.2,mouth:mouthOf('lao',t,turn>.5?'grin':'smile'),look:[-.35*turn,-.9*turn],front:true});rec('lao',PL,lp,false);const mh=PL(lp.fHa);
  G.save();G.translate(mh[0]+L(.02),mh[1]+L(.03));mug(0,0,clamp(CAM.S/330,.3,1.3)*1.2);G.restore();
  // 小白: looks down at the phone → eyes slide to 老李's hands → answers → eyes slide again
  let pose=P_PLOOK,look=[.25,.85],eyes='dot';
  if(t>3.3&&t<3.75){look=[1,.45];eyes='wide'}else if(t>=T_ANS){pose=kf(t,[[T_ANS,P_PLOOK],[T_ANS,P_PEAR,.3]]);look=[0,.1];eyes='wide'}
  if(t>=T_SIP+.1){look=[1,.15];eyes='wide'}
  const PX=xbaiDraw(XB0,0,pose,t,{eyes,look,mouth:null,neg:true,sweat:t>T_VO2?1:0});rec('xb',PX,pose,false);
  const hp=PX(pose.fHa);const k=ease((t-T_ANS)/.3);
  // clipboard under the back arm
  {const bh=PX(pose.bHa);G.save();G.translate(bh[0]-L(.02),bh[1]);G.rotate(-.12);G.fillStyle='#E9E3D3';G.fillRect(-L(.09),-L(.14),L(.18),L(.24));G.fillStyle='#3A3530';G.fillRect(-L(.04),-L(.16),L(.08),L(.03));
    if(CAM.S>250)txt('交接单',0,-L(.06),{f:SANS,w:700,sz:Math.max(8,Math.round(L(.032))),c:'#3A3530',al:'center'});G.restore()}
  phone(hp[0]+L(.01),hp[1]-L(.02),clamp(CAM.S/330,.3,1.4)*.55*(1-.25*k),lerp(-.08,-.5,k),t,{ring:t<T_ANS,call:t>=T_ANS});
  if(t<T_ANS){const ph=hp;glowPool(ph[0],ph[1]-L(.05),L(.6),'#BFE3FF',.12+.05*Math.sin(t*18))}
  if(t>=T_DARK+.12){G.fillStyle='rgba(0,0,0,.97)';G.fillRect(0,0,W,H);const h=HD.lao;if(h){for(const dx of[-.3,.3]){glowPool(h.x+dx*h.r,h.y,h.r*.5,'#FFFFFF',.5)}}}
  return{hp}}
/* the phone voice: a dark bubble from the handset, with a signal glyph, distorted text jitter */
function phoneBubble(t,hx,hy){for(const[a0,a1,line]of PHONE_LINES){const a=clamp((t-a0)/.12,0,1)*clamp((a1-t)/.15,0,1);if(a<=0)continue;const n=[...line].length,shown=[...line].slice(0,Math.ceil(n*clamp((t-a0)/(.09*n),0,1))).join('');
  G.save();G.font=`900 48px ${SERIF}`;const w=G.measureText(line).width+120,h=96;const cx=clamp(hx,w/2+40,W-w/2-40),cy=Math.max(h/2+60,hy-200);G.globalAlpha=a;
  G.fillStyle='rgba(8,12,18,.94)';rr(cx-w/2,cy-h/2,w,h,22);G.fill();G.strokeStyle=ICE;G.lineWidth=2.5;rr(cx-w/2,cy-h/2,w,h,22);G.stroke();
  G.beginPath();G.moveTo(cx-20,cy+h/2);G.lineTo(hx,hy-20);G.lineTo(cx+12,cy+h/2);G.closePath();G.fillStyle='rgba(8,12,18,.94)';G.fill();
  for(let i=0;i<3;i++){G.fillStyle=ICE;G.fillRect(cx-w/2+28+i*9,cy+10-i*8,6,8+i*8)}G.restore();
  const jx=Math.floor(t*30)%9===0?3:0;txt(shown,cx-w/2+78+jx,cy+17,{f:SERIF,w:900,sz:48,c:'#DDEFFF',a})}}
/* the title card (3.0 s; the rest of the original 4.25 s is cut by the EDL): title → tagline → two flash-forwards → back into the cab */
const TITLE_LEN=3.0,FLASH=[[2.3,2.47,'hair'],[2.55,2.75,'fall']];
function flashFwd(kind,t,v){/* a memory from later in the night, held for a few frames */G.save();G.translate(W/2,H/2);G.scale(1.06+v*.05,1.06+v*.05);G.translate(-W/2,-H/2);
  if(kind==='hair'){const S2=SEGS2.find(s=>s.t0===S.HAIR);S2.scene(S.HAIR+1.7,1.7)}else{const S2=SEGS2.find(s=>s.t0===S.RISE);S2.scene(S.RISE+3.4,3.4)}G.restore();
  if(kind==='fall')heroScale(0,1,{lab:'载重',big:76,x:96,y:H-120,pulse:1});
  G.save();const r=rng(Math.floor(t*30));G.globalAlpha=.25;for(let i=0;i<30;i++){G.fillStyle='#E8F0F6';G.fillRect(0,r()*H,W,1+r()*3)}G.restore();
  if(v<.07)glowPool(W/2,H/2,1400,'#FFFFFF',.7*(1-v/.07))}
function titleCard(t){const u=t-T_TITLE;for(const[a,b,kind]of FLASH)if(u>=a&&u<b){flashFwd(kind,t,u-a);return}
  G.fillStyle='#030304';G.fillRect(0,0,W,H);if(u>=FLASH[0][0])return;
  // a lift shaft in the dark: two cables and floor ticks drifting
  G.save();G.globalAlpha=.10;G.strokeStyle='#DDE6EE';G.lineWidth=2;for(const x of[W/2-260,W/2+260]){G.beginPath();G.moveTo(x,0);G.lineTo(x,H);G.stroke()}for(let i=0;i<9;i++){const y=((i*140+u*60)%(H+140))-70;G.fillRect(W/2-300,y,40,2);G.fillRect(W/2+260,y,40,2)}G.restore();
  glowPool(W/2,H*.46,760,'#9FD3F2',.05);
  const k1=ease(u/.3);txt('小 白 上 班 记  ·  第 3 夜',W/2,330,{f:SANS,w:700,sz:30,c:'rgba(242,239,233,.7)',al:'center',ls:6,a:k1});
  // 失 重 电 梯 — each glyph arrives, then 重 slowly lifts off the baseline (weightless)
  const chars=['失','重','电','梯'],sz=168,gap=200,x0=W/2-1.5*gap;
  chars.forEach((c,i)=>{const ki=clamp((u-.12-i*.08)/.2,0,1);if(ki<=0)return;let dy=(1-eout(ki))*30;if(c==='重')dy-=clamp((u-.8)/1.5,0,1)*22+Math.sin(u*2)*2;
    const gl=Math.floor(t*30)%23===0&&u>.8;txt(c,x0+i*gap+(gl?6:0),560+dy,{f:SERIF,w:900,sz,c:'#F6F3EC',al:'center',a:ki});if(gl)txt(c,x0+i*gap-4,560+dy,{f:SERIF,w:900,sz,c:A_G,al:'center',a:.35})});
  const k2=ease((u-.5)/.3);G.save();G.globalAlpha=k2;G.fillStyle=A_G;G.fillRect(W/2-60,610,120*k2,5);G.restore();
  const tag='线索都在画面里。用物理，找出谁不是人。',n=[...tag].length,kt=clamp((u-.6)/.7,0,1);
  ptxt([...tag].slice(0,Math.ceil(n*kt)).join(''),W/2,720,{f:SERIF,w:900,sz:46,c:CHALK,al:'center',ls:3,a:kt>0?1-ease((u-2.12)/.18):0});
  txt('电梯区员工守则 · EP.03',W/2,960,{f:MONO,w:700,sz:22,c:'rgba(242,239,233,.4)',al:'center',ls:6,a:ease((u-1.1)/.4)});
  if(u>2.12)fade((u-2.12)/.18)}
/* ---------- scenes ---------- */
function openScene(t){const res={};
  if(t<T_PULL){// shot 1: the phone, filling the frame
    G.fillStyle='#050608';G.fillRect(0,0,W,H);const lit=t>=T_LIT,vib=lit&&((t-T_LIT)%.9)<.45?Math.sin(t*90)*6:0;glowPool(W/2,H/2,900,'#BFE3FF',lit?.1:.02);
    phone(W/2+vib,H/2+20,4.3,-.06,t,{ring:true,off:lit?0:1});closeHand(W/2+vib,H/2+20,1,t);if(lit&&t<T_LIT+.06)glowPool(W/2,H/2,700,'#FFFFFF',.25);
    return res}
  if(t<T_CCTV){// shot 2: pull back from the phone to the two of them (zoom-out move, then a slow push-in)
    const cam=t<T_WIDE?[.08,1.08,430]:[lerp(.08,.02,ease((t-T_WIDE)/4)),lerp(1.08,1.18,ease((t-T_WIDE)/4.6)),lerp(430,500,ease((t-T_WIDE)/4.6))];
    if(t<T_WIDE){const k=eout((t-T_PULL)/(T_WIDE-T_PULL)),z=lerp(3.4,1,k);G.save();G.fillStyle='#000';G.fillRect(0,0,W,H);
      // zoom about the phone's screen position
      camC(cam[0],cam[1],cam[2]);const hx=X(XB0+.15),hy=Y(1.2);G.translate(lerp(W/2,hx,k),lerp(H/2,hy,k));G.scale(z,z);G.translate(-hx,-hy);
      cabShot(t,{cam});G.restore();res.blur=1-k;return res}
    cabShot(t,{cam});return res}
  if(t<T_BLACK){// shot 3: the CCTV corner — 「谁啊？」
    cabShot(t,{cam:[0,1.05,300],cctv:true});res.cctv=1;return res}
  titleCard(t);if(t>=T_TITLE-.15&&t<T_TITLE)fade(1);return res}
function openUI(t,res){
  if(t>=T_PULL&&t<T_DARK){nameTags(t);bubbles(t);const h=HD.xb;if(h)phoneBubble(t,h.x+40,h.y-10)}
  if(res.cctv&&t<T_DARK+.12){Acctvhud(1,t,{tc:3*3600+2*60+4});heroScale(60,.85,{lab:'载重',big:72,x:96,y:H-130})}
  if(t>=T_BLACK-.02&&t<T_TITLE)fade(1)}
