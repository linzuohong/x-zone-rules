/* SERIES ENGINE · game layer: quest tracker (set TRK_HEAD/TRK_ROWS/TRK_BAR/TRK_INTEG/TRK_VAL per episode) and achievement toasts (episode passes its own list). */
let TRK_INTEG=t=>integ(t),TRK_HEAD='任务 · 带回老李',TRK_ROWS=[['划水到底有没有用？',23.95],['让老李动起来',37.8],['回到岸边',1e9]],TRK_BAR='冰面完整度',TRK_VAL=(t,v)=>v>0?`${Math.round(v*100)}%`:'已破裂';
function tracker(t){const a=ease((t-13.65)/.3)*(1-ease((t-30.25)/.25)+ease((t-35.4)/.3));if(a<=0)return;const x0=W-462,y0=88,w=416;G.save();G.globalAlpha=a*.92;G.fillStyle='rgba(5,8,11,.88)';rr(x0,y0,w,262,12);G.fill();G.globalAlpha=a;G.fillStyle=ICE;G.fillRect(x0,y0,5,262);G.restore();
  txt(TRK_HEAD,x0+24,y0+44,{f:SERIF,w:900,sz:34,c:'#F6F3EC',a});
  TRK_ROWS.forEach(([s_,tk],i)=>{const y=y0+92+i*44,done=t>=tk,k=clamp((t-tk)/.25,0,1);
    G.save();G.globalAlpha=a;G.strokeStyle=done?C.green:'rgba(242,239,233,.6)';G.lineWidth=2;G.strokeRect(x0+24,y-24,26,26);if(done){const sc=lerp(1.8,1,backOut(k));G.translate(x0+37,y-11);G.scale(sc,sc);G.strokeStyle=C.green;G.lineWidth=4;G.beginPath();G.moveTo(-7,0);G.lineTo(-2,6);G.lineTo(9,-8);G.stroke()}G.restore();
    txt(s_,x0+64,y,{f:SANS,w:700,sz:30,c:done?'rgba(242,239,233,.5)':'#F6F3EC',a})});
  const v=TRK_INTEG(t),low=v<.15,bl=low&&Math.floor(t*6)%2;const by=y0+226;txt(TRK_BAR,x0+24,by-8,{f:SANS,w:700,sz:28,c:low?'#FF6A5C':ICE,a});txt(TRK_VAL(t,v),x0+w-24,by-8,{f:MONO,w:700,sz:30,c:low?'#FF6A5C':'#F6F3EC',al:'right',a});
  G.save();G.globalAlpha=a;G.fillStyle='rgba(242,239,233,.12)';G.fillRect(x0+24,by+6,w-48,12);G.fillStyle=low?(bl?'#FF6A5C':'#9E2E25'):ICE;G.fillRect(x0+24,by+6,(w-48)*Math.min(1,v/.34),12);G.restore()}
function toasts(t,LS=TOASTS){for(const[t0,ti,su]of LS){const u=t-t0;if(u<0||u>2.2)continue;const k=eout(clamp(u/.3,0,1))*(1-ease(clamp((u-1.9)/.3,0,1))),x=lerp(-600,44,eout(clamp(u/.3,0,1))),y=H-222;
  G.save();G.globalAlpha=k;G.fillStyle='rgba(6,9,12,.94)';rr(x,y-20,560,134,14);G.fill();G.strokeStyle=CHALK;G.lineWidth=2.5;rr(x,y-20,560,134,14);G.stroke();
  G.translate(x+60,y+47);G.rotate(u*1.5);G.fillStyle=CHALK;G.beginPath();for(let i=0;i<10;i++){const r=i%2?13:30,a=i*Math.PI/5-Math.PI/2;G.lineTo(Math.cos(a)*r,Math.sin(a)*r)}G.closePath();G.fill();G.restore();
  txt('成就解锁',x+112,y+14,{f:SANS,w:700,sz:24,c:CHALK,ls:3,a:k});txt(ti,x+112,y+60,{f:SERIF,w:900,sz:44,c:'#F6F3EC',a:k});txt(su,x+112,y+100,{f:SANS,w:700,sz:28,c:'rgba(242,239,233,.8)',a:k})}}
