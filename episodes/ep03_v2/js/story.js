/* EP03 v2 · 「失重电梯」 — everything after the opening title (14.7 s → end). Film seconds throughout.
   Story: 小白 (probation night 3) shares the cab with a "老李" who weighs nothing; the real 老李 is on the phone.
   Physics is threaded as clues (Aclues) and one freeze (72 kg); the 复盘 explains the rest after he survives. */
/* ---------- poses ---------- */
const P_LOWER=mk({fEl:[.17,1.0],fHa:[.2,.86]});
const P_RUBLEG=mk({head:[.1,1.48],neck:[.08,1.34],chest:[.05,1.1],pelvis:[0,.9],fEl:[.22,.84],fHa:[.16,.58],bEl:[-.02,.88],bHa:[.06,.6]});
const P_HOPDIP=mk({head:[.02,1.44],neck:[.02,1.29],chest:[.01,1.05],pelvis:[0,.8],fKn:[.16,.42],bKn:[-.14,.42],fEl:[.2,.98],fHa:[.18,.8],bEl:[-.18,.98],bHa:[-.18,.8]});
const P_HOPUP=mk({fEl:[.24,1.22],fHa:[.3,1.06],bEl:[-.24,1.22],bHa:[-.3,1.06],fFt:[.11,-.04],bFt:[-.11,-.04]});
const P_REACH=mk({head:[.05,1.6],fEl:[.3,1.2],fHa:[.56,1.16],bEl:[-.18,1.12],bHa:[-.12,.96]});
const P_POINTB=mk({head:[.03,1.61],fEl:[.32,1.42],fHa:[.62,1.52],bEl:[-.18,1.12],bHa:[-.12,.96]});
const P_GESTURE=mk({head:[.04,1.6],fEl:[.3,1.12],fHa:[.56,1.2],bEl:[-.18,1.12],bHa:[-.14,.96]});
const P_GRABLO=mk({fEl:[.3,1.12],fHa:[.56,1.0],bEl:[.22,1.08],bHa:[.52,.96],head:[.05,1.6]});
const P_YANKLO=mk({head:[-.1,1.56],neck:[-.07,1.4],chest:[-.05,1.16],fEl:[.22,1.08],fHa:[.5,1.0],bEl:[.16,1.04],bHa:[.46,.96],fKn:[.14,.48],fFt:[.22,0],bKn:[-.12,.48],bFt:[-.2,0]});
const P_KNEELGRAB=mk({head:[.1,1.12],neck:[.08,.98],chest:[.05,.8],pelvis:[0,.56],fKn:[.26,.34],bKn:[-.2,.3],fFt:[.12,0],bFt:[-.3,.02],fEl:[.32,1.0],fHa:[.54,1.16],bEl:[.26,.96],bHa:[.5,1.1]});
const P_FLOATUP=mk({fEl:[.24,1.32],fHa:[.36,1.18],bEl:[-.24,1.32],bHa:[-.36,1.18],fFt:[.1,-.06],bFt:[-.12,-.03]});
const P_NOTE=mk({head:[.03,1.56],fEl:[.22,1.0],fHa:[.2,1.1],bEl:[-.06,1.0],bHa:[.08,1.08]});
const P_WRITE=mk({head:[.05,1.55],fEl:[.22,1.08],fHa:[.18,1.16],bEl:[-.08,1.1],bHa:[.08,1.2]});
const P_LANDCROUCH=mk({head:[.05,1.2],neck:[.04,1.05],chest:[.03,.86],pelvis:[0,.62],fKn:[.24,.38],bKn:[-.2,.36],fEl:[.28,.95],fHa:[.42,.78],bEl:[-.26,.95],bHa:[-.4,.78]});
/* ---------- the timeline (absolute film seconds) ---------- */
const S={A1:14.7,NUM:19.4,HOP:26.0,TURN:34.0,RULES:40.5,MUG:47.0,RIDE:50.0,FRZ:54.5,UNF:61.5,CALL2:65.5,HAND:72.5,R3:77.5,
  ROOF:84.5,HAIR:91.0,NOTE:97.0,ARR:107.0,HOLD:115.0,SNAP:115.3,RISE:117.0,HEAD:123.0,BET:134.0,FALL:137.6,AFTER:144.6,
  THINK:152.0,R1:155.5,R2:163.5,R3x:174.0,R4:182.5,R5:193.0,CODA:197.5,HEAVY:204.0,SIGN:210.0,STEP:215.5,SYS:221.0,CODEX:229.5,TEASE:235.5,END:237.6};
/* last try: physics time τ (from the snap) for film t — slow ×0.075 through the rise, frozen in his head, ×0.3 to the pull, real time through the brake */
function tauAt(t){if(t<S.SNAP)return 0;if(t<S.RISE)return (t-S.SNAP)/(S.RISE-S.SNAP)*.1;if(t<S.HEAD)return .1+(t-S.RISE)*.075;if(t<S.FALL)return .55;
  if(t<S.FALL+5)return .55+(t-S.FALL)*.3;return Math.min(2.05+(t-S.FALL-5),4.05)}
const PULL=2.0;
function fallAt(tau){const H0=45;if(tau<=PULL)return{h:H0-5*tau*tau,v:10*tau,a:-10};const u=tau-PULL,v0=20,h0=25;if(u>=2)return{h:5,v:0,a:0,stop:true};return{h:h0-v0*u+5*u*u,v:v0-10*u,a:10}}
/* ---------- dialogue, tags, clues, inner voice ---------- */
const DLG2=[['xb',15.3,16.3,'……马上到。'],['xb',17.0,17.9,'……保安。'],['lao',18.4,19.1,'哦。'],
  ['xb',26.1,26.9,'腿麻了。'],['lao',35.0,35.9,'腿麻了？'],['lao',37.2,39.3,'新人啊……想太多，不好。'],['lao',48.0,48.7,'放这儿。'],
  ['lao',64.0,65.3,'下去了，别怕。'],['lao',72.8,75.0,'信号不好，手机给我，我帮你看看。'],['xb',75.6,77.0,'……不用了，李哥。'],
  ['lao',77.9,80.6,'这条，记住。到时候，最后一秒，跳。'],['lao',81.2,83.8,'新人只要守规矩，就不会出事。'],
  ['lao',94.4,95.8,'……她怎么在这。'],['lao',102.4,104.3,'那个女人，害死过一个新人。'],['lao',104.6,106.6,'她写的字，一个都别信。'],
  ['lao',113.0,114.6,'到了。新人，下车吧。'],['lao',118.0,120.4,'记住——最后一秒，跳。'],
  ['xb',139.1,139.9,'一……'],['xb',141.7,142.35,'二——'],['xb',148.4,150.1,'果然。'],
  ['lao2',199.5,200.5,'小白！！'],['lao2',205.3,206.2,'你看什么？'],['xb',206.6,208.6,'没什么。李哥，你挺重的。'],
  ['lao2',212.1,214.0,'……这杯子，是老员工的。'],['lao2',214.2,215.8,'可他，早就不在了。'],['xb',216.1,217.8,'还有一件事我想不通。'],['xb',218.1,220.5,'车顶上的脚步声……秤一格都没动。']];
const TAGS2=[['lao2',202.4,'老李','夜班前辈 · 这次是本人',1]];
const CLUES=[{t0:20.0,n:'①',lab:'载重 60 kg · 两个人',note:['静止时：读数 = 秤上的总质量','两个成年人，应该 ≈ 120 kg']},
  {t0:29.9,n:'②',lab:'起跳瞬间：0.0 kg',note:['秤量的不是体重，是托住你的力 N','人离开秤 → N = 0']},
  {t0:45.2,n:'③',lab:'第三条上的咖啡渍',note:['有人在写这条守则的时候，','手边放着一杯咖啡']},
  {t0:48.8,n:'④',lab:'李哥的杯子 · No.1',note:['他把杯子塞进了紧急制动','（先记着）']},
  {t0:59.6,n:'⑤',lab:'显示 ▼ · 读数 72',note:['读数变大 → a 向上（超重）','从静止出发 → 电梯在往上走']},
  {t0:89.0,n:'⑥',lab:'车顶脚步 · 读数没动',note:['车顶上有人在走','载重却一格都没变'],open:true},
  {t0:101.0,n:'⑦',lab:'纸条：数到 2，拉闸',note:['和守则第三条，正好相反','写纸条的人，剪断了钢索？']}];
const INNER=[[19.6,21.3,'两个人，60 公斤。',W/2-160,150],[21.6,23.3,'有一个……不是人。',W/2-160,150],[23.6,25.7,'……会不会，是我？',W/2-160,150],
  [30.6,33.8,'那 60 kg……是我。',W/2-160,150],[41.3,42.9,'第二条：秤上的数字，不会说谎。',W/2,1018,46],[43.0,44.7,'……可它说，我旁边的人，没有重量。',W/2,1018,46],[51.0,52.7,'往下走，人应该变轻。',W/2-160,150],[52.9,54.4,'……它变重了。',W/2-160,150],
  [61.7,63.7,'从静止出发，a 向上——我们在往上走。',W/2-60,150,46],
  [123.5,125.1,'守则让我跳。',W/2,430,60],[125.25,126.85,'李哥让我跳。',W/2,430,60],[127.0,129.0,'剪断钢索的人，让我拉闸。',W/2,430,60],[129.2,131.9,'……一个想让我死的人，为什么要教我怎么活？',W/2,430,54]];
/* ---------- the cab, as a state ---------- */
const XA=-.38,LA=.46;
function leverAt(){const R=roomGeom();return[lerp(R.near.r,R.back.r,.47),Y(1.0)]}
let FALLH=45;
function corridorFall(x,y,w,h,t){G.fillStyle='#0A0B0D';G.fillRect(x,y,w,h);const pxm=h/2.1;G.save();
  for(let k=0;k<=16;k++){const rel=3*k-FALLH,yy=y+h-rel*pxm;if(yy<y-60||yy>y+h+60)continue;G.fillStyle='rgba(205,212,220,.35)';G.fillRect(x,yy,w,5);G.fillStyle='rgba(205,212,220,.08)';G.fillRect(x,yy+5,w,pxm*.4)}
  G.fillStyle='rgba(205,212,220,.12)';G.fillRect(x+w*.2,y,4,h);G.fillRect(x+w*.75,y,4,h);G.restore()}
function corridorLobby(x,y,w,h){G.fillStyle='#1A1D20';G.fillRect(x,y,w,h);glowPool(x+w/2,y+h*.3,w,'#E8EEF2',.25)}
function corridorTop(x,y,w,h,t){G.fillStyle='#020203';G.fillRect(x,y,w,h);const vx=x+w*.5,vy=y+h*.48;glowPool(vx,vy,170,'#C8D6E0',.16);glowPool(x+w*.24,y+h*.3,w*.3,'#E0473A',.12);
  G.strokeStyle='rgba(180,190,200,.14)';G.lineWidth=1.5;for(const[a,b]of[[0,0],[w,0],[0,h],[w,h]]){G.beginPath();G.moveTo(x+a,y+b);G.lineTo(vx+(a-w/2)*.12,vy+(b-h/2)*.12);G.stroke()}
  txt('▒▒区',x+w*.24,y+h*.32,{f:SERIF,w:900,sz:Math.round(h*.1),c:'rgba(240,80,64,.8)',al:'center',ls:6})}
