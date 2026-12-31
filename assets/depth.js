/* depth.js: layered depth that leans toward the mouse. Text never moves; only what is behind or beside it does.
   Markup contract:
     [data-scene]            a region that reacts. The script writes --mx and --my (-1..1, eased, times the strength) on it.
     [data-shift="N"]        inside a scene: slides up to N px. + = with the mouse (near), - = against it (far).
     [data-tilt="N"]         inside a scene: a bounded picture that turns up to N degrees (keep N <= 4). Never on text.
   Design CSS may also use var(--mx,0) / var(--my,0) directly, e.g. for a lit edge.
   Strength: 0 off, 1 subtle (what visitors get), 2 stronger; ?depth= picks one, for checking.
   Off for touch screens and for people who ask for reduced motion. Stops drawing when the mouse stops. */
(()=>{
  const css=document.createElement('style');
  css.textContent=`[data-shift]{translate:calc(var(--mx,0)*var(--shift,0)*1px) calc(var(--my,0)*var(--shift,0)*.6px)}
[data-tilt]{transform:perspective(1100px) rotateX(calc(var(--my,0)*var(--tilt,0)*-1deg)) rotateY(calc(var(--mx,0)*var(--tilt,0)*1deg))}
@media (prefers-reduced-motion:reduce){[data-shift]{translate:none}[data-tilt]{transform:none}}`;
  document.head.append(css);
  const calm=matchMedia('(prefers-reduced-motion:reduce)'),mouse=matchMedia('(hover:hover) and (pointer:fine)');
  const q=/[?&]depth=([012])/.exec(location.search);
  let k=q?+q[1]:1,tx=0,ty=0,x=0,y=0,raf=0,last=0,scenes=[];
  const init=()=>{
    scenes=[...document.querySelectorAll('[data-scene]')];
    for(const e of document.querySelectorAll('[data-shift]'))e.style.setProperty('--shift',e.dataset.shift);
    for(const e of document.querySelectorAll('[data-tilt]'))e.style.setProperty('--tilt',e.dataset.tilt);
    wake();
  };
  const draw=t=>{
    const live=k&&!calm.matches&&mouse.matches,gx=live?tx*k:0,gy=live?ty*k:0,a=1-Math.exp(-Math.min(t-last,50)/140);last=t;
    x+=(gx-x)*a;y+=(gy-y)*a;
    const done=Math.abs(gx-x)+Math.abs(gy-y)<.002;if(done){x=gx;y=gy}
    for(const s of scenes){const r=s.getBoundingClientRect();if(done||(r.bottom>-80&&r.top<innerHeight+80&&r.width)){s.style.setProperty('--mx',x.toFixed(4));s.style.setProperty('--my',y.toFixed(4))}}
    raf=done?0:requestAnimationFrame(draw);
  };
  const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(draw)}};
  addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;wake()},{passive:true});
  document.documentElement.addEventListener('pointerleave',()=>{tx=ty=0;wake()});
  calm.addEventListener('change',wake);mouse.addEventListener('change',wake);
  window.depth={init,get x(){return x},get y(){return y}};
  document.readyState==='loading'?addEventListener('DOMContentLoaded',init):init();
})();
