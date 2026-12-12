/* EP04 cast in the 3D courtyard: draw any character at a world point (x,z) at true scale and register its head for bubbles/tags. */
const P_PACE=ph=>walkPose(ph);
const P_FLAT={head:[-.78,.2],neck:[-.62,.18],chest:[-.36,.12],pelvis:[0,.1],fEl:[-.5,.36],fHa:[-.8,.48],bEl:[-.42,-.02],bHa:[-.7,0],fKn:[.34,.2],fFt:[.7,.1],bKn:[.3,.06],bFt:[.68,.02]};
const P_SITUP=mk({head:[.18,.98],neck:[.12,.84],chest:[.06,.62],pelvis:[0,.34],fKn:[.42,.52],fFt:[.78,.06],bKn:[.38,.44],bFt:[.74,.04],fEl:[.24,.5],fHa:[.2,.3],bEl:[-.16,.5],bHa:[-.2,.32]});
const P_KNEEL=mk({head:[.18,1.12],neck:[.13,.98],chest:[.08,.8],pelvis:[0,.56],fKn:[.3,.36],fFt:[.12,0],bKn:[-.12,.02],bFt:[-.44,.02],fEl:[.3,.86],fHa:[.46,.64],bEl:[-.08,.86],bHa:[.04,.66]});
const P_DIG=mk({head:[.26,1.0],neck:[.2,.88],chest:[.12,.7],pelvis:[0,.52],fKn:[.32,.34],fFt:[.16,0],bKn:[-.14,.04],bFt:[-.42,.02],fEl:[.38,.58],fHa:[.52,.24],bEl:[.22,.56],bHa:[.42,.22]});
const P_TORCH=mk({head:[.2,1.1],neck:[.15,.96],chest:[.09,.78],pelvis:[0,.54],fKn:[.32,.36],fFt:[.14,0],bKn:[-.12,.02],bFt:[-.42,.02],fEl:[.34,.82],fHa:[.52,.74],bEl:[.2,.8],bHa:[.42,.7]});
const P_POINTUP=mk({head:[.04,1.63],fEl:[.22,1.5],fHa:[.36,1.86],bEl:[-.16,1.12],bHa:[-.1,.94]});
const P_THERMOS=mk({fEl:[.2,1.08],fHa:[.12,1.18],bEl:[-.16,1.12],bHa:[-.1,.94]});
const P_HANDSBACK=mk({fEl:[.05,1.1],fHa:[-.12,.96],bEl:[-.14,1.1],bHa:[-.16,.92]});
const P_NOODLE=mk({fEl:[.22,1.12],fHa:[.18,1.24],bEl:[.16,1.1],bHa:[.2,1.2]});
const P_LEAN=mk({head:[.2,1.58],neck:[.14,1.42],chest:[.08,1.18],fEl:[.34,1.28],fHa:[.5,1.34],bEl:[.2,1.2],bHa:[.36,1.18]});
const P_WALLFLAT=mk({head:[-.05,1.62],neck:[-.04,1.45],chest:[-.03,1.2],fEl:[-.12,1.24],fHa:[-.16,1.02],bEl:[-.2,1.24],bHa:[-.24,1.02]});
const P_PRESENT=mk({head:[.04,1.62],fEl:[.3,1.32],fHa:[.56,1.42],bEl:[-.16,1.12],bHa:[-.12,.96]});
const P_DRAG=mk({head:[-.22,1.44],neck:[-.16,1.3],chest:[-.1,1.06],pelvis:[0,.86],fEl:[-.4,1.0],fHa:[-.62,.9],bEl:[-.36,.96],bHa:[-.6,.86],fKn:[.14,.46],fFt:[.3,0],bKn:[-.16,.44],bFt:[-.34,0]});
const P_HUDDLE=mk({head:[0,1.5],neck:[0,1.36],chest:[0,1.14],fEl:[.2,1.2],fHa:[.02,1.3],bEl:[-.2,1.2],bHa:[-.02,1.3]});
/* 王师傅: flat cap, scarf, thermos — the veteran wearing a face. unmask 0→1 dissolves the disguise. */
function wangDraw(x,z,pose,t,o={}){if(!at3(x,z,o.y||0))return null;const um=o.unmask||0;
  const P=stick2({x:0,y:0,j:breathe(pose,t+3),front:true,eyes:'dot',mouth:o.mouth??'smile',core:true,look:o.look||[0,0],f:o.f||1,shadow:true,blink:blinkAt(t,7),alpha:o.alpha??1,col:um>0?`rgb(${Math.round(242-40*um)},${Math.round(239-20*um)},${Math.round(233)})`:C.white});
  const h=P(pose.head),hr=L(.15);G.save();G.globalAlpha*=(o.alpha??1);
  if(um<1){G.save();G.globalAlpha*=1-um;G.translate(0,-um*hr*2.2);G.fillStyle='#2A2F38';G.strokeStyle=C.white;G.lineWidth=Math.max(1.4,hr*.12);G.beginPath();G.ellipse(h[0],h[1]-hr*.62,hr*1.02,hr*.42,0,Math.PI,2*Math.PI);G.closePath();G.fill();G.stroke();
    G.beginPath();G.moveTo(h[0]-hr*.2*(o.f||1),h[1]-hr*.6);G.lineTo(h[0]+hr*1.45*(o.f||1),h[1]-hr*.5);G.stroke();G.restore();
    const n=P(pose.neck);G.save();G.globalAlpha*=1-um;G.strokeStyle='#B5483C';G.lineWidth=Math.max(2,hr*.28);G.beginPath();G.moveTo(n[0]-hr*.5,n[1]+hr*.05);G.lineTo(n[0]+hr*.5,n[1]+hr*.12);G.stroke();G.beginPath();G.moveTo(n[0]+hr*.3,n[1]+hr*.12);G.lineTo(n[0]+hr*.36,n[1]+hr*.9);G.stroke();G.restore()}
  if(o.thermos!==false){const hp=P(pose.fHa);G.fillStyle='#C9CED6';rr(hp[0]-hr*.22,hp[1]-hr*.7,hr*.44,hr*1.1,hr*.12);G.fill();G.fillStyle='#6D7480';G.fillRect(hp[0]-hr*.22,hp[1]-hr*.7,hr*.44,hr*.2);
    if(o.steam){for(let i=0;i<3;i++){const ph=(t*.8+i/3)%1;G.strokeStyle=`rgba(230,236,244,${.35*(1-ph)})`;G.lineWidth=Math.max(1,hr*.08);G.beginPath();G.moveTo(hp[0]+(i-1)*hr*.12,hp[1]-hr*.8-ph*hr*1.6);G.quadraticCurveTo(hp[0]+(i-1)*hr*.12+hr*.2,hp[1]-hr*1.0-ph*hr*1.6,hp[0]+(i-1)*hr*.12,hp[1]-hr*1.2-ph*hr*1.6);G.stroke()}}}
  if(um>0){glowPool(h[0],h[1],hr*4,'#9FD3F2',.18*um)}G.restore();rec(o.key||'wang',P,pose,false);return P}
