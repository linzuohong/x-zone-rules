/* ===================== SAMPLE D ===================== */
let POST=[],SUB_MID=true,CT=0;function ptxt(s,x,y,o){if(SUB_MID)POST.push([s,x,y,{...o,a:(o.a??1)*G.globalAlpha}])}
const LW=.04;
const val=(p,t)=>typeof p==='function'?p(t):p;
// pose keyframes: each key [t0, pose, blendDur]; later keys blend over the earlier result
function kf(t,keys){let cur=val(keys[0][1],t);for(let i=1;i<keys.length;i++){const[t0,p,d=.22]=keys[i];if(t<t0)break;cur=lerpPose(cur,val(p,t),ease((t-t0)/d))}return cur}
function kv(t,keys){let cur=keys[0][1];for(let i=1;i<keys.length;i++){const[t0,v,d=.2]=keys[i];if(t<t0)break;const k=ease((t-t0)/d);cur=Array.isArray(cur)?cur.map((c,n)=>lerp(c,v[n],k)):lerp(cur,v,k)}return cur}
function kd(t,keys){let cur=keys[0][1];for(const[t0,v]of keys)if(t>=t0)cur=v;return cur}
function breathe(p,t,a=.012){const b=Math.sin(t*2.3)*a,o={};for(const k in p){const w=k==='head'||k==='neck'?1:k==='chest'?.6:k.endsWith('El')||k.endsWith('Ha')?.7:0;o[k]=[p[k][0],p[k][1]+b*w]}return o}
const mk=(o)=>Object.assign({},P_STILL,o);
const P_PEEK={head:[.34,1.46],neck:[.25,1.33],chest:[.14,1.12],pelvis:[0,.88],fEl:[.3,1.0],fHa:[.24,.74],bEl:[.14,.98],bHa:[.14,.72],fKn:[.16,.44],fFt:[.12,0],bKn:[-.02,.44],bFt:[-.1,0]};
const P_RECOIL={head:[-.1,1.6],neck:[-.07,1.44],chest:[-.03,1.2],pelvis:[0,.94],fEl:[.16,1.32],fHa:[.22,1.5],bEl:[-.22,1.3],bHa:[-.14,1.5],fKn:[.12,.48],fFt:[.18,0],bKn:[-.1,.48],bFt:[-.17,0]};
const P_BREATH=mk({head:[0,1.66],neck:[0,1.49],chest:[0,1.24],fEl:[.2,1.2],fHa:[.22,1.02],bEl:[-.21,1.2],bHa:[-.23,1.02]});
const P_STEP={head:[-.03,1.62],neck:[-.02,1.45],chest:[0,1.2],pelvis:[0,.94],fEl:[.26,1.27],fHa:[.44,1.3],bEl:[-.26,1.27],bHa:[-.44,1.3],fKn:[.25,.58],fFt:[.4,.32],bKn:[-.05,.48],bFt:[-.08,0]};
const P_GLIDE={head:[0,1.62],neck:[0,1.45],chest:[0,1.2],pelvis:[0,.94],fEl:[.3,1.34],fHa:[.58,1.36],bEl:[-.3,1.34],bHa:[-.58,1.36],fKn:[.06,.5],fFt:[.07,.04],bKn:[-.06,.5],bFt:[-.07,.04]};
const P_ARRIVE={head:[0,1.6],neck:[0,1.43],chest:[0,1.18],pelvis:[0,.9],fEl:[.26,1.2],fHa:[.44,1.16],bEl:[-.26,1.2],bHa:[-.44,1.16],fKn:[.13,.45],fFt:[.14,0],bKn:[-.13,.45],bFt:[-.14,0]};
const P_RELIEF=mk({head:[0,1.57],neck:[0,1.41],chest:[0,1.17],fEl:[.15,1.08],fHa:[.03,1.2],bEl:[-.16,1.1],bHa:[-.17,.84]});
const P_FISTUP=mk({fEl:[.3,1.45],fHa:[.26,1.72]});const P_FIST=mk({fEl:[.27,1.0],fHa:[.18,1.28]});
const P_TOAST=mk({fEl:[-.06,1.38],fHa:[-.2,1.55]});
const P_AWAY=mk({head:[-.12,1.6],neck:[-.08,1.44],chest:[-.04,1.2],fEl:[.08,1.2],fHa:[.04,1.32],bEl:[-.2,1.18],bHa:[-.22,.94]});
const P_SCRATCH=mk({fEl:[.3,1.48],fHa:[.12,1.74]});
const P_NOD=mk({head:[0,1.57]});
function walkPose(ph){const s=Math.sin(ph),c=Math.cos(ph);return{head:[.03,1.62+.015*Math.abs(c)],neck:[.02,1.45+.015*Math.abs(c)],chest:[.01,1.2+.01*Math.abs(c)],pelvis:[0,.94+.01*Math.abs(c)],fEl:[.06*s+.02,1.17],fHa:[.14*s+.03,.96],bEl:[-.06*s-.02,1.17],bHa:[-.14*s-.03,.96],fKn:[.1*s+.04,.48],fFt:[.19*s,.02+.07*Math.max(0,s)],bKn:[-.1*s+.04,.48],bFt:[-.19*s,.02+.07*Math.max(0,-s)]}}
function flail(ph){return{head:[0,1.62],neck:[0,1.45],chest:[0,1.2],pelvis:[0,.94],fEl:[.3,1.5+.05*Math.sin(ph)],fHa:[.36+.12*Math.cos(ph*1.3),1.82+.1*Math.sin(ph*1.3)],bEl:[-.3,1.5+.05*Math.cos(ph)],bHa:[-.36-.12*Math.sin(ph*1.2),1.82+.1*Math.cos(ph*1.2)],fKn:[.16,.5+.06*Math.sin(ph*1.7)],fFt:[.2+.08*Math.sin(ph*1.7),.1],bKn:[-.16,.52],bFt:[-.2,.12+.08*Math.cos(ph*1.5)]}}

