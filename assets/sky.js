/* sky.js: the wind, gulls, stars and water in the page pictures, worked out from simple physics instead of a loop.
   It moves only what the finished SVG already holds, and only while depth.js says the picture is alive (pause button, off screen,
   reduced motion). Without it, or with reduced motion, the still picture stays. sky.at(seconds) freezes any moment, for checking.
   Wind: a light breeze from the left with two gusts every 48 seconds. A gust is one front crossing the ground at 5 metres a second,
     so it reaches the left of the picture first, and far things show it later and slower than near ones. What it meets answers as a damped
     spring pushed by the wind's pressure (speed squared): grass at once, flowers next, then the tall pines, which lean, rock back and
     settle at about one sway in three seconds. Smoke is carried by the air it is in, the wind pump and the boat take time to speed up,
     the porch lantern is a pendulum, the water ruffles where the gust crosses it, and the gulls are pushed aside and bank against it.
   Gulls: each is a small 3D bird (1.35 m across) flying at a steady speed and drawn in true perspective, so it shrinks quickly at first, then
     slowly. It enters on the left, banks for the turn (tan bank = speed x turn rate / g) and flies off down the line of the sun. It climbs
     while it flaps and sinks while it glides; the hand of the wing trails the arm and folds on the way up. 2.5 beats a second is the
     herring gull's rate counted in the field (Condor 50, 1948).
   Stars: low ones flicker more, and more slowly, than high ones, because their light crosses more air. The planet (data-steady) does not.
   Water: ripples roll toward you through the streaks of light, which sway and stretch more the nearer they are; swell slows and bunches up in the shallows (speed = root of g x depth);
     the wash on the sand runs up fast and drains back slowly; falling water speeds up as it falls. */
