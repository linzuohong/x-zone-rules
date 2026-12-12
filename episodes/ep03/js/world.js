/* EP03 · 电梯区: the elevator cab (CCTV perspective view + clean analysis cross-section), the shaft map, props.
   World units are metres. Cab interior x ∈ [-1.2, 1.2], floor y = 0, ceiling y = 2.5. 小白 stands on the scale at x = XB_X. */
const CAB_W=2.4,CAB_H=2.5,XB_X=-.42,LAO_X=.78,LEVER=[1.2,1.18],SCALE_H=.07;
const SHAFT_H=45,FLOOR_H=3,G10=10,M_XB=60;
/* ---------- physics (g = 10) ---------- */
// free fall from 45 m; brake (constant deceleration A_BR = g) engaged at tPull. Returns {h, v (down +), a (up +), stop, hit}
const A_BR=10;
function fallState(tau,tPull=null){if(tau<=0)return{h:SHAFT_H,v:0,a:0};const ff=tP=>({h:SHAFT_H-5*tP*tP,v:10*tP});
  if(tPull===null||tau<=tPull){const s=ff(Math.min(tau,3));return{...s,a:tau<3?-10:0,hit:tau>=3}}
  const p=ff(tPull),u=tau-tPull,uStop=p.v/A_BR;const tHit=(()=>{const D=p.v*p.v-2*A_BR*p.h;if(D<0)return null;return(p.v-Math.sqrt(D))/A_BR})();
  if(tHit!==null&&u>=tHit)return{h:0,v:0,a:0,hit:true,vHit:p.v-A_BR*tHit};
  if(u>=uStop)return{h:p.h-p.v*uStop+.5*A_BR*uStop*uStop,v:0,a:0,stop:true};return{h:p.h-p.v*u+.5*A_BR*u*u,v:p.v-A_BR*u,a:A_BR}}
const reading=st=>M_XB*(G10+st.a)/G10; // scale shows N/g in kg
const floorOf=h=>Math.max(1,Math.ceil(h/FLOOR_H-1e-6));
/* ---------- the live room (one-point perspective, CCTV high in the front corner, facing the doors) ---------- */
let ROOM_NEAR=1.62; // half-width of the near frame in metres (wider = the cab fills a closer camera)
function roomGeom(){const vp=[W/2+30,Y(2.05)],near={l:X(-ROOM_NEAR),r:X(ROOM_NEAR),t:Y(2.8),b:Y(-.62)},f=.56,B=(p,q)=>[vp[0]+(p-vp[0])*f,vp[1]+(q-vp[1])*f];
  const bl=B(near.l,near.b),br=B(near.r,near.b),tl=B(near.l,near.t),tr=B(near.r,near.t);return{vp,near,f,B,back:{l:tl[0],r:tr[0],t:tl[1],b:bl[1]}}}
