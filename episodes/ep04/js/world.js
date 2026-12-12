/* EP04 · 抛物区 — the snow courtyard as a real 3D space, in metres.
   x runs along the main wall (right +), y up, z out from the wall toward the viewer. The wall face is z = 0.
   Floor n sits at 3(n−1) m; the 14th row (▒▒) is drawn but never labelled; roof eave at 45 m.
   Physics is computed in these coordinates, so every landing spot on screen is the real one. */
const FL=n=>3*(n-1),WALLX=[-34,34],ROOF=45,COLW=4,WCOLS=[];for(let x=-32;x<=32;x+=COLW)WCOLS.push(x);
const WIN={y0:.9,h:1.5,w:1.7},COURT_D=30;
/* ---------- camera ---------- */
let C3={x:0,y:1.6,z:20,yaw:0,pitch:0,f:1300,ox:0,oy:0};
function cam3(o){C3=Object.assign({x:0,y:1.6,z:20,yaw:0,pitch:0,f:1300,ox:0,oy:0},o);const cy=Math.cos(C3.yaw),sy=Math.sin(C3.yaw),cp=Math.cos(C3.pitch),sp=Math.sin(C3.pitch);
  C3.F=[sy*cp,sp,-cy*cp];C3.R=[cy,0,sy];C3.U=[-sy*sp,cp,cy*sp]}
cam3({});
function cs(x,y,z){const d=[x-C3.x,y-C3.y,z-C3.z];return[d[0]*C3.R[0]+d[2]*C3.R[2],d[0]*C3.U[0]+d[1]*C3.U[1]+d[2]*C3.U[2],d[0]*C3.F[0]+d[1]*C3.F[1]+d[2]*C3.F[2]]}
const NEAR=.12;
function sc(c){return[W/2+C3.ox+C3.f*c[0]/c[2],H/2+C3.oy-C3.f*c[1]/c[2],c[2],C3.f/c[2]]}
function P3(x,y,z){const c=cs(x,y,z);return c[2]<NEAR?null:sc(c)}
/* polygon with near-plane clipping (Sutherland–Hodgman on camera z) */
function poly3(pts){const C=pts.map(p=>cs(...p)),out=[];for(let i=0;i<C.length;i++){const a=C[i],b=C[(i+1)%C.length],ia=a[2]>=NEAR,ib=b[2]>=NEAR;
    if(ia)out.push(sc(a));if(ia!==ib){const k=(NEAR-a[2])/(b[2]-a[2]);out.push(sc([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,NEAR]))}}
  if(out.length<3)return false;G.beginPath();G.moveTo(out[0][0],out[0][1]);for(let i=1;i<out.length;i++)G.lineTo(out[i][0],out[i][1]);G.closePath();return true}
function line3(a,b){const A=cs(...a),B=cs(...b);if(A[2]<NEAR&&B[2]<NEAR)return false;let p=A,q=B;if(p[2]<NEAR){const k=(NEAR-p[2])/(q[2]-p[2]);p=[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k,NEAR]}
  if(q[2]<NEAR){const k=(NEAR-q[2])/(p[2]-q[2]);q=[q[0]+(p[0]-q[0])*k,q[1]+(p[1]-q[1])*k,NEAR]}const s0=sc(p),s1=sc(q);G.beginPath();G.moveTo(s0[0],s0[1]);G.lineTo(s1[0],s1[1]);return true}
/* put the 2D rig's camera at a world point so stick2/laoli/etc. draw at true scale */
function at3(x,z,y=0){const p=P3(x,y,z);if(!p)return null;CAM={ox:p[0],oy:p[1],S:p[3],sx:0,sy:0};return p}
/* ---------- the set ---------- */
const LITW=(()=>{const r=rng(404),m={};for(const x of WCOLS)for(let n=1;n<=15;n++){const v=r();if(v<.07)m[x+','+n]='w';else if(v<.1)m[x+','+n]='c'}
  for(const k of['0,7','0,14','0,1','-16,2','-16,4','12,1','-4,2','4,2'])delete m[k];return m})();
