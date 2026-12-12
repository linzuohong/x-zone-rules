/* EP04 · 2D sets (interiors + close inserts). Characters inside use the rig's 2D camera: camC(cx,cy,S) in metres. */
function hash(i){return((Math.sin(i*127.1)*43758.5453)%1+1)%1}
function roomShell(col1='#0C0E12',col2='#14171C'){const g=G.createLinearGradient(0,0,0,H);g.addColorStop(0,col1);g.addColorStop(1,col2);G.fillStyle=g;G.fillRect(0,0,W,H)}
function floorLine(y,a=.25){G.fillStyle=`rgba(242,239,233,${a})`;G.fillRect(0,y,W,2);const g=G.createLinearGradient(0,y,0,H);g.addColorStop(0,'rgba(0,0,0,.0)');g.addColorStop(1,'rgba(0,0,0,.5)');G.fillStyle=g;G.fillRect(0,y,W,H-y)}
/* ---------- lobby: elevator 3 + its log panel; glass door to the snow on the left ---------- */
function lobby(t,{doorA=1,panelGlow=1}={}){roomShell('#0B0D10','#15181D');const fy=Y(0);
  /* glass door to the courtyard (left): snow light */
  const dx0=X(-3.6),dx1=X(-1.9),dy0=Y(2.5);G.fillStyle='rgba(120,140,160,.35)';G.fillRect(dx0,dy0,dx1-dx0,fy-dy0);glowPool((dx0+dx1)/2,(dy0+fy)/2,(dx1-dx0)*1.6,'#C8D6E4',.3*doorA);
  const r=rng(8);for(let i=0;i<30;i++){const x=dx0+r()*(dx1-dx0),y=dy0+((r()*(fy-dy0)+t*40*(.5+r()))%(fy-dy0));G.fillStyle='rgba(235,242,250,.6)';G.fillRect(x,y,2,2)}
  G.strokeStyle='rgba(242,239,233,.35)';G.lineWidth=3;G.strokeRect(dx0,dy0,dx1-dx0,fy-dy0);G.beginPath();G.moveTo((dx0+dx1)/2,dy0);G.lineTo((dx0+dx1)/2,fy);G.stroke();
  /* elevator doors */
  const ex0=X(.3),ex1=X(2.3),ey0=Y(2.45);const sg=G.createLinearGradient(ex0,0,ex1,0);sg.addColorStop(0,'#3A3F46');sg.addColorStop(.5,'#5D636B');sg.addColorStop(1,'#33373D');G.fillStyle=sg;G.fillRect(ex0,ey0,ex1-ex0,fy-ey0);
  G.fillStyle='#0A0B0D';G.fillRect((ex0+ex1)/2-1,ey0,3,fy-ey0);G.strokeStyle='rgba(242,239,233,.28)';G.lineWidth=4;G.strokeRect(ex0-8,ey0-8,ex1-ex0+16,fy-ey0+8);
  txt('3',(ex0+ex1)/2,ey0-34,{f:MONO,w:700,sz:Math.round(L(.32)),c:'rgba(242,196,107,.9)',al:'center'});
  /* log panel */
  const px=X(2.75),py=Y(1.75),pw=L(.62),ph=L(.46);G.fillStyle='#07090B';rr(px,py,pw,ph,6);G.fill();G.strokeStyle='rgba(159,211,242,.55)';G.lineWidth=2;rr(px,py,pw,ph,6);G.stroke();glowPool(px+pw/2,py+ph/2,pw*1.2,'#9FD3F2',.18*panelGlow);
  for(let i=0;i<4;i++){G.fillStyle='rgba(159,211,242,.55)';G.fillRect(px+pw*.1,py+ph*(.2+i*.18),pw*(.5+.3*hash(i)),Math.max(2,ph*.05))}
  floorLine(fy,.18);G.save();G.globalAlpha=.08;G.fillStyle='#fff';for(let i=-6;i<8;i++)G.fillRect(X(i*.9),fy,1,H-fy);G.restore()}