/* ---- the rig: expressive line stickman ---- */
function stick2(o){const{x,y=0,s=1,f=1,j,col=C.white,alpha=1,eyes='dot',mouth=null,front=true,rot=0,hat=false,core=false,glasses=false,headR=.15,look=[0,0],blink=0,tilt=0,sweat=0,chalk=0,badgeOn=false,shadow=false,lwM=LW,glint=1}=o;
  const lw=Math.max(1.6,L(lwM*s));const piv=[0,.95],cr=Math.cos(rot),sr=Math.sin(rot);
  const P=p=>{const lx=(p[0]-piv[0])*f,ly=p[1]-piv[1];return[X(x+(piv[0]*f+lx*cr-ly*sr)*s),Y(y+(piv[1]+lx*sr+ly*cr)*s)]};
  if(shadow){const a=P(j.fFt),b=P(j.bFt),gy=Y(0);G.save();const g=G.createRadialGradient((a[0]+b[0])/2,gy,0,(a[0]+b[0])/2,gy,Math.abs(a[0]-b[0])/2+L(.3*s));g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');G.fillStyle=g;G.beginPath();G.ellipse((a[0]+b[0])/2,gy+1,Math.abs(a[0]-b[0])/2+L(.3*s),L(.05*s)+2,0,0,7);G.fill();G.restore()}
  G.save();G.globalAlpha=alpha*(1-.5*chalk);const cc=chalk>0?'#DAD6CE':col;G.strokeStyle=cc;G.fillStyle=cc;G.lineWidth=lw*(1-.3*chalk);G.lineCap='round';G.lineJoin='round';
  const curve=(a,b,c)=>{const A=P(a),B=P(b),Cc=P(c);G.beginPath();G.moveTo(A[0],A[1]);G.quadraticCurveTo(B[0]*2-(A[0]+Cc[0])/2,B[1]*2-(A[1]+Cc[1])/2,Cc[0],Cc[1]);G.stroke()};
  const limbs=()=>{curve(j.neck,j.chest,j.pelvis);curve(j.neck,j.bEl,j.bHa);curve(j.pelvis,j.bKn,j.bFt);curve(j.pelvis,j.fKn,j.fFt);curve(j.neck,j.fEl,j.fHa)};
  if(core&&chalk<1){const c=P(j.chest);glowPool(c[0],c[1],L(.5*s),'#F2C46B',.2*(1-chalk))}
  if(!o.noBloom&&chalk<.5){G.save();G.globalAlpha*=.075*(1-chalk*2);G.lineWidth=lw*3.4;limbs();G.restore()}
  if(chalk>0)G.setLineDash([L(.07),L(.05)]);limbs();
  if(core&&chalk<1){const c=P(j.chest);G.fillStyle='#FFE2A0';G.globalAlpha=alpha*(1-chalk);G.beginPath();G.arc(c[0],c[1],Math.max(2.2,L(.028*s)),0,7);G.fill();G.globalAlpha=alpha*(1-.5*chalk);G.fillStyle=cc}
  if(badgeOn&&chalk<1){const c=P(j.chest),w=Math.max(8,L(.1*s)),h=Math.max(10,L(.12*s)),bx=c[0]+f*L(.07*s),by=c[1]-L(.02*s);G.save();G.setLineDash([]);G.fillStyle='#F2EFE9';rr(bx-w/2,by-h/2,w,h,Math.max(1.5,w*.15));G.fill();G.strokeStyle=C.red;G.lineWidth=Math.max(1.3,w*.14);G.beginPath();G.moveTo(bx-w*.26,by);G.lineTo(bx+w*.26,by);G.moveTo(bx,by-w*.26);G.lineTo(bx,by+w*.26);G.stroke();G.restore()}
  const hc=P(j.head),hr=L(headR*s);
  if(!o.noBloom&&chalk<.5){G.save();G.globalAlpha*=.075;G.lineWidth=lw*3.4;G.beginPath();G.arc(hc[0],hc[1],hr,0,7);G.stroke();G.restore()}
  G.fillStyle='#070708';G.beginPath();G.arc(hc[0],hc[1],hr,0,7);G.fill();G.beginPath();G.arc(hc[0],hc[1],hr,0,7);G.stroke();G.setLineDash([]);G.fillStyle=cc;
  G.translate(hc[0],hc[1]);G.rotate(-(rot+tilt*f));
  const fl=front?1:f,lx=look[0]*hr*.13,ly=look[1]*hr*.12;
  const ex=k=>(front?(k?1:-1)*hr*.36:f*hr*(.28+k*.36))+lx,ey=-hr*.08+ly;
  const thin=Math.max(1.2,lw*.42);
  if(eyes==='dot'){const r=Math.max(1.6,hr*.11);for(const k of[0,1]){G.beginPath();G.ellipse(ex(k),ey,r,r*Math.max(.12,1-blink),0,0,7);G.fill()}}
  if(eyes==='wide'){for(const k of[0,1]){G.fillStyle=cc;G.beginPath();G.ellipse(ex(k),ey,hr*.19,hr*.25*Math.max(.12,1-blink),0,0,7);G.fill();G.fillStyle='#070708';G.beginPath();G.arc(ex(k)+look[0]*hr*.06,ey+look[1]*hr*.08,hr*.075,0,7);G.fill()}G.fillStyle=cc}
  if(eyes==='closed'){G.lineWidth=thin;for(const k of[0,1]){G.beginPath();G.arc(ex(k),ey+hr*.06,hr*.11,Math.PI*1.15,Math.PI*1.85);G.stroke()}}
  if(eyes==='squint'){G.lineWidth=thin;for(const k of[0,1]){const d=k?-1:1;G.beginPath();G.moveTo(ex(k)-d*hr*.1,ey-hr*.08);G.lineTo(ex(k)+d*hr*.08,ey);G.lineTo(ex(k)-d*hr*.1,ey+hr*.08);G.stroke()}}
  if(eyes==='x'){G.lineWidth=thin;for(const k of[0,1]){const e=hr*.1;G.beginPath();G.moveTo(ex(k)-e,ey-e);G.lineTo(ex(k)+e,ey+e);G.moveTo(ex(k)+e,ey-e);G.lineTo(ex(k)-e,ey+e);G.stroke()}}
  if(eyes==='creepy'){for(const k of[0,1]){glowPool(ex(k),ey,hr*.55,'#FFFFFF',.28*glint);G.fillStyle='#FFFFFF';G.beginPath();G.arc(ex(k),ey,Math.max(1.5,hr*.07),0,7);G.fill()}G.fillStyle=cc}
  if(glasses){G.lineWidth=Math.max(1.2,lw*.38);for(const k of[0,1]){G.beginPath();G.arc(ex(k)-lx,ey-ly,hr*.19,0,7);G.stroke()}G.beginPath();G.moveTo(ex(0)-lx+hr*.19*fl,ey-ly);G.lineTo(ex(1)-lx-hr*.19*fl,ey-ly);G.stroke()}
  const mx=(front?0:f*hr*.42)+lx*.6,my=hr*.42+ly*.5;G.lineWidth=thin;
  if(mouth==='smile'){G.beginPath();G.arc(mx,my-hr*.32,hr*.36,.28*Math.PI,.72*Math.PI);G.stroke()}
  if(mouth==='grin'){G.beginPath();G.moveTo(mx-hr*.3,my-hr*.06);G.quadraticCurveTo(mx,my+hr*.32,mx+hr*.3,my-hr*.06);G.closePath();G.fill()}
  if(mouth==='o'){G.beginPath();G.ellipse(mx,my,hr*.1,hr*.14,0,0,7);G.stroke()}
  if(mouth==='flat'){G.beginPath();G.moveTo(mx-hr*.16,my);G.lineTo(mx+hr*.16,my);G.stroke()}
  if(mouth==='wobble'){G.beginPath();for(let i=0;i<=8;i++){const px=mx-hr*.24+i*hr*.06,py=my+(i%2?-1:1)*hr*.035;i?G.lineTo(px,py):G.moveTo(px,py)}G.stroke()}
  if(mouth==='smirk'){G.beginPath();G.moveTo(mx-f*hr*.18,my+hr*.02);G.quadraticCurveTo(mx+f*hr*.06,my+hr*.08,mx+f*hr*.24,my-hr*.1);G.stroke()}
  if(hat){G.save();G.fillStyle=cc;G.beginPath();G.arc(front?0:f*hr*.06,-hr*.58,hr*.86,Math.PI,2*Math.PI);G.closePath();G.fill();G.lineWidth=Math.max(1.6,lw*.7);G.beginPath();G.moveTo(front?-hr*1.18:-f*hr*.9,-hr*.6);G.lineTo(front?hr*1.18:f*hr*1.35,-hr*.6);G.stroke();G.fillStyle='#070708';G.fillRect(-hr*.06,-hr*1.4,hr*.12,hr*.6);G.restore()}
  if(sweat>0){G.globalAlpha=alpha*sweat;const sx=(front?hr*.95:-f*hr*.7),sy=-hr*.45+ (1-sweat)*-hr*.2;G.fillStyle='#BFD3EE';G.beginPath();G.moveTo(sx,sy-hr*.26);G.quadraticCurveTo(sx+hr*.14,sy,sx,sy+hr*.06);G.quadraticCurveTo(sx-hr*.14,sy,sx,sy-hr*.26);G.fill()}
  G.restore();return P}
function blinkAt(t,seed=0){const p=(t+seed*1.7)%3.1;return p<.12?Math.sin(p/.12*Math.PI):0}

/* ---- world v2 ---- */
const LAMPX=[-1.2,9.4,17.2];const UPL=[[2.95,-20,4],[3.35,4,12.6],[3.75,12.6,40]];
function ceilLight(x,t){if(t<2.6)return .35;for(const[t0,a,b]of UPL)if(x>=a&&x<b){const k=t-t0;return k<0?.25:k<.05?1.4:k<.09?.4:k<.13?1.2:1}return 1}
function world(t,{hot=[],fog=.35,lamps=1,ceilT=t}={}){
  G.fillStyle='#060607';G.fillRect(0,0,W,H);
  // far structure: pillars at half parallax
  G.save();for(let i=-6;i<14;i++){const wx=i*5.5,px=W/2+(X(wx)-W/2)*.55;const w=L(.55)*.55;G.fillStyle='rgba(255,255,255,.018)';G.fillRect(px-w/2,0,w,H)}G.restore();
  bgWater(.016);
  // field (only over the pit) with faint boundary lines
  fieldO(hot);G.save();G.setLineDash([6,10]);G.strokeStyle='rgba(224,71,58,.16)';G.lineWidth=1.2;for(const bx of[.2,15.9]){const px=X(bx);if(px>-10&&px<W+10){G.beginPath();G.moveTo(px,Math.max(0,Y(4)));G.lineTo(px,H);G.stroke()}}G.restore();
  // ceiling slab with seams, lit from below
  const cy=Y(4.0);if(cy>-20){G.fillStyle='#0C0C0E';G.fillRect(0,-10,W,cy+10);G.strokeStyle='rgba(255,255,255,.028)';G.lineWidth=1;for(let sx=-20;sx<40;sx+=2.5){const px=X(sx);if(px<0||px>W)continue;G.beginPath();G.moveTo(px,Math.max(0,Y(14)));G.lineTo(px,cy);G.stroke()}
    for(const lx of LAMPX){const lv=ceilLight(lx,ceilT);glowPool(X(lx),cy-L(.5),L(4.6),'#DCE4F0',.08*lv)}
    for(const o of OUT2){const sx=X(o.x),sy=Y(o.y);if(sy<-90||sy>cy-L(.4)||sx<-90||sx>W+90)continue;const lv=ceilLight(o.x,ceilT);const near=Math.min(...LAMPX.map(lx=>Math.abs(o.x-lx)))/6;splatOutline(sx,sy,o.s*CAM.S/80,o.rot,(.1+.2*clamp(1-near,0,1))*Math.min(1.2,lv))}
    const g=G.createLinearGradient(0,cy-L(.3),0,cy);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.05)');G.fillStyle=g;G.fillRect(0,cy-L(.3),W,L(.3));G.fillStyle='rgba(242,239,233,.42)';G.fillRect(0,cy-1,W,1.3)}
  // hanging lamps
  for(const lx of LAMPX){const sx=X(lx),sy=Y(4.0)+L(.28);if(sx<-500||sx>W+500||sy>H+40)continue;G.save();G.globalAlpha=lamps;G.strokeStyle='rgba(242,239,233,.25)';G.lineWidth=1.2;G.beginPath();G.moveTo(sx,Y(4));G.lineTo(sx,sy);G.stroke();cone(sx,sy,L(1.3),L(6.8),Math.max(10,Y(0)-sy),.065);motes(sx,sy,L(6),Math.max(10,Y(0)-sy),60,lx>0?5:9,t,.45);lamp(sx,sy,L(1.5),1);glowPool(sx,Y(.25),L(3.6),'#D8E2EE',.06);G.restore()}
  // ledges with walls falling into the dark
  for(const[a,b]of[[-30,.2],[15.9,40]]){const x0=Math.max(-20,X(a)),x1=Math.min(W+20,X(b)),top=Y(0);G.fillStyle='#0D0D0F';G.fillRect(x0,top,x1-x0,H-top+20);
    const g=G.createLinearGradient(0,top,0,top+L(1.2));g.addColorStop(0,'rgba(242,239,233,.07)');g.addColorStop(1,'rgba(242,239,233,0)');G.fillStyle=g;G.fillRect(x0,top+1,x1-x0,L(1.2));
    G.fillStyle='rgba(242,239,233,.85)';G.fillRect(x0,top-1,x1-x0,1.6);
    const ex=a<0?X(b):X(a);if(ex>-5&&ex<W+5){const g2=G.createLinearGradient(0,top,0,top+L(5));g2.addColorStop(0,'rgba(242,239,233,.5)');g2.addColorStop(1,'rgba(242,239,233,0)');G.fillStyle=g2;G.fillRect(ex-(a<0?1.5:0),top,1.5,L(5))}}
  pitFog2(fog)}
function pitFog2(a){if(a<=0)return;const x0=X(.2),x1=X(15.9);const y0=Y(-.6),y1=Y(-2.4);const g=G.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'rgba(6,6,7,0)');g.addColorStop(1,`rgba(6,6,7,${.97*a})`);G.fillStyle=g;G.fillRect(x0,y0,x1-x0,y1-y0);G.fillStyle=`rgba(6,6,7,${.97*a})`;G.fillRect(x0,y1,x1-x0,H-y1+10)}
function reflectOn(fn,x0,x1){}