const DOOR_X=12,PANEL_X=14.6,STAIR_X=-16;
function winQuad(x,n,z=0,inset=0){const y0=FL(n)+WIN.y0,w=WIN.w/2;return[[x-w,y0,z],[x+w,y0,z],[x+w,y0+WIN.h,z],[x-w,y0+WIN.h,z]]}
function sky(t){const g=G.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0B1018');g.addColorStop(1,'#141B25');G.fillStyle=g;G.fillRect(0,0,W,H);
  const p=P3(0,ROOF+30,-40);if(p)glowPool(p[0],p[1],900,'#5C6E86',.16)}
/* main wall + side wings + eave + icicles */
function walls(t,o={}){const{openWin=1,linA=0,icicles=1,iceFall=null,archLit=0,lobbyLit=1,swing=1,panelA=1,stairLit=0,closeWin=0}=o;
  /* side wings (perpendicular to the main wall) */
  for(const sx of[-1,1]){const x=WALLX[sx<0?0:1];G.fillStyle='#0B0D11';if(poly3([[x,0,0],[x,0,COURT_D],[x,ROOF,COURT_D],[x,ROOF,0]]))G.fill();
    G.fillStyle='#050608';for(let n=1;n<=15;n++)for(let z=3;z<COURT_D;z+=4.5){const y0=FL(n)+WIN.y0;if(poly3([[x,y0,z-.8],[x,y0,z+.8],[x,y0+WIN.h,z+.8],[x,y0+WIN.h,z-.8]]))G.fill()}}
  /* main wall */
  const p0=P3(0,0,0),pt=P3(0,ROOF,0);let g;if(p0&&pt){g=G.createLinearGradient(0,pt[1],0,p0[1]);g.addColorStop(0,'#0C0F14');g.addColorStop(1,'#181C22')}else g='#13161B';
  G.fillStyle=g;if(poly3([[WALLX[0],0,0],[WALLX[1],0,0],[WALLX[1],ROOF,0],[WALLX[0],ROOF,0]]))G.fill();
  for(let n=2;n<=15;n++){G.fillStyle='rgba(30,35,43,.9)';if(poly3([[WALLX[0],FL(n)-.12,.01],[WALLX[1],FL(n)-.12,.01],[WALLX[1],FL(n)+.18,.01],[WALLX[0],FL(n)+.18,.01]]))G.fill()}
  /* windows */
  for(const x of WCOLS)for(let n=1;n<=15;n++){if(n===1&&Math.abs(x-DOOR_X)<3)continue;const q=winQuad(x,n),lit=LITW[x+','+n];
    if(x===0&&n===14){/* the open window: black void, casement swung outward */G.fillStyle='#000';if(poly3(q)){G.fill();if(o.openGlow){const c=P3(0,FL(14)+1.6,-.2);if(c)glowPool(c[0],c[1],c[3]*1.6,'#9FD3F2',.22*o.openGlow)}}
      if(linA>0){const c=P3(0,FL(14)+WIN.y0+.75,-.4);if(c){Alayer(linA,()=>{CAM={ox:c[0],oy:c[1]+c[3]*.75,S:c[3],sx:0,sy:0};lin(0,P_STILL,.9,{})})}}
      if(swing>0){const y0=FL(14)+WIN.y0+.1;G.fillStyle='rgba(232,236,242,.55)';const pts=[];for(let i=0;i<=8;i++){const s=i/8;pts.push([-.4+s*.9,y0+WIN.h-.1-s*.25+Math.sin(t*3+s*5)*.12*swing,.15+s*.9+Math.sin(t*2.3+s*4)*.15])}
        const P0=pts.map(p=>P3(...p)),P1=pts.map(p=>P3(p[0],p[1]-1.05+Math.sin(t*2+p[0]*3)*.1,p[2]+.1));if(P0.every(Boolean)&&P1.every(Boolean)){G.beginPath();G.moveTo(P0[0][0],P0[0][1]);for(const p of P0)G.lineTo(p[0],p[1]);for(const p of P1.slice().reverse())G.lineTo(p[0],p[1]);G.closePath();G.fill()}}
      const sw=(.55+.22*Math.sin(t*1.3)*swing)*(1-closeWin),y0=FL(14)+WIN.y0,hx=-WIN.w/2;G.fillStyle='rgba(120,135,150,.16)';G.strokeStyle='rgba(210,220,232,.5)';G.lineWidth=1.5;
      const ex=hx+Math.cos(sw)*WIN.w*.5,ez=Math.sin(sw)*WIN.w*.5;if(poly3([[hx,y0,0],[ex,y0,ez],[ex,y0+WIN.h,ez],[hx,y0+WIN.h,0]])){G.fill();G.stroke()}continue}
    let fill='#06070A';if(lit==='w')fill='rgba(214,170,96,.42)';if(lit==='c')fill='rgba(150,196,226,.26)';if(x===0&&n===7&&archLit)fill=`rgba(242,232,200,${.5*archLit})`;if(x===STAIR_X&&n<=7&&stairLit)fill=`rgba(220,230,240,${.22*stairLit})`;
    G.fillStyle=fill;if(poly3(q)){G.fill();const c0=P3(x,FL(n)+WIN.y0+WIN.h,0),c1=P3(x,FL(n)+WIN.y0,0);if(c0&&c1&&c0[3]>14){if(!lit){const sg=G.createLinearGradient(c0[0]-c0[3],c0[1],c1[0]+c0[3],c1[1]);sg.addColorStop(0,'rgba(120,140,165,.10)');sg.addColorStop(.5,'rgba(120,140,165,0)');sg.addColorStop(1,'rgba(120,140,165,.05)');G.fillStyle=sg;G.fill()}
      G.strokeStyle=lit?'rgba(40,30,20,.5)':'rgba(150,165,185,.16)';G.lineWidth=Math.max(1,c0[3]*.03);G.beginPath();G.moveTo(c0[0],c0[1]);G.lineTo(c1[0],c1[1]);G.stroke()}G.strokeStyle='rgba(200,210,222,.12)';G.lineWidth=1;poly3(q);G.stroke();if(lit){const c=P3(x,FL(n)+1.6,0);if(c)glowPool(c[0],c[1],c[3]*2.4,lit==='w'?'#F2C46B':'#9FD3F2',.1)}}
    const y0=FL(n)+WIN.y0,sp=P3(x,y0,.1);if(sp&&sp[3]>2){G.strokeStyle=`rgba(226,236,246,${clamp(sp[3]/30,.12,.5)})`;G.lineWidth=Math.min(7,Math.max(1,sp[3]*.07));if(line3([x-WIN.w*.56,y0-.02,.08],[x+WIN.w*.56,y0-.02,.08]))G.stroke()}}
  /* lobby door + System panel */
  G.fillStyle=`rgba(235,240,245,${.55*lobbyLit})`;if(poly3([[DOOR_X-1.1,0,0],[DOOR_X+1.1,0,0],[DOOR_X+1.1,2.5,0],[DOOR_X-1.1,2.5,0]])){G.fill();const c=P3(DOOR_X,1.2,0);if(c)glowPool(c[0],c[1],c[3]*4,'#E8EEF4',.25*lobbyLit)}
  G.strokeStyle='rgba(10,12,14,.8)';G.lineWidth=2;if(line3([DOOR_X,0,0],[DOOR_X,2.5,0]))G.stroke();
  if(panelA>0){G.fillStyle=`rgba(224,71,58,${.85*panelA})`;if(poly3([[PANEL_X-.45,1.1,.02],[PANEL_X+.45,1.1,.02],[PANEL_X+.45,2.2,.02],[PANEL_X-.45,2.2,.02]]))G.fill();
    G.fillStyle=`rgba(246,243,236,${.9*panelA})`;for(let i=0;i<4;i++)if(poly3([[PANEL_X-.35,1.9-i*.2,.03],[PANEL_X+.25-.1*(i%2),1.9-i*.2,.03],[PANEL_X+.25-.1*(i%2),1.94-i*.2,.03],[PANEL_X-.35,1.94-i*.2,.03]]))G.fill();
    const c=P3(PANEL_X,1.65,.1);if(c)glowPool(c[0],c[1],c[3]*1.6,'#E0473A',.3*panelA)}
  /* eave + icicles */
  G.fillStyle='#1E242C';if(poly3([[WALLX[0],ROOF,0],[WALLX[1],ROOF,0],[WALLX[1],ROOF,.6],[WALLX[0],ROOF,.6]]))G.fill();
  G.fillStyle='rgba(230,240,248,.5)';if(poly3([[WALLX[0],ROOF+.25,0],[WALLX[1],ROOF+.25,0],[WALLX[1],ROOF+.25,.7],[WALLX[0],ROOF+.25,.7]]))G.fill();
  if(icicles>0)drawIcicles(t,icicles,iceFall);
  const hg=P3(C3.x,0,0),ht=P3(C3.x,ROOF,0);if(hg&&ht){const g2=G.createLinearGradient(0,ht[1],0,hg[1]);g2.addColorStop(0,'rgba(40,50,64,.42)');g2.addColorStop(.6,'rgba(40,50,64,.12)');g2.addColorStop(1,'rgba(40,50,64,0)');G.fillStyle=g2;G.fillRect(0,Math.min(ht[1],hg[1]),W,Math.abs(hg[1]-ht[1]))}}
