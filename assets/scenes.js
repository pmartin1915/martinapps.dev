/* The Builder in each page's scene. builder-lite.js draws him; this file only says where he stands and what he does.
   Each action plays once, starts when the picture is on screen, ends within 5 seconds and holds. Afterwards only his head turns a little
   toward the mouse. Reduced motion shows the last frame. Never on the BoardBound or Burn Wizard pages.
   Where the header plays the logo build (home, support) he waits for that to end, so there is one Builder on screen at a time.
   A scene marks his place with <g data-builder="name"></g>, so he sits on that layer and moves with it. */
(()=>{
const B=window.BuilderLite;if(!B)return;
const {lerp2:mix,ease,win}=B;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),still=/[?&]eyes=/.exec(location.search);
const stand=(o={})=>({hip:[0,-70],sh:[1,-120],head:[2,-134],tilt:0,ff:[11,0],fb:[-11,0],h1:[14,-62],h2:[-10,-62],bow:[-1,0],shadow:28,ground:1.5,...o});
const wave=(t,a,p)=>{const w=win(t,a,a+.5,a+2.2,a+2.8);p.h1=mix(p.h1,[35+Math.sin((t-a)*8.5)*8,-164],w);p.tilt-=5*w;return p};
// a walk that ends at 0: planted feet, 40-unit steps, 1.5 cycles a second, then the back foot closes up
const foot=q=>{q-=Math.floor(q);if(q<.5)return[20-80*q,0];const w=(q-.5)*2;return[-20+40*w,-11*Math.sin(Math.PI*w)]};
const walk=(t,n)=>{const T=n/1.5;if(t<T){const p=t*1.5,x=(p-n)*80,a=foot(p),b=foot(p+.5),s=Math.cos(2*Math.PI*p),bob=-1.5+1.5*Math.cos(4*Math.PI*p);
  return stand({hip:[x,-68+bob],sh:[x+3,-118+bob],head:[x+4.5,-132+bob],tilt:2,ff:[x+a[0],a[1]],fb:[x+b[0],b[1]],h1:[x+4-20*s,-62+bob],h2:[x+4+20*s,-62+bob],shadowX:x})}
  const u=ease((t-T)/.4);return stand({hip:[4*u,-68-2*u],sh:[3+2*u,-118-2*u],head:[4.5+1.5*u,-132-2*u],tilt:2-2*u,ff:[20,0],fb:[-20+10*u,-8*Math.sin(Math.PI*u)],h1:mix([-16,-62],[18,-62],u),h2:mix([24,-62],[-6,-62],u),shadowX:4*u})};
const strike=(t,at,rest,up,hit)=>{let h=rest;for(const a of at){if(t>a-.5&&t<=a-.12)h=mix(rest,up,ease((t-a+.5)/.38));else if(t>a-.12&&t<=a)h=mix(up,hit,Math.pow((t-a+.12)/.12,1.6));else if(t>a&&t<a+.35)h=mix(hit,rest,ease((t-a-.06)/.29))}return h};
const S={
 // x, y = where his feet are; k = size; f = facing (1 right, -1 left); end = seconds; ground(x) = a slope to walk on
 home:{k:.92,f:-1,end:4.9,hammer:1,ground:x=>{const g=[[1095,447],[1140,424],[1187,416],[1245,415],[1330,394],[1510,414]];for(let i=1;i<g.length;i++)if(x<=g[i][0]){const u=(x-g[i-1][0])/(g[i][0]-g[i-1][0]);return g[i-1][1]+(g[i][1]-g[i-1][1])*u+3}return 414},at:1168,
  pose:t=>{const p=walk(t,3);const w=win(t,2.5,3,4.3,4.8);p.h2=mix(p.h2,[36+Math.sin((t-2.5)*8.5)*7,-160],w);return p}},
 apps:{x:760,y:350,k:.78,f:-1,end:3.6,hammer:1,pose:t=>{const on=1-ease((t-2.6)/.7),h=strike(t,[.8,1.5,2.2],[36,-80],[66,-128],[37,-40]);
  return stand({hip:[-6*on,-70+6*on],sh:[1+17*on,-120+13*on],head:[2+24*on,-134+17*on],tilt:12*on,ff:[13,0],fb:[-15,0],h1:mix([15,-62],h,on),h2:mix([-10,-62],[16,-64],on),bow:[-5*on-1,0]})},
  extra:'<circle cx="6" cy="-72" r="125" fill="url(#sc-glow)"/><circle cx="6" cy="-72" r="105" fill="url(#sc-glow)"/><path d="M-34-12h20v-20h-20z" fill="#ffe08a"/><path d="M-36-34h24M-38 0h28v-12h-28zM-34-34q10-22 20 0" stroke="#33282a" stroke-width="4" fill="#33282a"/><path d="M41-14L46 3" stroke="#e6bf84" stroke-width="5" stroke-linecap="round"/>'},
 engineering:{x:560,y:338,k:1.2,f:-1,end:4.2,hammer:1,pose:t=>{const on=1-ease((t-2.6)/.8),h=strike(t,[.8,1.5,2.2],[36,-98],[48,-138],[40,-86]);
  return stand({hip:[-2*on,-70],sh:[1+9*on,-120+3*on],head:[2+14*on,-134+5*on],tilt:14*on,h1:mix([24,-84],h,on),h2:mix([-16,-80],[26,-84],on),shadow:1})},
  extra:'<path d="M46-78V-68M60-78V-68" stroke="#8b4228" stroke-width="7"/><path d="M34-80H74V-72H34Z" fill="#e4ac65"/>'},
 research:{x:372,y:300,k:.62,f:1,end:3.2,lamp:1,pose:t=>{const u=ease((t-.5)/1),d=1-.45*ease((t-2.4)/.8);
  return stand({head:[2-3*u,-134],sh:[1-2*u,-120],tilt:-20*u,h1:mix([14,-62],[52,-158],u*d),h2:[-20,-66]})},
  extra:'<circle cx="-4" cy="-66" r="130" fill="url(#sc-glow)"/><circle cx="-4" cy="-72" r="110" fill="url(#sc-glow)"/>'},
 about:{x:500,y:372,k:.72,f:1,end:4.9,pose:t=>wave(t,2.1,walk(t,3))},
 contact:{x:404,y:372,k:1.02,f:1,end:3.4,pose:t=>{const u=ease((t-.4)/.9),d=ease((t-1.9)/.9);
  return stand({sh:[1+7*u*(1-d),-120],head:[2+9*u*(1-d),-134],tilt:-4*u*(1-d),h1:mix(mix([22,-88],[60,-160],u),[15,-62],d)})},
  letter:t=>1-ease((t-1.35)/.5)},
 support:{x:578,y:346,k:1.06,f:-1,end:3.6,pose:t=>wave(t,.6,stand())}
};
S.homestead=S.home;
let run=0,raf=0,wake=()=>{};
addEventListener('pointermove',e=>{if(e.pointerType!=='touch')wake()},{passive:true});
const clear=()=>{run++;cancelAnimationFrame(raf)};
// the header's logo build: its clock, or nothing if it is not running
const logo=()=>document.getAnimations?document.getAnimations().find(a=>a.animationName==='bx-move'):null;
function init(){
 const g=document.querySelector('[data-builder]');if(!g||!S[g.dataset.builder])return;
 clear();const me=run;
 if(still||calm.matches)return start(g,me);
 const seen=new IntersectionObserver(e=>{if(!e.some(x=>x.isIntersecting))return;seen.disconnect();
  const a=logo();if(a&&a.playState!=='finished')a.finished.then(()=>start(g,me),()=>start(g,me));else start(g,me)},{threshold:.35});
 seen.observe(g.ownerSVGElement.parentNode);
}
function start(g,me){
 if(me!==run)return;
 const s=S[g.dataset.builder],bodyG=B.el('g',{},g);
 if(s.extra)bodyG.insertAdjacentHTML('beforeend',s.extra);
 const who=B.create(bodyG);let ham,let1,lamp;
 if(s.lamp){lamp=B.el('g',{},bodyG);lamp.innerHTML='<path d="M0 0V8M-8 12Q0 2 8 12" stroke="#33282a" stroke-width="3" fill="none"/><path d="M-8 12H8L10 34H-10Z" fill="#ffe08a" stroke="#33282a" stroke-width="3"/>'}
 if(s.hammer){ham=B.el('g',{},bodyG);ham.innerHTML='<path d="M-3 0H20" stroke="#8a6532" stroke-width="4.5" stroke-linecap="round"/><rect x="17" y="-10" width="8" height="20" rx="2" fill="#6b6b68"/>'}
 if(s.letter){let1=B.el('g',{},bodyG);let1.innerHTML='<rect x="-6" y="-9" width="27" height="18" fill="#fffaf0" stroke="#1A1A1A" stroke-width="1.6"/><path d="M-6-9L7.500 2 21-9" fill="none" stroke="#1A1A1A" stroke-width="1.6"/>'}
 const draw=t=>{
  t=Math.min(t,s.end);const p=s.pose(t),mx=window.depth?depth.x:0,my=window.depth?depth.y:0,look=ease((t-s.end+.6)/.6);
  p.tilt+=look*(mx*s.f*5+my*6);p.head=[p.head[0]+look*mx*s.f*1.6,p.head[1]];
  let x=s.x,y=s.y;if(s.ground){x=s.at;y=s.ground(x+p.hip[0]*s.k*s.f)}
  bodyG.setAttribute('transform',`translate(${x} ${y.toFixed(2)}) scale(${s.k*s.f} ${s.k})`);
  const r=who.pose(p),a=Math.atan2(r.h1[1]-r.e1[1],r.h1[0]-r.e1[0])*180/Math.PI;
  if(ham)ham.setAttribute('transform',`translate(${r.h1[0]} ${r.h1[1]}) rotate(${a})`);
  if(lamp)lamp.setAttribute('transform',`translate(${r.h2[0]} ${r.h2[1]})`);
  if(let1){const v=s.letter(t);let1.setAttribute('transform',`translate(${r.h1[0]} ${r.h1[1]}) scale(${v} 1)`);let1.style.display=v<.05?'none':''}
 };
 if(still||calm.matches){draw(s.end);return}
 let t0=0,lx=9,ly=9,quiet=0;draw(0);
 const tick=ts=>{raf=0;if(me!==run)return;t0=t0||ts;const t=(ts-t0)/1000,x=window.depth?depth.x:0,y=window.depth?depth.y:0;
  if(t<s.end+.1||x!==lx||y!==ly){draw(t);lx=x;ly=y;quiet=0}else quiet++;
  if(quiet<30)raf=requestAnimationFrame(tick)};   // nothing moving for half a second: rest until the mouse moves again
 wake=()=>{quiet=0;if(!raf&&me===run)raf=requestAnimationFrame(tick)};wake();
 window.builderDraw=t=>{clear();draw(t)};
}
window.builders={init};
document.readyState==='loading'?addEventListener('DOMContentLoaded',init):init();
})();