function fieldO(hot=[]){const sp=CAM.S>150?.5:CAM.S>95?.75:1.0,x0=Math.max(.45,(-CAM.ox)/CAM.S-1),x1=Math.min(15.65,(W-CAM.ox)/CAM.S+1),yTop=Math.min(3.75,(CAM.oy+40)/CAM.S),yBot=Math.max(-9,(CAM.oy-H-40)/CAM.S);
  const r=clamp(L(.06),4.5,9),lw=clamp(L(.009),1,1.6);G.save();G.lineWidth=lw;let row=0;
  for(let gy=Math.floor(yTop/sp)*sp;gy>=yBot;gy-=sp,row++)for(let gx=Math.ceil(x0/sp)*sp+(row%2?sp/2:0);gx<=x1;gx+=sp){if(gx<.45||gx>15.65)continue;let h=0;for(const o of hot){const d=Math.hypot(gx-o.x,gy-o.y);if(d<o.r)h+=(1-d/o.r)*(o.s??.7)}h=Math.min(1,h);const px=X(gx),py=Y(gy);if(px<-20||px>W+20||py<-20||py>H+20)continue;
    if(h>.15)glowPool(px,py,r*3.2,'#E0473A',h*.22);
    G.strokeStyle=h>0?`rgba(${Math.round(lerp(210,236,h))},${Math.round(lerp(206,90,h))},${Math.round(lerp(198,78,h))},${.22+.66*h})`:'rgba(210,206,198,.22)';
    G.beginPath();G.arc(px,py,r,0,7);G.stroke();const e=r*.6;G.beginPath();G.moveTo(px-e,py-e);G.lineTo(px+e,py+e);G.moveTo(px+e,py-e);G.lineTo(px-e,py+e);G.stroke()}
  G.restore();
  // legend under the ceiling, at the field edge
  const lx=X(.75),ly=Y(3.45);if(lx>-200&&lx<W&&ly>40&&ly<H-40&&CAM.S>55){const a=.62,rr2=clamp(L(.11),6,13);G.save();G.globalAlpha=a;G.strokeStyle='#E8E4DC';G.lineWidth=1.5;G.beginPath();G.arc(lx,ly,rr2,0,7);G.stroke();const e=rr2*.62;G.beginPath();G.moveTo(lx-e,ly-e);G.lineTo(lx+e,ly+e);G.moveTo(lx+e,ly-e);G.lineTo(lx-e,ly+e);G.stroke();G.restore();
    ptxt('B',lx+rr2+8,ly+8,{f:'"Latin Modern Roman","DejaVu Serif",serif',w:'italic 400',sz:Math.round(rr2*2),c:'#E8E4DC',a});ptxt('匀强磁场 · 垂直纸面向里',lx+rr2+8+rr2*2.5,ly+6,{sz:Math.round(clamp(rr2*1.15,11,15)),c:'rgba(232,228,220,.6)',ls:1.5,a});
    const gx=lx,gy=ly+rr2*3.2;arrow2(gx,gy-rr2*.2,gx,gy+rr2*2.2,'rgba(159,180,216,.8)',1.6,a);ptxt('g',gx+10,gy+rr2*1.7,{f:'"Latin Modern Roman","DejaVu Serif",serif',w:'italic 400',sz:Math.round(rr2*1.7),c:'#9FB4D8',a})}}