/* full-screen elevator log (the panel close-up). rows: [t0, text, {hot,col}] */
function logScreen(t,rows,{cam=0,camLoad='0.0',zoomRow=-1,zk=0}={}){G.fillStyle='#030507';G.fillRect(0,0,W,H);const x0=170,y0=150;
  G.fillStyle='rgba(159,211,242,.05)';for(let y=0;y<H;y+=6)G.fillRect(0,y,W,2);
  txt('3 号梯 · 运行日志',x0,y0,{f:SANS,w:900,sz:44,c:ICE,ls:4});G.fillStyle='rgba(159,211,242,.4)';G.fillRect(x0,y0+24,W-340,2);
  txt('时间            行程          载重',x0,y0+92,{f:MONO,w:700,sz:30,c:'rgba(159,211,242,.5)'});
  rows.forEach(([t0,s,o={}],i)=>{if(t<t0)return;const n=Math.floor((t-t0)*40),y=y0+170+i*86,hot=o.hot&&t>=(o.hotT??t0);
    if(hot){G.fillStyle=rgba(o.col||C.red,.16);G.fillRect(x0-24,y-54,W-340+48,78);G.fillStyle=o.col||C.red;G.fillRect(x0-24,y-54,8,78)}
    typed(s,x0,y,n,{f:MONO,w:700,sz:46,c:hot?(o.col||'#FF8C80'):'#D8E8F2'})});
  if(cam>0){const cx=1120,cy=540,cw=400,ch=290;G.save();G.globalAlpha=cam;G.fillStyle='#0D1012';G.fillRect(cx,cy,cw,ch);
    const r=rng(Math.floor(t*12));for(let i=0;i<600;i++){G.fillStyle=`rgba(200,210,214,${r()*.18})`;G.fillRect(cx+r()*cw,cy+r()*ch,2,2)}
    G.strokeStyle='rgba(200,210,214,.25)';G.lineWidth=2;G.beginPath();G.moveTo(cx+40,cy+ch);G.lineTo(cx+110,cy+60);G.lineTo(cx+cw-110,cy+60);G.lineTo(cx+cw-40,cy+ch);G.stroke();
    /* a grainy figure */G.fillStyle='rgba(215,222,226,.45)';G.beginPath();G.arc(cx+cw*.55,cy+ch*.42,15,0,7);G.fill();G.fillRect(cx+cw*.55-9,cy+ch*.42+14,18,70);G.fillRect(cx+cw*.55-14,cy+ch*.42+84,9,60);G.fillRect(cx+cw*.55+5,cy+ch*.42+84,9,60);
    G.restore();txt('轿厢摄像头 · 02:41:03',cx,cy-16,{f:MONO,w:700,sz:24,c:'rgba(159,211,242,.75)',a:cam});txt('载重 '+camLoad+' kg',cx+cw-10,cy+ch-14,{f:MONO,w:700,sz:34,c:'#FF8C80',al:'right',a:cam})}}
/* ---------- security booth: a wall of monitors ---------- */
let _PLATE=null;function plate(key,fn){if(_PLATE&&_PLATE.key===key)return _PLATE.c;const c=document.createElement('canvas');c.width=W;c.height=H;const sv=G,svc={...CAM},sv3={...C3};G=c.getContext('2d');try{fn()}finally{G=sv;CAM=svc;C3=sv3}_PLATE={key,c};return c}
function cctvPlate(){return plate('cctvwide',()=>{cam3(CCTV_CAM);courtyard(0,{linA:1})})}
function booth(t,{glow=1}={}){roomShell('#07080A','#0E1013');const mons=[[260,150,700,400,1],[1000,150,420,260,0],[1000,440,420,240,0],[1460,150,300,260,0],[1460,440,300,240,0]];
  for(const[x,y,w,h,main]of mons){G.fillStyle='#020304';G.fillRect(x-10,y-10,w+20,h+20);G.save();G.globalAlpha=main?.9:.35;G.drawImage(cctvPlate(),x,y,w,h);G.restore();G.fillStyle='rgba(159,211,242,.05)';for(let yy=y;yy<y+h;yy+=4)G.fillRect(x,yy,w,1);glowPool(x+w/2,y+h/2,w*.8,'#9FD3F2',.08*glow)}
  txt('中庭-01  02:40:5'+Math.min(4,Math.floor(3+t*.5)),280,190,{f:MONO,w:700,sz:22,c:'rgba(230,240,236,.8)'});
  G.fillStyle='#16191E';G.fillRect(0,640,W,H-640);G.fillStyle='rgba(242,239,233,.18)';G.fillRect(0,640,W,2);
  /* jog wheel */const jx=1180,jy=760;G.strokeStyle='rgba(242,239,233,.5)';G.lineWidth=4;G.beginPath();G.arc(jx,jy,54,0,7);G.stroke();G.beginPath();G.moveTo(jx,jy);G.lineTo(jx+Math.cos(t*2)*44,jy+Math.sin(t*2)*44);G.stroke()}
