/* SERIES ENGINE · ana: the "analysis mode" design system (added in EP03).
   Two visual registers per episode:
     LIVE  = horror: CCTV look (Acctv post pass: barrel warp, cold tint, scanlines, timecode). Text-free where possible.
     ANA   = knowledge: clean black void, white line-art, ONE accent per idea, big Latin Modern formulas with slots
             that fill in while the viewer watches, viewfinder brackets, micro HUD captions, stopwatch, chips, graphs.
   Colour roles: A_G (red) gravity / danger · A_N (ice) support force / the scale · CHALK (gold) 小白's reasoning · white = neutral.
   Everything here draws in screen pixels unless a name says otherwise. All functions are prefixed A to stay out of the episode namespace. */
const A_G='#E0473A',A_N='#9FD3F2',A_W='#F6F3EC',A_DIM='rgba(242,239,233,.42)';
/* ---- backgrounds ---- */
let _Awm=null;function Awm(){if(_Awm)return _Awm;const c=document.createElement('canvas');c.width=2600;c.height=1500;const sv=G;G=c.getContext('2d');const r=rng(303);
  const it=['N = m(g + a)','s = ½ g t²','v² = 2 g h','F = ma','a = g','v = g t','Δp = FΔt','mg'];
  for(let i=0;i<20;i++){G.save();G.translate((i%5)*540+r()*240,Math.floor(i/5)*380+140+r()*160);G.rotate((r()-.5)*.1);txt(it[i%it.length],0,0,{f:MATH,w:'italic 400',sz:60+r()*80,c:'#FFFFFF'});G.restore()}G=sv;_Awm=c;return c}
function Avoid(k=1,t=0){if(k<=0)return;G.save();G.globalAlpha*=k;G.fillStyle='#050506';G.fillRect(0,0,W,H);G.globalAlpha*=.022;G.drawImage(Awm(),-300+Math.sin(t*.05)*20,-180);G.restore();
  const g=G.createRadialGradient(W*.5,H*.42,60,W*.5,H*.45,W*.62);g.addColorStop(0,`rgba(40,46,56,${.35*k})`);g.addColorStop(1,'rgba(0,0,0,0)');G.fillStyle=g;G.fillRect(0,0,W,H)}
/* ---- viewfinder brackets + micro HUD (decorative captions, the only text allowed below 30 px) ---- */
function Abrk(a,{left='定格 · 慢放分析',right='',sub='',m=46,col='rgba(242,239,233,.55)'}={}){if(a<=0)return;G.save();G.globalAlpha=a;G.strokeStyle=col;G.lineWidth=2;const l=34;
  for(const[x,y,sx,sy]of[[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]]){G.beginPath();G.moveTo(x,y+sy*l);G.lineTo(x,y);G.lineTo(x+sx*l,y);G.stroke()}G.restore();
  if(left){G.save();G.globalAlpha=a;G.fillStyle=A_G;G.beginPath();G.arc(m+40,m+30,6,0,7);G.fill();G.restore();txt(left,m+56,m+38,{f:SANS,w:700,sz:22,c:'rgba(242,239,233,.75)',ls:3,a})}
  if(right)txt(right,W-m-24,m+38,{f:MONO,w:400,sz:20,c:'rgba(242,239,233,.55)',al:'right',ls:2,a});if(sub)txt(sub,m+24,H-m-24,{f:SANS,w:700,sz:20,c:'rgba(242,239,233,.45)',ls:3,a})}
/* ---- headline with an accent underline under one substring ---- */
function Ahead(s,y,a,{sz=64,acc=null,col=A_W,accCol=A_G,k=1,x=W/2}={}){if(a<=0)return;glowPool(x,y-sz*.35,sz*7,'#000000',.55*a);const n=[...s].length,show=[...s].slice(0,Math.ceil(n*clamp(k,0,1))).join('');
  G.save();G.font=`900 ${sz}px ${SERIF}`;G.letterSpacing='4px';const wAll=G.measureText(s).width;G.restore();const x0=x-wAll/2;txt(show,x0,y,{f:SERIF,w:900,sz,c:col,ls:4,a});
  if(acc&&k>=1){const i=s.indexOf(acc);if(i>=0){G.save();G.font=`900 ${sz}px ${SERIF}`;G.letterSpacing='4px';const pre=G.measureText(s.slice(0,i)).width,aw=G.measureText(acc).width;G.restore();
    txt(acc,x0+pre,y,{f:SERIF,w:900,sz,c:accCol,ls:4,a});G.save();G.globalAlpha=a;G.fillStyle=accCol;G.fillRect(x0+pre+4,y+sz*.2,aw-8,5);G.restore()}}}