const ICE_L=(()=>{const r=rng(77),a=[];for(let x=WALLX[0]+.3;x<WALLX[1];x+=.42+r()*.3)a.push({x,len:.5+r()*1.9*(r()<.3?1.6:1),w:.06+r()*.07,ph:r()*6});return a})();
/* icicles hang at the eave drip line (z = .45). iceFall = seconds since release (null = hanging). */
function drawIcicles(t,a,fall){G.save();G.globalAlpha*=a;for(const ic of ICE_L){const dy=fall==null?0:Math.min(5*fall*fall,ROOF);if(fall!=null&&dy>=ROOF-.01)continue;const y=ROOF-dy;
    G.fillStyle='rgba(206,226,240,.72)';if(poly3([[ic.x-ic.w,y,.45],[ic.x+ic.w,y,.45],[ic.x,y-ic.len,.45]]))G.fill();
    const tp=P3(ic.x,y-ic.len*.9,.45);if(tp&&fall==null){const k=.5+.5*Math.sin(t*2+ic.ph);G.fillStyle=`rgba(235,245,255,${.25*k})`;G.beginPath();G.arc(tp[0],tp[1],Math.max(1,tp[3]*.03),0,7);G.fill()}}G.restore()}
/* snow ground: a lit snowfield with window/lamp pools */
function ground(t,o={}){const{lampA=1,drift=1}=o;
  const pf=P3(0,0,0),pn=P3(0,0,Math.min(COURT_D,C3.z-.5));let g;if(pf&&pn&&pn[1]>pf[1]){g=G.createLinearGradient(0,pf[1],0,Math.max(pn[1],pf[1]+1));g.addColorStop(0,'#28313B');g.addColorStop(1,'#56626F')}else g='#3B4652';
  G.fillStyle=g;if(poly3([[WALLX[0],0,0],[WALLX[1],0,0],[WALLX[1],0,COURT_D],[WALLX[0],0,COURT_D]]))G.fill();
  /* lamp + lobby pools */
  for(const[x,z,r,a]of[[-9,16,9,.3*lampA],[DOOR_X,2.2,5,.28],[4,9,11,.16*lampA]]){const p=P3(x,0,z);if(p)glowPool(p[0],p[1],p[3]*r,'#D8E2EC',a)}
  const r=rng(3);for(let i=0;i<260;i++){const x=WALLX[0]+r()*68,z=r()*COURT_D,p=P3(x,.01,z);if(!p||p[3]<8)continue;const k=.5+.5*Math.sin(t*3+i);G.fillStyle=`rgba(235,244,255,${.22*k*clamp(p[3]/120,0,1)})`;G.fillRect(p[0],p[1],Math.max(1,p[3]*.012),Math.max(1,p[3]*.012))}
  /* drift along the wall foot */
  if(drift){G.fillStyle='rgba(196,210,222,.42)';if(poly3([[WALLX[0],0,0],[WALLX[1],0,0],[WALLX[1],.25,.2],[WALLX[1],0,1.0],[WALLX[0],0,1.0],[WALLX[0],.25,.2]]))G.fill()}}