// exact velocity of a charge launched from P0 with v0
function velAt(v0,t){const ux=v0[0]-V1,uy=v0[1],s=Math.sin(K*t),c=Math.cos(K*t);return[V1+c*ux-s*uy,c*uy+s*ux]}
// clean physics annotation along a trajectory: time ticks, v vector + readout, mg and qvB
function physAnno(P0,v0,tau,{a=1,dt=.25,forces=true,vs=.1,fs=.5,tauTxt=null}={}){if(a<=0||tau<=0)return;G.save();G.globalAlpha*=a;
  for(let n=1;n*dt<=tau+1e-6;n++){const s=n*dt,p=pathAt(P0,v0,s),v=velAt(v0,s),l=Math.hypot(...v)||1,nx=-v[1]/l,ny=v[0]/l,px=X(p[0]),py=Y(p[1]),h=n%2?5:8;G.strokeStyle=`rgba(242,196,107,${n%2?.55:.85})`;G.lineWidth=1.4;G.beginPath();G.moveTo(px-nx*h,py+ny*h);G.lineTo(px+nx*h,py-ny*h);G.stroke()}
  const p=pathAt(P0,v0,tau),v=velAt(v0,tau),sp=Math.hypot(...v),cx=X(p[0]),cy=Y(p[1]);
  G.fillStyle='#FFFFFF';G.beginPath();G.arc(cx,cy,3,0,7);G.fill();
  if(forces&&sp>.2){const mgL=L(fs),fq=L(fs*sp/V1);arrow2(cx,cy,cx,cy+mgL,'#9FB4D8',2.4,1);ptxt('mg',cx+8,cy+mgL+4,{f:'"Latin Modern Roman","DejaVu Serif",serif',w:'italic 400',sz:20,c:'#9FB4D8'});
    const fx=-v[1]/sp,fy=v[0]/sp;arrow2(cx,cy,cx+fx*fq,cy-fy*fq,C.gold,2.6,1);ptxt('qvB',cx+fx*fq+(fx>0?8:-8),cy-fy*fq-6,{f:'"Latin Modern Roman","DejaVu Serif",serif',w:'italic 400',sz:20,c:C.gold,al:fx>0?'left':'right'})}
  if(sp>.2){const ux=v[0]/sp,uy=v[1]/sp,vl=L(vs*sp);arrow2(cx,cy,cx+ux*vl,cy-uy*vl,'#F6F3EC',2.8,1);{const vt=velAt(v0,tauTxt??tau);ptxt(`v = ${Math.hypot(...vt).toFixed(1)} m/s`,cx+ux*vl+12,cy-uy*vl-12,{f:MONO,w:700,sz:19,c:'#F6F3EC'})}}
  G.restore()}
function keyPoints(a){if(a<=0)return;const st=pathAt(P0,[0,0],0),lo=pathAt(P0,[0,0],Math.PI/2),en=pathAt(P0,[0,0],Math.PI);G.save();G.globalAlpha=a;
  for(const q of[st,lo,en]){G.strokeStyle='#F6F3EC';G.lineWidth=1.6;G.beginPath();G.arc(X(q[0]),Y(q[1]),5,0,7);G.stroke()}
  arrow2(X(lo[0]),Y(lo[1]),X(lo[0])+L(1.0),Y(lo[1]),'#F6F3EC',2.4,1);G.restore();
  ptxt('v₀ = 0',X(st[0])+12,Y(st[1])-12,{f:MONO,w:700,sz:19,c:'#F6F3EC',a});ptxt('v = 0',X(en[0])-L(.5),Y(en[1])+26,{f:MONO,w:700,sz:19,c:'#F6F3EC',al:'right',a});
  ptxt('v = 10 m/s · 最低点',X(lo[0]),Y(lo[1])+30,{f:MONO,w:700,sz:19,c:'#F6F3EC',al:'center',a});ptxt('t = 1.57 s',X(lo[0]),Y(lo[1])+54,{f:MONO,sz:16,c:'rgba(242,196,107,.85)',al:'center',a})}
/* ---- System UI ---- */
function sysPanel(cx,top,w,h,k,{head='SYSTEM · 员工守则',right='员工 0417 · +q',flash=0}={}){if(k<=0)return null;
  const kw=eout(clamp(k/.4,0,1)),kh=eout(clamp((k-.25)/.75,0,1)),ww=w*kw,hh=Math.max(2,h*kh),x=cx-ww/2,y=top+(h-hh)/2;
  G.save();G.fillStyle='rgba(10,11,14,.86)';G.fillRect(x,y,ww,hh);glowPool(cx,top+h/2,w*.6,'#E0473A',.05*kh);
  G.strokeStyle='rgba(242,239,233,.28)';G.lineWidth=1;G.strokeRect(x+.5,y+.5,ww-1,hh-1);
  G.strokeStyle=C.red;G.lineWidth=2;const l=14;for(const[px,py,sx,sy]of[[x,y,1,1],[x+ww,y,-1,1],[x,y+hh,1,-1],[x+ww,y+hh,-1,-1]]){G.beginPath();G.moveTo(px,py+sy*l);G.lineTo(px,py);G.lineTo(px+sx*l,py);G.stroke()}
  if(kh>.6){const a=clamp((kh-.6)/.4,0,1);G.fillStyle=`rgba(224,71,58,${.85*a})`;G.fillRect(x+18,y+38,ww-36,1);txt(head,x+22,y+30,{f:SANS,w:700,sz:24,c:'rgba(224,71,58,.95)',ls:2.5,a});txt(right,x+ww-22,y+30,{f:SANS,w:700,sz:22,c:'rgba(242,239,233,.55)',al:'right',ls:1.5,a})}
  G.save();G.beginPath();G.rect(x,y,ww,hh);G.clip();G.globalAlpha=.5;G.drawImage(SCAN,x,y,ww,hh,x,y,ww,hh);G.restore();
  if(flash>0){G.strokeStyle=`rgba(255,255,255,${.9*flash})`;G.lineWidth=3;G.strokeRect(x-2,y-2,ww+4,hh+4);glowPool(cx,top+h/2,w*.5,'#FFFFFF',.12*flash)}
  G.restore();return{x,y,w:ww,h:hh,ready:kh>.95}}
function typed(str,x,y,n,opt){const s=[...str].slice(0,Math.floor(n)).join('');const wdt=txt(s,x,y,opt)||0;return s.length<[...str].length}
function ruleBody(p,t0,t,big='去对面，不要跳。直接掉下去。'){if(!p||!p.ready)return;const n=(t-t0)*26;txt('第 1 条',p.x+26,p.y+80,{f:SANS,w:700,sz:20,c:C.red,ls:4});
  const s=[...big].slice(0,Math.floor(n)).join('');txt(s,p.x+26,p.y+140,{f:SERIF,w:900,sz:44,c:'#F6F3EC',ls:2});
  if(n<[...big].length+6&&Math.floor(t*4)%2===0){G.save();G.font=`900 44px ${SERIF}`;G.letterSpacing='2px';const w=G.measureText(s).width+s.length*2;G.restore();G.fillStyle='#F6F3EC';G.fillRect(p.x+30+w,p.y+104,3,44)}}