/* ---- slot formula: parts = ['N', ' = ', {s:'m',v:'60',k}, ...]; a part with v shows a dashed slot until k>0, then pops the value in ---- */
function Aform(parts,x,y,a,{sz=72,col=A_W,al='center',glow=true}={}){if(a<=0)return 0;G.save();G.font=`italic 400 ${sz}px ${MATH}`;
  const meas=p=>{if(typeof p==='string'){G.font=`italic 400 ${sz}px ${MATH}`;return G.measureText(p).width}const s=p.k>0?p.v:p.s;G.font=p.k>0?`400 ${sz}px ${MATH}`:`italic 400 ${sz}px ${MATH}`;return Math.max(G.measureText(s).width,sz*.62)+(p.k>0?6:sz*.32)};
  const ws=parts.map(meas),tw=ws.reduce((s,v)=>s+v,0);G.restore();let cx=al==='center'?x-tw/2:al==='right'?x-tw:x;
  if(glow)glowPool(x+(al==='center'?0:al==='right'?-tw/2:tw/2),y-sz*.3,Math.max(tw*.75,sz*3),'#000000',.6*a);
  parts.forEach((p,i)=>{const w=ws[i];if(typeof p==='string'){txt(p,cx,y,{f:MATH,w:'italic 400',sz,c:col,a})}else{const c=p.c||col;
    if(p.k>0){const sc=lerp(1.7,1,backOut(clamp(p.k,0,1)));G.save();G.translate(cx+w/2,y-sz*.32);G.scale(sc,sc);txt(p.v,0,sz*.32,{f:MATH,w:'400',sz,c,al:'center',a:a*clamp(p.k*3,0,1)});G.restore();
      if(p.k<.6)glowPool(cx+w/2,y-sz*.3,sz*1.3,c,.35*a*(1-p.k/.6))}
    else{G.save();G.globalAlpha=a*.85;G.strokeStyle=c;G.lineWidth=1.6;G.setLineDash([6,5]);rr(cx+3,y-sz*.86,w-6,sz*1.06,6);G.stroke();G.restore();txt(p.s,cx+w/2,y,{f:MATH,w:'italic 400',sz:sz*.8,c,al:'center',a:a*.55})}}
    cx+=w});return tw}
/* ---- small caption under a formula (secondary text, >= 30 px) ---- */
function Acap(s,x,y,a,{c='rgba(242,239,233,.8)',sz=30,al='center',w=700}={}){if(a<=0)return;txt(s,x,y,{f:SANS,w,sz,c,al,ls:2,a})}
/* ---- chips: [[label, state]] state 0 idle, 1 lit (gold), 2 wrong (red strike), 3 ok (green), 4 red (no strike) ---- */
function Achips(list,x,y,a,{sz=30,gap=18,al='center'}={}){if(a<=0)return;G.save();G.font=`700 ${sz}px ${SANS}`;const ws=list.map(([s])=>G.measureText(s).width+44);G.restore();const tw=ws.reduce((s,v)=>s+v,0)+gap*(list.length-1);let cx=al==='center'?x-tw/2:x;
  list.forEach(([s,st],i)=>{const w=ws[i],h=sz+26,col=st===1?CHALK:st===2||st===4?A_G:st===3?C.green:'rgba(242,239,233,.55)';G.save();G.globalAlpha=a;G.fillStyle=st===1?'rgba(242,196,107,.14)':st===3?'rgba(63,208,138,.12)':'rgba(242,239,233,.04)';rr(cx,y-h/2,w,h,h/2);G.fill();G.strokeStyle=col;G.lineWidth=st?2.5:1.5;rr(cx,y-h/2,w,h,h/2);G.stroke();G.restore();
    txt(s,cx+w/2,y+sz*.36,{f:SANS,w:700,sz,c:st?col:'rgba(242,239,233,.8)',al:'center',a});if(st===2){G.save();G.globalAlpha=a;G.strokeStyle=A_G;G.lineWidth=3;G.beginPath();G.moveTo(cx+14,y);G.lineTo(cx+w-14,y);G.stroke();G.restore()}cx+=w+gap})}
