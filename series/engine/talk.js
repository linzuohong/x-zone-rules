/* SERIES ENGINE · talk: speech bubbles with mouth flaps, name-tag callouts, speed/readout tags. Episodes define DLG=[[who,t0,t1,text]] and TAGS=[[who,t0,name,role,side]]; characters register their head with rec(key,P,pose,refl). */
function speaking(k,t,LS=DLG){for(const d of LS)if(d[0]===k&&t>=d[1]&&t<d[2])return d;return null}
function mouthOf(k,t,def=null,LS=DLG){const d=speaking(k,t,LS);if(!d)return def;const n=[...d[3]].length;if(t>d[1]+Math.min(d[2]-d[1]-.2,n/10+.1))return def;return Math.floor(t*12)%2?'o':'flat'}
function bub(hx,hy,s,a,pop){G.save();G.font=`900 52px ${SERIF}`;const w=G.measureText(s).width+64,h=92;const cx=clamp(hx,w/2+30,W-w/2-30),cy=Math.max(h/2+28,hy-h/2-46);
  G.translate(hx,hy);G.scale(pop,pop);G.translate(-hx,-hy);G.globalAlpha=a;G.fillStyle='rgba(0,0,0,.4)';rr(cx-w/2+5,cy-h/2+7,w,h,28);G.fill();G.fillStyle='#F6F3EC';rr(cx-w/2,cy-h/2,w,h,28);G.fill();
  const tx=clamp(hx,cx-w/2+44,cx+w/2-44);G.beginPath();G.moveTo(tx-18,cy+h/2-2);G.lineTo(hx,hy-6);G.lineTo(tx+18,cy+h/2-2);G.closePath();G.fill();G.restore();
  G.save();G.translate(hx,hy);G.scale(pop,pop);G.translate(-hx,-hy);txt(s,cx,cy+18,{f:SERIF,w:900,sz:52,c:'#0B0B0D',al:'center',a});G.restore()}
function bubbles(t,LS=DLG){for(const d of LS){if(t<d[1]||t>=d[2])continue;const h=HD[d[0]];if(!h)continue;const a=clamp((t-d[1])/.1,0,1)*clamp((d[2]-t)/.14,0,1),pop=lerp(.55,1,backOut(clamp((t-d[1])/.22,0,1)));bub(h.x,h.y-h.r-24,d[3],a,pop)}}
function nameTags(t,LS=TAGS){for(const[k,t0,nm,rl,sd]of LS){if(t<t0||t>t0+2.7)continue;const h=HD[k];if(!h)continue;const a=clamp((t-t0)/.15,0,1)*clamp((t0+2.7-t)/.3,0,1),grow=eout(clamp((t-t0)/.3,0,1));
  G.save();G.font=`900 46px ${SERIF}`;const w1=G.measureText(nm).width;G.font=`700 30px ${SANS}`;const w2=rl?G.measureText(rl).width:0;const bw=Math.max(w1,w2)+44,bh=rl?118:72;
  let bx=sd>0?h.x+h.r+90:h.x-h.r-90-bw;bx=clamp(bx,30,W-bw-30);const by=h.y-bh/2-10;const ax=sd>0?h.x+h.r*1.1:h.x-h.r*1.1,lx=sd>0?bx:bx+bw;
  G.globalAlpha=a;G.strokeStyle=ICE;G.lineWidth=2;G.beginPath();G.moveTo(ax,h.y);G.lineTo(lerp(ax,lx,grow),lerp(h.y,by+bh/2,grow));G.stroke();G.fillStyle=ICE;G.beginPath();G.arc(ax,h.y,4,0,7);G.fill();
  G.fillStyle='rgba(6,10,14,.9)';rr(bx,by,bw*grow,bh,10);G.fill();G.fillStyle=ICE;G.fillRect(bx,by,6,bh);G.restore();
  if(grow>.9){txt(nm,bx+24,by+52,{f:SERIF,w:900,sz:46,c:'#F6F3EC',a});if(rl)txt(rl,bx+24,by+96,{f:SANS,w:700,sz:30,c:ICE,a})}}}
function vtag(x,txtS,v,a=1,col='#F6F3EC',dy=0){if(a<=0)return;const cx=X(x),y=Math.min(Y(-.38),H-120)+dy;G.save();G.globalAlpha=a;G.fillStyle='rgba(4,7,10,.92)';rr(cx-150,y-36,300,110,14);G.fill();G.restore();
  if(v>.01){const len=Math.min(170,60+v*55);arrow2(cx-len/2,y-6,cx+len/2,y-6,col,4,a)}else{G.save();G.globalAlpha=a;G.fillStyle=col;G.beginPath();G.arc(cx,y-6,6,0,7);G.fill();G.restore()}
  ptxt(txtS,cx,y+52,{f:MONO,w:700,sz:42,c:col,al:'center',a})}