/* ---------- archive (7F): drawers + window ---------- */
function archive(t,{open16=1,open17=0,clockA=1,winA=1}={}){roomShell('#0A0B0E','#121418');const x0=150,y0=170,cw=190,ch=130;
  for(let c=0;c<6;c++)for(let r=0;r<5;r++){const x=x0+c*cw,y=y0+r*ch,id=410+c+r*6;const isA=id===416,isB=id===417;G.fillStyle='#1A1D22';G.fillRect(x,y,cw-12,ch-12);G.strokeStyle='rgba(242,239,233,.2)';G.lineWidth=2;G.strokeRect(x,y,cw-12,ch-12);
    G.fillStyle='#E9E4D8';G.fillRect(x+cw/2-46,y+22,80,34);txt('0'+id,x+cw/2-6,y+48,{f:MONO,w:700,sz:24,c:'#111',al:'center'});
    if(isA&&open16>0){G.fillStyle='#050506';G.fillRect(x+6,y+ch-40,cw-24,26);G.strokeStyle='rgba(224,71,58,.9)';G.lineWidth=3;G.strokeRect(x-4,y-4,cw-4,ch-4);
      G.strokeStyle='rgba(242,239,233,.7)';G.lineWidth=4;G.beginPath();G.moveTo(x+cw/2-6,y+70);G.lineTo(x+cw/2-6,y+92);G.stroke();txt('锁 ✕',x+cw/2+30,y+96,{f:SANS,w:900,sz:26,c:C.red,a:open16})}
    if(isB&&open17>0){G.save();G.globalAlpha=open17;G.strokeStyle=CHALK;G.lineWidth=3;G.strokeRect(x-4,y-4,cw-4,ch-4);G.restore()}else{G.fillStyle='#8E8676';G.fillRect(x+cw/2-16,y+78,20,14)}}
  /* window */const wx=1400,wy=180,ww=380,wh=520;G.fillStyle='#0D131B';G.fillRect(wx,wy,ww,wh);glowPool(wx+ww/2,wy+wh*.7,ww,'#5C6E86',.25*winA);
  const r=rng(2);for(let i=0;i<40;i++){const x=wx+r()*ww,y=wy+((r()*wh+t*30*(.5+r()))%wh);G.fillStyle='rgba(235,242,250,.55)';G.fillRect(x,y,2,2)}
  G.strokeStyle='rgba(242,239,233,.4)';G.lineWidth=5;G.strokeRect(wx,wy,ww,wh);G.beginPath();G.moveTo(wx+ww/2,wy);G.lineTo(wx+ww/2,wy+wh);G.stroke();G.fillStyle='rgba(226,236,246,.6)';G.fillRect(wx-10,wy+wh,ww+20,10);
  /* clock */if(clockA>0){const cx=1590,cy=860;G.save();G.globalAlpha=clockA;G.fillStyle='#0A0B0D';G.beginPath();G.arc(cx,cy,74,0,7);G.fill();G.strokeStyle='rgba(242,239,233,.6)';G.lineWidth=4;G.stroke();
    const mm=52/60*Math.PI*2-Math.PI/2,hh=(2+52/60)/12*Math.PI*2-Math.PI/2;G.lineWidth=5;G.beginPath();G.moveTo(cx,cy);G.lineTo(cx+Math.cos(mm)*56,cy+Math.sin(mm)*56);G.stroke();G.lineWidth=7;G.beginPath();G.moveTo(cx,cy);G.lineTo(cx+Math.cos(hh)*36,cy+Math.sin(hh)*36);G.stroke();G.restore();txt('02:52',cx,cy+118,{f:MONO,w:700,sz:34,c:'rgba(242,239,233,.75)',al:'center',a:clockA})}
  G.fillStyle='#15171B';G.fillRect(0,830,1380,H-830)}