/* ---- labelled vector with glow (screen px) ---- */
function Aarrow(x0,y0,x1,y1,col,lab,a,{w=6,lsz=40,side=1,math=true,grow=true}={}){if(a<=0||Math.hypot(x1-x0,y1-y0)<4)return;if(grow){const k=eout(a);x1=lerp(x0,x1,k);y1=lerp(y0,y1,k);if(Math.hypot(x1-x0,y1-y0)<4)return}glowPool((x0+x1)/2,(y0+y1)/2,Math.hypot(x1-x0,y1-y0)*.7,col,.12*a);arrow2(x0,y0,x1,y1,col,w,a);
  if(lab){const mx=(x0+x1)/2,my=(y0+y1)/2,dx=y1-y0,dy=-(x1-x0),l=Math.hypot(dx,dy)||1;ptxt(lab,mx+side*dx/l*(lsz*.9),my+side*dy/l*(lsz*.9)+lsz*.32,{f:math?MATH:SANS,w:math?'italic 400':'700',sz:lsz,c:col,al:'center',a})}}
/* ---- stopwatch with a deadline bar: t in s, span = bar length in s ---- */
function Aclock(x,y,t,a,{span=3,dead=null,lab='t',col=A_W,big=84}={}){if(a<=0)return;const s=Math.max(0,t).toFixed(2);glowPool(x,y-big*.3,big*4.5,'#000000',.6*a);
  txt(`${lab} = `,x-8,y,{f:MATH,w:'italic 400',sz:big*.62,c:'rgba(242,239,233,.7)',al:'right',a});txt(`${s} s`,x,y,{f:MONO,w:700,sz:big,c:col,a});
  const bw=520,by=y+40,bx=x-160;G.save();G.globalAlpha=a;G.fillStyle='rgba(242,239,233,.12)';G.fillRect(bx,by,bw,8);G.fillStyle=col;G.fillRect(bx,by,bw*clamp(t/span,0,1),8);
  if(dead!=null){const dx=bx+bw*dead/span;G.fillStyle=A_G;G.fillRect(dx-2,by-14,4,36);G.restore();txt(`截止 ${dead.toFixed(2)}`,dx+12,by+40,{f:MONO,w:700,sz:28,c:A_G,al:'left',a})}else G.restore()}
/* ---- check list: [[text, t_appear]] verified live ---- */
function Achecks(rows,x,y,t,a,{sz=40,gap=62,col=C.green}={}){rows.forEach(([s,t0],i)=>{const u=t-t0;if(u<0||a<=0)return;const k=clamp(u/.25,0,1),yy=y+i*gap;glowPool(x+200,yy-sz*.3,420,'#000000',.5*a*k);
  const sc=lerp(1.8,1,backOut(k));G.save();G.translate(x+18,yy-sz*.34);G.scale(sc,sc);G.globalAlpha=a*k;G.strokeStyle=col;G.lineWidth=5;G.lineCap='round';G.beginPath();G.moveTo(-14,0);G.lineTo(-4,11);G.lineTo(16,-13);G.stroke();G.restore();
  txt(s,x+52,yy,{f:SANS,w:700,sz,c:A_W,a:a*k})})}