function clipAt(P,pose,sc=1){const bh=P(pose.bHa);G.save();G.translate(bh[0]-L(.02),bh[1]);G.rotate(-.12);G.fillStyle='#E9E3D3';G.fillRect(-L(.09),-L(.14),L(.18),L(.24));G.fillStyle='#3A3530';G.fillRect(-L(.04),-L(.16),L(.08),L(.03));
  if(CAM.S>250)txt('交接单',0,-L(.06),{f:SANS,w:700,sz:Math.max(8,Math.round(L(.032))),c:'#3A3530',al:'center'});G.restore()}
function cab(t,st){const cctv=!!st.cctv;ROOM_NEAR=st.near??(cctv?1.62:2.5);const c=st.cam,sh=st.shake||[0,0];camC(c[0],c[1],c[2],sh[0],sh[1]);for(const k in HD)delete HD[k];
  if(st.fallH!=null)FALLH=st.fallH;
  roomLive(t,{light:st.light??1,disp:st.disp??'1',dispDir:st.dir??0,dispGlitch:st.glitch||0,doorOpen:st.door||0,corridor:st.corridor||null,between:!!st.between});
  if(!cctv&&st.grade!==false){G.fillStyle='rgba(0,0,0,.26)';G.fillRect(0,0,W,H)}
  const lp=leverAt(),lsc=cctv?.9:1.15;leverProp(lp[0],lp[1],st.lever?st.lever.k:0,1,{sc:lsc});
  if(st.lever&&st.lever.mug){const sh2=st.lever.rattle?Math.sin(t*60)*3:0;G.save();G.translate(lp[0]+16*lsc+sh2,lp[1]-14*lsc);G.rotate(-.55);mug(0,0,.75*lsc);G.restore()}
  // shadows
  for(const ch of[st.xb,st.lao,st.lao2]){if(!ch||ch.noShadow)continue;const h=Math.max(0,ch.y||0),a=.5*Math.exp(-h*3);const g=G.createRadialGradient(X(ch.x),Y(0),0,X(ch.x),Y(0),L(.4));g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');G.fillStyle=g;G.beginPath();G.ellipse(X(ch.x),Y(0)+2,L(.4),L(.07),0,0,7);G.fill()}
  const order=[st.lao,st.lao2,st.xb].filter(Boolean);
  for(const ch of order){
    if(ch===st.xb){const o=st.xb;const P=xbaiDraw(o.x,o.y||0,o.pose,t,{eyes:o.eyes||'dot',look:o.look||[0,0],mouth:mouthOf('xb',t,o.mouth||null,DLG2),neg:true,sweat:o.sweat||0,rot:o.rot||0,f:o.f||1,shadow:false});rec('xb',P,o.pose,false);
      if(o.clip!==false)clipAt(P,o.pose);if(o.phone){const hp=P(o.pose.fHa),s=clamp(CAM.S/330,.3,1.4)*.55*(o.phone==='ear'?.75:1);phone(hp[0]+L(.01),hp[1]-L(.02),s,o.phone==='ear'?-.5:-.08,t,{ring:!!o.ring,call:o.phone==='ear'||!!o.call})}
      if(o.note){const hp=P(o.pose.fHa);G.save();G.translate(hp[0],hp[1]-L(.05));G.rotate(-.1);G.fillStyle='#EFE9DA';G.fillRect(-L(.07),-L(.05),L(.14),L(.1));G.restore()}}
    else{const o=ch,key=ch===st.lao?'lao':'lao2';const P=laoli(o.x,o.y||0,o.pose,t,{eyes:o.eyes||'dot',look:o.look||[0,0],mouth:mouthOf(key,t,o.mouth||null,DLG2),front:true,f:o.f||1,rot:o.rot||0,alpha:o.alpha??1,sweat:o.sweat||0,glint:o.glint||1});rec(key,P,o.pose,false);
      if(o.mug){const mh=P(o.pose.fHa);G.save();G.translate(mh[0]+L(.02),mh[1]+L(.03));mug(0,0,clamp(CAM.S/330,.3,1.3)*1.2);G.restore()}
      if(o.board){const mh=P(o.pose.bHa);G.save();G.translate(mh[0],mh[1]);G.rotate(-.2);G.fillStyle='#E9E3D3';G.fillRect(-L(.09),-L(.12),L(.18),L(.22));G.restore()}}}
  for(const p of st.props||[]){const px=X(p.x),py=Y(p.y);if(p.type==='mug'){G.save();G.translate(px,py);G.rotate(p.rot||0);mug(0,0,clamp(CAM.S/330,.3,1.3)*1.2);G.restore()}
    else if(p.type==='phone')phone(px,py,clamp(CAM.S/330,.3,1.4)*.55,p.rot||0,t,{call:true});
    else if(p.type==='paper'){G.save();G.translate(px,py);G.rotate(p.rot||0);G.fillStyle='#EFE9DA';G.fillRect(-L(.06),-L(.045),L(.12),L(.09));G.strokeStyle='rgba(60,50,40,.5)';G.lineWidth=1;for(let i=0;i<3;i++){G.beginPath();G.moveTo(-L(.045),-L(.02)+i*L(.018));G.lineTo(L(.045),-L(.02)+i*L(.018));G.stroke()}G.restore()}}
  if(st.sparks>0){const R=roomGeom(),dw=(R.back.r-R.back.l)*.66,dl=(R.back.l+R.back.r)/2-dw/2,r=rng(Math.floor(t*30));for(let i=0;i<40;i++){const x=dl+dw*(r()<.5?.02:.98)+(r()-.5)*30,y=R.back.t+r()*(R.back.b-R.back.t);G.fillStyle=`rgba(255,${170+r()*70},90,${st.sparks*r()})`;G.fillRect(x,y-r()*60,3,14+r()*40)}
    glowPool(dl,(R.back.t+R.back.b)/2,520,'#FFB060',.22*st.sparks);glowPool(dl+dw,(R.back.t+R.back.b)/2,520,'#FFB060',.22*st.sparks)}
  if(st.red){G.save();G.globalCompositeOperation='multiply';G.globalAlpha=st.red;G.fillStyle='#FF3A2A';G.fillRect(0,0,W,H);G.restore();glowPool(W/2,80,700,'#FF3020',.12*st.red)}
  if(st.dark)G.fillStyle=`rgba(0,0,0,${st.dark})`,G.fillRect(0,0,W,H);
  if(st.flash)G.fillStyle=`rgba(255,255,255,${st.flash})`,G.fillRect(0,0,W,H);
  return{lp}}
/* ---------- inserts (screen space) ---------- */
function steelBG(k=1){G.fillStyle=`rgb(${30*k},${33*k},${37*k})`;G.fillRect(0,0,W,H);G.save();G.globalAlpha=.07;G.fillStyle='#E8F0F6';for(let i=0;i<90;i++)G.fillRect(i*W/90,0,1,H);G.restore();glowPool(W*.45,H*.3,1100,'#DCE6EE',.1)}
function rulesSheet(t,u,{push=0,ring=1,rule4=0,dim=0,hl=0}={}){steelBG(.9);const sc=1+push*.18,cx=W/2,cy=H/2+20;G.save();G.translate(cx,cy);G.scale(sc,sc);G.rotate(-.012);
  const w=1180,h=640;G.fillStyle='rgba(0,0,0,.4)';G.fillRect(-w/2+14,-h/2+18,w,h);G.fillStyle='#E9E4D8';G.fillRect(-w/2,-h/2,w,h);G.fillStyle='rgba(120,100,70,.06)';for(let i=0;i<8;i++)G.fillRect(-w/2,-h/2+i*80,w,1);
  G.fillStyle='#B8342A';G.fillRect(-w/2,-h/2,w,70);txt('SYSTEM · 电梯区 · 乘梯守则',-w/2+36,-h/2+48,{f:SANS,w:900,sz:34,c:'#F6F3EC',ls:4});
  if(hl>0){G.save();G.globalAlpha=.32*clamp(hl*3,0,1);G.fillStyle=CHALK;G.fillRect(-w/2+50,-h/2+170+110-46,640*eout(clamp(hl,0,1)),62);G.restore()}const rows=['一、楼层显示，不一定是真的。','二、秤上的数字，不会说谎。','三、若读数归零——落地前最后一秒，起跳。'];rows.forEach((r,i)=>txt(r,-w/2+60,-h/2+170+i*110,{f:SERIF,w:900,sz:50,c:'#1C1A17'}));
  if(ring>0){G.save();G.globalAlpha=.55*ring;G.strokeStyle='#7A5530';G.lineWidth=9;G.beginPath();G.arc(w/2-200,-h/2+400,62,.2,5.6);G.stroke();G.globalAlpha=.2*ring;G.lineWidth=3;G.beginPath();G.arc(w/2-196,-h/2+404,50,.5,5.9);G.stroke();G.restore()}
  if(rule4>0){const s4='四、林是凶手。',n=[...s4].length;txt([...s4].slice(0,Math.ceil(n*rule4)).join(''),-w/2+60,-h/2+500,{f:SERIF,w:900,sz:56,c:'#B8342A'})}
  G.restore();if(dim)fade(dim)}
const ROOF_STEPS=[85.3,85.95,86.6,87.25];
function hatchInsert(t,u,{hair=0,dust=0,face=0,shake=0,open=0,walk=false}={}){let sk=shake;if(walk)for(const ts of ROOF_STEPS){const d=t-ts;if(d>=0&&d<.25)sk=Math.max(sk,.7*(1-d/.25))}const sx=Math.sin(t*70)*10*sk;G.fillStyle='#16181B';G.fillRect(0,0,W,H);G.save();G.translate(sx,0);
  G.save();G.globalAlpha=.06;G.fillStyle='#E8F0F6';for(let i=0;i<60;i++)G.fillRect(0,i*H/60,W,1);G.restore();glowPool(W/2,H*.85,900,'#DDE6EE',.1);
  const hw=760,hh=520,hx=W/2-hw/2,hy=H/2-hh/2-40;G.strokeStyle='rgba(200,208,216,.55)';G.lineWidth=5;G.strokeRect(hx,hy,hw,hh);G.strokeStyle='rgba(200,208,216,.25)';G.lineWidth=2;G.strokeRect(hx+18,hy+18,hw-36,hh-36);
  for(const[px,py]of[[hx+40,hy+40],[hx+hw-40,hy+40],[hx+40,hy+hh-40],[hx+hw-40,hy+hh-40]]){G.fillStyle='rgba(200,208,216,.5)';G.beginPath();G.arc(px,py,8,0,7);G.fill()}
  txt('检修口 · 请勿打开',W/2,hy+hh+70,{f:SANS,w:700,sz:30,c:'rgba(220,226,232,.45)',al:'center',ls:4});
  // the seam along the near edge
  const seamY=hy+hh;G.fillStyle='#000';G.fillRect(hx,seamY-4,hw,8+open*hh*.25);
  if(open>0){G.fillStyle='#000';G.fillRect(hx,hy,hw,hh*open)}
  if(walk){const k=clamp((t-85.2)/2.6,0,1),cx=hx-200+k*(hw+400);G.save();G.beginPath();G.rect(hx,hy-20,hw,hh+40);G.clip();const g=G.createLinearGradient(cx-260,0,cx+260,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');G.fillStyle=g;G.fillRect(cx-260,hy-20,520,hh+40);G.restore();
    G.save();G.globalAlpha=.5;G.fillStyle='#E8EEF2';G.fillRect(hx,seamY-2,Math.max(0,cx-200-hx),3);G.fillRect(cx+200,seamY-2,Math.max(0,hx+hw-cx-200),3);G.restore()}
  if(dust>0){const r=rng(31);for(let i=0;i<40;i++){const x0=hx+r()*hw,s=((t*1.2+r())%1.4);G.fillStyle=`rgba(230,230,220,${.5*dust*(1-s/1.4)})`;G.fillRect(x0,seamY+s*s*500,2,2)}}
  if(hair>0){G.save();G.strokeStyle='#050506';G.lineCap='round';for(let i=0;i<16;i++){const x0=W/2-150+i*20,len=hair*(300+70*Math.sin(i*1.7)),sw=Math.sin(t*1.1+i*.7)*20;G.lineWidth=5+(i%3);G.beginPath();G.moveTo(x0,seamY);G.quadraticCurveTo(x0+sw,seamY+len*.5,x0+sw*1.6,seamY+len);G.stroke()}G.restore()}
  if(face>0){const fx=W/2,fy=hy+hh*.62;G.save();G.globalAlpha=face;G.fillStyle='#030304';G.beginPath();G.ellipse(fx,fy-10,150,170,0,0,7);G.fill();G.fillStyle='#DCE2E7';G.beginPath();G.ellipse(fx,fy+10,78,98,0,0,7);G.fill();glowPool(fx,fy+10,180,'#DCE2E7',.12);
    G.strokeStyle='#030304';G.lineCap='round';for(const sd of[-1,1])for(let i=0;i<8;i++){const x0=fx+sd*(60+i*10);G.lineWidth=7;G.beginPath();G.moveTo(x0,fy-120);G.quadraticCurveTo(x0+sd*14,fy+80,x0+sd*(6+i*3),fy+330+i*12);G.stroke()}
    G.fillStyle='#030304';G.beginPath();G.ellipse(fx,fy-75,92,48,0,Math.PI,0);G.fill();G.restore()}
  G.restore()}
function noteInsert(t,u,k){G.fillStyle='#0B0D10';G.fillRect(0,0,W,H);glowPool(W/2,H/2,900,'#F2E6C8',.08);G.save();G.translate(W/2,H/2+(1-eout(k))*60);G.rotate(-.04);G.globalAlpha=clamp(k*2,0,1);
  G.fillStyle='rgba(0,0,0,.45)';G.fillRect(-520+12,-170+16,1040,340);G.fillStyle='#EFE9DA';G.fillRect(-520,-170,1040,340);G.strokeStyle='rgba(120,100,70,.25)';G.lineWidth=2;G.beginPath();G.moveTo(-520,0);G.lineTo(520,4);G.stroke();
  const l1='读数归零，别跳。',l2='数到 2，拉闸。',kk=clamp((u-.3)/1.6,0,1),n1=[...l1].length,n2=[...l2].length,tot=n1+n2,sh=Math.ceil(tot*kk);
  txt([...l1].slice(0,Math.min(n1,sh)).join(''),-430,-30,{f:SERIF,w:900,sz:78,c:'#1A1714'});txt([...l2].slice(0,Math.max(0,sh-n1)).join(''),-430,90,{f:SERIF,w:900,sz:78,c:'#8E2A20'});G.restore()}
function loadBig(val,a,{y=H/2+80,col=null,lab='载重',x=W/2}={}){if(a<=0)return;const z=val<.05,c=col||(z?'#FF6A5C':val>61?CHALK:val<59?A_N:A_W);G.save();G.globalAlpha=a;G.fillStyle='rgba(4,6,8,.82)';rr(x-330,y-210,660,280,22);G.fill();G.restore();
  txt(lab,x,y-150,{f:SANS,w:700,sz:32,c:'rgba(242,239,233,.6)',al:'center',ls:8,a});txt(val.toFixed(1),x-30,y+10,{f:MONO,w:700,sz:180,c:c,al:'center',a});txt('kg',x+250,y+10,{f:MONO,w:700,sz:56,c:'rgba(242,239,233,.7)',al:'center',a})}
function glitchTag(h,t,real,a=1){if(!h||a<=0)return;const gl=Math.floor(t*18)%3===0,nm=gl?'？？？':real,col=gl?'#FF6A5C':ICE;const bx=h.x+h.r+80,by=h.y-50;G.save();G.globalAlpha=a;G.strokeStyle=col;G.lineWidth=2;G.beginPath();G.moveTo(h.x+h.r,h.y);G.lineTo(bx,by+40);G.stroke();G.fillStyle='rgba(6,10,14,.9)';rr(bx,by,300,100,10);G.fill();G.fillStyle=col;G.fillRect(bx,by,6,100);G.restore();
  txt(nm,bx+24,by+50,{f:SERIF,w:900,sz:44,c:'#F6F3EC',a,});txt(gl?'▒▒▒▒ · ▒▒':'夜班前辈 · 入职 9 年',bx+24,by+88,{f:SANS,w:700,sz:26,c:col,a})}
function hud(t,{load=null,loadPulse=0,cctv=false,clues=true,tc=3*3600+2*60+20,loadA=1}={}){if(cctv)Acctvhud(1,t,{tc});if(load!=null)heroScale(load,.92*loadA,{lab:'载重',big:76,x:96,y:H-120,pulse:loadPulse});if(clues)Aclues(t,CLUES,1)}
/* ---------- segment helpers ---------- */
const SEGS2=[];function seg2(t0,t1,o){SEGS2.push({t0,t1,...o})}
const CAM_MED=[0,1.18,480],CAM_WIDE=[0,1.05,380],CAM_2S=[.04,1.3,580];
function baseSt(t){return{cam:CAM_MED,xb:{x:XA,y:0,pose:P_LOWER,look:[.6,0],phone:'hand'},lao:{x:LA,y:0,pose:P_MUG2,look:[-.5,0],mouth:'smile',mug:true},lever:{k:0}}}
/* ===== ACT 1 · 试探 ===== */
// the lights stutter back; the lie
seg2(S.A1,S.NUM,{scene(t,u){const st=baseSt(t);st.light=u<.4?(Math.floor(t*20)%2?.2:.7):1;st.xb.pose=u<1.7?P_PEAR:P_LOWER;st.xb.phone=u<1.7?'ear':'hand';st.xb.look=u<2.2?[.9,.1]:[.7,0];st.xb.eyes='wide';st.xb.sweat=1;
    st.lao.look=[-.8,0];st.lao.mouth='smile';st.cam=[0,1.18,lerp(470,490,u/4.7)];cab(t,st);return{}},
  ui(t,u){hud(t,{load:60,loadA:ease((u-3.6)/.6)});bubbles(t,DLG2)}});
// the number: inner voice, clue ①
seg2(S.NUM,S.HOP,{scene(t,u){const st=baseSt(t);st.cam=[-.2,1.3,lerp(520,640,ease(u/6.6))];st.xb.look=u<2?[0,.6]:u<4?[.6,.1]:[0,.9];st.xb.eyes=u>4?'wide':'dot';st.xb.sweat=1;cab(t,st);return{}},
  ui(t,u){hud(t,{load:60,loadPulse:u<1.6?.5+.5*Math.sin(t*8):0});Ainner(t,INNER)}});
// the hop: a slow-motion experiment on the load cell
function hopPhase(u){// returns {y, pose, load}: dip 1.0–1.2 real, then ×0.2 slow push/air/land, then real
  if(u<1.0)return{y:0,pose:u<.2?P_LOWER:P_RUBLEG,load:60};if(u<1.2)return{y:0,pose:lerpPose(P_LOWER,P_HOPDIP,(u-1)/.2),load:60-6*(u-1)/.2};
  if(u<1.95)return{y:0,pose:lerpPose(P_HOPDIP,P_HOPUP,(u-1.2)/.75),load:54+24*Math.sin(Math.PI*(u-1.2)/.75*.5)};
  if(u<3.15){const s=(u-1.95)/1.2;return{y:.072*4*s*(1-s),pose:P_HOPUP,load:0}}if(u<3.65){const s=(u-3.15)/.5;return{y:0,pose:lerpPose(P_HOPDIP,P_LOWER,s),load:60+30*Math.sin(Math.PI*s)*(1-s*.3)}}return{y:0,pose:P_LOWER,load:60}}
seg2(S.HOP,S.TURN,{scene(t,u){const st=baseSt(t),h=hopPhase(u);st.cam=CAM_WIDE;st.xb.y=h.y;st.xb.pose=h.pose;st.xb.look=[0,.8];st.xb.phone=null;st.xb.clip=true;st.lao.look=[-.7,.4];cab(t,st);return{}},
  ui(t,u){const h=hopPhase(u),slow=u>=1.2&&u<3.65;const big=u>=1.1&&u<4.2;hud(t,{load:h.load,loadPulse:slow?.6:0,clues:!big});if(slow)Achips([['慢放 ×0.2',1]],W/2,110,1,{sz:30});
    if(big)loadBig(h.load,ease((u-1.1)/.2)*(1-ease((u-3.9)/.3)),{y:H-150,x:W-380,lab:u<1.2?'载重':u<1.95?'蹬地 · N > mg':u<3.15?'腾空 · N = 0':u<3.65?'落地 · 缓冲':'载重'});bubbles(t,DLG2);Ainner(t,INNER)}});
// 老李 turns: 「腿麻了？」「新人啊……想太多，不好。」
seg2(S.TURN,S.RULES,{scene(t,u){const st=baseSt(t);st.cam=[.05,1.35,lerp(560,620,ease(u/6.5))];st.xb.phone=null;st.xb.eyes='wide';st.xb.look=[.9,0];st.xb.sweat=1;
    st.lao.look=u<.9?[-.8*ease(u/.9)-.2,0]:[-1,0];st.lao.mouth='smile';cab(t,st);return{}},
  ui(t,u){hud(t,{load:60});bubbles(t,DLG2)}});
// the rules on the wall (insert): clue ③ the coffee ring
seg2(S.RULES,S.MUG,{scene(t,u){rulesSheet(t,u,{push:ease(u/6.5),ring:clamp((u-4.1)/.5,0,1),hl:(u-.8)/.5});if(u<.25)fade(1-u/.25);return{}},
  ui(t,u){Aclues(t,CLUES,1);Ainner(t,INNER)}});
// the mug goes into the brake housing (CCTV)
seg2(S.MUG,S.RIDE,{cctv:()=>1,scene(t,u){const st=baseSt(t);st.cctv=true;st.cam=[0,1.05,300];st.xb.phone='hand';st.xb.look=[1,0];const lp0=(()=>{ROOM_NEAR=1.62;camC(0,1.05,300);return leverAt()})();const lx=Xi(lp0[0])-.56;
    const k=u<.8?ease(u/.8):u<1.8?1:1-ease((u-1.8)/.8);st.lao.x=lerp(LA,lx,k);st.lao.pose=u<.8?walkPose(u*10):u<1.8?P_GRABLO:u<2.6?walkPose(u*10):P_MUG2;st.lao.mug=u<1.3;st.lao.look=[1,.2];st.lever={k:0,mug:u>=1.3};cab(t,st);return{}},
  ui(t,u){hud(t,{load:60,cctv:true});bubbles(t,DLG2)}});
const Xi=px=>(px-CAM.ox-CAM.sx)/CAM.S;
// the ride: display ▼, the load says 72
seg2(S.RIDE,S.FRZ,{scene(t,u){const st=baseSt(t);st.lao.mug=false;st.lao.pose=P_STILL;st.lever={k:0,mug:true};st.xb.phone='hand';st.disp=u<1.5?'1':'B1';st.dir=-1;st.shake=u>.2&&u<.6?[Math.sin(t*60)*5,Math.cos(t*50)*4]:[0,0];
    st.cam=[-.1,1.25,lerp(500,560,ease(u/4.5))];st.xb.look=u<1?[0,-.4]:[0,.85];st.xb.eyes='wide';cab(t,st);return{}},
  ui(t,u){hud(t,{load:u<.3?60:72,loadPulse:u>=.3&&u<1.2?1-ease((u-.3)/.9):0});Ainner(t,INNER)}});
// FREEZE: 超重 / 失重 — the core idea, 7 s, over the frozen frame
seg2(S.FRZ,S.UNF,{scene(t,u){const st=baseSt(S.FRZ-.1);st.lao.pose=P_STILL;st.lao.mug=false;st.lever={k:0,mug:true};st.xb.phone='hand';st.disp='B1';st.dir=-1;st.cam=[lerp(-.1,.62,ease(u/.6)),1.25,560];st.xb.look=[0,.85];st.xb.eyes='wide';cab(S.FRZ-.1,st);
    const k=ease(u/.3);G.save();G.globalCompositeOperation='saturation';G.globalAlpha=.85*k;G.fillStyle='hsl(0,0%,50%)';G.fillRect(0,0,W,H);G.restore();G.fillStyle=`rgba(3,5,8,${.55*k})`;G.fillRect(0,0,W,H);
    const P=HD.xb;if(P){const cx=X(XA),gy0=Y(1.0);Aarrow(cx-90,gy0,cx-90,gy0+L(.6),A_G,'G',ease((u-.5)/.4),{side:-1});Aarrow(cx+90,Y(0),cx+90,Y(0)-L(.72),A_N,'N',ease((u-.8)/.4),{side:1})}return{}},
  ui(t,u){Abrk(ease(u/.3),{left:'定格 · 慢放分析',right:'显示 ▼ · 读数 72'});const x=1400;
    Aform(['N',' = ','m','(','g',' + ','a',')'],x,250,ease((u-.4)/.3),{sz:76});
    Achips([['a 向上 → N 变大 → 超重',u>1.3?1:0]],x,350,ease((u-1.2)/.3),{sz:32});Achips([['a 向下 → N 变小 → 失重',u>1.8?4:0]],x,430,ease((u-1.7)/.3),{sz:32});
    Aform([{s:'72',v:'72',k:9,c:CHALK},' = 60 × (10 + ',{s:'a',v:'2',k:(u-3.0)/.3,c:CHALK},') / 10'],x,560,ease((u-2.6)/.3),{sz:54});
    Acap('a = +2 m/s²，方向向上',x,625,ease((u-3.3)/.3),{c:CHALK,sz:34});
    if(u>4.2)Ahead('体重没变，变的是托住你的力。',800,ease((u-4.2)/.3)*(1-ease((u-6.7)/.3)),{sz:52,acc:'托住你的力',accCol:CHALK,x:W/2-40});
    heroScale(72,1,{lab:'载重',big:76,x:96,y:H-120})}});
// unfreeze: "we're going UP"; the load settles to 60 (cruising)
seg2(S.UNF,S.CALL2,{scene(t,u){const st=baseSt(t);st.lao.pose=P_STILL;st.lao.mug=false;st.lever={k:0,mug:true};st.xb.phone='hand';st.disp='B2';st.dir=-1;st.cam=[0,1.2,lerp(560,500,ease(u/4))];st.xb.look=u<2.2?[0,.85]:[.9,0];st.xb.eyes='wide';st.lao.look=[-.9,0];st.lao.mouth='smile';cab(t,st);return{}},
  ui(t,u){hud(t,{load:u<1.5?72:60});Ainner(t,INNER);bubbles(t,DLG2)}});
// the second call: the real 老李 — then static
const CALL2_LINE='别坐那部电梯！上一个坐它的新人，零四一六——';
seg2(S.CALL2,S.HAND,{scene(t,u){const st=baseSt(t);st.lao.pose=P_STILL;st.lao.mug=false;st.lever={k:0,mug:true};st.disp='B2';st.dir=-1;st.xb.phone=u<.8?'hand':'ear';st.xb.ring=u<.8;st.xb.pose=u<.8?P_PLOOK:P_PEAR;st.xb.eyes='wide';st.xb.look=u<.8?[.25,.85]:[.5,0];
    st.lao.look=[-.9,0];st.lao.mouth='smile';st.cam=[0,1.2,lerp(500,560,ease(u/7))];if(u>4.3&&u<5.1)st.light=Math.floor(t*25)%2?.4:1;cab(t,st);return{}},
  ui(t,u){hud(t,{load:60});const h=HD.xb;if(h&&u>1.1&&u<5.2){const kk=clamp((u-1.1)/.15,0,1)*clamp((5.2-u)/.15,0,1);const n=[...CALL2_LINE].length,shown=[...CALL2_LINE].slice(0,Math.ceil(n*clamp((u-1.1)/2.4,0,1))).join('');
    G.save();G.font=`900 46px ${SERIF}`;const w=G.measureText(CALL2_LINE).width+120;G.restore();const cx=clamp(h.x+40,w/2+40,W-w/2-40),cy=Math.max(100,h.y-200);G.save();G.globalAlpha=kk;G.fillStyle='rgba(8,12,18,.94)';rr(cx-w/2,cy-48,w,96,22);G.fill();G.strokeStyle=ICE;G.lineWidth=2.5;rr(cx-w/2,cy-48,w,96,22);G.stroke();G.restore();
    const jx=u>3.6?(Math.floor(t*30)%3)*4:0;txt(shown,cx-w/2+60+jx,cy+16,{f:SERIF,w:900,sz:46,c:u>3.6?'rgba(221,239,255,.55)':'#DDEFFF',a:kk})}
    if(u>4.3&&u<5.3){G.save();const r=rng(Math.floor(t*30));G.globalAlpha=.35;for(let i=0;i<40;i++){G.fillStyle='#CFE0EE';G.fillRect(r()*W,r()*H,40+r()*200,2)}G.restore()}
    if(u>5.3){const h2=HD.xb;if(h2)txt('通话中断',h2.x+110,h2.y-130,{f:SANS,w:700,sz:30,c:'#FF6A5C',a:ease((u-5.3)/.2)})}}});
// "give me the phone"
seg2(S.HAND,S.R3,{scene(t,u){const st=baseSt(t);st.lever={k:0,mug:true};st.lao.mug=false;st.disp='B2';st.dir=-1;st.cam=CAM_2S;st.xb.phone='hand';st.xb.pose=u<3.2?P_LOWER:mk({fEl:[.12,1.0],fHa:[.0,.95]});st.xb.eyes='wide';st.xb.look=[.9,0];st.xb.sweat=1;
    st.lao.f=-1;st.lao.pose=u<.6?lerpPose(P_STILL,P_REACH,ease(u/.6)):u<4.4?P_REACH:lerpPose(P_REACH,P_STILL,ease((u-4.4)/.5));st.lao.look=[1,.1];st.lao.mouth='smile';cab(t,st);return{}},
  ui(t,u){hud(t,{load:60});bubbles(t,DLG2)}});
// the kindness that kills: rule three
seg2(S.R3,S.ROOF,{scene(t,u){const st=baseSt(t);st.lever={k:0,mug:true};st.lao.mug=false;st.disp='B2';st.dir=-1;st.cam=[-.05,1.3,lerp(560,640,ease(u/7))];st.xb.phone='hand';st.xb.eyes='wide';st.xb.look=[.9,-.1];
    st.lao.x=lerp(LA,LA-.12,ease(u/.8));st.lao.f=-1;st.lao.pose=u<3.4?P_POINTB:P_STILL;st.lao.look=u<3.4?[1,-.3]:[1,0];st.lao.mouth='smile';cab(t,st);return{}},
  ui(t,u){hud(t,{load:60});bubbles(t,DLG2)}});
/* ===== ACT 2 · 车顶 ===== */
seg2(S.ROOF,S.HAIR,{scene(t,u){if(u>=1.1&&u<3.7){hatchInsert(t,u,{dust:1,walk:true});return{}}const st=baseSt(t);st.lever={k:0,mug:true};st.lao.mug=false;st.disp='B2';st.dir=-1;st.cam=CAM_MED;st.xb.phone='hand';st.xb.eyes='wide';st.xb.look=[0,-1];st.lao.look=[0,-1];st.lao.mouth='smile';
    st.shake=u<.5?[Math.sin(t*70)*9,Math.cos(t*60)*6]:[0,0];cab(t,st);return{}},
  ui(t,u){hud(t,{load:60,loadPulse:u>3.9&&u<4.8?.5+.5*Math.sin(t*10):0,loadA:u>=1.1&&u<3.7?0:1});if(u>3.9&&u<6.3)Acap('车顶有人在走——载重，一格都没动。',W/2-160,H-190,ease((u-3.9)/.3)*(1-ease((u-6.0)/.3)),{sz:38,c:CHALK})}});
seg2(S.HAIR,S.NOTE,{scene(t,u){if(u<2.6){hatchInsert(t,u,{hair:ease(u/2.2)});return{}}const st=baseSt(t);st.lever={k:0,mug:true};st.lao.mug=false;st.disp='B2';st.dir=-1;st.cam=[.35,1.45,700];st.lao.look=[0,-1];st.lao.mouth=u<3.0?'smile':'flat';st.lao.eyes=u<3.0?'dot':'wide';st.xb.phone='hand';cab(t,st);return{}},
  ui(t,u){if(u<2.6){if(u>.6){const kk=ease((u-.6)/.3)*(1-ease((u-2.3)/.3));G.save();G.globalAlpha=kk;G.strokeStyle=ICE;G.lineWidth=2;G.beginPath();G.moveTo(W/2+120,H/2+260);G.lineTo(W/2+300,H/2+200);G.stroke();G.fillStyle='rgba(6,10,14,.9)';rr(W/2+300,H/2+140,520,120,10);G.fill();G.fillStyle=ICE;G.fillRect(W/2+300,H/2+140,6,120);G.restore();
      txt('林',W/2+326,H/2+196,{f:SERIF,w:900,sz:46,c:'#F6F3EC',a:kk});txt('员工 0416 · 已"转岗"',W/2+326,H/2+240,{f:SANS,w:700,sz:30,c:ICE,a:kk})}return}
    hud(t,{load:60});bubbles(t,DLG2)}});
// the note drifts down
seg2(S.NOTE,S.ARR,{scene(t,u){if(u>=2.0&&u<5.0){noteInsert(t,u-2.0,clamp((u-2.0)/.4,0,1));return{}}const st=baseSt(t);st.lever={k:0,mug:true};st.lao.mug=false;st.disp='B2';st.dir=-1;st.cam=CAM_MED;st.xb.phone=null;st.xb.eyes='wide';st.lao.mouth='flat';
    if(u<1.6){const k=u/1.6;st.props=[{type:'paper',x:XA+.3+.12*Math.sin(u*5),y:2.4-1.2*k,rot:Math.sin(u*4)*.5}];st.xb.look=[.2,-.6];st.lao.look=[-.2,-.6]}else if(u<2.0){st.xb.pose=P_NOTE;st.xb.note=true;st.xb.look=[0,.7]}
    else{st.xb.pose=u<9.6?P_NOTE:P_LOWER;st.xb.note=u<9.6;st.xb.look=[.9,0];st.lao.f=-1;st.lao.look=[1,.3];st.lao.pose=P_STILL;st.cam=CAM_2S}cab(t,st);return{}},
  ui(t,u){if(u>=2.0&&u<5.0)return;hud(t,{load:60});bubbles(t,DLG2)}});
// arrival: 60 → 48 (still rising, yet 失重) → 60; ▒▒; the doors part
seg2(S.ARR,S.HOLD,{scene(t,u){const st=baseSt(t);st.lever={k:0,mug:true};st.lao.mug=false;st.xb.phone='hand';st.cam=[.1,1.15,lerp(470,430,ease(u/8))];
    st.disp=u<2.9?'B2':u<4.0?(Math.floor(t*14)%2?'▒▒':'B2'):'▒▒';st.glitch=u>2.9&&u<4?1:0;st.dir=0;st.door=u<4.3?0:ease((u-4.3)/1.4)*.9;st.corridor=corridorTop;
    const back=ease((u-4.5)/1.0);st.xb.x=lerp(XA,.62,back);st.xb.pose=u>4.5&&u<5.5?walkPose(u*9):P_LOWER;st.xb.look=u<4.3?[0,.8]:[-.3,-.3];st.xb.eyes='wide';
    st.lao.x=lerp(LA,-.05,back);st.lao.f=1;st.lao.pose=u<6?P_STILL:P_GESTURE;st.lao.look=u<6?[0,-.2]:[1,0];st.lao.mouth='smile';cab(t,st);return{}},
  ui(t,u){const ld=u<.6?60:u<3.8?48:60;hud(t,{load:ld,loadPulse:u>.6&&u<1.6?.6:0});
    if(u>.7&&u<2.75){const kk=ease((u-.7)/.25)*(1-ease((u-2.45)/.3));G.save();G.globalAlpha=.8*kk;G.fillStyle='rgba(4,6,8,.85)';rr(W/2-330,H-262,660,160,22);G.fill();G.restore();Acap('减速上升 · 失重',W/2,H-210,kk,{c:A_N,sz:36});Achips([['失重 ≠ 往下走：看 a，不看 v',4]],W/2,H-140,kk,{sz:32})}
    bubbles(t,DLG2)}});
// a held breath
seg2(S.HOLD,S.SNAP,{scene(t,u){const st=baseSt(t);st.lever={k:0,mug:true};st.lao.mug=false;st.cam=[.1,1.15,430];st.disp='▒▒';st.door=.9;st.corridor=corridorTop;st.xb.x=.62;st.lao.x=-.05;st.lao.pose=P_GESTURE;st.lao.look=[1,0];st.lao.mouth='smile';st.xb.look=[-.3,-.3];st.xb.eyes='wide';cab(t,st);return{}},ui(t){hud(t,{load:60})}});
// SNAP — CCTV: the lights die, red, 0.0
seg2(S.SNAP,S.RISE,{cctv:()=>1,scene(t,u){const tau=tauAt(t);const st=baseSt(t);st.cctv=true;st.cam=[0,1.05,300];st.lever={k:0,mug:true};st.lao.mug=false;st.disp='▒▒';st.door=lerp(.9,.35,ease(u/.5));st.corridor=corridorFall;st.fallH=45-5*tau*tau;
    st.xb.x=.62;st.xb.eyes='wide';st.xb.look=[0,-.6];st.xb.phone=null;st.lao.x=-.05;st.lao.pose=P_FLOATUP;st.lao.y=5*tau*tau;st.lao.look=[1,.4];st.lao.mouth='smile';
    st.props=[{type:'phone',x:.62+.2,y:1.1,rot:.3+u*.2}];st.light=u<.12?0:u<.3?(Math.floor(t*30)%2?.5:0):.7;st.shake=u<.25?[Math.sin(t*90)*14,Math.cos(t*77)*10]:[0,0];cab(t,st);return{inv:u<1/30}},
  ui(t,u){Acctvhud(1,t,{tc:3*3600+14*60+7});heroScale(0,1,{lab:'载重',big:76,x:96,y:H-120,pulse:.5+.5*Math.sin(t*14)});if(u>.6)Acap('完全失重：a = g，N = 0',W/2,H-80,ease((u-.6)/.3),{c:'#FF6A5C',sz:34})}});
// the rise: slow motion, red light. 老李 does not fall with us.
seg2(S.RISE,S.HEAD,{scene(t,u){const tau=tauAt(t),fs=fallAt(tau);const st=baseSt(t);st.cam=[.2,1.35,lerp(470,500,ease(u/6))];st.lever={k:0,mug:true};st.lao.mug=false;st.disp=String(Math.max(1,Math.ceil(fs.h/3)));st.dir=-1;st.door=.35;st.corridor=corridorFall;st.fallH=fs.h;st.red=.55;st.light=.7;
    st.xb.x=.62;st.xb.eyes='wide';st.xb.look=[-.6,-.9];st.xb.phone=null;st.xb.pose=mk({fEl:[.22,1.3],fHa:[.3,1.5],bEl:[-.2,1.2],bHa:[-.28,1.36]});
    st.lao.x=-.05;st.lao.pose=P_FLOATUP;st.lao.y=5*tau*tau*1.0;st.lao.look=[1,.6];st.lao.mouth=mouthOf('lao',t,'grin',DLG2);st.lao.eyes=u>2?'creepy':'dot';st.lao.noShadow=true;
    st.props=[{type:'phone',x:.82,y:1.12,rot:.35+u*.05},{type:'paper',x:.3,y:1.6,rot:.4+u*.03}];cab(t,st);return{}},
  ui(t,u){const tau=tauAt(t);heroScale(0,1,{lab:'载重',big:76,x:96,y:H-120});Achips([['慢放 ×0.075',1]],210,110,1,{sz:28});glitchTag(HD.lao,t,'老李',ease(u/.3)*(1-ease((u-4.6)/.3)));bubbles(t,DLG2);Aclues(t,CLUES,1,{notes:false})}});
/* ===== ACT 3 · 三秒 ===== */
const ALONE=st=>{st.lao=null;return st};
function fallSt(t,{cam=null}={}){const tau=tauAt(t),fs=fallAt(tau);const st=ALONE(baseSt(t));st.cam=cam||[.8,1.3,470];ROOM_NEAR=2.5;camC(st.cam[0],st.cam[1],st.cam[2]);const lp=leverAt();
  st.disp=String(Math.max(1,Math.ceil(fs.h/3)));st.dir=fs.v>.1?-1:0;st.door=.35;st.corridor=corridorFall;st.fallH=fs.h;st.red=.55;st.light=.7;st.xb.phone=null;st.xb.eyes='wide';
  st.xb.x=Xi(lp[0])-.56;st.xb.pose=tau<1.1?mk({fEl:[.22,1.3],fHa:[.3,1.5],bEl:[-.2,1.2],bHa:[-.28,1.36]}):tau<1.75?lerpPose(P_GRABLO,P_YANKLO,.5+.5*Math.sin(t*8)):tau<1.95?P_YANKLO:tau<PULL?P_GRABLO:P_KNEELGRAB;st.xb.look=[1,.2];
  const brake=tau>=PULL&&!fs.stop;st.lever={k:tau<PULL?0:ease((tau-PULL)/.05),mug:tau<1.8,rattle:tau>1.1&&tau<1.8};
  const props=[];const drift=tau-.3;props.push({type:'phone',x:st.xb.x-.55,y:tau<PULL?1.45:Math.max(.05,1.45-10*(tau-PULL)**2),rot:.35+drift*.05});props.push({type:'paper',x:st.xb.x-.9,y:tau<PULL?1.85:Math.max(.03,1.85-10*(tau-PULL)**2),rot:.4});
  if(tau>=1.8){const m=tau-1.8;props.push({type:'mug',x:st.xb.x+.62+.35*Math.min(m,.2)/.2*(tau<PULL?1:1)-.0,y:tau<PULL?1.05+.25*m:Math.max(.08,1.15-10*(tau-PULL)**2),rot:1+m*2})}st.props=props;
  if(brake){st.sparks=1;st.shake=[Math.sin(t*90)*14,Math.cos(t*77)*10];st.light=Math.floor(t*30)%3?.75:.45}
  if(fs.stop){const s2=tau-4.0;st.shake=[Math.sin(t*50)*5*Math.exp(-s2*4),0];st.xb.pose=P_KNEELGRAB;st.lever.k=1}
  return{st,tau,fs}}
// frozen inside his head
seg2(S.HEAD,S.BET,{scene(t,u){const{st}=fallSt(S.HEAD-.01);st.xb.pose=mk({fEl:[.22,1.3],fHa:[.3,1.5],bEl:[-.2,1.2],bHa:[-.28,1.36]});st.cam=[.8,1.3,lerp(470,560,ease(u/11))];cab(S.HEAD-.01,st);
    const k=ease(u/.4);G.save();G.globalCompositeOperation='saturation';G.globalAlpha=.9*k;G.fillStyle='hsl(0,0%,50%)';G.fillRect(0,0,W,H);G.restore();G.fillStyle=`rgba(2,3,5,${.6*k})`;G.fillRect(0,0,W,H);return{}},
  ui(t,u){Abrk(ease(u/.4),{left:'时间冻结 · 他的脑子里',col:'rgba(242,196,107,.8)'});const k=ease((u-.3)/.4);txt('离井底 43.5 m',W/2,180,{f:MONO,w:700,sz:44,c:A_W,al:'center',ls:4,a:k});txt('剩下的坠落：2.45 s',W/2,240,{f:MONO,w:700,sz:36,c:'#FF6A5C',al:'center',ls:4,a:k});
    heroScale(0,1,{lab:'载重',big:76,x:96,y:H-120});Ainner(t,INNER)}});
// the bet
seg2(S.BET,S.FALL,{scene(t,u){const{st}=fallSt(S.HEAD-.01);st.xb.pose=mk({fEl:[.22,1.3],fHa:[.3,1.5],bEl:[-.2,1.2],bHa:[-.28,1.36]});st.cam=[.8,1.3,560];cab(S.HEAD-.01,st);G.fillStyle='rgba(2,3,5,.7)';G.fillRect(0,0,W,H);return{}},
  ui(t,u){Abet(t,S.BET,S.BET+2.8,S.FALL-.05,'如果是你：信谁？','信李哥 · 最后一秒跳','信纸条 · 数到 2 拉闸','B',1,{y:300,who:'小白'});if(u<2.8)Acap('评论区押一个 · 答案就在 10 秒后',W/2,640,ease((u-.2)/.3),{sz:34,c:'rgba(242,239,233,.75)'})}});
// the fall: 一…… jam …… 二 —— brake
seg2(S.FALL,S.AFTER,{scene(t,u){const{st,tau}=fallSt(t);cab(t,st);return{inv:Math.abs(tau-PULL)<.012}},
  ui(t,u){const tau=tauAt(t),fs=fallAt(tau);heroScale(tau<PULL?0:fs.stop?60:120,1,{lab:'载重',big:76,x:96,y:H-120,pulse:tau>=PULL&&tau<2.4?1-ease((tau-PULL)/.4):0});
    if(u<5)Achips([['慢放 ×0.3',1]],210,110,1,{sz:28});Aclock(W/2+60,968,Math.min(tau,4.0),1,{span:3.2,dead:Math.sqrt(4.5),col:tau>=PULL?CHALK:A_W,big:72});
    if(tau>=PULL&&!fs.stop||(fs.stop&&u<6.6))Acap('刹车：a 向上 → 超重。一边下坠，一边超重。',W/2,120,ease((tau-PULL)/.15),{c:CHALK,sz:40});
    if(tau>1.15&&tau<1.75)Acap('卡住了——是那只杯子。',W/2-200,H-230,ease((tau-1.15)/.1),{c:'#FF6A5C',sz:40});bubbles(t,DLG2)}});
// aftermath: silence, dust falls again, the note
seg2(S.AFTER,S.THINK,{scene(t,u){const{st}=fallSt(S.AFTER-.02);st.shake=[0,0];st.sparks=0;st.light=.8;st.red=.45;st.cam=[.5,1.25,lerp(470,520,ease(u/7))];
    st.xb.pose=u<1.8?P_KNEELGRAB:u<2.6?lerpPose(P_KNEELGRAB,P_NOTE,ease((u-1.8)/.8)):P_NOTE;st.xb.note=u>=2.2;st.xb.look=u<2.2?[0,-.3]:[0,.7];st.xb.eyes=u>3.6?'dot':'wide';
    st.props=[{type:'phone',x:st.xb.x-.55,y:.05,rot:1.57},{type:'paper',x:st.xb.x-.9,y:.03,rot:.1},{type:'mug',x:st.xb.x+.9,y:.08,rot:1.4}];cab(t,st);
    const r=rng(9);for(let i=0;i<40;i++){const x=r()*W,sp=40+r()*60,y=((r()*H+u*sp)%H);G.fillStyle=`rgba(240,220,210,${.2+.3*r()})`;G.fillRect(x,y,2,2)}return{}},
  ui(t,u){heroScale(60,1,{lab:'载重',big:76,x:96,y:H-120});Achecks([['刹车距离 20 m',S.AFTER+.6],['离井底 5 m · 活下来了',S.AFTER+1.4]],90,300,t,1-ease((u-4.2)/.4),{sz:40});bubbles(t,DLG2)}});
/* ===== ACT 4 · 复盘 ===== */
seg2(S.THINK,S.R1,{scene(t,u){Avoid(1,t);return{}},ui(t,u){const k=ease(u/.4);txt('推 理 时 间',W/2,300,{f:SERIF,w:900,sz:96,c:CHALK,al:'center',ls:12,a:k});
  Ahead('李哥是谁？为什么偏偏是"2"？',470,ease((u-.5)/.3),{sz:56,acc:'"2"',accCol:CHALK});Acap('先在评论区写下你的推理，再往下看。',W/2,560,ease((u-1.1)/.3),{sz:34});const pl=Math.floor(u*4)%2?['①','②','③','④','⑤','⑥','⑦']:[];Aclues(t,CLUES.slice(0,4),1,{mode:'list',x:W/2-430,y:640,pulse:pl});Aclues(t,CLUES.slice(4),1,{mode:'list',x:W/2+30,y:640,pulse:pl})}});
const CAM_A=[1.0,1.08,250];
function anaCab(t,{lao=null,xbPose=P_STILL,cut=false,props=[]}={}){Avoid(1,t);camC(...CAM_A);cabSection(1,{cut});for(const k in HD)delete HD[k];
  if(lao){const P=laoli(lao.x,lao.y,lao.pose||P_STILL,t,{eyes:'dot',mouth:'smile',chalk:1,alpha:.8,front:true});rec('lao',P,lao.pose||P_STILL,false)}
  const P=xbaiDraw(XA,0,xbPose,t,{eyes:'dot',look:[.4,0],neg:true,shadow:false});rec('xb',P,xbPose,false);
  for(const p of props){if(p.type==='phone')phone(X(p.x),Y(p.y),.5,p.rot||0,t,{call:true});if(p.type==='paper'){G.save();G.translate(X(p.x),Y(p.y));G.rotate(p.rot||0);G.fillStyle='#EFE9DA';G.fillRect(-L(.06),-L(.045),L(.12),L(.09));G.restore()}}}
// R1 · the hop: the 60 was me
seg2(S.R1,S.R2,{scene(t,u){anaCab(t,{lao:{x:LA,y:0}});const k=ease((u-.6)/.4);const fx=X(XA);Aarrow(fx-70,Y(1.0),fx-70,Y(1.0)+L(.55),A_G,'G',k,{side:-1});Aarrow(fx+70,Y(0),fx+70,Y(0)-L(.55),A_N,'N',ease((u-.9)/.4),{side:1});
    txt('0 kg',X(LA),Y(2.12),{f:MONO,w:700,sz:40,c:'#FF6A5C',al:'center',a:ease((u-1.6)/.3)});return{}},
  ui(t,u){Abrk(1,{left:'复盘 ①  ·  那 60 kg 是谁的',right:'线索 ① ②'});const x=1420;Aform(['读数',' = ','N',' / ','g'],x,250,ease((u-.3)/.3),{sz:72});
    Achips([['跳在空中：N = 0 → 读数 0',u>1.3?1:0]],x,360,ease((u-1.2)/.3),{sz:32});Achips([['所以 60 kg = 小白一个人',u>2.2?3:0]],x,440,ease((u-2.1)/.3),{sz:32});Achips([['"李哥"：0 kg',u>3.0?4:0]],x,520,ease((u-2.9)/.3),{sz:32});
    if(u>3.8)Ahead('他在我旁边，载重却只有 60——那是我。',H-200,ease((u-3.8)/.3),{sz:48,acc:'那是我',accCol:CHALK});if(u>5.5)Ahead('站在我旁边的，不是李哥。',H-95,ease((u-5.5)/.3),{sz:58,acc:'不是李哥',accCol:'#FF6A5C'})}});
// R2 · the rise: in free fall nobody floats up
seg2(S.R2,S.R3x,{scene(t,u){const rise=clamp((u-1.6)/3.0,0,1);anaCab(t,{lao:{x:LA,y:rise*2.4},cut:true,props:[{type:'phone',x:XA+.55,y:1.15,rot:.3}]});
    const k=ease((u-.5)/.4),cx=X(XA);Aarrow(cx-90,Y(1.0),cx-90,Y(1.0)+L(.7),A_G,'g',k,{side:-1,lsz:36});Aarrow(X(XA+.55)+40,Y(1.15),X(XA+.55)+40,Y(1.15)+L(.7),A_G,'g',k,{lsz:36});Aarrow(X(1.45),Y(1.6),X(1.45),Y(1.6)+L(.7),A_G,'g',k,{lsz:36});
    txt('电梯',X(1.45)+44,Y(1.6)+L(.4),{f:SANS,w:700,sz:30,c:A_G,a:k});if(rise>0)txt('不受重力',X(LA)+90,Y(rise*2.4+1.0),{f:SANS,w:700,sz:32,c:'#FF6A5C',a:ease((u-1.8)/.3)});return{}},
  ui(t,u){Abrk(1,{left:'复盘 ②  ·  他为什么"飘"上去',right:'自由落体'});const x=1430;Aform(['a',' = ','g'],x,250,ease((u-.3)/.3),{sz:80});Acap('人、手机、电梯：一起以 g 下落 → 彼此静止',x,320,ease((u-.6)/.3),{sz:30});
    if(u>4.8)Ahead('失重时，人不会飘起来。',H-200,ease((u-4.8)/.3),{sz:56,acc:'不会',accCol:'#FF6A5C'});if(u>6.6)Ahead('他不是飘上去的——是我们在掉，只有他没有掉。',H-110,ease((u-6.6)/.3),{sz:46,acc:'只有他没有掉',accCol:CHALK})}});
// R3 · rule three: 30 − 3 = 27; the coffee ring and the mug
seg2(S.R3x,S.R4,{scene(t,u){Avoid(1,t);shaftMap(380,150,930,1,{h:0,v:30,cut:true},{ghost:[{h:36.45,lab:'≈ 12F',c:CHALK,a:ease((u-2.4)/.3)},{h:45,lab:'15F',a:.5}]});return{}},
  ui(t,u){Abrk(1,{left:'复盘 ③  ·  守则第三条',right:'线索 ③ ④'});const x=1180;Aform(['落地',' ','v',' = ','√(2gh)',' = ',{s:'?',v:'30 m/s',k:(u-.5)/.3,c:A_G}],x,250,ease((u-.2)/.3),{sz:64});
    Aform([{s:'30',v:'30',k:9,c:A_G},' − ',{s:'跳',v:'3',k:(u-1.4)/.3,c:CHALK},' = ',{s:'?',v:'27 m/s',k:(u-1.9)/.3}],x,380,ease((u-1.2)/.3),{sz:64});Acap('最用力的起跳 ≈ 3 m/s',x,440,ease((u-1.5)/.3),{sz:30,c:CHALK});
    if(u>2.6)Ahead('照守则跳：等于从 12 楼摔下。',580,ease((u-2.6)/.3),{sz:50,acc:'12 楼',x});
    if(u>4.6){Achips([['③ 第三条上的咖啡渍',1],['④ 李哥的杯子 · No.1',1]],x,720,ease((u-4.6)/.3),{sz:30});Ahead('写下第三条的手，也卡住了刹车。',840,ease((u-5.0)/.3),{sz:50,acc:'也卡住了刹车',accCol:CHALK,x})}}});
// R4 · why "2": braking distance = falling distance; half height at 2.12 s
seg2(S.R4,S.R5,{scene(t,u){Avoid(1,t);if(u<5){shaftMap(380,150,930,1,{h:5,v:0,cut:true},{fall:20,brake:20});txt('离底 5 m',490,905,{f:SANS,w:700,sz:30,c:C.green,a:ease((u-1.4)/.3)})}return{}},
  ui(t,u){Abrk(1,{left:'复盘 ④  ·  为什么偏偏是"2"',right:'线索 ⑦'});
    if(u<5){const a=1-ease((u-4.7)/.3),x=1180;Achips([['刹车 a = g，向上',1]],x,180,a*ease((u-.1)/.3),{sz:32});Aform(['v²',' = ','2','g','s'],x,300,a*ease((u-.4)/.3),{sz:68});Acap('掉下去',x+250,300,a*ease((u-.4)/.3),{c:A_G,sz:30,al:'left'});
      Aform(['v²',' = ','2','g','d'],x,420,a*ease((u-1.0)/.3),{sz:68});Acap('刹住它',x+250,420,a*ease((u-1.0)/.3),{c:CHALK,sz:30,al:'left'});if(u>1.8)Ahead('刹车距离 = 下落距离',560,a*ease((u-1.8)/.3),{sz:56,col:CHALK,x});if(u>2.8)Acap('所以必须在一半高度（22.5 m）之前拉闸',x,650,a*ease((u-2.8)/.3),{sz:34})}
    else{const v=u-5,a=ease(v/.3);Agraph(380,230,820,560,a,{marks:[{t:1.5,k:(v-.5)/.3,c:A_G,lab:'1.5 s → 11.25 m · 才 ¼',sl:'11.25'},{t:Math.sqrt(4.5),k:(v-1.6)/.3,c:CHALK,lab:'2.12 s → 22.5 m · 一半',sl:'22.5'}]});
      Aform(['s',' = ','½','g','t²'],1540,330,a,{sz:80});Aform(['t',' = ','√4.5',' ≈ ',{s:'?',v:'2.12 s',k:(v-2.2)/.3,c:CHALK}],1540,460,ease((v-1.9)/.3),{sz:56});
      if(v>3.0){Ahead('纸条上的"2"，一点都没错。',H-100,ease((v-3.0)/.3),{sz:52,acc:'"2"',accCol:CHALK});Achips([['⑦ 纸条：数到 2，拉闸',3]],1540,620,ease((v-3.2)/.3),{sz:30})}}}});
// R5 · the motive
seg2(S.R5,S.CODA,{scene(t,u){const{st}=fallSt(S.AFTER+6);st.sparks=0;st.shake=[0,0];st.red=.4;st.light=.8;st.cam=[.5,1.5,lerp(520,600,ease(u/4.5))];st.xb.pose=P_LOWER;st.xb.look=[-.2,-1];st.xb.eyes='dot';st.xb.note=false;
    st.props=[{type:'phone',x:st.xb.x-.55,y:.05,rot:1.57},{type:'mug',x:st.xb.x+.9,y:.08,rot:1.4}];cab(t,st);G.fillStyle='rgba(0,0,0,.35)';G.fillRect(0,0,W,H);return{}},
  ui(t,u){chalk('她剪断钢索，',W/2-120,330,(u-.3)*14,64,'center',1-ease((u-4.1)/.3));chalk('是为了不让我走出那扇门。',W/2-120,430,(u-1.3)*14,64,'center',1-ease((u-4.1)/.3))}});
/* ===== CODA ===== */
function corridorGap(x,y,w,h,t){corridorDark(x,y,w,h,t,true);const fy=y+h*.46,u=t-S.CODA;glowPool(x+w/2,fy-40,w*.8,'#E8EEF2',.25*ease((u-.6)/.6));
  if(u>1.5&&u<4.6){const k=ease((u-1.5)/.4),s=h*.0011;G.save();G.translate(x+w*.5,fy+h*.02);G.scale(s,s);G.translate(-X(0),-Y(1.62));const P=laoli(0,0,mk({head:[0,1.62],fEl:[.3,1.5],fHa:[.42,1.66],bEl:[-.3,1.5],bHa:[-.42,1.66]}),t,{eyes:'wide',mouth:mouthOf('lao2',t,'o',DLG2),alpha:k});G.restore();
    HD.lao2={x:x+w*.5,y:fy-h*.02,r:12}}}
seg2(S.CODA,S.HEAVY,{cctv:u=>u<4.5?1:0,scene(t,u){if(u<4.5){const st=ALONE(baseSt(t));st.cctv=true;st.cam=[0,1.05,300];st.door=ease((u-.2)/.8)*.7;st.corridor=corridorGap;st.between=true;st.disp='▒▒';st.xb.x=.62;st.xb.pose=P_LOWER;st.xb.look=[-.3,-.5];st.xb.phone=null;st.lever={k:1};
      st.props=[{type:'phone',x:.9,y:.05,rot:1.57},{type:'mug',x:1.05,y:.08,rot:1.4}];cab(t,st);return{}}
    const st=baseSt(t);st.cam=[.25,1.2,470];st.door=.7;st.corridor=corridorGap;st.between=true;st.disp='▒▒';st.lever={k:1};st.xb.x=.62;st.xb.pose=P_LOWER;st.xb.phone=null;st.xb.look=[-.6,0];
    const v=u-4.5;st.lao=null;st.lao2={x:.0,y:Math.max(0,1.2-10*v*v),pose:v<.5?P_FLOATUP:P_LANDCROUCH,look:[1,0],eyes:'wide',mouth:'o'};if(v>.5)st.shake=[Math.sin(t*60)*5*Math.exp(-(v-.5)*8),0];
    st.props=[{type:'phone',x:.9,y:.05,rot:1.57},{type:'mug',x:1.05,y:.08,rot:1.4}];cab(t,st);return{}},
  ui(t,u){if(u<4.5){Acctvhud(1,t,{tc:3*3600+19*60+2});heroScale(60,1,{lab:'载重',big:76,x:96,y:H-120})}else heroScale(u<5?60:120,1,{lab:'载重',big:76,x:96,y:H-120,pulse:u>5&&u<6?1-ease((u-5)/1):0});bubbles(t,DLG2)}});
seg2(S.HEAVY,S.SIGN,{scene(t,u){const st=baseSt(t);st.cam=CAM_2S;st.door=.7;st.corridor=corridorGap;st.between=true;st.disp='▒▒';st.lever={k:1};st.lao=null;st.xb.phone=null;st.xb.x=.62;
    st.lao2={x:.0,y:0,pose:u<.6?lerpPose(P_LANDCROUCH,P_STILL,ease(u/.6)):P_STILL,look:[1,0],eyes:'dot'};st.xb.pose=u<2?P_LOWER:SIGH;st.xb.look=u<1.3?[0,.9]:[-1,0];st.xb.eyes=u<2.6?'dot':'closed';st.xb.mouth=u>2.6?'smirk':null;
    st.props=[{type:'phone',x:.9,y:.05,rot:1.57},{type:'mug',x:1.05,y:.08,rot:1.4}];cab(t,st);return{}},
  ui(t,u){heroScale(120,1,{lab:'载重',big:76,x:96,y:H-120,pulse:u<1.3?.5+.5*Math.sin(t*8):0});if(u<1.6)Acap('两个人 · 120 kg',360,H-90,ease(u/.3)*(1-ease((u-1.3)/.3)),{c:C.green,sz:32,al:'left'});nameTags(t,TAGS2);bubbles(t,DLG2)}});
seg2(S.SIGN,S.STEP,{scene(t,u){const st=baseSt(t);st.cam=[.4,.98,520];st.door=.7;st.corridor=corridorGap;st.between=true;st.disp='▒▒';st.lever={k:1};st.lao=null;st.xb.phone=null;st.xb.x=.62;st.xb.f=-1;
    st.lao2={x:.15,y:0,pose:u<1.6?P_WRITE:u<2.2?LOOKDN:LOOKDN,look:u<1.6?[.6,.6]:[1,1],eyes:u<2?'dot':'wide',board:u<1.6};st.xb.pose=u<1.6?mk({fEl:[.24,1.06],fHa:[.36,1.12]}):P_LOWER;st.xb.clip=u>=1.6;st.xb.look=u<2?[-1,.2]:[.8,.8];
    st.props=[{type:'phone',x:.9,y:.05,rot:1.57},{type:'mug',x:1.05,y:.08,rot:1.4}];cab(t,st);if(u>1.9){const p=[X(1.05),Y(.08)];glowPool(p[0],p[1],120,CHALK,.25*ease((u-1.9)/.4))}return{}},
  ui(t,u){heroScale(120,1,{lab:'载重',big:76,x:96,y:H-120});bubbles(t,DLG2)}});
seg2(S.STEP,S.SYS,{scene(t,u){const st=baseSt(t);st.cam=[.4,1.45,lerp(560,640,ease(u/5.5))];st.door=.7;st.corridor=corridorGap;st.between=true;st.disp='▒▒';st.lever={k:1};st.lao=null;st.xb.phone=null;st.xb.x=.62;st.xb.look=[0,-1];
    st.lao2={x:.15,y:0,pose:P_STILL,look:[1,-.4],eyes:'dot'};st.props=[{type:'phone',x:.9,y:.05,rot:1.57},{type:'mug',x:1.05,y:.08,rot:1.4}];cab(t,st);return{}},
  ui(t,u){heroScale(120,1,{lab:'载重',big:76,x:96,y:H-120});Aclues(t,CLUES,1,{notes:false,pulse:Math.floor(t*3)%2?['⑥']:[]});bubbles(t,DLG2)}});
const FAIL='员工 0417 · 转岗失败。重新安排中。';
seg2(S.SYS,S.CODEX,{scene(t,u){if(u<3.4){const st=baseSt(t);st.cam=[.3,1.25,500];st.door=.7;st.corridor=corridorGap;st.between=true;st.disp='▒▒';st.lever={k:1};st.lao=null;st.xb.phone=null;st.xb.x=.62;st.xb.look=[0,-.8];st.xb.eyes='wide';
      st.lao2={x:.15,y:0,pose:P_STILL,look:[0,-.8],eyes:'wide'};st.props=[{type:'phone',x:.9,y:.05,rot:1.57},{type:'mug',x:1.05,y:.08,rot:1.4}];st.light=Math.floor(t*12)%5?1:.5;cab(t,st);G.fillStyle='rgba(0,0,0,.45)';G.fillRect(0,0,W,H);return{}}
    if(u<5.8){rulesSheet(t,u-3.4,{push:.6+ease((u-3.4)/2.4)*.3,ring:1,rule4:clamp((u-3.7)/1.4,0,1)});return{}}
    if(u<8.1){hatchInsert(t,u-5.8,{face:u<7.6?ease((u-5.9)/.6):1-ease((u-7.6)/.3),open:.12});return{}}G.fillStyle='#000';G.fillRect(0,0,W,H);return{}},
  ui(t,u){if(u<3.4){const p=sysPanel(W/2,120,1100,190,clamp((u-.2)/.4,0,1),{head:'SYSTEM · 广播',right:'员工 0417'});sysRows(p,[{t0:.5,s:FAIL,sz:52}],u)}}});
/* ===== save card + teaser ===== */
seg2(S.CODEX,S.TEASE,{scene(t){Avoid(1,t);return{}},ui(t,u){Acodex(u,1-ease((u-5.7)/.3),{title:'守则图鉴',right:'小白上班记 · 第 3 夜 · 失重电梯',
  entries:[{n:'线索 ① ② ⑤',title:'秤量的是 N',f:'N = m(g + a)',lines:['静止：读数 = 质量','离开秤：N = 0','a 向上 → 超重','a 向下 → 失重']},
    {n:'复盘 ②',title:'失重 ≠ 飘起来',f:'a = g',c:A_N,lines:['人、手机、电梯一起下落','彼此静止，谁都不会飘','"往上走"的，','是不受重力的东西']},
    {n:'线索 ⑦',title:'数到 2 的理由',f:'v² = 2ad',c:C.green,lines:['刹车距离 = 下落距离','一半高度在 2.12 s','起跳只抵 3 m/s','刹车读数：2 倍体重']}],
  foot:'取 g = 10 m/s²，小白 60 kg，▒▒区在 45 m（15 层）。现实中的电梯有多根钢索、限速器、安全钳和缓冲器。'})}});
seg2(S.TEASE,S.END,{scene(t){G.fillStyle='#030304';G.fillRect(0,0,W,H);return{}},ui(t,u){const k=ease(u/.4);txt('下一站',W/2,430,{f:SANS,w:700,sz:40,c:'rgba(242,239,233,.7)',al:'center',ls:10,a:k});
  txt('▒▒区',W/2,600,{f:SERIF,w:900,sz:150,c:'#E0473A',al:'center',ls:20,a:ease((u-.3)/.3)*(Math.floor(t*14)%9?1:.4)});txt('小白上班记 · 第 4 夜',W/2,720,{f:SANS,w:700,sz:30,c:'rgba(242,239,233,.55)',al:'center',ls:6,a:ease((u-.8)/.4)});if(u>1.7)fade((u-1.7)/.4)}});
/* ===== INSERT · 井道 (1.5 s, before the snap): she cuts the cable — the cab drops away; she stays where she was (clue ⑥) ===== */
function linFig(hx,hy,t,a=1,lift=0){/* 林, crouched: a dark silhouette with a cold rim light, pale face, long hair */
  const J={neck:[hx+8,hy+46],pel:[hx-26,hy+150],fKn:[hx+48,hy+128],fFt:[hx+40,hy+222],bKn:[hx-66,hy+170],bFt:[hx-44,hy+222],sh:[hx+14,hy+62],el:[hx+92,hy+40],ha:[hx+148,hy-30]};
  G.save();G.globalAlpha=a;G.lineCap='round';G.lineJoin='round';
  const limb=(pts,w)=>{G.beginPath();G.moveTo(...pts[0]);for(const p of pts.slice(1))G.lineTo(...p);G.lineWidth=w;G.stroke()};
  const body=[[J.neck,J.pel],[J.pel,J.fKn,J.fFt],[J.pel,J.bKn,J.bFt],[J.sh,J.el,J.ha]];
  G.strokeStyle='rgba(150,172,190,.42)';for(const b of body){G.save();G.translate(-3,-3);limb(b,26);G.restore()}
  G.strokeStyle='#07080A';for(const b of body)limb(b,22);
  // hair: a mass over the head and long strands falling past the shoulders
  G.fillStyle='#030304';G.beginPath();G.ellipse(hx-6,hy-4,52,50,0,0,7);G.fill();
  G.fillStyle='#DCE2E7';G.beginPath();G.ellipse(hx+20,hy+10,22,30,-.25,0,7);G.fill();glowPool(hx+20,hy+10,70,'#DCE2E7',.1);
  G.strokeStyle='#030304';for(let i=0;i<11;i++){const x0=hx-40+i*7,sw=Math.sin(t*2.2+i*.9)*8,len=150+40*Math.sin(i*1.7)-lift*60;G.lineWidth=6;G.beginPath();G.moveTo(x0,hy-30);G.quadraticCurveTo(x0-10+sw,hy+len*.5,x0-18+sw*1.6-lift*20*Math.sin(i),hy+len);G.stroke()}
  G.fillStyle='#DCE2E7';G.beginPath();G.arc(J.ha[0],J.ha[1],8,0,7);G.fill();G.restore();return J}
function shaftCut(t,u){const SNP=.75,dr=Math.max(0,u-SNP),drop=1900*dr*dr,sk=u>=SNP&&u<SNP+.4?1-(u-SNP)/.4:0;
  G.fillStyle='#040506';G.fillRect(0,0,W,H);G.save();G.translate(Math.sin(t*90)*16*sk,Math.cos(t*77)*11*sk);const z=1+.035*u;G.translate(W/2,H*.45);G.scale(z,z);G.translate(-W/2,-H*.45);
  // the shaft: back wall seams, two guide rails, a painted floor number
  G.fillStyle='#0B0D10';G.fillRect(W*.14,0,W*.72,H);G.save();G.globalAlpha=.08;G.fillStyle='#DCE6EE';for(let i=0;i<14;i++)G.fillRect(W*.14+i*W*.72/14,0,2,H);G.restore();
  for(const x of[W*.2,W*.8]){G.fillStyle='rgba(150,165,178,.34)';G.fillRect(x-7,0,14,H);G.fillStyle='rgba(150,165,178,.14)';for(let y=40;y<H;y+=150)G.fillRect(x-22,y,44,10)}
  txt('15F',W*.235,H*.2,{f:MONO,w:700,sz:70,c:'rgba(205,214,222,.2)',ls:6});txt('▒▒区',W*.235,H*.2+64,{f:SANS,w:700,sz:30,c:'rgba(224,71,58,.3)',ls:6});
  glowPool(W/2,0,900,'#9FB8CC',.10);glowPool(W/2-130,330,520,'#9FB8CC',.10);
  // the cab: roof (top face) + front face, moving with drop
  const ry=650+drop,cx=W/2;G.save();G.fillStyle='#181B1F';G.beginPath();G.moveTo(cx-470,ry+150);G.lineTo(cx+470,ry+150);G.lineTo(cx+400,ry-40);G.lineTo(cx-400,ry-40);G.closePath();G.fill();
  G.fillStyle='#0E1013';G.fillRect(cx-470,ry+150,940,520);G.strokeStyle='rgba(200,210,220,.22)';G.lineWidth=2;G.strokeRect(cx-150,ry+20,300,100);
  for(const[bx,by]of[[cx-430,ry+130],[cx+430,ry+130],[cx-370,ry-25],[cx+370,ry-25]]){G.fillStyle='rgba(200,210,220,.35)';G.beginPath();G.arc(bx,by,6,0,7);G.fill()}
  const lamp=[cx+300,ry+30];glowPool(lamp[0],lamp[1],520,'#E8D9B8',.16);G.fillStyle='#E8D9B8';G.fillRect(lamp[0]-14,lamp[1]-6,28,12);G.restore();
  // the cable: hitch on the roof → up out of frame; parts at y≈330 at the snap
  const hitch=[cx,ry+40],cutY=330;G.strokeStyle='#5A636C';G.lineCap='round';
  if(u<SNP){const tw=u>.45?Math.sin(t*70)*2*(u-.45)/.3:0;for(const dx of[-9,9]){G.lineWidth=7;G.beginPath();G.moveTo(hitch[0]+dx,hitch[1]);G.lineTo(cx+dx+tw,-20);G.stroke()}}
  else{const up=2600*dr*dr+500*dr,lo=cutY+drop;for(const dx of[-9,9]){G.lineWidth=7;G.beginPath();G.moveTo(cx+dx,-20-up*.2);G.quadraticCurveTo(cx+dx+60*Math.sin(dr*30)*Math.exp(-dr*3),cutY*.5-up*.6,cx+dx+30*Math.sin(dr*24),cutY-up);G.stroke();
      G.beginPath();G.moveTo(hitch[0]+dx,hitch[1]);G.quadraticCurveTo(cx+dx-70*Math.sin(dr*18),(hitch[1]+lo)/2,cx+dx+40*Math.sin(dr*26),lo);G.stroke()}
    if(dr<.12){glowPool(cx,cutY,300,'#FFFFFF',.6*(1-dr/.12));G.fillStyle=`rgba(255,240,210,${1-dr/.12})`;const r=rng(7);for(let i=0;i<24;i++)G.fillRect(cx+(r()-.5)*260*(dr*8+.2),cutY+(r()-.5)*200*(dr*8+.2),3,3)}}
  // her: she does not fall with it
  const J=linFig(cx-150,cutY+40,t,1,clamp(dr*2,0,1));
  if(u>.42&&u<SNP){const k=Math.sin(Math.PI*(u-.42)/(SNP-.42));glowPool(J.ha[0]+6,J.ha[1],120,'#FFFFFF',.7*k);G.save();G.globalAlpha=k;G.strokeStyle='#FFFFFF';G.lineWidth=2.5;const gx=J.ha[0]+6,gy=J.ha[1];for(const[ax,ay]of[[40,0],[0,40],[22,22],[-22,22]]){G.beginPath();G.moveTo(gx-ax,gy-ay);G.lineTo(gx+ax,gy+ay);G.stroke()}G.restore()}
  // dust falling with the cab
  if(dr>0){const r=rng(5);for(let i=0;i<60;i++){const x=cx-480+r()*960,y=ry-60+r()*120-r()*200;G.fillStyle=`rgba(220,214,200,${.35*r()})`;G.fillRect(x,y,2,6+drop*.01)}}
  G.restore();G.fillStyle=`rgba(0,0,0,${clamp((u-1.3)/.2,0,1)*.6})`;G.fillRect(0,0,W,H);return{}}
const INSERTS={shaft:{scene:(t,u)=>shaftCut(t,u),ui:null}};