function lampPost(t){const x=-9,z=16;G.strokeStyle='#0A0C0F';G.lineWidth=Math.max(2,(P3(x,0,z)||[0,0,0,10])[3]*.12);if(line3([x,0,z],[x,4.2,z]))G.stroke();const p=P3(x,4.2,z);if(p){glowPool(p[0],p[1],p[3]*3,'#EEF3F8',.35);G.fillStyle='#F4F7FC';G.beginPath();G.arc(p[0],p[1],Math.max(2,p[3]*.12),0,7);G.fill()}}
/* footprints: [x,z,rot] — dark pressed ovals with a bright lip */
function prints(list,a=1){G.save();G.globalAlpha*=a;for(const[x,z,rot=0,d=1]of list){const p=P3(x,0,z);if(!p||p[3]<1)continue;const s=p[3];
    G.fillStyle=`rgba(10,14,20,${.45*d})`;G.beginPath();G.ellipse(p[0],p[1],s*.11,s*.045,rot,0,7);G.fill();G.fillStyle=`rgba(230,238,246,${.12*d})`;G.beginPath();G.ellipse(p[0],p[1]-s*.02,s*.12,s*.04,rot,Math.PI,2*Math.PI);G.fill()}G.restore()}
function walkPrints(x0,z0,x1,z1,step=.75,side=.13){const n=Math.floor(Math.hypot(x1-x0,z1-z0)/step),out=[];for(let i=0;i<=n;i++){const k=i/Math.max(1,n);out.push([lerp(x0,x1,k)+(i%2?side:-side)*(z1-z0)/Math.max(.01,Math.hypot(x1-x0,z1-z0)),lerp(z0,z1,k)+(i%2?side:-side)*-(x1-x0)/Math.max(.01,Math.hypot(x1-x0,z1-z0)),0])}return out}
/* a slanted hole in the snow, direction (vx,vy) in the vertical x–z plane through it; dir is the horizontal heading (unit [dx,dz]) */
function hole(x,z,{a=1,len=.35,dir=[0,1],tilt=4,spray=0,rim=1}={}){const p=P3(x,0,z);if(!p)return;const s=p[3];G.save();G.globalAlpha*=a;
  G.fillStyle='rgba(205,218,230,.55)';G.beginPath();G.ellipse(p[0],p[1],s*.2*rim,s*.07*rim,0,0,7);G.fill();
  G.fillStyle='#07090C';G.beginPath();G.ellipse(p[0],p[1],s*.09,s*.04,0,0,7);G.fill();
  if(spray>0){const r=rng(9);for(let i=0;i<26;i++){const ang=r()*Math.PI,v=1+r()*2.5,tt=spray,px=x+Math.cos(ang)*v*tt*.6,pz=z+(r()-.5)*v*tt*.6,py=Math.max(0,Math.sin(ang)*v*tt-5*tt*tt);const q=P3(px,py,pz);if(!q)continue;G.fillStyle=`rgba(230,240,250,${.8*(1-tt/1.2)})`;G.beginPath();G.arc(q[0],q[1],Math.max(1.2,q[3]*.035),0,7);G.fill()}}G.restore()}