/* ---- shot 1 (0-2.6): the 学霸 runs and falls UP into the ceiling ---- */
const D_TO=.6,D_HIT=D_TO+HIT_TAU,D_STOP=.1;
const tw1=t=>t<D_HIT?t:t<D_HIT+D_STOP?D_HIT:t-D_STOP;
function xbD(t){const r=tw1(t);let x,y,pose,front=false,rot=0,eyes='dot',mouth='smirk',look=[1,0],v=[0,0];
  if(r<D_TO){x=-5.5+7.33*r+3.89*r*r;y=0;v=[7.33+7.78*r,0];pose=runPose(x*4.8);if(r>.47)pose=lerpPose(pose,P_LEAP,ease((r-.47)/.13))}
  else if(r<D_HIT){const s=r-D_TO,p=pathAt(XB_LP,[12,0],s);x=p[0];y=p[1]-.95;v=[5+7*Math.cos(2*s),7*Math.sin(2*s)];pose=s<.1?P_LEAP:lerpPose(P_LEAP,flail(s*34),ease((s-.1)/.12));rot=.45*Math.atan2(v[1],v[0]);if(s>.17){front=true;eyes='wide';mouth='o';look=[0,-1]}}
  else{x=XB_HITX;y=4.0-1.79;pose=P_SPLAT;front=true;eyes=t>D_HIT+.5?'x':'wide';mouth='o';look=[0,0];const age=t-D_HIT-D_STOP;rot=age>0?.06*Math.sin(age*38)*Math.exp(-age*5):0}
  return{x,y,pose,front,rot,eyes,mouth,look,v,hit:r>=D_HIT}}
function calcD(t){const r=tw1(t),st=xbD(t);if(!st.hit){return[st.x+st.pose.fHa[0]+.06,st.y+st.pose.fHa[1]-.05,.2]}const s=t-D_HIT-D_STOP;if(s<0)return[XB_HITX+.4,3.7,.2];return[XB_HITX+.4+2.2*s,3.7-5*s*s,s*9]}
function drawXBd(t,lwS=1){const st=xbD(t),ch=ease((t-1.9)/.6);stick2({x:st.x,y:st.y,j:st.pose,f:1,front:st.front,rot:st.rot,eyes:ch>.5?'x':st.eyes,mouth:st.mouth,look:st.look,glasses:true,core:true,chalk:ch,lwM:LW*lwS});const c=calcD(t);if(c[1]>-6)calculator(X(c[0]),Y(c[1]),c[2],L(.28));return st}
// 小白 timeline (whole opening): returns his state at time t
function xbai(t){let x,y=0,f=1,front=true,pose=P_STILL,eyes='dot',mouth=null,look=[0,0],tilt=0,sweat=0,ph=0,rot=0;
  if(t<2.6){x=-2.6;const r=xbD(t);const dx=r.x-x;look=[clamp(dx/3,-1,1),clamp(-(r.y)/2,-1,0)];pose=kf(t,[[0,P_STILL],[.24,P_RECOIL,.12],[1.25,mk({head:[0,1.6]}),.3]]);eyes=t>.24?'wide':'dot';mouth=t>.24?'o':null;if(t>.7)look=[.8,-1]}
  else if(t<5.4){const k=clamp((t-2.9)/1.9,0,1);x=-2.6+1.6*ease(k);if(k>0&&k<1){front=false;pose=walkPose((x+2.6)*5.6)}else pose=P_STILL;look=front?[.3,-1]:[1,-1];tilt=front?-.15:-.25;eyes='wide';mouth='o'}
  else if(t<12.6){const u=t;x=kv(u,[[5.4,-1.0],[6.35,-.5,.3]]);front=!(u>6.32&&u<7.0);
    pose=kf(u,[[5.4,P_STILL],[6.32,P=>walkPose((u-6.32)*14),.05],[6.6,P_PEEK,.2],[7.0,P_RECOIL,.12],[7.35,P_STILL,.3],[9.0,P_SCRATCH,.25],[9.55,P_STILL,.3],[11.9,P_NOD,.08],[12.02,P_STILL,.12]]);
    look=kv(u,[[5.4,[.2,-1]],[6.0,[0,0]],[6.6,[.6,1]],[7.0,[0,-.2],.1],[7.4,[.1,-1]],[7.9,[.6,1],.12],[8.2,[.1,-1],.08],[9.6,[.1,-1]],[10.0,[1,-1]],[10.45,[1,-1]],[10.8,[.6,1]],[11.3,[1,-.8],.12],[11.5,[.6,1],.12],[11.9,[0,0]]]);
    tilt=kv(u,[[5.4,-.14],[6.0,0],[8.2,.1,.08],[8.5,0],[10.45,.08],[10.7,0]]);
    eyes=kd(u,[[5.4,'wide'],[6.0,'dot'],[7.0,'wide'],[7.35,'dot'],[8.2,'wide'],[8.7,'dot'],[10.45,'squint'],[10.75,'dot'],[10.8,'wide'],[11.4,'dot']]);
    mouth=kd(u,[[5.4,'o'],[6.0,'wobble'],[6.4,null],[7.0,'o'],[7.35,null],[8.6,'wobble'],[9.2,null],[11.0,'wobble'],[11.35,null],[11.9,'flat']]);
    sweat=u>6.05&&u<7.4?ease((u-6.05)/.25)*(1-ease((u-7.1)/.3)):u>8.55&&u<10.2?ease((u-8.55)/.25)*(1-ease((u-9.9)/.3)):u>11.0&&u<12.4?ease((u-11)/.2)*(1-ease((u-12.1)/.3)):0}
  else if(t<13.3){const u=t;x=kv(u,[[12.6,-.5],[13.0,.3,.3]]);front=u<13.0;pose=kf(u,[[12.6,P_STILL],[12.62,P_BREATH,.35],[13.0,P_STEP,.18]]);eyes=u<13.2?'closed':'wide';mouth=u<13.0?null:'flat'}
  else if(t<12+Math.PI+1.3){const tau=Math.min(Math.PI,t-13.3),p=pathAt(P0,[0,0],tau);x=p[0];y=p[1]-.95;front=true;
    pose=kf(tau,[[0,P=>flail(tau*19)],[.3,P_GLIDE,.45],[2.55,P_ARRIVE,.55]]);{const v=velAt([0,0],tau),sp=Math.hypot(...v);rot=sp>.05?.3*Math.atan2(v[1],v[0])*clamp(sp/6,0,1)*(1-ease((tau-2.6)/.5)):0}eyes=kd(tau,[[0,'wide'],[.45,'dot'],[2.7,'wide']]);mouth=kd(tau,[[0,'o'],[.5,'flat'],[1.2,'smile'],[2.7,'o']]);look=kv(tau,[[0,[0,1]],[.5,[-.6,.2]],[1.0,[.6,0],.4],[1.8,[.4,-.6],.4],[2.7,[0,1]]])}
  else{const u=t-(13.3+Math.PI);x=RX;y=0;
    pose=kf(u,[[0,P_ARRIVE],[.25,P_STILL,.3],[2.95,P_RELIEF,.22],[3.2,P_FISTUP,.07],[3.29,P_FIST,.07],[3.45,P_STILL,.15],[3.5,P_AWAY,.1]]);
    f=u>2.3&&u<2.62?-1:1;front=!(u>2.3&&u<2.62);
    look=kv(u,[[0,[0,1]],[.5,[0,1]],[1.2,[-.4,.6]],[2.3,[-.6,.8],.1],[2.62,[-.8,-1],.1],[2.95,[0,.2]],[3.45,[1,0],.07]]);
    eyes=kd(u,[[0,'wide'],[.7,'dot'],[2.95,'closed'],[3.45,'wide']]);mouth=kd(u,[[0,'o'],[.7,null],[2.95,'smile'],[3.2,'grin'],[3.45,'wobble']]);sweat=u>3.5?ease((u-3.5)/.18):0}
  return{x,y,f,front,pose:breathe(pose,t),eyes,mouth,look,tilt,sweat,rot}}
