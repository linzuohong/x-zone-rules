/* EP04 · UI: title, case board + suspect cards, 推理时间, the flash, codex, badge. */
function snow2D(t,a=1,n=90,seed=4){const r=rng(seed);G.save();for(let i=0;i<n;i++){const sx=r()*W,sp=30+r()*60,y=((r()*H+t*sp)%(H+40))-20,x=(sx+Math.sin(t*.6+i)*18+W)%W,s=1+r()*2.4;G.fillStyle=`rgba(225,236,248,${(.15+.35*r())*a})`;G.beginPath();G.arc(x,y,s,0,7);G.fill()}G.restore()}
function seriesBadge(a=1,ep='EP04'){if(a<=0)return;txt('《X区员工守则》',56,70,{f:SERIF,w:900,sz:26,c:'rgba(242,239,233,.7)',a});txt(ep+' · 抛物区',58,104,{f:SANS,w:700,sz:20,c:'rgba(224,71,58,.85)',ls:3,a})}
/* title: 「雪夜坠物」 — the 坠 drops a line and lands with a puff; a dotted parabola sweeps behind */
function titleCard(t,u){G.fillStyle='#030406';G.fillRect(0,0,W,H);glowPool(W/2,H*.55,900,'#3A4A60',.22);snow2D(t,.9,120);
  const pk=clamp((u-.1)/1.2,0,1);G.save();G.strokeStyle='rgba(242,196,107,.45)';G.lineWidth=3;G.setLineDash([4,14]);G.beginPath();for(let i=0;i<=80*pk;i++){const s=i/80,x=lerp(260,1660,s),y=250+560*s*s;i?G.lineTo(x,y):G.moveTo(x,y)}G.stroke();G.restore();
  const k=eout(clamp(u/.35,0,1));txt('小白上班记 · 第 4 夜',W/2,330,{f:SANS,w:700,sz:34,c:'rgba(224,71,58,.95)',al:'center',ls:10,a:k});
  const chars=['雪','夜','坠','物'],cw=190,x0=W/2-cw*1.5;chars.forEach((ch,i)=>{let dy=0,a=clamp((u-.15-i*.08)/.25,0,1);if(i===2){const f=clamp((u-.75)/.32,0,1);dy=-60+f*f*60;if(u>1.07)dy=Math.sin(clamp((u-1.07)/.25,0,1)*Math.PI)*-6}
    txt(ch,x0+i*cw,560+dy,{f:SERIF,w:900,sz:176,c:'#F4F1EA',al:'center',a})});
  if(u>1.07&&u<1.6){const q=(u-1.07)/.5;glowPool(x0+2*cw,575,140,'#E6EEF6',.4*(1-q))}
  const zk=backOut(clamp((u-1.05)/.3,0,1));G.save();G.translate(W/2,680);G.scale(lerp(1.6,1,zk),lerp(1.6,1,zk));G.globalAlpha=clamp((u-1.05)*4,0,1);G.strokeStyle=C.red;G.lineWidth=4;rr(-200,-44,400,70,8);G.stroke();txt('新区域 · 抛物区',0,8,{f:SERIF,w:900,sz:42,c:'#FF7A6C',al:'center',ls:6});G.restore();
  txt('线索都在画面里。用物理，找出凶手。',W/2,800,{f:SERIF,w:700,sz:40,c:'rgba(242,239,233,.85)',al:'center',a:clamp((u-1.35)/.3,0,1)});
  txt('《X区员工守则》EP04',W/2,1010,{f:SANS,w:700,sz:22,c:'rgba(242,239,233,.45)',al:'center',ls:4,a:k})}
/* flash-forward frames inside the title tail */
function flashFwd(kind,t){G.fillStyle='#000';G.fillRect(0,0,W,H);if(kind==='ice'){cam3({x:3,y:1.2,z:5,yaw:-.3,pitch:.55,f:900});courtyard(t,{iceFall:2.6,linA:0});G.fillStyle='rgba(224,71,58,.18)';G.fillRect(0,0,W,H)}
  else{camC(0,1.45,560);wangDraw2D(0,P_STILL,t,{unmask:.55});G.fillStyle='rgba(159,211,242,.12)';G.fillRect(0,0,W,H)}}
