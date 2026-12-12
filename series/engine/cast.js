/* SERIES ENGINE · cast: the recurring characters (老李, 阿飞, 林) and the shared pose library. Poses are joint maps for stick2(); mk() overrides P_STILL. */
function snow(t,a=1){const r=rng(5);G.save();for(let i=0;i<70;i++){const sx=r()*W,sp=8+r()*18,y=((r()*H+t*sp)%(H+40))-20,x=(sx+Math.sin(t*.6+i)*14-CAM.ox*.08*(.5+r()))%W;G.fillStyle=`rgba(220,236,250,${(.08+.14*r())*a})`;G.beginPath();G.arc((x+W)%W,y,1+r()*1.6,0,7);G.fill()}G.restore()}
const P_PADDLE=ph=>({head:[.06,1.6],neck:[.05,1.43],chest:[.03,1.18],pelvis:[0,.94],fEl:[.22+.12*Math.cos(ph),1.28+.1*Math.sin(ph)],fHa:[.28+.32*Math.cos(ph),1.18+.3*Math.sin(ph)],bEl:[-.18-.12*Math.cos(ph+Math.PI),1.28+.1*Math.sin(ph+Math.PI)],bHa:[-.24-.32*Math.cos(ph+Math.PI),1.18+.3*Math.sin(ph+Math.PI)],fKn:[.08,.5],fFt:[.08,.04],bKn:[-.08,.5],bFt:[-.08,.04]});
const P_CATCH=mk({fEl:[.3,1.12],fHa:[.46,1.06],bEl:[.24,1.06],bHa:[.42,1.0],head:[.04,1.6]});
const P_HUG=mk({fEl:[.24,1.0],fHa:[.12,.96],bEl:[.2,.98],bHa:[.08,.94]});
const P_THROW=k=>lerpPose(mk({bEl:[.18,1.42],bHa:[.36,1.62],head:[.04,1.6]}),mk({bEl:[-.3,1.32],bHa:[-.6,1.3],head:[-.04,1.6]}),k);
function laoli(x,y,pose,t,o={}){const P=stick2({x,y,j:breathe(pose,t+2),front:true,eyes:'dot',core:true,...o});extras(P,pose,{tie:true,frizz:.5,t});return P}
function afei(x,pose,t,o={}){const P=stick2({x,y:0,j:pose,front:o.front??false,f:1,eyes:'dot',mouth:'smirk',core:true,...o});const h=P(pose.head),hr=L(.15);G.save();G.strokeStyle='#E8B85A';G.lineWidth=Math.max(1.4,L(.02));G.beginPath();G.moveTo(h[0]-hr,h[1]-hr*.15);G.lineTo(h[0]+hr,h[1]-hr*.15);G.stroke();G.fillStyle='rgba(232,184,90,.35)';for(const s of(o.front?[-1,1]:[1])){G.beginPath();G.arc(h[0]+s*hr*(o.front?.36:.55),h[1]-hr*.12,hr*.24,0,7);G.fill();G.stroke()}G.restore();return P}
function lin(x,pose,a=1,o={}){const P=stick2({x,y:0,j:pose,front:false,f:-1,col:'rgba(242,239,233,.45)',eyes:'none',core:false,noBloom:true,alpha:a,...o});const h=P(pose.head),hr=L(.15);G.save();G.globalAlpha=a*.5;G.strokeStyle='rgba(242,239,233,.6)';G.lineWidth=Math.max(1.2,L(.016));for(let i=0;i<5;i++){G.beginPath();G.moveTo(h[0]+hr*.3,h[1]-hr*.6+i*hr*.18);G.quadraticCurveTo(h[0]+hr*1.2,h[1]+hr*.2+i*hr*.1,h[0]+hr*1.0,h[1]+hr*1.3+i*hr*.12);G.stroke()}G.restore();return P}
const HD={};
function rec(k,P,pose,refl){if(refl||!P)return;const h=P(pose.head);HD[k]={x:h[0],y:h[1],r:L(.15)}}
const PAD=ph=>{const s=Math.sin(ph),c=Math.cos(ph);return{head:[.03*s,1.6-.025*Math.abs(s)],neck:[.02*s,1.44],chest:[.015*s,1.2],pelvis:[0,.94],
  fEl:[.26+.12*c,1.3+.1*s],fHa:[.3+.3*c,1.22+.3*s],bEl:[-.26-.12*c,1.3+.1*s],bHa:[-.3-.3*c,1.22+.3*s],fKn:[.09,.49],fFt:[.11,.03],bKn:[-.09,.49],bFt:[-.11,.03]}};