function steelGrad(x0,y0,x1,y1,k=1){const g=G.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,`rgba(${46*k},${52*k},${58*k},1)`);g.addColorStop(.5,`rgba(${70*k},${77*k},${84*k},1)`);g.addColorStop(1,`rgba(${38*k},${43*k},${49*k},1)`);return g}
function roomLive(t,o={}){const{light=1,doorOpen=0,disp='15',dispDir=0,dispGlitch=0,corridor=null,between=false,shake=[0,0]}=o;const R=roomGeom(),{near,back,vp}=R;const lk=(.35+.65*light)*1.35;
  G.fillStyle='#07080A';G.fillRect(0,0,W,H);
  // ceiling
  G.fillStyle=`rgba(${20*lk},${22*lk},${25*lk},1)`;G.beginPath();G.moveTo(near.l,near.t);G.lineTo(near.r,near.t);G.lineTo(back.r,back.t);G.lineTo(back.l,back.t);G.closePath();G.fill();
  // ceiling light panel
  {const cx=(back.l+back.r)/2,cy=lerp(back.t,near.t,.35),w=(back.r-back.l)*.62;G.fillStyle=`rgba(236,242,250,${.85*light})`;G.beginPath();G.ellipse(cx,cy,w/2,22,0,0,7);G.fill();glowPool(cx,cy,620,'#EAF2FA',.22*light);const cg=G.createLinearGradient(0,cy,0,H);cg.addColorStop(0,`rgba(230,238,245,${.10*light})`);cg.addColorStop(1,'rgba(230,238,245,0)');G.fillStyle=cg;G.beginPath();G.moveTo(cx-w*.45,cy);G.lineTo(cx+w*.45,cy);G.lineTo(cx+w*1.5,H);G.lineTo(cx-w*1.5,H);G.closePath();G.fill()}
  // side walls
  for(const s of[-1,1]){const nx=s<0?near.l:near.r,bx=s<0?back.l:back.r;G.fillStyle=steelGrad(nx,0,bx,0,.62*lk);G.beginPath();G.moveTo(nx,near.t);G.lineTo(bx,back.t);G.lineTo(bx,back.b);G.lineTo(nx,near.b);G.closePath();G.fill();
    G.save();G.globalAlpha=.16*lk;G.strokeStyle='#C8D2DA';G.lineWidth=1;for(let i=1;i<5;i++){const u=i/5,x=lerp(nx,bx,u),yt=lerp(near.t,back.t,u),yb=lerp(near.b,back.b,u);G.beginPath();G.moveTo(x,yt);G.lineTo(x,yb);G.stroke()}G.restore()}
  // handrail on the left wall
  {G.save();G.strokeStyle=`rgba(200,210,218,${.55*lk})`;G.lineWidth=6;const y0=lerp(near.b,near.t,.3),y1=lerp(back.b,back.t,.3);G.beginPath();G.moveTo(near.l+40,y0+10);G.lineTo(back.l,y1);G.stroke();G.restore()}
  // back wall: door frame + doors
  G.fillStyle=steelGrad(back.l,0,back.r,0,.55*lk);G.fillRect(back.l,back.t,back.r-back.l,back.b-back.t);
  const dw=(back.r-back.l)*.66,dl=(back.l+back.r)/2-dw/2,dt=back.t+(back.b-back.t)*.17,db=back.b;
  // what's behind the doors
  if(doorOpen>0){G.save();G.beginPath();G.rect(dl,dt,dw,db-dt);G.clip();(corridor||corridorDark)(dl,dt,dw,db-dt,t,between);G.restore()}
  for(const s of[-1,1]){const half=dw/2,off=half*doorOpen*.98,x=s<0?dl-off:dl+half+off;G.save();G.beginPath();G.rect(dl,dt,dw,db-dt);G.clip();G.fillStyle=steelGrad(x,0,x+half,0,.72*lk);G.fillRect(x,dt,half,db-dt);
    G.globalAlpha=.08;G.fillStyle='#E8F0F6';for(let i=0;i<14;i++)G.fillRect(x+half*(i/14),dt,1,db-dt);G.globalAlpha=1;G.strokeStyle='rgba(10,12,14,.9)';G.lineWidth=2;G.strokeRect(x,dt,half,db-dt);G.restore()}
  G.strokeStyle=`rgba(190,200,210,${.5*lk})`;G.lineWidth=3;G.strokeRect(dl-6,dt-6,dw+12,db-dt+6);
  // floor display above the doors
  {const cx=(back.l+back.r)/2,cy=back.t+(dt-back.t)*.5,w=150,h=58;G.fillStyle='#0B0606';rr(cx-w/2,cy-h/2,w,h,6);G.fill();G.strokeStyle='rgba(120,40,34,.8)';G.lineWidth=2;rr(cx-w/2,cy-h/2,w,h,6);G.stroke();
    const col=dispGlitch>0&&Math.floor(t*20)%2?'#FFFFFF':'#FF4A3A';glowPool(cx,cy,110,'#FF4A3A',.18*lk);txt(disp,cx+10,cy+17,{f:MONO,w:700,sz:46,c:col,al:'center'});
    if(dispDir){G.fillStyle=col;G.beginPath();const ax=cx-48,ay=cy;if(dispDir<0){G.moveTo(ax-10,ay-8);G.lineTo(ax+10,ay-8);G.lineTo(ax,ay+10)}else{G.moveTo(ax-10,ay+8);G.lineTo(ax+10,ay+8);G.lineTo(ax,ay-10)}G.closePath();G.fill()}}
  // floor
  {const g=G.createLinearGradient(0,back.b,0,near.b);g.addColorStop(0,`rgba(${30*lk},${32*lk},${35*lk},1)`);g.addColorStop(1,`rgba(${14*lk},${15*lk},${17*lk},1)`);G.fillStyle=g;G.beginPath();G.moveTo(near.l,near.b);G.lineTo(near.r,near.b);G.lineTo(back.r,back.b);G.lineTo(back.l,back.b);G.closePath();G.fill();
    G.save();G.globalAlpha=.12*lk;G.strokeStyle='#D0D8E0';G.lineWidth=1;for(let i=-4;i<=4;i++){const xb=lerp(back.l,back.r,(i+4)/8),xn=lerp(near.l,near.r,(i+4)/8);G.beginPath();G.moveTo(xb,back.b);G.lineTo(xn,near.b);G.stroke()}for(let i=1;i<6;i++){const u=Math.pow(i/6,1.6),y=lerp(back.b,near.b,u),xl=lerp(back.l,near.l,u),xr=lerp(back.r,near.r,u);G.beginPath();G.moveTo(xl,y);G.lineTo(xr,y);G.stroke()}G.restore();
    // reflection of the light on the floor
    glowPool((back.l+back.r)/2,lerp(back.b,near.b,.35),420,'#DDE6EE',.06*light)}
  // control panel + emergency brake on the right wall
  {const u=.52,x=lerp(near.r,back.r,u),yT=lerp(near.t,back.t,u),yB=lerp(near.b,back.b,u),ph=(yB-yT);G.fillStyle=`rgba(18,20,22,${.9})`;G.beginPath();G.moveTo(x-34,yT+ph*.3);G.lineTo(x+4,yT+ph*.31);G.lineTo(x+4,yT+ph*.5);G.lineTo(x-34,yT+ph*.52);G.closePath();G.fill();
    for(let i=0;i<4;i++){G.fillStyle=`rgba(220,226,232,${.35*lk})`;G.beginPath();G.arc(x-16,yT+ph*(.34+i*.045),5,0,7);G.fill()}}
  // cage-light shadow + darkness when the light dies
  if(light<1){G.fillStyle=`rgba(0,0,0,${.86*(1-light)})`;G.fillRect(0,0,W,H)}
  return{R,door:{dl,dt,dw,db}}}
