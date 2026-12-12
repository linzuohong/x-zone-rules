/* EP02 · 冰面区: ice rink world, sleds, bags. */
let DOOROPEN=0;
/* ===================== EP02 · 冰面区 · sample cut ===================== */
const RINK=20;
let _wmI=null;function wmIce(){if(_wmI)return _wmI;const c=document.createElement('canvas');c.width=3000;c.height=1700;const sv=G;G=c.getContext('2d');const r=rng(77);
  const it=[['p = mv',1],['m₁v₁ = m₂v₂',1],['FΔt = Δp',1],['Σp = 常量',1],['动量守恒',0],['Δp = 0',1],['v = (m₁v₁+m₂v₂)/(m₁+m₂)',1],['冰面区',0]];
  for(let i=0;i<22;i++){const[s,m]=it[i%it.length];G.save();G.translate((i%6)*500+r()*260,Math.floor(i/6)*430+120+r()*200);G.rotate((r()-.5)*.12);txt(s,0,0,{f:m?MATH:SERIF,w:m?'italic 400':'700',sz:54+r()*90,c:'#FFFFFF'});G.restore()}G=sv;_wmI=c;return c}
function bgIce(a=.018){G.save();G.globalAlpha=a;G.drawImage(wmIce(),-400-CAM.ox*.04,-260+CAM.oy*.02);G.restore()}

// the ice rink, side view: docks at x<0 and x>RINK, mirror-like ice between
function iceWorld(t,{refl=null,exitA=1,sign=true}={}){G.fillStyle='#05070A';G.fillRect(0,0,W,H);
  G.save();for(let i=-6;i<12;i++){const wx=i*5,px=W/2+(X(wx)-W/2)*.55,w=L(.5)*.55;G.fillStyle='rgba(180,215,240,.022)';G.fillRect(px-w/2,0,w,H)}G.restore();bgIce();
  for(const lx of[-3,3,9,15,21]){const sx=X(lx),sy=Y(5.6);if(sx<-500||sx>W+500)continue;const lf=LAMPF(lx,t);G.save();G.strokeStyle='rgba(200,225,245,.22)';G.lineWidth=1.2;G.beginPath();G.moveTo(sx,0);G.lineTo(sx,sy);G.stroke();cone(sx,sy,L(1.2),L(7.5),Math.max(10,Y(0)-sy),.07*lf);if(lf>.3)motes(sx,sy,L(6),Math.max(10,Y(0)-sy),50,lx+11,t,.4);lamp(sx,sy,L(1.4),lf);glowPool(sx,Y(.1),L(3.6),'#CFE6F7',.07*lf);G.restore()}
  const top=Y(0),x0=X(0),x1=X(RINK);
  // ice
  {const g=G.createLinearGradient(0,top,0,H);g.addColorStop(0,'#0E1822');g.addColorStop(.35,'#081018');g.addColorStop(1,'#05080C');G.fillStyle=g;G.fillRect(x0,top,x1-x0,H-top+10)}
  if(refl){G.save();G.beginPath();G.rect(x0,top+1,x1-x0,L(2.4));G.clip();G.translate(0,2*top);G.scale(1,-1);G.globalAlpha=.13;refl();G.restore();const g=G.createLinearGradient(0,top,0,top+L(1.7));g.addColorStop(0,'rgba(8,14,20,0)');g.addColorStop(1,'rgba(8,14,20,1)');G.fillStyle=g;G.fillRect(x0,top+1,x1-x0,L(2.4))}
  G.save();G.globalAlpha=.07;G.strokeStyle='#DDF0FF';G.lineWidth=1;for(let i=0;i<9;i++){const sx=x0+(i*.37%1)*(x1-x0),sy=top+L(.3+i*.17);G.beginPath();G.moveTo(sx,sy);G.lineTo(sx+L(1.6),sy+L(.05));G.stroke()}G.restore();
  {const m=rng(3);for(let i=0;i<5;i++){const cx=x0+(m()*1.2-.1)*(x1-x0)+Math.sin(t*.2+i)*L(.6);glowPool(cx,top-L(.05),L(2.2),'#CFE6F7',.05)}}
  G.fillStyle='rgba(220,240,255,.9)';G.fillRect(x0,top-1,x1-x0,1.6);
  for(let k=0;k<=RINK;k++){const px=X(k);if(px<-20||px>W+20)continue;const big=k%2===0;G.fillStyle=`rgba(200,230,250,${big?.6:.32})`;G.fillRect(px-1,top+3,2,big?L(.14):L(.08));if(big)ptxt(`${k}`,px,top+L(.14)+clamp(L(.17),15,30)+4,{f:MONO,w:700,sz:Math.round(clamp(L(.17),15,30)),c:'rgba(200,230,250,.6)',al:'center'})}
  // docks
  for(const[a,b]of[[-30,0],[RINK,40]]){const xa=Math.max(-20,X(a)),xb=Math.min(W+20,X(b));if(xb<-20||xa>W+20)continue;G.fillStyle='#0D0D0F';G.fillRect(xa,top,xb-xa,H-top+20);G.fillStyle='rgba(242,239,233,.85)';G.fillRect(xa,top-1,xb-xa,1.6);const g=G.createLinearGradient(0,top,0,top+L(1));g.addColorStop(0,'rgba(242,239,233,.06)');g.addColorStop(1,'rgba(242,239,233,0)');G.fillStyle=g;G.fillRect(xa,top+1,xb-xa,L(1))}
  {const xa=X(-4.2),xb=X(0);if(xb>-10&&xa<W){G.fillStyle='rgba(159,211,242,.10)';G.fillRect(xa,top,xb-xa,L(.08));G.fillStyle='rgba(159,211,242,.55)';G.fillRect(xa,top-1,xb-xa,1.6);ptxt('起步滑轨',(xa+xb)/2,top+L(.08)+28,{sz:Math.round(clamp(L(.15),14,26)),c:'rgba(159,211,242,.6)',al:'center',ls:3})}}
  door(RINK+1.6,'出口','#3FD08A',exitA,DOOROPEN);
  {const cx=X(RINK),y0=Y(.45),y1=Y(0),w=L(.12);if(cx>-60&&cx<W+60){G.save();G.fillStyle='#1E242B';G.fillRect(cx-w,y0,w,y1-y0);G.beginPath();G.rect(cx-w,y0,w,y1-y0);G.clip();G.fillStyle='rgba(242,196,107,.85)';for(let i=-4;i<8;i++){G.beginPath();G.moveTo(cx-w,y0+i*L(.12));G.lineTo(cx,y0+i*L(.12)-L(.08));G.lineTo(cx,y0+i*L(.12)-L(.02));G.lineTo(cx-w,y0+i*L(.12)+L(.06));G.fill()}G.restore();G.fillStyle='rgba(242,239,233,.8)';G.fillRect(cx-w,y0,w,2)}}
  // zone sign at the west dock
  {const sx=X(-3.4),sy=Y(3.7),sw=L(1.3),sh=L(.36);const sa=sign?clamp((sy-150)/60,0,1):0;if(sx>-200&&sx<W+200&&sa>0){G.save();G.globalAlpha*=sa;glowPool(sx,sy,L(1.8),ICE,.22);G.fillStyle=ICE;rr(sx-sw/2,sy-sh/2,sw,sh,5);G.fill();txt('冰面区',sx,sy+L(.13),{w:900,sz:Math.round(L(.28)),c:'#06121C',al:'center',ls:Math.round(L(.05))});G.restore()}}
  snow(t,.8)}