/* ---- the rewind: horizontal tracking tears + ◀◀ ---- */
function Arewind(k,t,fi){if(k<=0)return;const r=rng(500+(fi%7));G.save();for(let i=0;i<7;i++){const y=r()*H,h=6+r()*40;G.globalAlpha=k*.6;G.drawImage(cv,0,y,W,h,(r()-.5)*120,y,W,h)}G.globalAlpha=k*.18;G.fillStyle='#BFE3F7';for(let i=0;i<3;i++){G.fillRect(0,(t*900+i*370)%H,W,3)}G.restore();
  G.save();G.globalAlpha=k;G.fillStyle=A_W;const x=W/2-60,y=H/2;for(const o of[0,56]){G.beginPath();G.moveTo(x+o,y);G.lineTo(x+o+52,y-36);G.lineTo(x+o+52,y+36);G.closePath();G.fill()}G.restore()}
/* ---- LOAD / lives card ---- */
function Aload(u,n,tot,a,{label='回档',sub=''}={}){if(a<=0||u<0)return;const k=eout(clamp(u/.25,0,1)),cx=W/2,cy=H*.5;G.save();G.globalAlpha=a*k;G.fillStyle='rgba(4,6,9,.82)';G.fillRect(0,cy-120,W,240);G.fillStyle=A_G;G.fillRect(0,cy-120,W*k,3);G.fillRect(W*(1-k),cy+117,W*k,3);G.restore();
  txt(`${label} · 第 ${n} 次`,cx,cy-10,{f:SERIF,w:900,sz:84,c:A_W,al:'center',ls:8,a:a*k});
  for(let i=0;i<tot;i++){const used=i>=tot-(n-1),x=cx-(tot-1)*40+i*80,y=cy+70;G.save();G.globalAlpha=a*k;G.strokeStyle=used?'rgba(224,71,58,.6)':A_W;G.fillStyle=used?'rgba(0,0,0,0)':A_W;G.lineWidth=3;G.beginPath();G.arc(x,y,16,0,7);used?G.stroke():G.fill();if(used){G.beginPath();G.moveTo(x-11,y-11);G.lineTo(x+11,y+11);G.stroke()}G.restore()}
  if(sub)txt(sub,cx,cy+160,{f:SANS,w:700,sz:34,c:A_G,al:'center',ls:6,a:a*k})}
/* ---- lives pip in the corner (persistent game HUD) ---- */
function Alives(left,tot,a){if(a<=0)return;const x0=W-96-(tot-1)*34,y=118;txt('回档',x0-30,y+9,{f:SANS,w:700,sz:24,c:'rgba(242,239,233,.6)',al:'right',ls:3,a});for(let i=0;i<tot;i++){const on=i<left,x=x0+i*34;G.save();G.globalAlpha=a;G.strokeStyle=on?A_W:'rgba(224,71,58,.7)';G.fillStyle=A_W;G.lineWidth=2.5;G.beginPath();G.arc(x,y,10,0,7);on?G.fill():G.stroke();G.restore()}}
/* ---- signal lost + death line ---- */
function Alost(u,a,line='员工 0417 · 死亡',fi=0){if(a<=0)return;G.save();G.globalAlpha=a;G.fillStyle='#030304';G.fillRect(0,0,W,H);const r=rng(fi%13+1);for(let i=0;i<220;i++){G.fillStyle=`rgba(230,235,240,${.05+r()*.12})`;G.fillRect(r()*W,r()*H,2+r()*40,2)}G.restore();
  txt('SIGNAL LOST',W/2,H/2-90,{f:MONO,w:700,sz:30,c:'rgba(242,239,233,.45)',al:'center',ls:10,a});if(u>.18){const n=(u-.18)*24;const s=[...line].slice(0,Math.floor(n)).join('');txt(s,W/2,H/2+20,{f:SERIF,w:900,sz:78,c:A_G,al:'center',ls:6,a})}}
