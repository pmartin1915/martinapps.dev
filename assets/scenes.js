/* The Builder in each page's scene. builder-lite.js draws him; this file says where he goes and what he does there.
   He walks in from outside the picture, does one thing, and walks out again. The frame edges are measured, so this holds at any width.
   While the picture stays on screen he comes back after a rest (GAP). The pause button (depth.js) stops him mid-step.
   The walk is the site's own (about-frame.js): heel-to-toe feet, planted while they carry him, hips and shoulders turning against each
   other. Arms are joint angles that hang and swing, never fixed hand positions. On a slope each foot stands on the ground under it.
   Reduced motion shows one still of him at his task. Never on the BoardBound or Burn Wizard pages.
   Where the header plays the logo build (home, support) he waits for that to end, so there is one Builder on screen at a time;
   he has thrown his hammer by then, so on those pages he comes in empty-handed.
   A scene marks his place with <g data-builder="name"></g>, so he sits on that layer and moves with it. */
(()=>{
const B=window.BuilderLite;if(!B)return;
const {ease,win,lerp,mixA,solve}=B,TAU=2*Math.PI,sin=Math.sin,cos=Math.cos,D=180/Math.PI;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),still=/[?&]eyes=/.test(location.search),GAP=26;

/* ---- the walk: units are his own (he is about 150 tall); one stride cycle is 80 long, 1.5 a second ---- */
const HZ=1.5,A=20,CYC=80,FL=11,RA=.16,RB=.58,RHS=-16,RTO=38,CLOSE=.55,TURN=.42,IN=10;
const herm=(a,b,m,n,u)=>{const v=u*u,w=v*u;return(2*w-3*v+1)*a+(w-2*v+u)*m+(3*v-2*w)*b+(w-v)*n};
const stance=u=>{const x=A-2*A*u;if(u<RA)return[x,0,RHS*(1-ease(u/RA))];if(u<RB)return[x,0,0];const th=RTO*ease((u-RB)/(1-RB))/D;return[x+FL-FL*cos(th),-FL*sin(th),th*D]};
const plain=q=>{if(q<.5)return[A-CYC*q,0,0];const w=(q-.5)*2;return[-A+2*A*ease(w),-9*sin(Math.PI*w),0]};
const roll=q=>{if(q<.5)return stance(q*2);const w=(q-.5)*2,e=stance(1);return[herm(e[0],A,-2*A,-2*A,w),Math.min(0,herm(e[1],0,-14.4,12.6,w)-9*Math.pow(sin(Math.PI*w),1.4)),w<.55?RHS+(RTO-RHS)*(1-ease(w/.55)):RHS]};
const foot=(q,rw)=>{q-=Math.floor(q);const a=plain(q),b=roll(q);return[0,1,2].map(i=>lerp(a[i],b[i],rw))};
const dip=(q,rw)=>{q-=Math.floor(q);return q<.5?0:1.2*rw*sin(Math.PI*(q-.5)*2)};
// a hanging arm: it swings from the shoulder and the forearm follows a little late
const swing=(ph,amp=17)=>({a:-1-amp*cos(TAU*ph),f:26-9*cos(TAU*(ph-.13)),w:0});
const REST1={a:1,f:25,w:0},REST2={a:-19,f:25,w:0};

/* where he is and how he stands at time t. s = scene, m = its timetable (plan below). Everything is a pure function of t. */
function body(s,m,t){
 let x,face=m.d,q=0,rw=0,walk=0,ff=[IN,0,0],fb=[-IN,0,0],A1=REST1,A2=REST2,act=-1;
 const carry=(ph)=>s.carry?s.carry(ph,walk):swing(ph);
 if(t<m.T1){                                             // walking in
  q=t*HZ;rw=1-ease((q-(m.n1-.5))/.5);walk=1;x=m.stop-IN+(q-m.n1)*CYC;ff=foot(q,rw);fb=foot(q+.5,rw);A1=swing(q);A2=carry(q+.5);
 }else if(t<m.T2){                                       // his weight runs on over the planted foot, the other foot comes up beside it
  const u=t-m.T1,c=ease(u/CLOSE),on=IN*(1-Math.exp(-12*u));walk=1-c;x=m.stop-IN+on;
  ff=[A-on,0,0];fb=[-A+20*c-on,-7*sin(Math.PI*c),0];
  A1=mixA(swing(0),REST1,ease(u/.75));A2=mixA(carry(.5),s.rest||REST2,ease(u/.75));
 }else if(t<m.T4){                                       // at his task, then (unless he is passing through) turning round on the spot
  x=m.stop;act=t-m.T2;A1=mixA(swing(0),REST1,ease((t-m.T1)/.75));A2=mixA(carry(.5),s.rest||REST2,ease((t-m.T1)/.75));
  if(t>m.T3){const u=(t-m.T3)/TURN;face=m.d*cos(Math.PI*ease(u));ff=[IN,-5*sin(Math.PI*Math.min(1,u*2)),0];fb=[-IN,-5*sin(Math.PI*Math.max(0,u*2-1)),0]}
 }else{                                                  // walking out: the front foot is planted where it stands
  const u=t-m.T4,g=.16;q=HZ*(u-g*(1-Math.exp(-u/g)));rw=ease(q*2);walk=ease(q*2);const hip=CYC*q-IN*rw,G=CYC*q-IN;
  const a=foot(q,rw),b=foot(q+.5,rw);ff=[G+a[0]-hip,a[1],a[2]];fb=[lerp(-IN,G+b[0],rw)-hip,b[1],b[2]];
  face=m.d2;x=m.stop+m.d*m.d2*hip;const go=ease(u/.5);A1=mixA(REST1,swing(q),go);A2=mixA(s.rest||REST2,carry(q+.5),go);
 }
 const X=m.x0+m.d*x*s.k,bob=1.5*cos(2*TAU*q)*walk,tc=cos(TAU*q)*rw*walk,br=(1-walk)*sin(t*1.9);
 const up=3.4*(1-walk);   // standing, his legs are nearly straight
 const P={hip:[0,-67-up+bob],sh:[3.4+.6*walk,-117-up+bob*1.25-.35*br],tilt:2*sin(2*TAU*q)*walk,ff,fb,A1,A2:{...A2},bow:[-2,0],shadow:29,bob,
  hx:6,twist:tc,df:dip(q,rw),db:dip(q+.5,rw)};
 P.A1={...A1};if(walk<1){P.A1.a+=1.2*br;P.A2.a+=1.2*sin(t*1.9-.5)*(1-walk)}
 return {X,face,P,act,q,walk};
}
// the timetable for the picture as it is now: whole strides, starting and ending outside the frame. e = [left,right] edges in picture units
function plan(s,e){
 const d=s.f,k=s.k,m={d,d2:s.through?d:-d,x0:s.x,stop:0},out=46*k;
 const far=(dir,from)=>Math.max(1,Math.ceil(((dir>0?e[1]-from:from-e[0])+out)/(CYC*k)));
 m.n1=far(-d,s.x);m.n2=far(m.d2,s.x);m.T1=m.n1/HZ;m.T2=m.T1+CLOSE;m.T3=m.T2+s.do;m.T4=m.T3+(s.through?0:TURN);m.T5=m.T4+m.n2/HZ+.16;m.still=m.T2+(s.still??s.do/2);
 return m;
}

/* ---- what he does ---- */
// his far arm waves (raised in front of the head, the near arm would cross his face)
const wave=(t,a,P)=>{const w=win(t,a,a+.6,a+2.1,a+2.8);P.A2=mixA(P.A2,{a:122,f:42+17*sin((t-a)*8.2),w:0},w,34*(1-w),w<1&&t<a+1?1.4:-1.2);P.tilt-=5*w;P.hx-=.8*w};
// near hand to the brim. n = how far the head nods with it
const brim=(t,a,hold,P,n)=>{const w=win(t,a,a+.7,a+.7+hold,a+1.4+hold);P.brim=w;P.tilt+=n*w};
/* hammering something at (px, top): the arm cocks back over the shoulder, speeds up into the hit and rebounds. The head's face meets the top. */
const HL=19,FACE=10;
const blows=(t,at,P,px,top)=>{
 const sa=[P.sh[0]-1,P.sh[1]+2],q=solve(sa,[px-HL,top-FACE]);const norm=w=>w-360*Math.round(w/360);
 const hit={...q,w:norm(-(q.a+q.f))},wind={a:88,f:92,w:-38},reb={a:hit.a+9,f:hit.f+14,w:hit.w+10},rest=P.A2;
 const K=[[at[0]-1.05,rest]];for(const h of at)K.push([h-.2,wind],[h,hit],[h+.17,reb]);K.push([at[at.length-1]+1.05,rest]);
 if(t<=K[0][0]||t>=K[K.length-1][0])return;let i=0;while(t>=K[i+1][0])i++;
 const a=K[i],b=K[i+1],u=(t-a[0])/(b[0]-a[0]);
 P.A2=mixA(a[1],b[1],b[1]===hit?u*u:a[1]===hit?1-(1-u)*(1-u):ease(u),a[1]===rest||b[1]===rest?26:0,a[1]===rest?1.4:b[1]===rest?-1.4:0);
};
const sink=(t,at)=>at.reduce((n,h)=>n+ease((t-h)/.07),0)/at.length;
const HITS=[1.25,2,2.75],held=(ph)=>{const a=swing(ph,13);a.a+=5;a.f+=4;a.w=-20;return a},HOLD={a:6,f:36,w:-20};
const GRIP=solve([2.6,-115],[31,-82]),HUB=[58,-15];   // the hand on the measuring wheel, and the wheel's hub
const hill=[[1095,447],[1140,424],[1187,416],[1245,415],[1330,394],[1510,414],[1700,435]];
const S={
 // x, y = where he stops (hips); k = size; f = the way he faces coming in; do = seconds there; through = carries on the same way;
 // still = the moment reduced motion shows; ground(x) = a slope; act(t, P, pass) changes the pose; props = things that stay in the picture
 home:{x:1168,k:.92,f:-1,do:4.2,still:1.5,ground:x=>{let i=1;while(i<hill.length-1&&x>hill[i][0])i++;const a=hill[i-1],b=hill[i];return a[1]+(b[1]-a[1])*Math.max(0,(x-a[0])/(b[0]-a[0]))+3},
  act:(t,P)=>wave(t,.45,P)},
 apps:{x:762,y:350,k:.78,f:-1,do:4.3,still:2,hammer:1,carry:held,rest:HOLD,
  act:(t,P,n)=>{const w=win(t,.1,.8,3.1,3.8),top=-38+10*(n?1:sink(t,HITS));P.hip=[-6*w,lerp(P.hip[1],-60,w)];P.sh=[lerp(P.sh[0],13,w),lerp(P.sh[1],-106,w)];P.tilt+=9*w;blows(t,HITS,P,45,top);P.A1=mixA(P.A1,{a:20,f:34,w:0},w)},
  props:'<circle cx="-24" cy="-22" r="125" fill="url(#sc-glow)" class="a-flame"/><path d="M-34-12h20v-20h-20z" fill="#ffe08a"/><path d="M-36-34h24M-38 0h28v-12h-28zM-34-34q10-22 20 0" stroke="#33282a" stroke-width="4" fill="#33282a"/><g data-peg="10"><path d="M42.500-38h5V12h-5z" fill="#e6bf84"/><path d="M41-40h8v4h-8z" fill="#c99a5c"/></g>'},
 engineering:{x:566,y:338,k:1.2,f:-1,do:4.4,still:2,hammer:1,carry:held,rest:HOLD,noshadow:1,
  act:(t,P,n)=>{const w=win(t,.1,.8,3.1,3.8),top=-104+12*(n?1:sink(t,HITS));P.hip=[-3*w,lerp(P.hip[1],-67,w)];P.sh=[lerp(P.sh[0],11,w),lerp(P.sh[1],-115,w)];P.tilt+=13*w;blows(t,HITS,P,62,top);P.A1=mixA(P.A1,{a:30,f:52,w:0},w)},
  props:'<g data-peg="12"><path d="M59-104h6v36h-6z" fill="#c98a4b"/></g><path d="M42-83H84V-70H42Z" fill="#e4ac65"/><path d="M42-83H84V-79H42Z" fill="#f3c98a"/>'},
 research:{x:392,k:.62,f:1,do:3.4,still:1.5,through:1,lamp:1,carry:ph=>{const a=swing(ph,6);a.a+=9;a.f=22;return a},rest:{a:9,f:22,w:0},
  ground:x=>{const p=[[-420,322],[60,352],[200,336],[323,312],[392,301],[470,283],[560,268],[720,258],[905,243]];let i=1;while(i<p.length-1&&x>p[i][0])i++;const a=p[i-1],b=p[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])},
  act:(t,P)=>brim(t,.35,1.5,P,-17)},
 about:{x:500,y:372,k:.72,f:-1,do:2.7,still:1.2,through:1,act:(t,P)=>brim(t,.3,.5,P,7)},
 contact:{x:404,y:372,k:1.02,f:1,do:3.3,still:.95,letter:1,carry:ph=>{const a=swing(ph,8);a.a+=8;a.f=52;return a},rest:{a:8,f:50,w:0},
  act:(t,P)=>{const w=win(t,.15,.95,1.75,2.6),lean=7*w;P.sh=[P.sh[0]+lean,P.sh[1]+.6*w];const to=solve([P.sh[0]-1,P.sh[1]+2],[55,-161]);P.A2=mixA(t<1.35?P.A2:REST2,to,w,24,t<1.35?1.2:-1.2);P.tilt-=7*w},
  post:t=>1-ease((t-1.05)/.55)},
 // he comes to the open door from inside the house and goes back in: the doorway is the frame
 support:{x:576,y:327,k:1,f:-1,do:4,still:1.4,door:[497,664],act:(t,P)=>wave(t,.4,P)}
};
// across the log bridge with a pack on, stopping to look at the falls
S.wilderness={x:404,y:351,k:.74,f:1,do:3.6,still:1.6,through:1,pack:1,ground:x=>x<268?351-Math.min(24,(268-x)*.09):x>642?351-Math.min(24,(x-642)*.12):351,act:(t,P)=>brim(t,.4,1.7,P,-15)};
// waters the end of the tomato bed. The can hangs level from his hand and tips only to pour
const CAN={a:4,f:16,w:0};
S.garden={x:566,y:392,k:.8,f:-1,do:4.6,still:2,can:1,carry:ph=>{const a=swing(ph,6);a.a+=5;a.f=17;return a},rest:CAN,
 act:(t,P)=>{const w=win(t,.15,.95,3.4,4.2);P.sh=[P.sh[0]+4*w,P.sh[1]+.5*w];P.A2=mixA(P.A2,{a:46,f:44,w:0},w);P.A1=mixA(P.A1,{a:-24,f:30,w:0},w);P.tilt+=9*w;P.pour=ease((t-.75)/.5)-ease((t-3)/.5)}};