function wangDraw2D(x,pose,t,o={}){CAM.ox+=x*CAM.S;const sv=at3;at3=()=>true;const P=wangDraw(0,0,pose,t,o);at3=sv;return P}
/* ---------- case board: facade column + suspect cards ---------- */
const SUS=[{k:'A',name:'林',id:'0416',where:'14 楼（▒▒）· 窗开着',row:14,col:'#E0473A'},{k:'B',name:'阿飞',id:'冰面区借调',where:'自称：4 楼茶水间泡面',row:4,col:'#E8B85A'},{k:'C',name:'王师傅',id:'抛物区管理员',where:'自称：B1 锅炉房',row:0,col:'#9FD3F2'}];
function portrait(k,cx,cy,r,a=1){G.save();G.globalAlpha*=a;G.fillStyle='#070708';G.beginPath();G.arc(cx,cy,r,0,7);G.fill();G.strokeStyle='rgba(242,239,233,.9)';G.lineWidth=4;G.beginPath();G.arc(cx,cy,r,0,7);G.stroke();
  if(k==='A'){G.strokeStyle='rgba(242,239,233,.55)';G.lineWidth=3;for(let i=0;i<6;i++){G.beginPath();G.moveTo(cx-r*.7+i*r*.28,cy-r*.9);G.quadraticCurveTo(cx-r*1.2+i*r*.5,cy+r*.2,cx-r*1.0+i*r*.42,cy+r*1.5);G.stroke()}txt('?',cx,cy+r*.3,{f:SERIF,w:900,sz:r,c:'rgba(242,239,233,.5)',al:'center'})}
  else{G.fillStyle='#F2EFE9';for(const s of[-1,1]){G.beginPath();G.arc(cx+s*r*.34,cy-r*.08,r*.1,0,7);G.fill()}G.lineWidth=3;G.strokeStyle='#F2EFE9';G.beginPath();G.arc(cx,cy+r*.12,r*.4,.25*Math.PI,.75*Math.PI);G.stroke()}
  if(k==='B'){G.strokeStyle='#E8B85A';G.lineWidth=4;G.beginPath();G.moveTo(cx-r,cy-r*.15);G.lineTo(cx+r,cy-r*.15);G.stroke();G.fillStyle='rgba(232,184,90,.35)';for(const s of[-1,1]){G.beginPath();G.arc(cx+s*r*.36,cy-r*.12,r*.24,0,7);G.fill();G.stroke()}}
  if(k==='C'){G.fillStyle='#2A2F38';G.strokeStyle='#F2EFE9';G.lineWidth=3;G.beginPath();G.ellipse(cx,cy-r*.62,r*1.02,r*.42,0,Math.PI,2*Math.PI);G.closePath();G.fill();G.stroke();G.beginPath();G.moveTo(cx-r*.2,cy-r*.6);G.lineTo(cx+r*1.45,cy-r*.5);G.stroke()}
  G.restore()}
function suspectCard(s,x,y,a,{hot=0,dim=0,w=520,h=200,pick=false}={}){if(a<=0)return;const k=eout(clamp(a,0,1));G.save();G.globalAlpha=k*(1-.6*dim);G.fillStyle='rgba(8,10,13,.95)';rr(x,y,w,h,14);G.fill();G.strokeStyle=hot?CHALK:'rgba(242,239,233,.3)';G.lineWidth=hot?4:2;rr(x,y,w,h,14);G.stroke();G.fillStyle=s.col;G.fillRect(x,y,8,h);G.restore();
  const al=k*(1-.6*dim);portrait(s.k,x+100,y+h/2,58,al);txt(s.k,x+w-30,y+64,{f:MONO,w:700,sz:56,c:hot?CHALK:'rgba(242,239,233,.35)',al:'right',a:al});
  txt(s.name,x+190,y+80,{f:SERIF,w:900,sz:56,c:'#F6F3EC',a:al});txt(s.id,x+190,y+122,{f:SANS,w:700,sz:26,c:'rgba(242,239,233,.55)',a:al});txt(s.where,x+190,y+168,{f:SANS,w:700,sz:30,c:s.col,a:al})}
function facadeCol(x,y,w,h,a,{pins=[],beam=0,hl=[]}={}){if(a<=0)return;const rowH=h/16;G.save();G.globalAlpha*=a;G.fillStyle='#0E1014';G.fillRect(x,y,w,h);G.strokeStyle='rgba(242,239,233,.35)';G.lineWidth=2;G.strokeRect(x,y,w,h);
  for(let n=0;n<=15;n++){const yy=y+h-(n+1)*rowH;G.fillStyle='rgba(242,239,233,.08)';G.fillRect(x,yy,w,1);const lab=n===0?'B1':floorName(n),hot=hl.includes(n);G.fillStyle=hot?'rgba(224,71,58,.35)':'rgba(242,239,233,.06)';G.fillRect(x+w*.3,yy+rowH*.22,w*.4,rowH*.56);
    txt(lab,x-16,yy+rowH*.72,{f:MONO,w:700,sz:24,c:hot?C.red:'rgba(242,239,233,.5)',al:'right'})}G.restore();
  for(const p of pins){const yy=y+h-(p.row+1)*rowH+rowH/2,k=eout(clamp(p.k,0,1));if(k<=0)continue;dot(x+w/2,yy,10*k,p.col,a);G.save();G.globalAlpha=a*k;G.strokeStyle=p.col;G.lineWidth=2;G.beginPath();G.moveTo(x+w/2,yy);G.lineTo(x+w+60,yy);G.stroke();G.restore();txt(p.k2,x+w+70,yy+12,{f:MONO,w:700,sz:34,c:p.col,a:a*k})}}