function drawXbai(t,o={}){const s=xbai(t);const opt={x:s.x,y:s.y,j:s.pose,f:s.f,front:s.front,rot:s.rot,eyes:s.eyes,mouth:s.mouth,look:s.look,tilt:s.tilt,sweat:s.sweat,blink:s.eyes==='dot'?blinkAt(t,1):0,hat:true,core:true,badgeOn:true,...o};
  if(s.y===0&&!o.noRefl){reflectOn(()=>stick2({...opt,noBloom:true}),s.x-1,s.x+1);opt.shadow=true}return stick2(opt)}
function drawVet(t,o={}){const u=t-(13.3+Math.PI);let pose=P_STILL,look=[-.5,.7];
  const sipAt=[14.6,13.3+Math.PI+3.72];for(const s0 of sipAt){const k=t-s0;if(k>0&&k<.9){const a=k<.3?ease(k/.3):k<.6?1:1-ease((k-.6)/.3);pose=lerpPose(pose,P_SIP,a)}}
  if(u>3.25&&u<3.72)pose=lerpPose(pose,P_TOAST,ease((u-3.25)/.14)*(1-ease((u-3.58)/.14)));if(u>0)look=kv(u,[[0,[-.5,.7]],[.3,[-1,0]]]);
  const opt={x:17.2,y:0,j:breathe(pose,t+1),front:true,eyes:'creepy',mouth:'smile',core:true,look,glint:.8,...o};reflectOn(()=>stick2({...opt,noBloom:true}),16.2,18.2);opt.shadow=true;const P=stick2(opt);const hp=P(pose.fHa);mug(hp[0]+L(.04),hp[1]+L(.03),clamp(CAM.S/330,.3,1))}
function zoomBurst(cx,cy,a){if(a<=0)return;const b=SNAP;b.getContext('2d').drawImage(cv,0,0);M.save();for(const s of[1.025,1.05,1.08]){M.globalAlpha=.22*a;M.setTransform(s,0,0,s,cx*(1-s),cy*(1-s));M.drawImage(b,0,0)}M.restore()}
function chalkDust(x,y,t,t0,n=14,seed=3){const r=rng(seed);for(let i=0;i<n;i++){const s=((t-t0)*.6+r())%1.6;if(t<t0)continue;const px=X(x+(r()-.5)*1.2+Math.sin(s*3+i)*.08),py=Y(y-s*1.4);G.fillStyle=`rgba(230,226,218,${.45*(1-s/1.6)})`;G.fillRect(px,py,2,2)}}

/* ---- camera path ---- */
const CAM3=[2.0,1.6,170];
function camAt(t){
  if(t<2.6){const r=tw1(t),st=xbD(t);let cx,cy;if(!st.hit){cx=st.x+1.6;cy=r<D_TO?1.35:1.35+(st.y+.95-.95)*.85}else{const k=ease((t-D_HIT-D_STOP)/.45);cx=lerp(XB_HITX+1.6,XB_HITX+.6,k);cy=1.35+(4-1.79)*.85}
    const S=120+8*ease((t-1.4)/1.2);return[cx,cy,S]}
  if(t<5.4){const u=t-2.6;const a=[XB_HITX+.6,1.35+2.21*.85,128],b=[7.6,7.0,68];if(u<1.1){const k=ease(u/1.1);return[lerp(a[0],b[0],k),lerp(a[1],b[1],k),Math.exp(lerp(Math.log(a[2]),Math.log(b[2]),k))]}
    if(u<2.0)return[7.6,7.0+.2*(u-1.1),68];const k=ease((u-2.0)/.8),c=[7.6,7.18,68];return[lerp(c[0],CAM3[0],k),lerp(c[1],CAM3[1],k),Math.exp(lerp(Math.log(c[2]),Math.log(CAM3[2]),k))]}
  if(t<12.6){const k=ease((t-9.6)/3);return[lerp(CAM3[0],1.3,k)+.03*Math.sin(t*.7),CAM3[1]-.1*k+.02*Math.sin(t*.9),lerp(CAM3[2],198,k)]}
  if(t<13.75){const s=xbai(t),k=ease((t-13.3)/.45);return[lerp(1.3,s.x+.9,k),lerp(1.5,s.y+.4,k),lerp(198,150,k)]}
  if(t<14.55){const s=xbai(13.75),a=[s.x+.9,s.y+.4,150],k=ease((t-13.75)/.8);return[lerp(a[0],8.1,k),lerp(a[1],-.5,k),Math.exp(lerp(Math.log(150),Math.log(72),k))]}
  const LAND=13.3+Math.PI;
  if(t<15.3)return[8.1+.15*(t-14.55),-.5,72];
  if(t<LAND+.25){const k=ease((t-15.3)/1.2);return[lerp(8.2125,14.7,k),lerp(-.5,.9,k),lerp(72,118,k)]}
  if(t<LAND+1.15){const k=ease((t-LAND-.25)/.9);return[lerp(14.7,8.1,k),lerp(.9,.4,k),Math.exp(lerp(Math.log(118),Math.log(72),k))]}
  if(t<LAND+1.75)return[8.1-.1*(t-LAND-1.15),.4,72];
  const k=ease((t-LAND-1.75)/.5);return[lerp(8.04,16.65,k),lerp(.4,1.25,k),Math.exp(lerp(Math.log(72),Math.log(230),k))]}