/* ---- s–t graph (screen box), physics: s = ½ g t² ---- */
function Agraph(x,y,w,h,a,{T=3,S=45,tMax=3,marks=[],col=A_W}={}){if(a<=0)return;const px=t=>x+w*t/T,py=s=>y+h*s/S;G.save();G.globalAlpha=a;G.strokeStyle='rgba(242,239,233,.5)';G.lineWidth=2;G.beginPath();G.moveTo(x,y);G.lineTo(x+w,y);G.moveTo(x,y);G.lineTo(x,y+h);G.stroke();
  G.strokeStyle='rgba(242,239,233,.08)';G.lineWidth=1;for(let i=1;i<=T*2;i++){G.beginPath();G.moveTo(px(i/2),y);G.lineTo(px(i/2),y+h);G.stroke()}for(let i=1;i<=4;i++){G.beginPath();G.moveTo(x,py(S*i/4));G.lineTo(x+w,py(S*i/4));G.stroke()}
  G.strokeStyle=col;G.lineWidth=5;G.beginPath();for(let i=0;i<=80;i++){const t=tMax*i/80;i?G.lineTo(px(t),py(5*t*t)):G.moveTo(px(t),py(0))}G.stroke();G.restore();
  for(let i=0;i<=T;i++)txt(`${i}`,px(i),y-16,{f:MONO,w:700,sz:26,c:'rgba(242,239,233,.6)',al:'center',a});txt('t / s',x+w+20,y+8,{f:MATH,w:'italic 400',sz:34,c:'rgba(242,239,233,.7)',a});txt('s ↓',x-18,y+h,{f:MATH,w:'italic 400',sz:34,c:'rgba(242,239,233,.7)',al:'right',a});
  for(const m of marks){const k=clamp(m.k,0,1);if(k<=0)continue;const s=5*m.t*m.t,X0=px(m.t),Y0=py(s);G.save();G.globalAlpha=a*k;G.strokeStyle=m.c;G.lineWidth=2.5;G.setLineDash([8,7]);G.beginPath();G.moveTo(X0,y);G.lineTo(X0,Y0);G.lineTo(x,Y0);G.stroke();G.setLineDash([]);G.fillStyle=m.c;G.beginPath();G.arc(X0,Y0,9,0,7);G.fill();G.restore();
    if(m.lab)txt(m.lab,X0+22,Y0+12,{f:SANS,w:700,sz:m.sz||34,c:m.c,a:a*k});if(m.sl)txt(m.sl,x-14,Y0+10,{f:MONO,w:700,sz:28,c:m.c,al:'right',a:a*k})}}
/* ---- A/B bet card ---- */
function Abet(t,t0,tLock,t1,q,A,B,pick,a=1,{y=70,who='小白'}={}){const k=ease((t-t0)/.25)*(1-ease((t-t1)/.25))*a;if(k<=0)return;const cx=W/2,w=1180,h=232,lock=t>=tLock,lk=clamp((t-tLock)/.25,0,1);
  G.save();G.globalAlpha=k;G.fillStyle='rgba(6,9,12,.94)';rr(cx-w/2,y,w,h,14);G.fill();G.strokeStyle='rgba(242,239,233,.3)';G.lineWidth=1.5;rr(cx-w/2,y,w,h,14);G.stroke();if(!lock){const kk=clamp((t-t0-.1)/(tLock-t0-.1),0,1);G.fillStyle=A_G;G.fillRect(cx-w/2+14,y+h-10,(w-28)*(1-kk),4)}G.restore();
  txt(q,cx,y+56,{f:SERIF,w:900,sz:44,c:A_W,al:'center',a:k});[['A',A,-1],['B',B,1]].forEach(([L_,s_,sd])=>{const bx=cx+sd*290-270,by=y+84,sel=lock&&L_===pick,al=k*(lock&&!sel?.35:1);
    G.save();G.globalAlpha=al;G.fillStyle=sel?'rgba(242,196,107,.16)':'rgba(242,239,233,.05)';rr(bx,by,540,86,10);G.fill();G.strokeStyle=sel?CHALK:'rgba(242,239,233,.4)';G.lineWidth=sel?3:1.5;rr(bx,by,540,86,10);G.stroke();G.restore();
    txt(L_,bx+44,by+58,{f:MONO,w:700,sz:44,c:sel?CHALK:A_W,al:'center',a:al});txt(s_,bx+86,by+58,{f:SERIF,w:900,sz:40,c:sel?CHALK:A_W,a:al})});
  if(lock){const sc=lerp(1.6,1,backOut(lk));G.save();G.translate(cx,y+h-14);G.scale(sc,sc);txt(`${who}押 ${pick} —— 押上最后一条命`,0,0,{f:SERIF,w:900,sz:32,c:CHALK,al:'center',ls:2,a:k*lk});G.restore()}}