function caseBoard(t,u,{beam=1}={}){Avoid(1,t);Abrk(1,{left:'案情板',right:'02:41 · 抛物区'});txt('嫌疑人',220,170,{f:SERIF,w:900,sz:60,c:'#F6F3EC',a:clamp(u/.3,0,1)});
  facadeCol(260,230,150,760,1,{pins:SUS.map((s,i)=>({row:s.row,col:s.col,k:(u-.4-i*.55)/.3,k2:s.k})),hl:[14]});
  SUS.forEach((s,i)=>suspectCard(s,1060,220+i*250,(u-.55-i*.55)/.3));
  Acap('老李：光柱指着 14 楼 → 是林',735,1010,clamp((u-2.6)/.4,0,1),{c:'rgba(242,239,233,.7)',sz:32})}
/* the flash: a gold crack across the frame, desaturation, chalk fragments */
function flashFX(u,a=1){if(a<=0)return;const k=clamp(u/.12,0,1);G.save();G.globalCompositeOperation='saturation';G.fillStyle=`rgba(128,128,128,${.9*a})`;G.fillRect(0,0,W,H);G.restore();
  G.save();G.globalAlpha=a*(1-clamp((u-.25)/.8,0,1)*.6);G.strokeStyle=CHALK;G.lineWidth=7;G.shadowColor=CHALK;G.shadowBlur=30;G.beginPath();const pts=[[-40,640],[420,520],[700,600],[980,380],[1260,470],[1580,260],[1980,330]];
  pts.forEach((p,i)=>{const kk=clamp(k*pts.length-i,0,1);if(i===0)G.moveTo(p[0],p[1]);else if(kk>0){const q=pts[i-1];G.lineTo(lerp(q[0],p[0],kk),lerp(q[1],p[1],kk))}});G.stroke();G.restore();
  if(u<.1){G.fillStyle=`rgba(255,246,220,${.6*(1-u/.1)})`;G.fillRect(0,0,W,H)}}
/* 推理时间 card */
function thinkCard(t,u,clues){Avoid(1,t);const k=eout(clamp(u/.3,0,1));txt('推 理 时 间',W/2-260,230,{f:SERIF,w:900,sz:110,c:CHALK,al:'center',ls:12,a:k});txt('线索已全部出现。凶手是谁？',W/2-260,320,{f:SERIF,w:700,sz:46,c:'#F6F3EC',al:'center',a:clamp((u-.3)/.3,0,1)});
  SUS.forEach((s,i)=>suspectCard(s,W/2-260-260,400+i*215,(u-.5-i*.15)/.3,{h:190}));Aclues(t,clues,clamp((u-.8)/.3,0,1),{mode:'list',x:W-560,y:250,notes:false});
  const bar=clamp((u-.4)/(5.6),0,1);G.fillStyle='rgba(242,239,233,.12)';G.fillRect(200,1030,W-400,8);G.fillStyle=CHALK;G.fillRect(200,1030,(W-400)*(1-bar),8);txt('评论区押一个：A / B / C',W-560+200,820,{f:SANS,w:700,sz:30,c:'rgba(242,239,233,.7)',al:'center',a:clamp((u-1)/.3,0,1)})}
/* save card */
function codex(u){Acodex(u,1,{title:'守则图鉴 · 抛物区',right:'EP04 · 平抛运动',entries:[
  {n:'① 分解',title:'横匀速 · 竖落体',f:'x = v₀t   y = ½gt²',lines:['两个方向互不干扰','掉：v₀ = 0 → 正下方']},
  {n:'② 落地时间',title:'只看高度',f:'t = √(2h/g)',lines:['同高同时放 → 同时落地','7F 20 m → 2.00 s','屋檐 45 m → 3.00 s']},
  {n:'③ 落地方向',title:'看回去，高一倍',f:'tanθ = 2h/x',lines:['反向延长线过 x/2','光柱 40 m → 真实 20 m']}],
  foot:'守则一「贴墙」✗：只防"扔"，不防"掉"。冬天远离屋檐。高空抛物是犯罪（刑法第二百九十一条之二）。'})}