/* ---- render one instant ---- */
const D_LAND=13.3+Math.PI,D_CARD=D_LAND+4.0,D_TITLE=D_CARD+2.4,D_END=D_TITLE+2.9;
function renderD(t,fi){let inv=false,burst=null;
  if(t<D_CARD){const[cx,cy,S]=camAt(t);let sh=0;
    if(t>D_HIT&&t<D_HIT+.6)sh=Math.pow(1-(t-D_HIT)/.6,2)*1.3;if(t>D_LAND&&t<D_LAND+.35)sh=Math.pow(1-(t-D_LAND)/.35,2)*.6;
    camC(cx,cy,S,Math.sin(t*93)*16*sh,Math.cos(t*71)*12*sh);
    // hot spots for the field
    const hot=[];const xs=xbD(t);if(!xs.hit&&xs.x>0)hot.push({x:xs.x,y:xs.y+.95,r:2.4,s:.7});const xb=xbai(t);if(t>13.3&&t<D_LAND)hot.push({x:xb.x,y:xb.y+.95,r:2.4,s:.6});
    const fog=t<13.3?.35:t<D_LAND+.2?lerp(.35,1,ease((t-13.3)/.9)):.6;world(t,{hot,fog});
    // 学霸 trail + speed lines
    if(t<2.6&&!xs.hit&&tw1(t)>D_TO){trailGlow(s=>pathAt(XB_LP,[12,0],s),0,tw1(t)-D_TO)}
    if(t<2.6&&!xs.hit&&tw1(t)>.15){const sp=Math.hypot(...xs.v);speedLines(X(xs.x),Y(xs.y+.95),xs.v[0],-xs.v[1],clamp((sp-6)/6,0,1),fi,140)}
    if(xs.hit){const age=t-D_HIT;const cx2=X(XB_HITX),cy2=Y(4.0);if(age<.9){const kk=clamp(age/.2,0,1),rg=rng(5);G.save();G.strokeStyle='rgba(242,239,233,.75)';G.lineWidth=2;for(let i=0;i<10;i++){const a=Math.PI*(.04+i/9*.92),l=(L(.4)+rg()*L(.5))*kk;G.beginPath();G.moveTo(cx2+Math.cos(a)*L(.6),cy2+2);G.lineTo(cx2+Math.cos(a)*(L(.6)+l),cy2+2+Math.sin(a)*l*.3);G.stroke()}G.restore()}
      rings(cx2,cy2,age-D_STOP,L(3.4),9);chalkDust(XB_HITX,3.9,t,D_HIT+.1,18,7)}
    drawXBd(t,1);{const r=tw1(t);if(r>D_TO&&t<D_HIT+.55){physAnno(XB_LP,[12,0],Math.min(r-D_TO,HIT_TAU),{tauTxt:clamp(tw1(CT)-D_TO,0,HIT_TAU),a:ease((r-D_TO)/.08)*(1-ease((t-D_HIT-.25)/.3)),dt:.1,vs:.075,fs:.42})}}
    // 小白 (with pebble)
    if(t<D_CARD){if(t>6.75&&t<8){const s=t-6.75,px=-.2+1.1*s,py=.06+.7*s-5*s*s;if(py>-5){G.fillStyle='#E9E5DD';G.beginPath();G.arc(X(px),Y(py),Math.max(2,L(.035)),0,7);G.fill()}}
      const inPit=t>13.3&&t<D_LAND,va=inPit?clamp((xb.y+2.5)/.9,0,1):1;if(va>0)drawXbai(t,{alpha:va});
      if(t>13.3&&t<D_LAND)trailGlow(s=>pathAt(P0,[0,0],s),0,Math.min(Math.PI,t-13.3),false);
      if(t>13.3&&t<D_LAND)physAnno(P0,[0,0],Math.min(Math.PI,t-13.3),{tauTxt:clamp(CT-13.3,0,Math.PI),a:ease((t-13.35)/.2)*(1-ease((t-D_LAND+.25)/.25)),dt:.25,vs:CAM.S>120?.07:.1,fs:CAM.S>120?.35:.5});
      if(t>=13.5&&t<D_LAND){const c=[X(xb.x),Y(xb.y+1.2)];glowPool(c[0],c[1],L(.9),'#F2C46B',.3);G.fillStyle='#FFE2A0';G.beginPath();G.arc(c[0],c[1],Math.max(3,L(.04)),0,7);G.fill()}}
    if(t>=13.9)drawVet(t);else if(CAM.S<100||t>12)drawVet(t);
    // ghost previews (choice)
    if(t>=10.0&&t<12.2){const fade=t>11.95?1-ease((t-11.95)/.25):1;
      if(t<10.8||(t>=11.3&&t<11.5)){const t0=t<10.8?10.0:11.3,k=clamp((t-t0)/.4,0,1),orig=[.3,.95];const tauMax=(()=>{for(let s=0;s<1.2;s+=.004){const p=pathAt(orig,[12,0],s);if(p[1]+.82>=4)return s}return 1})();
        G.save();G.globalAlpha=fade;G.setLineDash([4,8]);G.strokeStyle='rgba(224,71,58,.9)';G.lineWidth=2.4;G.beginPath();for(let s=0;s<=tauMax*k;s+=.01){const p=pathAt(orig,[12,0],s);s?G.lineTo(X(p[0]),Y(p[1])):G.moveTo(X(p[0]),Y(p[1]))}G.stroke();G.setLineDash([]);
        if(k>=1){const p=pathAt(orig,[12,0],tauMax),hx=X(p[0]),hy=Y(4)+10;G.lineWidth=3.5;G.beginPath();G.moveTo(hx-12,hy-12);G.lineTo(hx+12,hy+12);G.moveTo(hx+12,hy-12);G.lineTo(hx-12,hy+12);G.stroke()}
        txt('v₀ = 12 m/s',X(orig[0])+L(.4),Y(orig[1]+.1),{f:MONO,w:700,sz:22,c:'rgba(224,71,58,.95)',a:clamp(k*3,0,1)});G.restore()}
      else{const t0=t<11.3?10.8:11.5,k=clamp((t-t0)/.45,0,1),orig=[.3,.95];G.save();G.globalAlpha=fade;G.setLineDash([4,8]);G.lineWidth=2.4;
        for(let s=0;s<=1.15*k;s+=.01){const p=pathAt(orig,[0,0],s),q=pathAt(orig,[0,0],s+.01);G.strokeStyle=`rgba(242,196,107,${.9*(1-s/1.2)})`;G.beginPath();G.moveTo(X(p[0]),Y(p[1]));G.lineTo(X(q[0]),Y(q[1]));G.stroke()}
        G.setLineDash([]);if(k>=1){const p=pathAt(orig,[0,0],1.15);txt('?',X(p[0])+14,Y(p[1])+6,{f:SERIF,w:900,sz:44,c:'rgba(242,196,107,.85)'})}
        txt('v₀ = 0',X(orig[0])+L(.45),Y(orig[1]+.1),{f:MONO,w:700,sz:22,c:C.gold,a:clamp(k*3,0,1)});G.restore()}}
    // System panel: rule 1, then the choice
    if(t>=6.6&&t<12.55){const open=t<12.15?clamp((t-6.6)/.3,0,1):1-clamp((t-12.15)/.35,0,1);const ext=t>=9.6?eout(clamp((t-9.6)/.3,0,1)):0;
      const p=sysPanel(520,140,760,190+120*ext,open,{flash:t>11.95&&t<12.15?1-(t-11.95)/.2:0});if(p&&p.ready&&t<12.15){ruleBody(p,6.9,t);
        if(ext>.9){const sel=t<10.0?-1:t<10.8?0:t<11.3?1:t<11.5?0:1;const conf=t>=11.95;for(const[i,lab,key]of[[0,'跳','A'],[1,'掉','B']]){const bx=p.x+26+i*360,by=p.y+190,bw=330,bh=92,on=sel===i;G.save();G.fillStyle=on?(conf&&i===1?'rgba(242,239,233,.32)':'rgba(242,239,233,.1)'):'rgba(242,239,233,.03)';G.fillRect(bx,by,bw,bh);G.strokeStyle=on?'rgba(242,239,233,.85)':'rgba(242,239,233,.22)';G.lineWidth=on?2:1;G.strokeRect(bx+.5,by+.5,bw-1,bh-1);G.restore();
          txt(key,bx+22,by+56,{f:MONO,w:700,sz:18,c:on?C.red:'rgba(242,239,233,.4)'});txt(lab,bx+bw/2,by+64,{f:SERIF,w:900,sz:46,c:on?'#FFFFFF':'rgba(242,239,233,.55)',al:'center'});if(on)txt('▶',bx-2,by+57,{f:MONO,sz:18,c:'#FFFFFF',al:'right'})}}}}
    // fall timer (system chip)
    if(t>=13.6&&t<D_LAND+.9){const tau=Math.min(Math.PI,t-13.3),a=t<13.8?ease((t-13.6)/.2):t>D_LAND+.5?1-ease((t-D_LAND-.5)/.4):1;G.save();G.globalAlpha=a;G.fillStyle='rgba(10,11,14,.8)';G.fillRect(W/2-150,955,300,64);G.strokeStyle='rgba(242,239,233,.25)';G.strokeRect(W/2-149.5,955.5,299,63);G.restore();ptxt('下落计时',W/2-128,995,{sz:16,c:'rgba(224,71,58,.95)',ls:3,a});ptxt(Math.min(Math.PI,Math.max(0,CT-13.3)).toFixed(2)+' s',W/2+128,998,{f:MONO,w:700,sz:30,c:'#F6F3EC',al:'right',a})}
    // arrival: PASS + trail + dimensions
    if(t>=D_LAND){const u=t-D_LAND;rings(X(RX),Y(0),u-.02,L(3.2),4);
      if(u>.5&&u<2.1){const a=ease((u-.5)/.3)*(1-ease((u-1.8)/.3));G.save();G.globalAlpha=a;trailGlow(s=>pathAt(P0,[0,0],s),0,Math.PI*clamp((u-.6)/.55,0,1));G.restore();dimH(X(P0[0]),X(RX),Y(2.3),'15.7 m',a*.9);dimV(X(P0[0]+5*Math.PI/2)+L(1.6),Y(.95),Y(-4.05),'5 m',a*.8);physAnno(P0,[0,0],Math.PI,{a:a*.9,dt:.25,forces:false});keyPoints(a)}
      const pa=u<.08?0:u<3.6?1:1-ease((u-3.6)/.3);if(pa>0){const pw=400,ph=124,px=W/2-pw/2,py=104;const p=sysPanel(px+pw/2,py,pw,ph,clamp(u/.25,0,1),{head:'SYSTEM · 第 1 条',right:'PASS',flash:u<.25?1-u/.25:0});
        if(p&&p.ready){G.save();G.globalAlpha=pa;const sc=lerp(1.5,1,backOut((u-.2)/.2));G.translate(p.x+26,p.y+92);G.scale(sc,sc);txt('通过',0,0,{f:SERIF,w:900,sz:40,c:'#FFFFFF',ls:4});G.restore();txt('3.14 s',p.x+p.w-26,p.y+88,{f:MONO,w:700,sz:30,c:'#F6F3EC',al:'right',a:pa*ease((u-.35)/.2)});txt('= π',p.x+p.w-26,p.y+112,{f:'"Latin Modern Roman","DejaVu Serif",serif',w:'italic 400',sz:20,c:C.gold,al:'right',a:pa*ease((u-.6)/.25)})}}}
    if(t>=D_HIT&&t<D_HIT+2/30)inv=true;if(t>=D_LAND&&t<D_LAND+2/30)inv=true;
    if(t>=D_HIT&&t<D_HIT+.12)burst=[X(XB_HITX),Y(4),1-(t-D_HIT)/.12];
    hud('REC',14+t,t,{dot:C.red});
  }else if(t<D_TITLE){sysCardShot(t,t-D_CARD,fi)}else{titleShotD(t,t-D_TITLE,fi)}
  return{inv,burst}}