/* falling snow: 3D flakes in a box that travels with the camera, so parallax is real */
const FLAKES=(()=>{const r=rng(31),a=[];for(let i=0;i<520;i++)a.push([r(),r(),r(),.6+r()*.8,r()*6]);return a})();
function snowfall(t,a=1,{box=26,speed=1,fast=0}={}){G.save();for(const[u,v,w,sz,ph]of FLAKES){const x=C3.x+(u-.5)*box,z=C3.z+(w-.5)*box,yy=C3.y+(((v*box-t*1.1*speed+fast)%box)+box)%box-box/2;
    const c=cs(x+Math.sin(t*.7+ph)*.3,yy,z);if(c[2]<.3)continue;const p=sc(c);if(p[0]<-20||p[0]>W+20||p[1]<-20||p[1]>H+20)continue;const r=Math.max(.7,p[3]*.018*sz),al=a*clamp(1.6-c[2]/18,.15,.9);
    G.fillStyle=`rgba(232,240,250,${al})`;G.beginPath();G.arc(p[0],p[1],Math.min(r,c[2]<2.5?16:7),0,7);G.fill()}G.restore()}
/* the full courtyard plate */
function courtyard(t,o={}){sky(t);walls(t,o);ground(t,o);if(o.lamp!==false)lampPost(t)}
/* ---------- props (screen-space at a world point) ---------- */
function padlockAt(x,y,z,{rot=0,a=1,tag=true,big=1,tagFlip=0}={}){const p=P3(x,y,z);if(!p)return;padlock2D(p[0],p[1],p[3]*big,rot,a,tag,tagFlip)}
function padlock2D(px,py,s,rot,a=1,tag=true,flip=0){G.save();G.globalAlpha*=a;G.translate(px,py);G.rotate(rot);const w=s*.09,h=s*.075;
  G.strokeStyle='#CFC6A8';G.lineWidth=Math.max(1.5,s*.014);G.beginPath();G.arc(0,-h*.5,w*.32,Math.PI,0);G.lineTo(w*.32,-h*.2);G.moveTo(-w*.32,-h*.5);G.lineTo(-w*.32,-h*.2);G.stroke();
  const g=G.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,'#8A6A2C');g.addColorStop(.5,'#E0B85A');g.addColorStop(1,'#6E5322');G.fillStyle=g;rr(-w/2,-h*.25,w,h,Math.max(1,s*.008));G.fill();
  G.fillStyle='#2A1E0A';G.beginPath();G.arc(0,h*.18,Math.max(1,w*.08),0,7);G.fill();
  if(tag&&s>40){G.save();G.translate(w*.32,-h*.2);G.rotate(.5+Math.sin(flip)*.3);G.strokeStyle='rgba(242,239,233,.6)';G.lineWidth=Math.max(1,s*.004);G.beginPath();G.moveTo(0,0);G.lineTo(s*.03,s*.05);G.stroke();
    G.translate(s*.03,s*.05);G.fillStyle='#F2EFE9';rr(-s*.005,0,s*.09,s*.05,s*.006);G.fill();if(s>110){G.fillStyle='#B3261E';G.font=`700 ${Math.round(s*.028)}px ${MONO}`;G.textAlign='left';G.fillText('0416',s*.006,s*.036)}G.restore()}
  G.restore()}