const WAVE=ph=>{const th=.55*Math.sin(ph);return mk({fEl:[.27,1.47],fHa:[.27+.36*Math.sin(th),1.47+.36*Math.cos(th)]})};
const CUP=mk({head:[0,1.64],fEl:[.25,1.36],fHa:[.11,1.56],bEl:[-.25,1.36],bHa:[-.11,1.56]});
const POINT=mk({fEl:[.32,1.42],fHa:[.64,1.5],head:[.02,1.62]});
const SHRUG=mk({fEl:[.3,1.12],fHa:[.44,1.36],bEl:[-.3,1.12],bHa:[-.44,1.36],head:[0,1.6]});
const THINK=mk({fEl:[.22,1.2],fHa:[.07,1.5],bEl:[-.1,1.12],bHa:[.14,1.16]});
const SIGH=mk({head:[0,1.54],neck:[0,1.39],chest:[0,1.16],fEl:[.15,1.1],fHa:[.12,.9],bEl:[-.16,1.1],bHa:[-.18,.8]});
const GRAB=mk({fEl:[.32,1.26],fHa:[.58,1.22],bEl:[.24,1.2],bHa:[.5,1.14],head:[.05,1.6]});
const LOOKDN=mk({head:[.02,1.57],fEl:[.22,1.2],fHa:[.3,1.32],bEl:[-.22,1.2],bHa:[-.3,1.32]});
const FIST=mk({fEl:[.26,1.14],fHa:[.07,1.24],head:[0,1.63]});
const HOLDBAG=mk({fEl:[.22,1.1],fHa:[.12,1.0],bEl:[-.2,1.1],bHa:[-.1,1.0]});
const PUSHP=k=>lerpPose(mk({chest:[-.05,1.18],head:[-.09,1.58],neck:[-.06,1.42],bEl:[-.34,1.2],bHa:[-.64,1.12],fEl:[-.24,1.22],fHa:[-.56,1.16],fKn:[.16,.46],bKn:[0,.44]}),mk({chest:[.04,1.2],head:[.06,1.6],bEl:[-.2,1.2],bHa:[-.4,1.0],fEl:[.1,1.2],fHa:[.2,1.1]}),k);
const hopY=(t,t0,d=.35,hgt=.14)=>t>t0&&t<t0+d?hgt*Math.sin(Math.PI*(t-t0)/d):0;
const CROUCH=mk({head:[.06,1.0],neck:[.05,.86],chest:[.04,.72],pelvis:[0,.52],fKn:[.26,.42],fFt:[.12,.03],bKn:[-.2,.4],bFt:[-.1,.03],fEl:[.22,.86],fHa:[.1,1.08],bEl:[-.18,.86],bHa:[-.06,1.08]});
const HOLDOUT=mk({chest:[.06,1.18],neck:[.09,1.42],head:[.12,1.58],fEl:[.36,1.02],fHa:[.62,.52],bEl:[.3,.98],bHa:[.56,.5]});
const BRACE=mk({chest:[.05,1.18],head:[.1,1.58],fEl:[.3,1.22],fHa:[.5,1.16],bEl:[.22,1.16],bHa:[.44,1.08]});
const PICKUP=mk({head:[.22,1.2],neck:[.18,1.06],chest:[.12,.92],pelvis:[0,.74],fKn:[.22,.4],fFt:[.18,.02],bKn:[-.12,.42],bFt:[-.14,.02],fEl:[.3,.66],fHa:[.36,.3],bEl:[.04,.7],bHa:[.08,.5]});
const HOLDCARD=mk({fEl:[.24,1.12],fHa:[.2,1.3],bEl:[-.12,1.12],bHa:[.12,1.28],head:[.02,1.58]});
