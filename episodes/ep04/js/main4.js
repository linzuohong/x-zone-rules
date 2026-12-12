/* EP04 · draw loop: SEGS on one timeline, cuts on the frame centre (CT), 6-sample motion blur inside the segment, CCTV post pass, crisp UI once. */
const P_REACH=mk({head:[.05,1.6],fEl:[.3,1.2],fHa:[.56,1.16],bEl:[-.18,1.12],bHa:[-.12,.96]});
const P_POINTB=mk({head:[.03,1.61],fEl:[.32,1.42],fHa:[.62,1.52],bEl:[-.18,1.12],bHa:[-.12,.96]});
const P_GESTURE=mk({head:[.04,1.6],fEl:[.3,1.12],fHa:[.56,1.2],bEl:[-.18,1.12],bHa:[-.14,.96]});
/* EDL: output time → a piece of the story timeline, or an inserted shot */
const PIECES=(()=>{const ev=[...EDL.cuts.map(c=>({t:c[0],cut:c})),...EDL.ins.map(i=>({t:i[0],ins:i}))].sort((a,b)=>a.t-b.t);let oc=0,nc=0;const P=[];
  for(const e of ev){P.push({n0:nc,n1:nc+e.t-oc,o0:oc});nc+=e.t-oc;if(e.cut)oc=e.cut[1];else{oc=e.t;P.push({n0:nc,n1:nc+e.ins[1],ins:e.ins[2]});nc+=e.ins[1]}}
  P.push({n0:nc,n1:nc+S.END-oc,o0:oc});return P.filter(p=>p.n1>p.n0)})();
const END_NEW=PIECES[PIECES.length-1].n1;window.FRAMES=Math.round(END_NEW*30);
function pieceAt(tn){for(const p of PIECES)if(tn>=p.n0&&tn<p.n1)return p;return null}
function segAt(c){for(const s of SEGS)if(c>=s.t0&&c<s.t1)return s;return null}
const SHUT4=.4,ACC4=document.createElement('canvas');ACC4.width=W;ACC4.height=H;const AG4=ACC4.getContext('2d');
window.draw=(fi)=>{const tn=(fi+.5)/30,pc=pieceAt(tn);POST=[];let res={},Sg,t0,lo,hi,ins=null;for(const k in HD)delete HD[k];
  if(!pc){G=M;M.setTransform(1,0,0,1,0,0);M.fillStyle='#000';M.fillRect(0,0,W,H);return true}
  if(pc.ins){ins=INSERTS[pc.ins];t0=tn-pc.n0;lo=0;hi=pc.n1-pc.n0;Sg={t0:0,t1:hi,out:ins.out,cctv:ins.cctv}}
  else{t0=pc.o0+tn-pc.n0;Sg=segAt(t0);if(!Sg){G=M;M.setTransform(1,0,0,1,0,0);M.fillStyle='#000';M.fillRect(0,0,W,H);return true}lo=Math.max(Sg.t0,pc.o0);hi=Math.min(Sg.t1,pc.o0+pc.n1-pc.n0)}
  CT=t0;OUT_NOW=!!Sg.out;CCTV_NOW=!!Sg.cctv;const N=6;let hd={};
  for(let k=0;k<N;k++){const t=clamp(t0+(k/(N-1)-.5)*(SHUT4/30),lo,hi-1e-4);G=M;M.setTransform(1,0,0,1,0,0);M.globalAlpha=1;M.globalCompositeOperation='source-over';M.filter='none';
    SUB_MID=k===Math.floor(N/2);if(!SUB_MID)for(const q in HD)delete HD[q];const r=(ins?ins.scene(t):Sg.scene(t,t-Sg.t0))||{};if(SUB_MID){res=r;hd={...HD}}AG4.globalAlpha=1/(k+1);AG4.drawImage(cv,0,0)}
  for(const q in hd)HD[q]=hd[q];M.setTransform(1,0,0,1,0,0);M.globalAlpha=1;M.drawImage(ACC4,0,0);G=M;SUB_MID=true;
  const ck=Sg.cctv?Sg.cctv(t0-Sg.t0):0;if(ck>0)Acctv(ck,t0,fi);
  for(const[q,x,y,o]of POST)txt(q,x,y,o);if(ins)ins.ui(t0);else if(Sg.ui)Sg.ui(t0,t0-Sg.t0,fi);
  finish(fi);if(res.inv){M.save();M.globalCompositeOperation='difference';M.fillStyle='#fff';M.fillRect(0,0,W,H);M.restore()}return true};