(()=>{
const NS='http://www.w3.org/2000/svg',G=9.81,TAU=Math.PI*2,{sin,cos,min,max,sqrt,atan,exp,hypot,abs}=Math;
const clamp=(v,a,b)=>max(a,min(b,v)),ease=p=>(p=clamp(p,0,1),p*p*(3-2*p)),n1=v=>v.toFixed(1),n2=v=>v.toFixed(2);
const seeded=s=>()=>(s=s*16807%2147483647)/2147483647;

/* ---- wind ---- */
const LOOP=48,WDT=.04,WN=LOOP/WDT,GUST=5;
const gust=(t,at,s)=>{const q=((t-at)%LOOP+LOOP)%LOOP;return s*1.75*(1-exp(-q/.8))**2*exp(-q/3.4)};
const air=Float64Array.from({length:WN},(_,i)=>{const t=i*WDT,a=TAU*t/LOOP;   // 1 = the breeze. Whole cycles only, so the loop has no seam
 return 1+gust(t,4.5,1.1)+gust(t,29,.7)+.07*sin(5*a+1)+.06*sin(9*a+4)+.06*sin(14*a+2)+.05*sin(23*a)+.05*sin(41*a+3)+.05*sin(62*a+5)+.04*sin(89*a+1)});
const settle=f=>{const out=new Float64Array(WN),st={};for(let k=0;k<4*WN;k++)out[k%WN]=f(st,air[k%WN]);return out};   // run it round until it repeats
const spring=(hz,z,k,push=u=>u*u)=>settle((o,u)=>{const w=TAU*hz;o.v=(o.v||0)+((k*push(u)-(o.x||0))*w*w-2*z*w*(o.v||0))*WDT;return o.x=(o.x||0)+o.v*WDT});
const lag=(up,down=up,of=u=>u)=>settle((o,u)=>{const d=of(u)-(o.x||0);return o.x=(o.x||0)+d*(1-exp(-WDT/(d>0?up:down)))});
const look=(tab,t)=>{const p=((t/WDT)%WN+WN)%WN,i=p|0,m=p-i;return tab[i]+(tab[(i+1)%WN]-tab[i])*m};
const carry=tab=>{const sum=new Float64Array(WN+1);for(let i=0;i<WN;i++)sum[i+1]=sum[i]+(tab[i]+tab[(i+1)%WN])/2*WDT;   // how far something at this speed has gone by time t
 return t=>{const n=Math.floor(t/LOOP),p=(t-n*LOOP)/WDT,i=min(WN-1,p|0);return n*sum[WN]+sum[i]+(sum[i+1]-sum[i])*(p-i)}};
const over=u=>max(0,u-1.1);
const blown={ruffle:lag(.5,1.8,over),side:spring(.075,.9,1.1,over),lift:spring(.13,.9,.4,over),roll:lag(.5,1.2,over)};
// how each kind bends: sways a second, damping, degrees in the breeze, the most it can bend, where it is rooted
const BENDS={grass:[1.9,.24,2.1,17],flower:[1.15,.15,1.6,12,'0 56'],reed:[.85,.13,1.5,11,'0 14'],stalk:[.7,.11,.75,6,'0 0'],pine:[.31,.09,.33,2.6,'0 0'],tree:[.4,.12,.36,2,'0 0'],lantern:[.6,.045,-.5,4,'439 40']};
const METRE={1:20,4:32,5:60,8:55,10:80,12:75};   // how many picture units a metre is on each layer (data-shift)
const breeze=(els,svg)=>{
 const inv=svg.getScreenCTM().inverse(),mid=svg.viewBox.baseVal.width/2,bends={},air1=carry(lag(.4)),pump=carry(lag(2.4)),boat=carry(lag(4)),out=[];
 els.forEach((e,i)=>{const kind=e.dataset.wind,put=v=>e.setAttribute('transform',v);
  if(kind==='boat'){out.push(t=>put(`translate(${n2((boat(t)*9+669)%1520-830)} 0)`));return}   // goes behind the point, and later another comes by
  const m=inv.multiply(e.getScreenCTM()),[rx,ry]=((BENDS[kind]||[])[4]||'0 0').split(' ').map(Number),late=(m.a*rx+m.c*ry+m.e-mid)/((METRE[e.closest('[data-shift]').dataset.shift]||40)*GUST);
  if(kind==='pump'){out.push(t=>put(`rotate(${n1(pump(t-late)*30%360)})`));return}
  if(kind==='smoke'){const o=+e.dataset.puff/11;out.push(t=>{const p=(t/9+o)%1,age=p*9;
   put(`translate(${n2(4.2*(air1(t-late)-air1(t-late-age)))} ${n2(-62*p**.85)}) scale(${n2(.5+1.9*p**.8)})`);e.setAttribute('opacity',n2(p<.1?p*2.8:.28*((1-p)/.9)**1.3))});return}
  const[hz,z,k,most,root]=BENDS[kind],v=i*.618%1,b=(v*3|0),tab=(bends[kind]=bends[kind]||[])[b]=bends[kind][b]||spring(hz*(.86+b*.14),z,k),amp=.8+(i*.382%1)*.4,was=e.getAttribute('transform')||'',fine=kind==='pine'||kind==='tree'?n2:n1;let last;
  out.push(t=>{const x=fine(most*Math.tanh(look(tab,t-late)*amp/most)*ease(t/2.5));if(x===last)return;last=x;
   put(root?`rotate(${x} ${root})`:`${was} skewX(${-x})`)})});   // grass leans from a base that stays put
 return t=>{for(const f of out)f(t)};
};

/* ---- gulls ---- */
const SPAN=1.35,Z0=47,V=4.5,BEAT=2.5,DT=.05,EVERY=58,FAR=520,ENTER=1.05;
const bird=(f,x0,y0,r,j)=>{   // one bird's whole flight, worked out once: position, heading, bank, how hard it flaps, where the beat is
 const lane=j?(j%2?1:-1)*(1.8+r()*2.6)*(j>2?1.7:1):(r()-.5)*2,beat=BEAT*(.93+r()*.14),turnAt=-13-r()*9,rows=[];
 const far=Z0+(j?r()*6:0),high=y0*far/Z0+(j?r()*.9-.15:0);   // one that starts farther off starts farther out too, so all come in at the edge
 let x=x0*far/Z0,y=high,z=far,psi=ENTER+(r()-.5)*.12,w=0,A=0,ph=r()*TAU,t=0,flap=r()<.5,left=.8+r()*2,lift=0,climb=0;
 while(z<Z0+FAR+40&&t<140){
  if((left-=DT)<=0){flap=!flap;left=flap?(4+Math.floor(r()*5))/beat:2.2+r()*3}
  const want=x<turnAt?psi:-atan((x-lane)/55),rate=clamp((want-psi)*.7,-.3,.3);
  w+=(rate-w)*DT*1.8;psi+=w*DT;                       // rolls into the turn and out of it
  A+=((flap?1:0)-A)*DT*2.6;ph+=TAU*beat*DT*(A>.03?1:0);
  lift+=((flap?.34:-.27)-(y-high*exp((far-z)/260))*.3-lift)*DT*1.3;climb+=(lift-climb)*DT*1.3;y+=climb*DT;   // height is gathered over a second or two, never at once
  x+=V*sin(psi)*DT;z+=V*cos(psi)*DT;t+=DT;rows.push([x,y,z,psi,atan(V*w/G),A,ph,climb/V]);
 }
 return{rows,f};
};
const shape=(b,t,sx,sy,now)=>{   // the bird at time t as an SVG path, or null before and after its flight
 const i=t/DT|0;if(t<0||i>=b.rows.length-1)return null;
 const p=b.rows[i],q=b.rows[i+1],m=t/DT-i,[x0,y0,z,psi,bank0,A,ph,pitch]=p.map((v,k)=>v+(q[k]-v)*m);
 const g=ease(t/4),felt=now-x0/GUST,x=x0+g*look(blown.side,felt),y=y0+g*max(0,look(blown.lift,felt)),bank=bank0-g*.3*look(blown.roll,felt);   // the gust, once it is well in the picture
 const cb=cos(bank),sb=sin(bank),cp=cos(psi),sp=sin(psi),heave=-A*.022*cos(ph);
 const e=.2+y/z,ce=cos(e),se=sin(e),tip=v=>[v[0],v[1]*ce-v[2]*se,v[2]*ce+v[1]*se];   // you look up at it (the sun is 11 degrees up), so its underside shows
 const F=tip([sp,pitch+.05,cp]),R=tip([cp*cb,-sb,-sp*cb]),U=tip([cp*sb,cb,-sp*sb]);
 const at=(a,r,u)=>{const zz=z+a*F[2]+r*R[2]+u*U[2],k=b.f/zz;return n2(sx+(x+a*F[0]+r*R[0]+u*U[0])*k)+' '+n2(sy-(y+heave+a*F[1]+r*R[1]+u*U[1])*k)};
 const down=sin(ph),up=max(0,-down),mix=(g,f)=>g+(f-g)*A;
 const arm=mix(.26,.16+.56*cos(ph)),hand=arm+mix(-.4,-.12+.4*down),fold=mix(.28,.2+.75*up);
 const wing=s=>{const r1=.27*cos(arm),u1=.27*sin(arm),L=.4,r2=r1+L*cos(fold)*cos(hand),u2=u1+L*cos(fold)*sin(hand),a2=.1-L*sin(fold);
  return`M${at(.1,s*.03,.02)}L${at(.15,s*r1,u1)}Q${at(.12-L*.3*sin(fold),s*(r1+(r2-r1)*.6),u1+(u2-u1)*.6)} ${at(a2,s*r2,u2)}Q${at(-.05,s*(r1+(r2-r1)*.45),u1+(u2-u1)*.45)} ${at(-.02,s*r1,u1)}L${at(-.09,s*.03,.01)}Z`};
 const k=b.f/z,ax=.28*F[0],ay=-.28*F[1],rx=hypot(ax,ay,.052)*k,o=n2(rx),ry=n2(.052*k),deg=n1(Math.atan2(ay,ax)*180/Math.PI),cx=sx+x*k,cy=sy-(y+heave)*k,ex=cos(Math.atan2(ay,ax))*rx,ey=sin(Math.atan2(ay,ax))*rx;
 const body=`M${n2(cx-ex)} ${n2(cy-ey)}A${o} ${ry} ${deg} 1 1 ${n2(cx+ex)} ${n2(cy+ey)}A${o} ${ry} ${deg} 1 1 ${n2(cx-ex)} ${n2(cy-ey)}Z`;
 // haze: contrast falls off with distance, and reaches nothing before the flight ends
 return{d:wing(1)+wing(-1)+body,w:max(.3,.03*k),o:clamp((exp(-(z-Z0)/420)-.29)/.5,0,1),x:cx,y:cy,z,span:SPAN*k};
};
const flock=g=>{
 const[sx,sy,ey,size,from]=g.dataset.gulls.split(' ').map(Number),svg=g.ownerSVGElement,art=svg.closest('.band-art'),f=size*Z0/SPAN;
 const live=document.createElementNS(NS,'g');live.setAttribute('class','gulls-live');g.after(live);const passes=new Map();
 // on Home the picture runs behind the words, so they come in above the headline, wherever it sits at this width (and
 // 1.32 higher than that, because a level flight sinks toward the horizon as it draws away)
 const high=()=>{const h=svg.closest('.band').querySelector('h1').getBoundingClientRect(),a=art.getBoundingClientRect(),m=svg.getScreenCTM();return h.right>a.left+a.width*.2&&h.bottom>a.top?min(ey,sy-(sy+14-(h.top-m.f)/m.d)*1.32):ey};
 const edge=()=>{const a=art.getBoundingClientRect(),m=svg.getScreenCTM();return(a.left+((getComputedStyle(art).maskImage||getComputedStyle(art).webkitMaskImage||'').includes('gradient')?a.width*.2:0)-m.e)/m.a};
 const pass=n=>{const r=seeded(7919*(n+3)+Math.round(sx)),y=high(),x=(Number.isFinite(from)?from:edge()-size)-sx;
  return Array.from({length:[3,2,4,1][n%4]},(_,j)=>{const el=document.createElementNS(NS,'path');live.append(el);return{el,wait:j?j*(.9+r()*.8):0,b:bird(f,x*Z0/f,(sy-y)*Z0/f+(r()-.5)*.6,r,j)}})};
 let wide=innerWidth;
 return t=>{const n=Math.floor(t/EVERY),out=[];
  if(innerWidth!==wide){wide=innerWidth;for(const p of passes.values())p.forEach(q=>q.el.remove());passes.clear()}   // the layout moved: plan the flights again
  for(const[k,p]of passes)if(k>n||k<n-2){p.forEach(q=>q.el.remove());passes.delete(k)}
  for(let k=max(0,n-2);k<=n;k++){if(!passes.has(k))passes.set(k,pass(k));
   for(const q of passes.get(k)){const s=shape(q.b,t-k*EVERY-q.wait,sx,sy,t);if(!s||!s.o){if(!q.off){q.off=1;q.el.setAttribute('d','')}continue}
    q.off=0;q.el.setAttribute('d',s.d);q.el.setAttribute('stroke-width',n2(s.w));q.el.setAttribute('opacity',n2(s.o));out.push(s)}}
  return out};
};

/* ---- stars ---- */
const starlight=g=>{const all=[...g.children].filter(e=>!('steady'in e.dataset)).map((e,i)=>{
  const y=+(e.getAttribute('cy')||/ (-?[\d.]+)\)/.exec(e.getAttribute('transform'))[1]),low=clamp((y+70)/260,0,1),r=seeded(i*7927+11);r();
  return{e,a:.2+.62*low,w:TAU*(1.15-.65*low)*(.8+r()*.4),p:r()*TAU,q:r()*TAU,was:''}});
 return t=>{for(const s of all){const v=n1(10*(1-s.a*(.5+.2*sin(s.w*t+s.p)+.17*sin(s.w*1.73*t+s.q)+.13*sin(s.w*2.91*t+s.p*3))));if(v!==s.was)s.e.setAttribute('opacity',n2((s.was=v)/10))}};
};

/* ---- water ---- */
const water={
 // each streak of light rides two wave trains rolling toward you. Deep water: w^2 = g k, so the long waves outrun the short
 ripple(g){const h=+g.dataset.horizon,all=[...g.children].map((e,i)=>{const x=+e.getAttribute('x'),y=+e.getAttribute('y'),w=+e.getAttribute('width');const z=1700/max(4,y-h);return{e,c:x+w/2,z,i,late:(x+w/2-400)*z/850/GUST}});
  const K=[TAU/14,TAU/8.5],W=K.map(k=>sqrt(G*k)*.6);   // slowed a little: a calm evening
  return t=>{for(const s of all){const a=sin(K[0]*s.z+W[0]*t+s.i*.4),b=sin(K[1]*s.z+W[1]*t+s.i*2.1),g=look(blown.ruffle,t-s.late),v=(a+b*(.6+1.1*g))/(1.6+.5*g),c=n1(s.c);   // a gust raises the short waves, which break the light up
   s.e.setAttribute('transform',`translate(${n2(s.c+a*min(7,95/s.z))} 0) scale(${n2((1+.38*v)*(1-.22*g))} 1) translate(-${c} 0)`.replace('--',''));s.e.setAttribute('opacity',n2(.68+.32*v))}}},
 // crests d metres out arrive after T seconds with d = g x slope x T^2 / 4, one every PERIOD, each just as the wash it feeds begins
 swell(g){const all=[...g.children];return t=>all.forEach((e,i)=>{const T=(i+1)*PERIOD-t%PERIOD,d=G*.03*T*T/4,y=190+2058/(21+d),b=(y-190)/98,near=exp(-d/60);
   e.setAttribute('d',`M-460 ${n1(y+9*b)}Q40 ${n1(y-22*b)} 420 ${n1(y)}T960 ${n1(y-12*b)}`);e.setAttribute('stroke-width',n2(.7+3.2*near));e.setAttribute('opacity',n2(clamp((250-d)/120,0,1)*(.3+.5*near)))})},
 surf(g){const[wet,sheet]=g.children;return t=>{const p=t%PERIOD/PERIOD,up=.36,run=p<up?1-(1-p/up)**2:1-((p-up)/(1-up))**2;   // ballistic both ways, slower back
   sheet.setAttribute('transform',`translate(0 ${n2(15*run)})`);wet.setAttribute('opacity',n2(p<up?max(.45,run):1-.55*(p-up)/(1-up)))}},
 // from rest: distance = g t^2 / 2, so each streak starts slow and close-packed and stretches as it speeds up
 fall(g){const all=[...g.children].map((e,i)=>({e,o:i*.618%1}));return t=>{for(const s of all){const p=(t/FALL+s.o)%1;s.e.setAttribute('y',n1(98+232*p*p));s.e.setAttribute('height',n1(5+42*p));s.e.setAttribute('opacity',n2(min(1,p*5)*(1-.45*p)))}}},
 // light on the stream drifts down it, and seems to quicken as it nears
 stream(g){const all=[...g.children].map((e,i)=>({e,o:i/g.children.length,s:(i*.618%1-.5)*2}));return t=>{for(const s of all){const p=(t/15+s.o)%1,q=p*p*.75+p*.25,u=1-q,k=.45+q*1.1;
   s.e.setAttribute('transform',`translate(${n1(u*u*585+2*u*q*430+q*q*320+s.s*(34+46*q))} ${n1(u*u*340+2*u*q*372+q*q*462)}) scale(${n2(k)})`);s.e.setAttribute('opacity',n2(.85*sin(Math.PI*p)))}}}
};
const PERIOD=8,FALL=1.55;   // a 12 m fall takes 1.55 s

const up=()=>{
 const band=document.querySelector('.band'),svg=band&&band.querySelector('.band-art svg');if(!svg)return;
 const calm=matchMedia('(prefers-reduced-motion:reduce)');let birds,slow,T=0,last=0,raf=0,odd=0;
 const make=()=>{if(birds)return;birds=[...svg.querySelectorAll('[data-gulls]')].map(flock);slow=[breeze([...svg.querySelectorAll('[data-wind]')],svg),...[...svg.querySelectorAll('[data-stars]')].map(starlight),...[...svg.querySelectorAll('[data-water]')].map(g=>water[g.dataset.water](g))];svg.classList.add('flown')};
 const on=()=>band.classList.contains('alive')&&!band.classList.contains('at-rest')&&!band.classList.contains('away')&&!calm.matches;
 const draw=t=>{raf=0;if(!on())return;T+=max(0,min(t-last,100))/1000;last=t;for(const f of birds)f(T);if(odd^=1)for(const f of slow)f(T);raf=requestAnimationFrame(draw)};
 const wake=()=>{if(!raf&&on()){make();last=performance.now();raf=requestAnimationFrame(draw)}};
 new MutationObserver(wake).observe(band,{attributes:true,attributeFilter:['class']});calm.addEventListener('change',wake);wake();
 window.sky={at(t){make();cancelAnimationFrame(raf);raf=-1;T=t;const b=birds.map(f=>f(t));for(const f of slow)f(t);return b}};
};
document.readyState==='loading'?addEventListener('DOMContentLoaded',up):up();
})();