/* ---- the "守则图鉴" save card: entries [{n,title,f,lines:[]}] ---- */
function Acodex(u,a,{title='守则图鉴',right='',entries=[],foot=''}={}){if(a<=0)return;const k=eout(clamp(u/.35,0,1)),w=1640,h=820,x=(W-w)/2,y=(H-h)/2+30*(1-k);
  G.save();G.globalAlpha=a*k;G.fillStyle='rgba(8,9,12,.97)';G.fillRect(x,y,w,h);G.strokeStyle='rgba(242,239,233,.22)';G.lineWidth=1.5;G.strokeRect(x+.5,y+.5,w-1,h-1);G.strokeStyle=A_G;G.lineWidth=3;const l=30;for(const[px,py,sx,sy]of[[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]]){G.beginPath();G.moveTo(px,py+sy*l);G.lineTo(px,py);G.lineTo(px+sx*l,py);G.stroke()}G.restore();
  txt(title,x+64,y+96,{f:SERIF,w:900,sz:60,c:A_W,ls:8,a:a*k});G.save();G.globalAlpha=a*k;G.fillStyle=A_G;G.fillRect(x+64,y+118,90,5);G.restore();if(right)txt(right,x+w-64,y+92,{f:SANS,w:700,sz:24,c:'rgba(242,239,233,.55)',al:'right',ls:3,a:a*k});
  const n=entries.length,cw=(w-128-(n-1)*36)/n;entries.forEach((e,i)=>{const kk=eout(clamp((u-.25-i*.18)/.3,0,1)),cx=x+64+i*(cw+36),cy=y+160;if(kk<=0)return;G.save();G.globalAlpha=a*kk;G.fillStyle='rgba(242,239,233,.035)';G.fillRect(cx,cy,cw,480);G.strokeStyle='rgba(242,239,233,.14)';G.lineWidth=1;G.strokeRect(cx+.5,cy+.5,cw-1,479);G.restore();
    txt(e.n,cx+36,cy+66,{f:SANS,w:700,sz:28,c:e.c||CHALK,ls:3,a:a*kk});txt(e.title,cx+36,cy+124,{f:SERIF,w:900,sz:46,c:A_W,a:a*kk});txt(e.f,cx+36,cy+214,{f:MATH,w:'italic 400',sz:54,c:e.c||CHALK,a:a*kk});
    e.lines.forEach((s,j)=>txt('· '+s,cx+36,cy+300+j*50,{f:SANS,w:700,sz:30,c:'rgba(242,239,233,.82)',a:a*kk}))});
  if(foot)txt(foot,x+64,y+h-48,{f:SANS,w:700,sz:28,c:'rgba(242,239,233,.6)',ls:1,a:a*k*clamp((u-1)/.4,0,1)})}
/* ---- CCTV post pass on the final frame (call on M after motion blur, before crisp text): barrel warp, tint, vignette, rolling bar ---- */
const _AC=document.createElement('canvas');_AC.width=W;_AC.height=H;const _ACG=_AC.getContext('2d');
function Acctv(k,t,fi){if(k<=0)return;const g=M;_ACG.setTransform(1,0,0,1,0,0);_ACG.globalAlpha=1;_ACG.drawImage(cv,0,0);const kw=.075*k,n=72,bh=H/n;
  g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);
  for(let i=0;i<n;i++){const yc=(i+.5)*bh,d=(yc-H/2)/(H/2),s=1+kw*(1-d*d),w=W*s;g.drawImage(_AC,0,i*bh,W,bh+1,(W-w)/2,i*bh,w,bh+1)}
  _ACG.drawImage(cv,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);const m=96,bw=W/m;
  for(let i=0;i<m;i++){const xc=(i+.5)*bw,d=(xc-W/2)/(W/2),s=1+kw*.9*(1-d*d),h=H*s;g.drawImage(_AC,i*bw,0,bw+1,H,i*bw,(H-h)/2,bw+1,h)}
  g.globalCompositeOperation='saturation';g.globalAlpha=.78*k;g.fillStyle='hsl(0,0%,50%)';g.fillRect(0,0,W,H);
  g.globalCompositeOperation='multiply';g.globalAlpha=k;g.fillStyle='#DDEBE6';g.fillRect(0,0,W,H);g.globalCompositeOperation='screen';g.globalAlpha=.05*k;g.fillStyle='#5F8C84';g.fillRect(0,0,W,H);
  g.globalCompositeOperation='source-over';g.globalAlpha=1;const vg=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,W*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${.85*k})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  g.globalAlpha=.06*k;g.fillStyle='#fff';const ry=((t*180)%(H+300))-150;g.fillRect(0,ry,W,120);g.globalAlpha=.5*k;g.drawImage(SCAN,0,0);g.restore()}