function corridorDark(x,y,w,h,t,between){G.fillStyle='#020203';G.fillRect(x,y,w,h);
  if(between){const fy=y+h*.46;G.fillStyle='#0B0C0E';G.fillRect(x,fy,w,h);G.fillStyle='rgba(200,206,212,.35)';G.fillRect(x,fy,w,3);G.fillStyle='#050506';G.fillRect(x,y,w,fy-y);glowPool(x+w*.5,fy-60,260,'#BFD3E0',.06);return}
  const vx=x+w*.5,vy=y+h*.48;G.strokeStyle='rgba(180,190,200,.16)';G.lineWidth=1.5;for(const[a,b]of[[0,0],[w,0],[0,h],[w,h]]){G.beginPath();G.moveTo(x+a,y+b);G.lineTo(vx+(a-w/2)*.12,vy+(b-h/2)*.12);G.stroke()}
  glowPool(vx,vy,150,'#C8D6E0',.18);G.fillStyle='rgba(225,232,238,.5)';G.fillRect(vx-18,vy-h*.06,36,h*.12);
  txt('▒▒区',x+w*.22,y+h*.3,{f:SERIF,w:900,sz:Math.round(h*.085),c:'rgba(224,71,58,.55)',al:'center'})}
/* reflection of a draw callback in the steel doors: what stands in the cab appears again, further away (scaled toward the vanishing point) */
function inDoors(geo,fn,a=.22){if(a<=0)return;const{dl,dt,dw,db}=geo.door,vp=geo.R.vp;Alayer(Math.min(a,.999),()=>{G.save();G.beginPath();G.rect(dl,dt,dw,db-dt);G.clip();G.translate(vp[0],vp[1]);G.scale(.36,.36);G.translate(-vp[0],-vp[1]);fn();G.restore()})}
/* ---------- the clean cross-section (analysis mode) ---------- */
function cabSection(a=1,{cable=true,cut=false,glowFloor=0}={}){if(a<=0)return;const x0=X(-CAB_W/2),x1=X(CAB_W/2),y0=Y(CAB_H),y1=Y(0);G.save();G.globalAlpha=a;
  G.fillStyle='rgba(242,239,233,.025)';G.fillRect(x0,y0,x1-x0,y1-y0);G.strokeStyle='rgba(242,239,233,.85)';G.lineWidth=3;G.strokeRect(x0,y0,x1-x0,y1-y0);
  G.lineWidth=1.2;G.strokeStyle='rgba(242,239,233,.25)';G.strokeRect(x0+10,y0+10,x1-x0-20,y1-y0-20);
  if(cable){G.strokeStyle='rgba(242,239,233,.6)';G.lineWidth=2.5;if(cut){for(const s of[-1,1]){G.beginPath();G.moveTo(X(.08*s),y0);G.lineTo(X(.08*s),y0-L(.55));G.stroke()}G.strokeStyle=A_G;G.beginPath();G.moveTo(X(-.16),y0-L(.62));G.lineTo(X(.16),y0-L(.5));G.stroke()}
    else{const cg=G.createLinearGradient(0,y0,0,0);cg.addColorStop(0,'rgba(242,239,233,.6)');cg.addColorStop(1,'rgba(242,239,233,0)');G.strokeStyle=cg;for(const s of[-1,1]){G.beginPath();G.moveTo(X(.08*s),y0);G.lineTo(X(.08*s),0);G.stroke()}}}
  if(glowFloor>0)glowPool((x0+x1)/2,y1,L(1.4),A_N,.25*glowFloor);G.restore()}