function titleShotD(t,u,fi){titleShot(t,u,fi);const a=.1*ease(u/.6)*(1-clamp((u-2.4)/.5,0,1));if(a<=0)return;G.save();G.strokeStyle=`rgba(220,214,204,${a})`;G.lineWidth=1.2;const sp=96;let row=0;
  for(let y=60;y<H;y+=sp,row++)for(let x=60+(row%2?sp/2:0);x<W;x+=sp){if(Math.abs(x-W/2)<640&&y>H*.47-150&&y<H*.47+190)continue;const r=7,e=4.2;G.beginPath();G.arc(x,y,r,0,7);G.stroke();G.beginPath();G.moveTo(x-e,y-e);G.lineTo(x+e,y+e);G.moveTo(x+e,y-e);G.lineTo(x-e,y+e);G.stroke()}G.restore()}
/* ---- the rule card as a System window ---- */
let _card2=null;function cardCanvas(){if(_card2)return _card2;const c=document.createElement('canvas');c.width=820;c.height=560;const g=c.getContext('2d'),save=G;G=g;
  G.fillStyle='rgba(12,13,16,.97)';G.fillRect(0,0,820,560);G.strokeStyle='rgba(242,239,233,.3)';G.lineWidth=1;G.strokeRect(.5,.5,819,559);
  G.strokeStyle=C.red;G.lineWidth=2.5;for(const[px,py,sx,sy]of[[0,0,1,1],[820,0,-1,1],[0,560,1,-1],[820,560,-1,-1]]){G.beginPath();G.moveTo(px,py+sy*18);G.lineTo(px,py);G.lineTo(px+sx*18,py);G.stroke()}
  txt('SYSTEM · 第七复合场区 · 员工守则',30,44,{f:MONO,sz:17,c:C.red,ls:2.5});txt('1 / 7',790,44,{f:MONO,sz:17,c:'rgba(242,239,233,.6)',al:'right'});G.fillStyle='rgba(224,71,58,.8)';G.fillRect(28,62,764,1);
  txt('1',36,118,{f:MONO,w:700,sz:22,c:C.gold});txt('去对面，不要跳。直接掉下去。',72,119,{f:SERIF,w:900,sz:30,c:'#F6F3EC',ls:1});txt('✓ 已通过',790,118,{sz:18,w:700,c:C.gold,al:'right'});
  const rl=['请只向东、以 5 m/s 行走。','若看见同事一直悬浮平移，请勿叫住他。','跑得越快，越要注意头顶。','无论快慢，所有人同时回到原高度。','最低点比 5 m/s 还慢的同事，不是人。','若工牌为负号，请将以上规则左右颠倒。'];
  rl.forEach((s,i)=>{txt(String(i+2),36,176+i*50,{f:MONO,w:700,sz:22,c:'rgba(242,239,233,.45)'});G.filter='blur(6px)';txt(s,72,177+i*50,{sz:26,c:'rgba(242,239,233,.6)'});G.filter='none';txt('未解锁',790,176+i*50,{f:SANS,sz:15,c:'rgba(242,239,233,.3)',al:'right',ls:2})});
  G.fillStyle='rgba(255,255,255,.08)';G.fillRect(28,482,764,1);G=save;_card2=c;return c}
function sysCardShot(t,u,fi){camC(8.1,.6,72);world(t,{fog:1});drawVet(t,{});stick2({x:RX,y:0,j:breathe(P_STILL,t),front:true,eyes:'dot',hat:true,core:true,badgeOn:true,look:[0,-.5]});G.fillStyle='rgba(0,0,0,.72)';G.fillRect(0,0,W,H);
  const s=lerp(1.3,1,backOut(u/.22)),sh=Math.max(0,1-(u-.12)/.3)*(u>.1?1:0);const cx=W/2+Math.sin(u*90)*10*sh,cy=520+Math.cos(u*70)*8*sh;
  G.save();G.translate(cx,cy);G.scale(s,s);G.globalAlpha=clamp(u/.08,0,1);G.drawImage(cardCanvas(),-410,-280);
  const fa=clamp((u-.55)/.35,0,1);if(fa>0){const pulse=.6+.4*Math.sin((u-.55)*5);G.save();G.globalAlpha*=fa;glowPool(0,232,380,'#E0473A',.14*pulse);G.restore();txt('本守则内容，每年六月出现在高考物理卷上。',0,240,{sz:27,w:700,c:C.red,al:'center',a:fa})}
  G.restore();hud('REC',33+u,t)}

/* ---- draw: 4-sample motion blur ---- */
const SHUT=.4;const ACC=document.createElement('canvas');ACC.width=W;ACC.height=H;const AG=ACC.getContext('2d');
window.draw=(fi)=>{const t0=fi/30;CT=t0;POST=[];const N=6;let res=null;
  for(let k=0;k<N;k++){const t=t0+(k/(N-1)-.5)*(SHUT/30);G=M;M.setTransform(1,0,0,1,0,0);M.globalAlpha=1;M.globalCompositeOperation='source-over';M.filter='none';
    SUB_MID=k===Math.floor(N/2);const r=renderD(Math.max(0,t),fi);if(SUB_MID)res=r;AG.globalAlpha=1/(k+1);AG.drawImage(cv,0,0)}
  M.setTransform(1,0,0,1,0,0);M.globalAlpha=1;M.drawImage(ACC,0,0);G=M;SUB_MID=true;for(const[q,x,y,o]of POST)txt(q,x,y,o);
  if(res.burst)zoomBurst(res.burst[0],res.burst[1],res.burst[2]);
  finish(fi);
  if(res.inv){M.save();M.globalCompositeOperation='difference';M.fillStyle='#fff';M.fillRect(0,0,W,H);M.restore()}
  return true};
window.FRAMES=Math.round(D_END*30);
document.fonts.ready.then(()=>{document.title='ready'});

