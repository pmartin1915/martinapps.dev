// The picture people see when a link to a page is shared: assets/cards/NAME.jpg, 1200 x 630, made from the page itself (its heading,
// app icon and still picture), so the words and the drawing never differ from the page.
//   node _scenes/cards.mjs [NAME ...]     needs the brand repo beside this one (../brand, for playwright-core and sharp) and Chrome
// A page's drawing or heading changed? Run this, look at the new cards, and commit them. Clinical pages have no Builder here either:
// the card only shows what is on the page.
import {createRequire} from 'node:module';import http from 'node:http';import {existsSync,mkdirSync,readFileSync,statSync} from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {PAGES} from './build.mjs';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),need=createRequire(path.join(ROOT,'../brand/package.json')),{chromium}=need('playwright-core'),sharp=need('sharp');
const TYPE={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',png:'image/png',webp:'image/webp',woff2:'font/woff2',json:'application/json'};
const server=http.createServer((q,r)=>{let f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(existsSync(f)&&statSync(f).isDirectory())f=path.join(f,'index.html');
 if(!f.startsWith(ROOT)||!existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPE[f.split('.').pop()]||'text/plain'});r.end(readFileSync(f))});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const base=`http://127.0.0.1:${server.address().port}/`;
const CSS=`html{scrollbar-gutter:auto!important} body>*:not(.card){display:none!important} body{margin:0;overflow:hidden}
.card{position:fixed;inset:0;width:1200px;height:630px;background:var(--sky);overflow:hidden;color:var(--ink)}
.card .art{position:absolute;right:0;top:0;height:630px;width:690px;clip-path:ellipse(100% 122% at 100% 50%)}
.card .art svg{position:absolute;right:0;bottom:0;height:630px;width:1040px;overflow:visible}
.card.wide .art{width:1200px;clip-path:none;-webkit-mask-image:linear-gradient(to right,transparent 22%,#000 56%);mask-image:linear-gradient(to right,transparent 22%,#000 56%)}
.card.wide .art svg{width:1512px}
.card .words{position:absolute;left:64px;top:0;bottom:0;width:480px;display:flex;flex-direction:column;justify-content:center;gap:26px}
.card.wide .words{width:600px}
.card h1{font:var(--display-weight) 66px/1.04 var(--display);letter-spacing:var(--display-track);margin:0;text-wrap:balance}
.card .long{font-size:58px}.card.wide h1{font-size:64px}
.card .icon{width:124px;height:124px;border-radius:27px;display:block}
.card .by{position:absolute;left:64px;bottom:50px;display:flex;align-items:center;gap:14px;font:800 30px/1 "DM Sans",sans-serif;letter-spacing:-.03em}
.card .by svg{width:44px;height:44px;color:var(--mark)}`;
const want=process.argv.slice(2),list=Object.entries(PAGES).filter(([,n])=>!want.length||want.includes(n));
const odd=want.filter(n=>!Object.values(PAGES).includes(n));if(odd.length){console.error('no such picture:',odd.join(', '),'- one of',Object.values(PAGES).join(', '));process.exit(1)}
mkdirSync(path.join(ROOT,'assets/cards'),{recursive:true});
const browser=await chromium.launch({channel:'chrome'});
try{await Promise.all([0,1,2,3].map(async()=>{let job;while(job=list.shift()){const[file,name]=job;
 const ctx=await browser.newContext({viewport:{width:1200,height:630},deviceScaleFactor:2,reducedMotion:'reduce'}),p=await ctx.newPage();
 await p.route(u=>!u.href.startsWith(base),r=>r.abort());
 await p.goto(base+file.replace('index.html','')+'?holiday=none');
 await p.addStyleTag({content:CSS});
 await p.evaluate(async wide=>{
  const h=document.querySelector('.band h1').innerText.replace(/\s+/g,' ').trim(),icon=document.querySelector('.band .icon'),art=document.querySelector('.band-art svg');
  const card=document.createElement('div');card.className='card'+(wide?' wide':'');
  card.innerHTML='<div class="art band-art-card"></div><div class="words"></div><div class="by"><svg viewBox="0 0 280 280"><path fill="currentColor" fill-rule="evenodd" d=""/></svg>Martin Apps</div>';
  const mark=[...document.querySelectorAll('.brand svg path')].map(e=>e.getAttribute('d')).find(d=>/^M0,0 ?H100/.test(d));if(!mark)throw Error('no header mark');card.querySelector('.by path').setAttribute('d',mark);
  if(icon)card.querySelector('.words').append(icon);
  const t=document.createElement('h1');t.textContent=h;if(h.length>21)t.className='long';card.querySelector('.words').append(t);
  card.querySelector('.art').append(art);document.body.append(card);
  await document.fonts.ready;await Promise.all([...document.images].filter(i=>card.contains(i)).map(i=>i.decode()));
 },name==='home');
 await p.waitForTimeout(150);
 const out=path.join(ROOT,'assets/cards',name+'.jpg'),png=await p.screenshot({type:'png'});
 const done=await sharp(png).resize(1200,630,{kernel:'lanczos3'}).jpeg({quality:86,mozjpeg:true,chromaSubsampling:'4:4:4'}).toFile(out);
 console.log(name,Math.round(done.size/1024)+' KB');await ctx.close()}}))}
finally{await browser.close();server.close()}