function xbW(x,z,pose,t,o={}){if(!at3(x,z,o.y||0))return null;const P=xbaiDraw(0,0,pose,t,{neg:true,look:o.look||[0,0],eyes:o.eyes||'dot',mouth:o.mouth??mouthOf('xb',t,null,DLG),f:o.f||1,sweat:o.sweat||0,rot:o.rot||0,shadow:o.shadow??true,alpha:o.alpha??1});rec('xb',P,pose,false);return P}
function laoW(x,z,pose,t,o={}){if(!at3(x,z,o.y||0))return null;const P=laoli(0,0,pose,t,{eyes:o.eyes||'dot',look:o.look||[0,0],mouth:o.mouth??mouthOf('lao',t,null,DLG),front:true,f:o.f||1,rot:o.rot||0,sweat:o.sweat||0,shadow:o.shadow??true,alpha:o.alpha??1});rec('lao',P,pose,false);return P}
function feiW(x,z,pose,t,o={}){if(!at3(x,z,o.y||0))return null;const P=afei(0,pose,t,{front:o.front??true,f:o.f||1,look:o.look||[0,0],mouth:o.mouth??mouthOf('fei',t,'smirk',DLG),shadow:true,alpha:o.alpha??1});rec('fei',P,pose,false);return P}
/* breath clouds at a registered head */
function puff(k,t,off=0,a=1){const h=HD[k];if(!h)return;const ph=(t+off)%2.4;if(ph>1.2)return;const u=ph/1.2;glowPool(h.x+h.r*(1.2+u*1.6),h.y+h.r*.3-u*h.r*.6,h.r*(.7+u*1.4),'#DCE6F0',.22*(1-u)*a)}