// a spring-bumper sled around a standing figure (drawn in two halves)
function sledBack(x,a=1){const cx=X(x),ry=L(.085),rx=L(.46),cy=Y(.5);G.save();G.globalAlpha=a;G.strokeStyle='rgba(205,232,250,.85)';G.lineWidth=Math.max(1.4,L(.022));G.beginPath();G.ellipse(cx,cy,rx,ry,0,Math.PI,2*Math.PI);G.stroke();G.restore()}
function sledFront(x,a=1,sqL=0,sqR=0){const cx=X(x),ry=L(.085),rx=L(.46),cy=Y(.5),by=Y(.04);G.save();G.globalAlpha=a;G.fillStyle='#0E151D';G.beginPath();G.ellipse(cx,cy,rx,ry,0,0,Math.PI);G.lineTo(cx-rx*.86,by);G.lineTo(cx+rx*.86,by);G.closePath();G.fill();
  G.strokeStyle='rgba(205,232,250,.85)';G.lineWidth=Math.max(1.4,L(.022));G.beginPath();G.ellipse(cx,cy,rx,ry,0,0,Math.PI);G.stroke();G.beginPath();G.moveTo(cx-rx,cy);G.lineTo(cx-rx*.86,by);G.lineTo(cx+rx*.86,by);G.lineTo(cx+rx,cy);G.stroke();
  // runners
  G.beginPath();G.moveTo(cx-rx*.95,Y(.0)-1);G.lineTo(cx+rx*.95,Y(.0)-1);G.stroke();
  // springs: left and right
  for(const[s,sq]of[[-1,sqL],[1,sqR]]){const ex=cx+s*rx*.93,len=L(.16)*(1-.7*sq),yy=Y(.27);G.strokeStyle=C.gold;G.lineWidth=Math.max(1.2,L(.016));G.beginPath();G.moveTo(ex,yy);for(let i=1;i<=6;i++){G.lineTo(ex+s*len*i/6,yy+(i%2?-1:1)*L(.035))}G.stroke();G.fillStyle=C.gold;G.fillRect(ex+s*len-(s<0?L(.03):0),yy-L(.06),L(.03),L(.12))}
  G.restore()}
function bag(x,y,rot=0,a=1,label=true,o={}){const kk=o.k||1,cx=X(x),cy=Y(y),w=L(.42*kk),h=L(.3*kk);G.save();G.globalAlpha=a;G.translate(cx,cy);G.rotate(rot);if(o.sx)G.scale(o.sx,o.sy||1);G.fillStyle='#1A1410';G.strokeStyle='#E8D2A8';G.lineWidth=Math.max(1.4,L(.02));rr(-w/2,-h/2,w,h,L(.05));G.fill();G.stroke();G.beginPath();G.arc(0,-h/2,w*.28,Math.PI,0);G.stroke();
  if(label&&CAM.S>150){G.fillStyle='#E8D2A8';G.fillRect(-w*.18,-h*.1,w*.36,h*.34);txt(o.txt||'10kg',0,h*.17,{f:MONO,w:700,sz:Math.round(L(.07*kk)),c:'#1A1410',al:'center'})}G.restore()}







// 小白's own reasoning: gold chalk