/* CCTV overlay text (after post): camera id, REC, timecode */
function Acctvhud(k,t,{cam='ELEV-02 · CAM 1',tc=3*3600+14*60+7,blink=true}={}){if(k<=0)return;const c='rgba(230,240,236,.8)';txt(cam,78,92,{f:MONO,w:700,sz:24,c,ls:3,a:k});
  if(!blink||Math.floor(t*2)%2===0){G.save();G.globalAlpha=k;G.fillStyle=A_G;G.beginPath();G.arc(W-246,84,8,0,7);G.fill();G.restore()}txt('REC',W-228,93,{f:MONO,w:700,sz:24,c,ls:2,a:k});
  const s=tc+t,hh=Math.floor(s/3600),mm=Math.floor(s/60)%60,ss=Math.floor(s)%60,ff=Math.floor((s%1)*30);txt(`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}:${String(ff).padStart(2,'0')}`,W-78,H-70,{f:MONO,w:700,sz:26,c,al:'right',ls:2,a:k})}
/* ---- draw fn into an offscreen layer and composite it with alpha a (the kit's helpers set globalAlpha absolutely, so fades must go through here) ---- */
const _AL=document.createElement('canvas');_AL.width=W;_AL.height=H;const _ALG=_AL.getContext('2d');
function Alayer(a,fn){if(a<=0)return;if(a>=1){fn();return}const sv=G,n0=POST.length;_ALG.setTransform(1,0,0,1,0,0);_ALG.globalAlpha=1;_ALG.globalCompositeOperation='source-over';_ALG.clearRect(0,0,W,H);G=_ALG;try{fn()}finally{G=sv}
  for(let i=n0;i<POST.length;i++)POST[i][3]={...POST[i][3],a:(POST[i][3].a??1)*a};G.save();G.globalAlpha=a;G.drawImage(_AL,0,0);G.restore()}
/* ---- clue tray (EP03 v2+): the interactive 收集线索 layer. list: [{t0,n:'①',lab,note:[l1,l2],open:true(未解),solve:t}]
   Each new clue slides in as a chip; for noteDur seconds a note card (one physics line + one plain line) expands beside the tray.
   pulse: array of clue numbers to glow (used when the reveal snaps clues together). ---- */