function fileInsert(t,u,{stamp=0}={}){roomShell('#0A0B0E','#121418');G.save();G.translate(W/2,H/2+20);G.rotate(-.03);const w=1100,h=720;G.fillStyle='#D9CFB6';G.fillRect(-w/2,-h/2,w,h);G.fillStyle='#C9BE9F';G.fillRect(-w/2,-h/2,w,90);
  txt('员工档案',-w/2+60,-h/2+62,{f:SERIF,w:900,sz:46,c:'#2A2418'});txt('No. 0417',w/2-60,-h/2+62,{f:MONO,w:700,sz:40,c:'#2A2418',al:'right'});
  const rows=[['姓名','小白'],['岗位','夜班 · 试用期'],['第 3 夜','转岗失败'],['第 4 夜','重新安排']];rows.forEach(([a,b],i)=>{txt(a,-w/2+70,-h/2+190+i*86,{f:SANS,w:700,sz:36,c:'#5A503C'});txt(b,-w/2+300,-h/2+190+i*86,{f:SERIF,w:900,sz:44,c:'#1A160F'})});
  if(stamp>0){const k=backOut(clamp(stamp,0,1)),sc=lerp(2.2,1,k);G.save();G.translate(160,150);G.rotate(-.12);G.scale(sc,sc);G.globalAlpha=clamp(stamp*3,0,1)*.92;G.strokeStyle='#B3261E';G.lineWidth=8;rr(-330,-110,660,220,16);G.stroke();
    txt('转岗 · 今晚 03:00',0,-22,{f:SERIF,w:900,sz:64,c:'#B3261E',al:'center'});txt('地点：抛物区 · 墙根',0,62,{f:SERIF,w:900,sz:52,c:'#B3261E',al:'center'});G.restore()}G.restore()}
/* stairwell run: 2D, floor numbers flick past */
function stairs(t,u,{from=1,to=7,dur=2.4}={}){roomShell('#08090B','#101216');const fl=Math.min(to,Math.floor(lerp(from,to+.99,u/dur)));const ph=(u*5)%1;
  G.strokeStyle='rgba(242,239,233,.25)';G.lineWidth=4;for(let i=-1;i<6;i++){const yy=((i+ph)*230)%1380-150;G.beginPath();G.moveTo(200,yy+400);G.lineTo(1720,yy);G.stroke()}
  txt(fl+'F',W-220,620,{f:MONO,w:700,sz:180,c:'rgba(242,239,233,.85)',al:'right'});G.fillStyle=C.red;G.fillRect(W-420,650,200,8)}
/* System panel close-up (the courtyard door): rows [{t0,s,keep,col}] typed */
function panel2D(t,rows,{title='抛物区员工守则',flash=0,glitch=0,scroll=0}={}){G.fillStyle='#050405';G.fillRect(0,0,W,H);glowPool(W/2,H/2,W*.6,'#E0473A',.12);
  const x=240,y=150,w=W-480,h=H-300;G.fillStyle='rgba(16,6,6,.95)';rr(x,y,w,h,12);G.fill();G.strokeStyle='rgba(224,71,58,.7)';G.lineWidth=3;rr(x,y,w,h,12);G.stroke();
  G.fillStyle='#C3352A';G.fillRect(x,y,w,90);txt('SYSTEM · '+title,x+40,y+60,{f:SANS,w:900,sz:40,c:'#FFF4EE',ls:4});txt('员工 0417',x+w-40,y+60,{f:MONO,w:700,sz:30,c:'#FFE3DB',al:'right'});
  let yc=y+110;rows.forEach((r,i)=>{yc+=(r.sz||58)*1.75;if(t<r.t0)return;const yy=yc-scroll,n=(t-r.t0)*(r.rate||18);const gl=r.glitch?r.glitch(t):0;
    G.save();if(gl>0){G.translate((hash(Math.floor(t*30))-.5)*20*gl,0)}typed(r.s,x+70,yy,n,{f:SERIF,w:900,sz:r.sz||58,c:r.col||'#F6F3EC'});G.restore();
    if(r.hl&&t>=r.hl){const k=clamp((t-r.hl)/.3,0,1);G.fillStyle=rgba(r.hlCol||C.green,.18*k);G.fillRect(x+40,yy-62,w-80,84)}});
  if(flash>0){G.fillStyle=`rgba(255,240,236,${flash*.5})`;G.fillRect(0,0,W,H)}}