/* ---------- props ---------- */
function scaleProp(x,y,val,a=1,{lcd=true}={}){const cx=X(x),cy=Y(y),w=L(.42),h=L(SCALE_H);G.save();G.globalAlpha=a;G.fillStyle='#15181B';rr(cx-w/2,cy-h,w,h,4);G.fill();G.strokeStyle='rgba(242,239,233,.8)';G.lineWidth=2;rr(cx-w/2,cy-h,w,h,4);G.stroke();
  if(lcd){const lw=L(.17),lh=h*.62;G.fillStyle='#0A1412';G.fillRect(cx-lw/2,cy-h*.82,lw,lh);txt(val.toFixed(1),cx,cy-h*.3,{f:MONO,w:700,sz:Math.max(9,Math.round(lh*.85)),c:val<.05?'#FF6A5C':'#9FF2C8',al:'center'})}G.restore()}
function leverProp(px,py,k,a=1,{jam=0,sc=1}={}){const ang=lerp(-.9,.9,k),len=78*sc;G.save();G.globalAlpha=a;G.fillStyle='#1A0E0C';rr(px-34*sc,py-50*sc,68*sc,100*sc,8);G.fill();G.strokeStyle='rgba(224,71,58,.9)';G.lineWidth=2;rr(px-34*sc,py-50*sc,68*sc,100*sc,8);G.stroke();
  G.strokeStyle='#E0473A';G.lineWidth=12*sc;G.lineCap='round';G.beginPath();G.moveTo(px,py);G.lineTo(px+Math.sin(ang)*len*.25,py-Math.cos(ang)*len);G.stroke();G.fillStyle='#FF6A5C';G.beginPath();G.arc(px+Math.sin(ang)*len*.25,py-Math.cos(ang)*len,14*sc,0,7);G.fill();
  G.fillStyle='#0D0D0F';G.beginPath();G.arc(px,py,10*sc,0,7);G.fill();
  if(jam>0){G.save();G.globalAlpha=a*jam;G.translate(px+14*sc,py-8*sc);G.rotate(-.5);G.fillStyle='#F2EFE9';rr(-16*sc,-11*sc,32*sc,22*sc,3);G.fill();txt('0416',0,6*sc,{f:MONO,w:700,sz:Math.round(13*sc),c:'#C0392B',al:'center'});G.restore()}
  txt('紧急制动',px,py+80*sc,{f:SANS,w:700,sz:Math.round(24*sc),c:'rgba(255,120,100,.9)',al:'center',ls:2});G.restore()}