function mugWorld(x,y,z,{rot=0,a=1,crack=0}={}){const p=P3(x,y,z);if(!p)return;mug2D(p[0],p[1],p[3],rot,a,crack)}
function mug2D(px,py,s,rot=0,a=1,crack=0){G.save();G.globalAlpha*=a;G.translate(px,py);G.rotate(rot);const w=s*.1,h=s*.12;G.fillStyle='#0C0D10';rr(-w/2,-h/2,w,h,s*.012);G.fill();
  G.strokeStyle='#F2EFE9';G.lineWidth=Math.max(1.5,s*.009);rr(-w/2,-h/2,w,h,s*.012);G.stroke();G.beginPath();G.arc(w*.62,0,h*.24,-Math.PI/2,Math.PI/2);G.stroke();
  if(s>140){G.fillStyle='#F2EFE9';G.font=`700 ${Math.round(s*.026)}px ${SANS}`;G.textAlign='center';G.fillText('No.1',0,s*.01)}
  if(crack>0){G.strokeStyle=`rgba(242,239,233,${.9*crack})`;G.lineWidth=Math.max(1,s*.004);G.beginPath();G.moveTo(-w*.1,-h/2);G.lineTo(w*.05,-h*.15);G.lineTo(-w*.12,h*.08);G.lineTo(w*.08,h*.32);G.stroke()}G.restore()}
/* noodle cup */
function cup2D(px,py,s,rot=0,a=1){G.save();G.globalAlpha*=a;G.translate(px,py);G.rotate(rot);const w=s*.1,h=s*.11;G.fillStyle='#E9E2D2';G.beginPath();G.moveTo(-w/2,-h/2);G.lineTo(w/2,-h/2);G.lineTo(w*.36,h/2);G.lineTo(-w*.36,h/2);G.closePath();G.fill();G.fillStyle='#C2372C';G.fillRect(-w*.44,-h*.1,w*.88,h*.22);G.restore()}
