/* EP03 v2 · draw loop: the opening (open.js) + the story segments (story.js, SEGS2) on one timeline.
   Cuts are chosen on CT (frame centre); motion blur samples are clamped inside the current segment. */
const OPEN_CUTS=[0,T_LIT,T_PULL,T_CCTV,T_BLACK,T_TITLE,END_OPEN];
const ALLSEGS=[];for(let i=0;i<OPEN_CUTS.length-1;i++)ALLSEGS.push({t0:OPEN_CUTS[i],t1:OPEN_CUTS[i+1],open:true});for(const s of SEGS2)ALLSEGS.push(s);
function segAt2(c){for(const s of ALLSEGS)if(c>=s.t0&&c<s.t1)return s;return null}
/* EDL (edl.js): output time → a piece of the original timeline, or an inserted shot */
const PIECES=(()=>{const ev=[...EDL.cuts.map(c=>({t:c[0],cut:c})),...EDL.ins.map(i=>({t:i[0],ins:i}))].sort((a,b)=>a.t-b.t);let oc=0,nc=0;const P=[];
  for(const e of ev){P.push({n0:nc,n1:nc+e.t-oc,o0:oc});nc+=e.t-oc;if(e.cut)oc=e.cut[1];else{oc=e.t;P.push({n0:nc,n1:nc+e.ins[1],ins:e.ins[2]});nc+=e.ins[1]}}
  P.push({n0:nc,n1:nc+S.END-oc,o0:oc});return P})();
const END_NEW=PIECES[PIECES.length-1].n1;window.FRAMES=Math.round(END_NEW*30);
function pieceAt(tn){for(const p of PIECES)if(tn>=p.n0&&tn<p.n1)return p;return null}
const SHUT_V=.4,ACC_V=document.createElement('canvas');ACC_V.width=W;ACC_V.height=H;const AG_V=ACC_V.getContext('2d');
window.draw=(fi)=>{const tn=fi/30,pc=pieceAt(tn);POST=[];let t0,Sg,lo=-1e9,hi=1e9;const N=6;let res={};
  if(pc&&pc.ins){const I=INSERTS[pc.ins];t0=tn-pc.n0;Sg={t0:0,t1:pc.n1-pc.n0,scene:I.scene,ui:I.ui}}else if(pc){t0=pc.o0+tn-pc.n0;lo=pc.o0;hi=pc.o0+pc.n1-pc.n0;Sg=segAt2(t0)}
  CT=t0;
  if(!Sg){G=M;M.setTransform(1,0,0,1,0,0);M.fillStyle='#000';M.fillRect(0,0,W,H);return true}
  for(let k=0;k<N;k++){const t=clamp(t0+(k/(N-1)-.5)*(SHUT_V/30),Math.max(Sg.t0,lo),Math.min(Sg.t1,hi)-1e-4);G=M;M.setTransform(1,0,0,1,0,0);M.globalAlpha=1;M.globalCompositeOperation='source-over';M.filter='none';
    SUB_MID=k===Math.floor(N/2);const r=(Sg.open?openScene(t):Sg.scene(t,t-Sg.t0))||{};if(SUB_MID)res=r;AG_V.globalAlpha=1/(k+1);AG_V.drawImage(cv,0,0)}
  M.setTransform(1,0,0,1,0,0);M.globalAlpha=1;M.drawImage(ACC_V,0,0);G=M;SUB_MID=true;
  const ck=Sg.open?(res.cctv?1:0):(Sg.cctv?Sg.cctv(t0-Sg.t0):0);if(ck>0)Acctv(ck,t0,fi);
  for(const[q,x,y,o]of POST)txt(q,x,y,o);if(Sg.open)openUI(t0,res);else if(Sg.ui)Sg.ui(t0,t0-Sg.t0,fi);
  finish(fi);if(res.inv){M.save();M.globalCompositeOperation='difference';M.fillStyle='#fff';M.fillRect(0,0,W,H);M.restore()}return true};