function mugAt(x,y,rot=0,a=1,drops=0,t=0){const px=X(x),py=Y(y),s=clamp(CAM.S/330,.3,1.3)*1.45;glowPool(px,py,L(.35),'#F6E7C8',.12*a);G.save();G.globalAlpha=a;G.translate(px,py);G.rotate(rot);mug(0,0,s);G.restore();
  if(drops>0){const r=rng(41);for(let i=0;i<6;i++){const dx=(r()-.5)*.3,dy=.1+r()*.22,ph=r()*6;G.fillStyle=`rgba(150,110,80,${.75*drops*a})`;G.beginPath();G.arc(X(x+dx+.02*Math.sin(t*1.3+ph)),Y(y+dy+.02*Math.cos(t*1.1+ph)),Math.max(2,L(.012+r()*.012)),0,7);G.fill()}}}
/* ---------- the shaft map (screen space): a vertical level map with floors, the cab and overlays ---------- */
function shaftMap(cx,top,bot,a,st,{fall=null,brake=null,over=null,ghost=[],vlab=true,label=true,wide=170}={}){if(a<=0)return null;const py=h=>lerp(bot,top,h/SHAFT_H),w=wide;G.save();G.globalAlpha=a;
  G.fillStyle='rgba(242,239,233,.03)';G.fillRect(cx-w/2,top-30,w,bot-top+30);G.strokeStyle='rgba(242,239,233,.55)';G.lineWidth=2;G.beginPath();G.moveTo(cx-w/2,top-30);G.lineTo(cx-w/2,bot);G.lineTo(cx+w/2,bot);G.lineTo(cx+w/2,top-30);G.stroke();
  G.fillStyle='rgba(242,239,233,.18)';G.fillRect(cx-w/2-30,bot,w+60,6);
  for(let f=0;f<=15;f++){const y=py(f*FLOOR_H);G.fillStyle=`rgba(242,239,233,${f%5===0?.5:.22})`;G.fillRect(cx-w/2-(f%5===0?22:12),y-1,f%5===0?22:12,2);if(label&&f%5===0&&f>0)txt(`${f}F`,cx-w/2-30,y+9,{f:MONO,w:700,sz:24,c:'rgba(242,239,233,.55)',al:'right'})}
  G.restore();
  const seg=(h0,h1,col,lab,side=1,dash=false)=>{const y0=py(h0),y1=py(h1),x=cx+side*(w/2+30);G.save();G.globalAlpha=a;G.strokeStyle=col;G.lineWidth=8;if(dash)G.setLineDash([10,8]);G.beginPath();G.moveTo(x,y0);G.lineTo(x,y1);G.stroke();G.setLineDash([]);G.fillStyle=col;for(const yy of[y0,y1])G.fillRect(x-14,yy-2,28,4);G.restore();
    if(lab)txt(lab,x+side*24,(y0+y1)/2+12,{f:SANS,w:700,sz:32,c:col,al:side>0?'left':'right',a})};
  if(fall)seg(SHAFT_H,SHAFT_H-fall,A_G,fall>4?`下落 ${+fall.toFixed(1)} m`:'');if(brake)seg(SHAFT_H-(fall||0),SHAFT_H-(fall||0)-brake,CHALK,brake>4?`刹车 ${+brake.toFixed(1)} m`:'');
  if(over){G.save();G.globalAlpha=a;G.fillStyle='rgba(224,71,58,.25)';G.fillRect(cx-w/2,bot,w,py(0)-py(Math.min(over,5)));G.restore();txt('撞底',cx,bot+64,{f:SERIF,w:900,sz:40,c:A_G,al:'center',a})}
  for(const gh of ghost){const y=py(gh.h);G.save();G.globalAlpha=a*(gh.a??.5);G.strokeStyle=gh.c||A_W;G.setLineDash([6,6]);G.lineWidth=2;G.strokeRect(cx-26,y-44,52,44);G.restore();if(gh.lab)txt(gh.lab,cx+w/2+40,y-10,{f:SANS,w:700,sz:32,c:gh.c||A_W,a:a*(gh.a??.5)})}
  if(st){const y=py(st.h);G.save();G.globalAlpha=a;glowPool(cx,y-22,90,st.v>0.5?'#FFFFFF':'#9FD3F2',.25);G.fillStyle='#0C0E10';G.fillRect(cx-28,y-48,56,48);G.strokeStyle=A_W;G.lineWidth=3;G.strokeRect(cx-28,y-48,56,48);G.strokeStyle='rgba(242,239,233,.5)';G.lineWidth=2;
    if(!st.cut){G.beginPath();G.moveTo(cx,y-48);G.lineTo(cx,top-30);G.stroke()}G.restore();if(st.v>.5)for(let i=0;i<4;i++){G.save();G.globalAlpha=a*.35;G.strokeStyle=A_W;G.lineWidth=2;G.beginPath();G.moveTo(cx-20+i*13,y-54-i%2*10);G.lineTo(cx-20+i*13,y-54-i%2*10-Math.min(120,st.v*5));G.stroke();G.restore()}
    if(vlab)txt(`${st.v.toFixed(1)} m/s`,cx-w/2-40,y-10,{f:MONO,w:700,sz:34,c:A_W,al:'right',a})}
  return py}
/* ---------- the hero readout: the scale is the danger meter ---------- */
function heroScale(val,a,{x=96,y=H-150,pulse=0,lab='秤 · 读数',big=96}={}){if(a<=0)return;const z=val<.05,col=z?'#FF6A5C':val>61?CHALK:val<59?A_N:A_W;G.save();G.globalAlpha=a*.9;G.fillStyle='rgba(4,6,8,.78)';rr(x-26,y-big-34,big*4.1,big+92,14);G.fill();G.fillStyle=col;G.fillRect(x-26,y-big-34,6,big+92);G.restore();
  txt(lab,x,y-big-2,{f:SANS,w:700,sz:26,c:'rgba(242,239,233,.65)',ls:3,a});G.save();G.font=`700 ${big}px ${MONO}`;const vw=G.measureText(val.toFixed(1)).width;G.restore();const sc=1+.12*pulse;G.save();G.translate(x,y);G.scale(sc,sc);txt(val.toFixed(1),0,0,{f:MONO,w:700,sz:big,c:col,a});G.restore();txt('kg',x+vw*sc+14,y,{f:MONO,w:700,sz:big*.42,c:'rgba(242,239,233,.7)',a})}