function Aclues(t,list,a=1,{x=W-380,y=176,noteDur=3.8,pulse=[],notes=true,mode='dots',total=null}={}){/* dots: a phone-readable slot row (n/total) top-right + a big note card bottom-right; list: the full chip list (THINK) */if(a<=0)return;const vis=list.filter(c=>t>=c.t0);
  if(mode==='list'){if(!vis.length)return;txt('线 索',x+4,y-18,{f:SANS,w:700,sz:26,c:'rgba(242,239,233,.6)',ls:4,a});
    vis.forEach((c,i)=>{const k=eout(clamp((t-c.t0)/.35,0,1)),cy=y+i*66,cx=x+(1-k)*140,hot=pulse.includes(c.n),un=c.open&&!(c.solve&&t>=c.solve);
      if(hot)glowPool(cx+190,cy+26,260,CHALK,.25*a);G.save();G.globalAlpha=a*k;G.fillStyle='rgba(6,9,12,.86)';rr(cx,cy,400,54,27);G.fill();G.strokeStyle=hot?CHALK:un?'rgba(224,71,58,.7)':'rgba(242,239,233,.3)';G.lineWidth=hot?2.5:1.5;rr(cx,cy,400,54,27);G.stroke();G.restore();
      txt(c.n,cx+30,cy+38,{f:SANS,w:700,sz:30,c:hot?CHALK:'rgba(242,239,233,.85)',al:'center',a:a*k});txt(c.lab,cx+58,cy+37,{f:SANS,w:700,sz:28,c:'rgba(242,239,233,.94)',a:a*k});
      if(un)txt('未解',cx+382,cy+36,{f:SANS,w:700,sz:22,c:'#FF6A5C',al:'right',a:a*k*(Math.floor(t*2)%2?1:.6)})});return}
  // dots row
  const n=total||list.length,r=25,gp=62,x1=W-64,x0=x1-(n-1)*gp,ry=y+8;txt(`线索  ${vis.length} / ${n}`,x1+r,ry-46,{f:SANS,w:700,sz:28,c:'rgba(242,239,233,.72)',al:'right',ls:3,a});
  list.forEach((c,i)=>{const cx=x0+i*gp,got=t>=c.t0,k=got?eout(clamp((t-c.t0)/.4,0,1)):0,fresh=got&&t-c.t0<noteDur,hot=pulse.includes(c.n),un=c.open&&!(c.solve&&t>=c.solve);
    G.save();G.globalAlpha=a;G.fillStyle='rgba(6,9,12,.78)';G.beginPath();G.arc(cx,ry,r,0,7);G.fill();G.setLineDash(got?[]:[5,5]);G.strokeStyle='rgba(242,239,233,.5)';G.lineWidth=2;G.beginPath();G.arc(cx,ry,r,0,7);G.stroke();G.restore();
    if(!got)return;const sc=lerp(1.7,1,backOut(clamp((t-c.t0)/.4,0,1))),col=un?'#FF6A5C':CHALK;if(fresh||hot)glowPool(cx,ry,r*4,col,(hot?.3:.22*(1-clamp((t-c.t0)/noteDur,0,1)))*a);
    G.save();G.globalAlpha=a*k;G.translate(cx,ry);G.scale(sc,sc);G.fillStyle=un?'rgba(224,71,58,.16)':'rgba(242,196,107,.16)';G.beginPath();G.arc(0,0,r,0,7);G.fill();G.strokeStyle=col;G.lineWidth=fresh||hot?3.5:2.5;G.beginPath();G.arc(0,0,r,0,7);G.stroke();G.restore();
    txt(c.n,cx,ry+11,{f:SANS,w:700,sz:32,c:un&&Math.floor(t*2)%2?'#FF6A5C':col,al:'center',a:a*k})});
  if(!notes||!vis.length)return;const last=vis[vis.length-1],u=t-last.t0;if(u>noteDur||!last.note)return;const kk=eout(clamp(u/.3,0,1))*(1-ease((u-noteDur+.35)/.35)),w=760,h=96+last.note.length*50,bx=W-w-40+(1-kk)*60,cy=H-h-40;
  G.save();G.globalAlpha=a*kk;G.fillStyle='rgba(6,9,12,.94)';rr(bx,cy,w,h,16);G.fill();G.fillStyle=CHALK;G.fillRect(bx,cy,7,h);G.restore();
  txt(`线索 ${last.n}`,bx+34,cy+58,{f:SANS,w:700,sz:30,c:CHALK,ls:2,a:a*kk});txt(last.lab,bx+168,cy+58,{f:SERIF,w:900,sz:40,c:A_W,a:a*kk});
  last.note.forEach((l,j)=>txt(l,bx+34,cy+118+j*50,{f:SANS,w:700,sz:32,c:'rgba(242,239,233,.82)',a:a*kk}))}
/* ---- inner voice: 小白's thoughts, gold, one line at a time. list: [[t0,t1,text,x,y,sz]] ---- */
function Ainner(t,list,a=1){for(const[t0,t1,s,x,y,sz=50]of list){if(t<t0||t>=t1)continue;const k=clamp((t-t0)/.15,0,1)*(1-ease((t-t1+.3)/.3));chalk(s,x,y,(t-t0)*16,sz,'center',a*k)}}
