// Writes each page's scene into the page, between <!-- scene:NAME --> and <!-- /scene -->.
//   node _scenes/build.mjs           rebuild every page's scene
//   node _scenes/build.mjs --check   change nothing; exit 1 if a page's scene differs from scenes.mjs, or a clinical page has the Builder
import {readFileSync,realpathSync,writeFileSync} from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {landscape,vignette} from './scenes.mjs';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),run=!!process.argv[1]&&realpathSync(process.argv[1])===realpathSync(fileURLToPath(import.meta.url)),check=process.argv.includes('--check');
export const PAGES={'index.html':'home','apps/index.html':'apps','engineering/index.html':'engineering','research/index.html':'research','about/index.html':'about','contact/index.html':'contact','support/index.html':'support',
 'boardbound/index.html':'boardbound','burn-wizard/index.html':'library','wilderness/index.html':'wilderness','homestead-field-guide/index.html':'garden','scrollometer/index.html':'coast'};
const CLINICAL=/^(boardbound|burn-wizard)\//;
const tidy=s=>s.replace(/(\d+\.\d{2,})/g,n=>String(+(+n).toFixed(2))).replace(/\n\s*/g,'');
const draw=n=>tidy(n==='home'?landscape(n):vignette(n));
let bad=0;
if(run)for(const [file,name] of Object.entries(PAGES)){
 const f=path.join(ROOT,file),old=readFileSync(f,'utf8'),re=/<!-- scene:(\S+) -->[\s\S]*?<!-- \/scene -->/;
 if(!re.test(old)){console.log(file,'has no scene markers');bad++;continue}
 const svg=draw(name);if(CLINICAL.test(file)&&svg.includes('data-builder')){console.log(file,'has the Builder on a clinical page');bad++;continue}
 const now=old.replace(re,()=>`<!-- scene:${name} -->${svg}<!-- /scene -->`);
 if(now!==old){if(check){console.log(file,'scene is out of date: run node _scenes/build.mjs');bad++}else{writeFileSync(f,now);console.log(file,name,(svg.length/1024).toFixed(0)+' KB')}}
}
if(bad)process.exitCode=1;else if(run&&check)console.log('scenes up to date on',Object.keys(PAGES).length,'pages');