// pushes a measuring wheel along the boardwalk; it turns exactly as far as he walks
S.coast={x:430,y:351,k:.76,f:1,do:2.6,still:1.2,through:1,wheel:1,carry:()=>GRIP,rest:GRIP,act:(t,P)=>{const w=win(t,.2,.8,1.8,2.4);P.tilt+=15*w;P.hx+=.8*w}};

/* ---- drawing and the clock ---- */
let run=0,raf=0,later=0,io=null,kick=()=>{},widen=()=>{};
addEventListener('resize',()=>widen());
addEventListener('bandpause',()=>kick());
const clear=()=>{run++;cancelAnimationFrame(raf);clearTimeout(later);if(io)io.disconnect();kick=widen=()=>{}};
// the header's logo build: its clock, or nothing if it is not running
const logo=()=>document.getAnimations?document.getAnimations().find(a=>a.animationName==='bx-move'):null;
function make(g){
 const s=S[g.dataset.builder],svg=g.ownerSVGElement;g.textContent='';
 const place=`translate(${s.x} ${s.y||0}) scale(${s.k*s.f} ${s.k})`,props=B.el('g',{transform:place},g);if(s.props)props.innerHTML=s.props;
 let host=g;if(s.door){const c=B.el('clipPath',{id:'sc-door'},g);B.el('rect',{x:s.door[0],y:40,width:s.door[1]-s.door[0],height:300},c);host=B.el('g',{'clip-path':'url(#sc-door)'},g)}
 const him=B.el('g',{visibility:'hidden'},host),glow=s.lamp&&B.el('circle',{r:118,fill:'url(#sc-glow)',class:'a-flame'},him),who=B.create(him);
 const tool=who.behind(B.el('g',{}));
 if(s.lamp)tool.innerHTML='<path d="M0 0V7M-8 12Q0 1 8 12" stroke="#33282a" stroke-width="3" fill="none"/><path d="M-8 12H8L10 34H-10Z" fill="#ffe08a" stroke="#33282a" stroke-width="3"/>';
 if(s.hammer)tool.innerHTML='<path d="M0 0H19" stroke="#8a6532" stroke-width="4.500" stroke-linecap="round"/><rect x="15.500" y="-10" width="7" height="20" rx="2" fill="#6b6b68"/>';
 if(s.letter)tool.innerHTML='<rect x="-6" y="-9" width="27" height="18" fill="#fffaf0" stroke="#1A1A1A" stroke-width="1.6"/><path d="M-6-9L7.500 2 21-9" fill="none" stroke="#1A1A1A" stroke-width="1.6"/>';
 if(s.can)tool.innerHTML='<path d="M-9 8Q0-6 9 8" fill="none" stroke="#33504a" stroke-width="3"/><path d="M9 25L31 6" stroke="#4d8577" stroke-width="5"/><path d="M27 1L37 10L33 14L23 5Z" fill="#33504a"/><path d="M-12 7H12L10 29H-10Z" fill="#4d8577" stroke="#33504a" stroke-width="2"/>';
 if(s.wheel)tool.innerHTML='<path stroke="#c98a3c" stroke-width="4" stroke-linecap="round"/><g><circle r="13.500" fill="none" stroke="#33282a" stroke-width="3.500"/><path d="M0-12V12M-10.400-6L10.400 6M-10.400 6L10.400-6" stroke="#33282a" stroke-width="1.600"/><circle r="3" fill="#d14b2c"/></g>';
 const pack=s.pack&&who.behind(B.el('g',{}));if(pack)pack.innerHTML='<rect x="-22" y="-1" width="20" height="33" rx="6" fill="#c0512d" stroke="#33282a" stroke-width="1.600"/><path d="M-22 13H-2" stroke="#33282a" stroke-width="1.600"/><rect x="-23" y="-9" width="20" height="8" rx="4" fill="#e6b96a" stroke="#33282a" stroke-width="1.600"/>';
 const drops=s.can?Array.from({length:9},()=>B.el('path',{stroke:'#e4f6f7','stroke-width':2.2,'stroke-linecap':'round'},him)):[];
 const peg=props.querySelector('[data-peg]');
 const edges=()=>{if(s.door)return s.door;const r=svg.parentNode.getBoundingClientRect(),c=svg.getScreenCTM();if(!c||!c.a||!r.width)return[-200,svg.viewBox.baseVal.width];return[(r.left-c.e)/c.a,(r.right-c.e)/c.a]};
 let m=plan(s,edges());
 // turning round: his joints close up toward the middle and open the other way; head, hat and limbs keep their thickness
 const head=who.root.querySelector(':scope>g>circle').parentNode,limbs=[...who.root.children].filter(e=>e.tagName==='line'),spine=who.root.querySelector(':scope>path');
 const narrow=c=>{for(const e of limbs)for(const a of['x1','x2'])e.setAttribute(a,(e.getAttribute(a)*c).toFixed(2));
  spine.setAttribute('d',spine.getAttribute('d').replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,x,y)=>(x*c).toFixed(2)+' '+y));
  for(const e of[head,tool])if(e.hasAttribute('transform'))e.setAttribute('transform',e.getAttribute('transform').replace(/translate\((-?[\d.]+)/,(_,x)=>'translate('+(x*c).toFixed(2)));
  if(s.hammer)tool.setAttribute('transform',tool.getAttribute('transform').replace(/rotate/,`scale(${Math.max(.2,c).toFixed(3)} 1) rotate`))};
 const draw=(t,pass=0)=>{
  const o=body(s,m,t),P=o.P,k=s.k,dir=Math.sign(o.face)||1,gy=x=>s.ground?s.ground(x):s.y,y=gy(o.X);
  him.setAttribute('visibility',t>=m.T5?'hidden':'visible');
  if(o.act>=0){s.act(o.act,P,pass);const w=win(o.act,.2,.8,s.do-.6,s.do),dp=window.depth;if(dp)P.tilt+=w*dp.y*4}
  if(peg)peg.setAttribute('transform',`translate(0 ${(+peg.dataset.peg*(pass||t>m.T3?1:o.act>=0?sink(o.act,HITS):0)).toFixed(2)})`);
  // each foot stands on the ground under it, turned to its slope
  for(const f of[P.ff,P.fb])if(s.ground){const X=o.X+dir*k*f[0];f[1]+=(gy(X)-y)/k;f[2]+=dir*Math.atan((gy(X+6)-gy(X-6))/12)*D}
  const hc=[P.sh[0]+P.hx,P.sh[1]-11-.65*P.bob],sa=[P.sh[0]-1,P.sh[1]+2],c=P.twist;
  if(P.brim)P.A1=mixA(P.A1,solve(sa,[hc[0]+20,hc[1]-6]),P.brim,30,.8);
  him.setAttribute('transform',`translate(${o.X.toFixed(2)} ${y.toFixed(2)}) scale(${k*dir} ${k})`);
  const r=who.pose({hip:P.hip,sh:P.sh,sa,head:hc,tilt:P.tilt,ff:P.ff,fb:P.fb,ffa:P.ff[2],fba:P.fb[2],hf:[P.hip[0]+2.2*c,P.hip[1]+P.df],hb:[P.hip[0]-2.2*c,P.hip[1]+P.db],s1:[sa[0]-2.8*c,sa[1]],s2:[sa[0]+2.8*c,sa[1]],
   A1:P.A1,A2:P.A2,bow:P.bow,shadow:s.noshadow?1:P.shadow,shadowX:0,ground:1.5});
  const [hx,hy]=r.h2;
  if(s.hammer){const n=B.grip(r.k2,HL,1);tool.setAttribute('transform',`translate(${hx.toFixed(2)} ${hy.toFixed(2)}) rotate(${(90-n.ang).toFixed(2)})`)}
  if(s.lamp){ // it hangs from his hand: pushed by the walk, then swinging down on its own
   const since=t-m.T1,push=o.walk*7*sin(TAU*(o.q-.2)),free=since>0&&t<m.T4?7*sin(TAU*(m.n1-.2)+since*7.5)*Math.exp(-1.7*since):0,a=since>0&&t<m.T4?free:push*(t>m.T4?ease((t-m.T4)/.6):1);
   tool.setAttribute('transform',`translate(${hx.toFixed(2)} ${hy.toFixed(2)}) rotate(${a.toFixed(2)})`);glow.setAttribute('cx',(hx-24*sin(a/D)).toFixed(1));glow.setAttribute('cy',(hy+24*cos(a/D)).toFixed(1))}
  if(Math.abs(o.face)<.999)narrow(Math.abs(o.face));
  if(pack)pack.setAttribute('transform',`translate(${P.sh[0].toFixed(2)} ${P.sh[1].toFixed(2)}) rotate(4)`);
  if(s.wheel){const [stem,w]=tool.children;stem.setAttribute('d',`M${hx.toFixed(2)} ${hy.toFixed(2)}L${HUB[0]} ${HUB[1]}`);w.setAttribute('transform',`translate(${HUB[0]} ${HUB[1]}) rotate(${(((o.X-m.x0)/k*dir/15)*D).toFixed(1)})`)}
  if(s.can){const v=P.pour||0,a=38*v/D,tip=[hx+35*cos(a)-8*sin(a),hy+35*sin(a)+8*cos(a)];tool.setAttribute('transform',`translate(${hx.toFixed(2)} ${hy.toFixed(2)}) rotate(${(a*D).toFixed(2)})`);
   // each drop falls from the rose under gravity until it reaches the bed
   drops.forEach((e,i)=>{const T=.3,u=((t/T+i/9)%1)*T,on=v>.75&&o.act>=0,vx=52+(i%3)*13,x=tip[0]+vx*u,y=tip[1]+30*u+.5*620*u*u;e.style.display=on&&y<-30?'':'none';e.setAttribute('d',`M${x.toFixed(1)} ${y.toFixed(1)}l${(vx*.012).toFixed(1)} ${((30+620*u)*.022+1).toFixed(1)}`)})}
  if(s.letter){const v=o.act>=0?s.post(o.act):t<m.T3?1:0;tool.style.display=v<.04?'none':'';tool.setAttribute('transform',`translate(${(hx+21*(1-v)).toFixed(2)} ${hy.toFixed(2)}) scale(${v.toFixed(3)} 1)`)}
  return o;
 };
 // the window changed while he is out there: only his way out gets longer, so he never stops short of the new edge
 const widen=()=>{const w=plan(s,edges());if(w.n2>m.n2){m.T5+=(w.n2-m.n2)/HZ;m.n2=w.n2}};
 return {s,draw,widen,plan:()=>m=plan(s,edges()),get m(){return m}};
}
function init(){
 const g=document.querySelector('[data-builder]');if(!g||!S[g.dataset.builder])return;
 clear();const me=run,a=make(g);
 window.builder={draw:(t,n)=>{clear();return a.draw(t,n)},get plan(){return a.m}};
 if(still||calm.matches){a.draw(a.m.still);return}
 a.draw(0);widen=a.widen;
 let on=false,ready=false,pass=0,t=0,last=0,rest=false;
 const go=()=>on&&ready&&!rest&&!(window.depth&&depth.paused);
 const tick=ts=>{raf=0;if(me!==run)return;if(!go()){last=0;return}
  if(t===0)a.plan();                                     // measured as he sets off, never mid-walk
  t+=last?Math.min(.05,(ts-last)/1000):0.001;last=ts;a.draw(t,pass);
  if(t>=a.m.T5){rest=true;last=0;later=setTimeout(()=>{rest=false;t=0;pass++;kick()},GAP*1000);return}   // gone: nothing runs until he is due back
  raf=requestAnimationFrame(tick)};
 kick=()=>{if(me===run&&!raf&&go()){last=0;raf=requestAnimationFrame(tick)}};
 io=new IntersectionObserver(e=>{on=e[e.length-1].intersectionRatio>=.3;if(on&&!ready&&!io.asked){io.asked=1;const l=logo(),set=()=>{ready=true;kick()};if(l&&l.playState!=='finished')l.finished.then(set,set);else set()}kick()},{threshold:[0,.3]});
 io.observe(g.ownerSVGElement.parentNode);
}
calm.addEventListener('change',init);
window.builders={init};
document.readyState==='loading'?addEventListener('DOMContentLoaded',init):init();
})();
