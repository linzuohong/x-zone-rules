/* SERIES ENGINE · fx: palette, chalk (小白's reasoning, gold), atmosphere (gloom vignette, fog, cold breath), damped follow-through, CT override, deduction-mode overlay. */
const MATH='"Latin Modern Roman","DejaVu Serif",serif',ICE='#9FD3F2',CHALK='#F2C46B';
function chalk(s,x,y,n,sz=44,al='center',a=1){const str=[...s].slice(0,Math.max(0,Math.floor(n))).join('');if(!str||a<=0)return;glowPool(x,y-sz*.35,sz*6,'#000000',.55*a);for(const[dx,dy,aa]of[[1.2,.8,.25],[-.8,1,.25],[0,0,1]])txt(str,x+dx,y+dy,{f:SERIF,w:900,sz,c:CHALK,al,ls:2,a:a*aa})}
function chalkTag(x,y,a){if(a<=0)return;G.save();G.globalAlpha=a;G.strokeStyle=CHALK;G.lineWidth=2;rr(x,y,214,50,8);G.stroke();G.restore();txt('小白 · 推理',x+107,y+35,{sz:28,w:700,c:CHALK,al:'center',ls:3,a})}
function bigFormula(s,x,y,a,sz=68,c=CHALK){if(a<=0)return;glowPool(x,y-sz*.3,sz*5,'#000000',.6*a);txt(s,x,y,{f:MATH,w:'italic 400',sz,c,al:'center',a})}
function freezeTag(s,x,y,a,c='#F6F3EC'){if(a<=0)return;G.save();G.font=`700 34px ${MONO}`;const w=G.measureText(s).width+36;G.globalAlpha=a;G.fillStyle='rgba(8,10,14,.85)';G.fillRect(x-w/2,y-44,w,60);G.strokeStyle=c;G.lineWidth=1.5;G.strokeRect(x-w/2+.5,y-43.5,w-1,59);G.restore();txt(s,x,y-3,{f:MONO,w:700,sz:34,c,al:'center',a})}
function gloom(a){const g=G.createRadialGradient(W/2,H*.52,H*.28,W/2,H*.52,H*1.0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${a})`);G.fillStyle=g;G.fillRect(0,0,W,H);
  const g2=G.createLinearGradient(0,0,0,H*.3);g2.addColorStop(0,`rgba(0,0,0,${a*.8})`);g2.addColorStop(1,'rgba(0,0,0,0)');G.fillStyle=g2;G.fillRect(0,0,W,H*.3)}
function fog(t){for(let i=0;i<9;i++){const x=((i*3.37+t*.22*(1+i%3*.3))%30)-5;glowPool(X(x),Y(.1+.08*Math.sin(t*.5+i)),L(2.4+.6*(i%2)),'#BFE3F7',.05)}}
function breath(t){for(const k of['lao','xb','af']){const h=HD[k];if(!h)continue;const off={lao:0,xb:.9,af:1.6}[k],ph=(t+off)%2.6;if(ph>1.1)continue;const u=ph/1.1;
  for(let j=0;j<3;j++){const uu=clamp(u-j*.12,0,1);if(uu<=0)continue;G.fillStyle=`rgba(225,240,250,${.22*(1-uu)})`;G.beginPath();G.arc(h.x+h.r*(.5+uu*1.4),h.y+h.r*.35-uu*h.r*1.6,h.r*(.18+uu*.5),0,7);G.fill()}}}
const damp=(dt,A,w=9,k=4)=>dt<0?0:A*Math.exp(-dt*k)*Math.cos(dt*w);
function withCT(c,fn){const s0=CT;CT=c;try{return fn()}finally{CT=s0}}
function dedOverlay(k,label='推理模式 · 时间冻结',col=ICE){if(k<=0)return;G.save();G.globalCompositeOperation='saturation';G.globalAlpha=.85*k;G.fillStyle='hsl(0,0%,50%)';G.fillRect(0,0,W,H);G.restore();
  G.fillStyle=`rgba(10,24,40,${.32*k})`;G.fillRect(0,0,W,H);G.save();G.globalAlpha=k;G.strokeStyle=col;G.lineWidth=3;G.strokeRect(18,18,W-36,H-36);G.restore();
  G.save();G.globalAlpha=k;G.fillStyle='rgba(5,8,11,.9)';rr(60,96,470,60,10);G.fill();G.strokeStyle=col;G.lineWidth=2;rr(60,96,470,60,10);G.stroke();G.fillStyle=col;G.fillRect(84,110,8,32);G.fillRect(100,110,8,32);G.restore();
  txt(label,128,138,{f:SANS,w:700,sz:32,c:col,ls:2,a:k})}
