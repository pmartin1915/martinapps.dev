// The page scenes, drawn from seeded shapes so every build gives the same picture. Used by build.mjs only; pages carry the finished SVG.
// landscape(who) is the wide home scene; vignette(name) is one of: apps, research, contact, boardbound, engineering, about, support,
// wilderness (waterfall and log bridge), garden (Homestead), coast (Scrollometer), library (Burn Wizard). Every page has its own picture.
// Classes a-... mark what moves by itself (keyframes in assets/alabama.css); d1-d4 only shift when. They sit on parts that carry no
// transform attribute of their own, because a CSS transform replaces it. None of them may call the random numbers: the drawing would change.
// data-wind="kind" marks what the wind moves (assets/sky.js): grass, flower, stalk, reed, pine, tree, smoke, pump, lantern, boat. One gust
// crosses the whole picture and each kind answers in its own time. Things indoors, or too far off to see move, are left unmarked.
// The BoardBound and library scenes have no Builder: he never appears on the clinical apps' pages.

// The gulls, for assets/sky.js to fly: "sun x, sun y, height they come in at, wingspan on entry[, where they enter]". The birds drawn here are the
// still picture, for reduced motion and no script; alabama.css hides them when the flying ones take over.
const gulls=(data,still)=>`<g data-gulls="${data}" class="gulls">${still.map(([x,y,s])=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-23-9Q-9-8 0 0Q8-13 25-13Q9-7 2 5H-2Q-8-5-23-9"/>`).join('')}</g>`

export function landscape(who='home'){
let seed=94
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const pine=(x,y,s,c)=>`<use href="#sc-pine" transform="translate(${x} ${y}) scale(${s})" fill="${c}"/>`
const live=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><use href="#sc-pine" data-wind="pine" fill="${c}"/></g>`
const woods=(x,y,n,s,c)=>repeat(n,i=>pine(x+i*7,y+rand()*14,s*(.3+rand()*.8),c))
// only the tufts along the ridge show against the field; the others are the ground's own colour, so the wind leaves them alone
const grass=(x,y,s,c)=>`<path${c==='#245745'&&x>800&&x<1280&&y<512-(x-912)*.325?' data-wind="grass"':''} fill="${c}" transform="translate(${x} ${y}) scale(${s})" d="M0 0Q-4-15-14-20Q-4-18 0-9L-3-32L4-10Q8-22 16-25L6-8L17-13L7 0Z"/>`
return `<svg data-scene viewBox="0 0 1440 600" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
<defs>
<g id="sc-pine"><path d="M-2 0L-1-104H1L3 0Z"/>
${repeat(13,i=>{let w=4+i*1.8,y=-116+i*7;return `<path d="M0 ${y}l${w*.66} 12 -${w*.21} -1 ${w*.65} 9 -${w*.72} -3 3 5 -${w*.38+3} -3 -${w*.65} 4 2 -5 -${w*.5} 3 ${w*.64} -10 -${w*.18} 1Z"/>`})}</g>
<filter id="sc-grain"><feTurbulence type="fractalNoise" baseFrequency=".54" numOctaves="3" stitchTiles="stitch"/></filter>
</defs>
<g data-shift="-4"><circle cx="1014" cy="209" r="115" fill="#f4a553"/>
<g fill="#fffbe9"><path class="a-drift" d="M749 190q45-8 71-7 19-25 49-14 38-39 81 3 29-4 43 9l58 6Z"/><path class="a-drift d3" d="M1115 124q37-9 74-8 34-37 71-8 33-6 49 8l61 8Z"/><path class="a-drift d4" d="M856 222l71-7 98 7Z"/></g>
${gulls('1014 196 26 54',[[790,120,1],[846,137,.74],[884,132,.55]])}
</g><g data-shift="-2">
<path fill="#c4d1b3" d="M334 635L699 347 783 313 859 263 890 270 927 255 955 267 1012 240 1043 249 1088 224 1120 219 1162 201 1210 213 1288 172 1374 203 1510 153V660H540Z"/>
<path fill="#91b5a1" d="M326 593L747 383 809 365 888 318 934 304 970 284 1022 299 1075 284 1102 262 1173 243 1216 225 1280 240 1510 167V660H560Z"/>
<path fill="#62968a" d="M377 615L771 402 867 383 934 355 1001 343 1060 307 1110 302 1199 265 1278 287 1510 207V660H627Z"/>
</g><g data-shift="1">
${woods(1020,344,61,.48,'#477d70')}
<path fill="#477d70" d="M320 603L700 460Q891 393 1052 335L1510 311V660H700Z"/>
${woods(738,413,41,.42,'#326a5b')}
</g><g data-shift="4">
<path fill="#b8c572" d="M300 610L360 575Q654 407 879 403T1510 333V660H360Z"/>
<path fill="#eac56b" d="M530 559Q817 395 1130 397Q878 409 815 468L605 589Z"/>
<g transform="translate(852 345)">
<path fill="#953f26" d="M0 36L28 4 82 12 98 38V66H0Z"/>
<path fill="#c55831" d="M0 34L27 6 51 34V66H0Z"/>
<path fill="#173f37" d="M-6 36L24 1 81 7 105 38H50L24 9 0 38ZM12 66V42H37V66M20 23H29V32H20Z"/>
<path stroke="#ffedc5" stroke-width="2" fill="none" d="M-5 37L24 4 52 37M12 66V42H37V66M13 43L36 66M36 43L13 66M24 43V66"/>
<path fill="#eeb470" d="M59 45H68V54H59ZM80 45H89V54H80Z"/></g>
${pine(961,416,.85,'#214e42')}${pine(987,416,.62,'#275c50')}
<path fill="#759958" d="M-900 570H-65Q273 542 508 513T829 430Q949 391 1126 432L1510 340V660H-900Z"/>
<path fill="#f9e7ac" d="M1004 415Q825 418 875 443C960 485 681 490 632 600L565 660H375L419 600C488 507 913 467 846 448Q794 421 1004 415Z"/>
<path fill="#3d754f" d="M-900 527H-65Q208 576 430 531L709 481Q539 517 467 563L361 600 240 660H-900Z"/>
${live(750,464,1.18,'#245649')}${live(712,475,.76,'#34664d')}${pine(781,455,.72,'#245649')}
<g stroke="#385237" stroke-width="3"><path fill="none" d="M945 458Q1136 391 1510 358M945 469Q1136 403 1510 369"/>
${repeat(11,i=>`<path stroke-width="${4+i*.45}" d="M${950+i*48} ${447-15*i+.6*i*i}l-2 ${35+i*3}"/>`)}</g>
</g><g data-shift="8">
${live(1424,394,3.36,'#174638')}${live(1355,398,2.25,'#28604c')}${live(1306,400,1.62,'#1b503e')}
<path fill="#245745" d="M480 660L582 600Q743 523 916 493Q1067 452 1159 412Q1267 368 1510 368V660Z"/>
${repeat(92,i=>{let x=720+rand()*720;return grass(x,Math.max(382,810-x*.34)+rand()*40,.18+rand()*.47,'#245745')})}
</g><g data-shift="12">
<path fill="#123e35" d="M-900 558H-65Q148 530 383 600L551 660H-900ZM580 660L728 600Q980 533 1095 447L1140 423 1187 415 1245 414 1330 393 1510 414V660Z"/>
<g data-builder="${who}"></g>
${repeat(85,i=>{let x=rand()*1440;return grass(x,x<350?565+x*.12+rand()*40:Math.max(435,850-x*.33)+rand()*84,.3+rand()*.85,'#123e35')})}
${repeat(38,i=>{let x=i<9?rand()*205:981+rand()*459,y=535+rand()*80,s=.42+rand()*.98;return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rand()*58-29})"><g data-wind="flower"><path stroke="#91a755" fill="none" stroke-width="2" d="M0 53Q-4 16 0 0"/><path fill="#78994e" d="M0 36Q-20 25-17 13Q-6 13 0 36M-2 24Q3 3 13 7Q13 16-2 24"/><path fill="${i%3?'#efaa49':'#df6233'}" d="M0 3Q-16-1-7-7L-4-5Q0-16 4-6Q14-10 8-1Z"/></g></g>`})}
<path fill="#123e35" d="M-900 580H-65L254 600 360 660H-900ZM740 660L900 600Q1120 574 1510 590V660Z"/>
</g>
<rect x="-900" y="-550" width="2340" height="1150" filter="url(#sc-grain)" opacity=".095" style="mix-blend-mode:multiply"/>
</svg>`
}

export function vignette(route){
let seed=351
const random=()=> (seed=seed*16807%2147483647)/2147483647
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const path=(c,d)=>`<path fill="#${c}" d="${d}"/>`
const line=(c,w,d)=>`<path fill="none" stroke="#${c}" stroke-width="${w}" d="${d}"/>`
const box=(c,x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#${c}"/>`
const dot=(c,x,y,r)=>`<circle fill="#${c}" cx="${x}" cy="${y}" r="${r}"/>`
const place=(x,y,s,shape)=>`<g transform="translate(${x} ${y}) scale(${s})">${shape}</g>`
const light=(x,y,r)=>`<circle fill="url(#sc-glow)" cx="${x}" cy="${y}" r="${r}"/>`
const pine=(x,y,h,c)=>place(x,y,h/160,`<use href="#sc-fir" fill="#${c}"/>`)
const live=(x,y,h,c)=>place(x,y,h/160,`<use href="#sc-fir" data-wind="pine" fill="#${c}"/>`)
const on=(cls,shape)=>`<g class="a-${cls}">${shape}</g>`
const blown=(kind,shape)=>`<g data-wind="${kind}">${shape}</g>`
const grove=(x,y,n,h,c)=>many(n,i=>pine(x+i*h*.17,y+random()*12,h*(.43+random()*.61),c))
let sky1=0
const clouds=(x,y,s)=>place(x,y,s,on(['drift d3','drift d2','drift'][sky1++%3],path('fff5d7','M-145 0l58-7q12-17 39-11q30-48 79-5q34-9 48 12L151 0ZM-9 16l88-5 60 5Z')))
// n stars, none in front of the moon at (mx,my), radius mr: its dark side hides them too. One is a planet, which does not twinkle
const stars=(n,mx=0,my=-999,mr=0)=>`<g data-stars>${many(n,i=>{
 const x=random()*1120-300,y=random()*350-110,r=random()
 const s=i%12?dot('fff5cd',x,y,.8+r*1.6):i===24?`<circle data-steady fill="#ffe9c4" cx="${x}" cy="${y}" r="2.6"/>`:place(x,y,.8+r*.9,path('fff4c6','M0-8L1-1 6 0 1 1 0 8-1 1-6 0-1-1Z'))
 return Math.hypot(x-mx,y-my)<mr+3?'':s})}</g>`
const hills=(back,front)=>path(back,'M-450 215L-50 120 84 171 175 142 264 181 356 151 387 155 487 111 529 127 628 98 713 139 907 73V540H-450Z')+
 path(front,'M-450 248L-56 186 110 225 239 175 369 212 484 179 526 185 710 127 895 159V530H-450Z')
const meadow=(x,y,n,c)=>many(n,i=>place(x+random()*330,y+random()*54,.4+random(),`<path data-wind="grass" fill="#${c}" d="M0 0q-4-17-15-23q10 1 15 12l3-23 3 23q3-9 13-10L8 0Z"/>`))
const flowers=(x,y,n)=>many(n,i=>place(x+random()*205,y+random()*60,.5+random()*.75,blown('flower',
 line('9da74f',2,'M0 60Q-3 20 0 0')+path('88a050','M0 42Q-22 31-16 20Q-4 24 0 42M0 29Q2 10 16 12Q12 25 0 29')+path(i%3?'f5b344':'df6732','M0 4Q-17-2-9-8L-4-5Q0-17 5-6Q18-10 8 0Z'))))
const boards=(x,y,w,n,c)=>many(n,i=>box(c,x,y+23*i,w,2))
const pot=(x,y,s)=>place(x,y,s,path('133f35','M-25-44Q-101-66-86-97Q-57-93-30-62Q-59-110-37-125Q-18-118-12-64Q-12-146 14-143Q30-125 5-62Q34-119 56-107Q62-86 24-57Q66-82 76-61Q59-46 25-40Z')+path('638249','M-9-46Q-66-78-56-91Q-30-91-9-46M2-47Q13-98 40-94Q40-76 2-47')+path('ac4829','M-38-49H38L27 0H-27Z')+path('e48040','M-38-49H4L0 0H-27Z')+box('f3a457',-42,-53,84,10))
let colors,sky,far,mid,near,front
const spot=`<g data-builder="${route}"></g>`
switch(route){
case 'apps':
 colors=['193e50','797994','ffb16b']
 sky=stars(72,536,59,32)+path('fff1bd','M525 29A32 32 0 1 0 566 70A36 36 0 0 1 525 29')
 far=hills('746882','424e68')+grove(-310,230,85,86,'26495a')+box('26495a',-400,230,1300,220)
 mid=box('537786',-400,249,1300,220)+(g=>`<g data-water="ripple" data-horizon="243">${g.join('')}</g>`)(Array.from({length:46},(_,i)=>box(i%3?'89a1a0':'ecc697',random()*620-120,251+random()*100,random()*81+4,2)))+
 pine(701,331,310,'123b40')+pine(775,348,375,'10353a')+pine(633,324,192,'19444a')
 near=path('163c3a','M-400 413Q102 431 305 345T900 301V530H-400Z')+on('flame',light(475,301,165))+
 line('e6bf84',2,'M465 188L291 360M578 179L726 335')+
 path('af502c','M347 356L462 185 579 177 672 334 541 360Z')+
 path('e88535','M347 356L462 185Q498 279 553 360Z')+
 path('ffce60','M347 356Q416 281 462 185L553 360Z')+
 path('fff1aa','M386 356Q437 300 460 227Q467 300 499 358Z')+
 line('633e32',5,'M342 357L461 184 584 176M462 185L553 360 672 334')+
 path('ee9d42','M393 358L497 358 575 391 283 405Z')
 front=live(139,422,361,'102f32')+live(202,416,232,'102f32')+path('0c2d30','M-400 327Q50 280 240 393Q543 443 894 334V500H-400Z')+meadow(551,390,45,'0c2d30')
 break
case 'research':
 colors=['0d283b','245470','da8871']
 sky=stars(223,547,60,24)+on('meteor',line('fff5cd',1.6,'M690 36L722 22'))+light(547,60,66)+dot('ffefc3',547,60,24)
 far=hills('435473','244361')
 mid=grove(-350,270,91,81,'19394e')+path('19394e','M-410 237Q200 291 895 211V530H-410Z')
 near=path('102c39','M-400 322Q51 409 323 305T905 240V500H-400Z')+
 pine(611,262,140,'102c39')+pine(667,261,195,'102c39')+pine(728,269,126,'102c39')+
 path('102c39','M425 224L472 178H550L591 222H578V271H438V224Z')+
 Array.from({length:11},(_,i)=>place(541,160,1,`<circle data-wind="smoke" data-puff="${i}" opacity="0" r="5" fill="#a9bcc4"/>`)).join('')+path('285062','M438 224L473 188 505 224V257L438 274Z')+box('102c39',535,164,13,29)+
 on('flame d2',light(473,237,59))+box('ffcf64',461,223,24,24)+line('9c592d',2,'M473 223V247M461 235H485')+
 path('926747','M448 270L486 257 468 269 397 292Z')
 front=live(240,433,268,'081f2b')+live(178,443,362,'081f2b')+path('081f2b','M-400 292Q124 259 346 374Q492 438 910 309V503H-400Z')+meadow(562,379,51,'081f2b')+many(27,i=>on('firefly d'+(i%4+1),dot('ffce69',random()*650+136,315+random()*91,random()*1.9)))
 break
case 'contact':
 colors=['86c1bb','ffe6ae','f7c56b']
 sky=dot('fff0c3',356,105,58)+clouds(566,78,.78)+clouds(179,113,.95)+gulls('356 108 60 42',[[270,86,.8],[312,74,.52]])
 far=hills('a0bda2','699384')+grove(-300,241,94,79,'467962')
 mid=path('b1bd64','M-390 265Q33 158 352 239T917 183V520H-390Z')+
 path('f8df9d','M386 243Q89 251 253 291T65 446H434Q587 356 319 298T386 243')+
 live(750,291,253,'285743')+live(696,290,160,'376946')+
 line('6d5638',6,'M405 290L900 227M405 302L900 252')+many(9,i=>box('55462e',402+i*57,276-i*8,7+i,46+i*5))
 near=path('447446','M245 476Q420 289 915 264V530H245Z')+
 box('67412b',527,221,38,198)+box('bf7740',527,231,16,186)+path('774129','M548 311L615 240H594L548 288Z')+box('edab59',448,222,182,12)+box('83432a',448,234,182,10)+
 path('154440','M457 222V163Q457 122 498 122H601Q641 122 641 163V222Z')+
 path('33786c','M503 122H601Q641 122 641 163V176H539V163Q539 122 503 122Z')+
 path('245950','M457 222V163A41 41 0 0 1 539 163V222Z')+
 line('f6cc81',4,'M462 217V163A36 36 0 0 1 534 163V217Z')+box('edac58',486,134,24,7)+
 path('d44222','M564 184V68H622V96H574V184Z')+dot('95351f',569,183,11)+dot('ffc974',569,183,5)
 front=path('164537','M288 482Q543 361 920 328V510H288Z')+meadow(503,390,62,'164537')+flowers(564,344,22)+flowers(-35,361,11)
 break

case 'boardbound':
 colors=['94bdb0','ffc080','ffdb90']
 sky=dot('fff5c5',492,125,66)+clouds(322,97,.8)+gulls('492 128 66 38 170',[[360,70,.7],[392,84,.48]])
 far=hills('acb59c','698f7d')+grove(-320,260,86,94,'386b5d')
 mid=box('21514a',-400,-200,1350,218)+box('20493f',-400,-200,625,550)+boards(-400,-50,616,15,'1c443d')+box('224e46',687,-210,260,570)+box('244f47',407,-210,13,490)+box('244f47',220,63,481,12)+box('e7ad68',221,245,485,16)+box('784433',200,261,543,29)+pot(631,250,.68)
 near=box('ae572e',-405,275,1350,280)+path('efac5d','M225 275H673L858 453H-193Z')+line('bd733c',2,'M-400 323H937M-400 391H937')+
 path('173f39','M214 309Q214 288 258 288H295Q320 288 320 309Z')+line('153833',10,'M264 295L221 188 304 91')+dot('c07035',221,188,12)+dot('ffcb69',221,188,5)+
 light(339,164,95)+dot('fff6b3',350,163,17)+path('185047','M286 114L310 80Q362 84 371 132L389 142 300 183 306 162Q278 147 286 114Z')+line('e69d49',6,'M300 183L389 142')
 front=place(0,-10,1,path('82462b','M285 389L454 408 628 387 562 317 341 317Z')+
 path('234a43','M290 386L347 311 553 311 610 387 451 403Z')+
 path('ffe1a2','M296 379L345 305Q407 290 451 316Q507 292 557 305L604 379 451 395Z')+
 path('fffae4','M296 372L343 297Q407 282 451 309V390Q406 358 296 372Z')+
 path('fff1c8','M451 309Q510 283 556 297L604 372Q502 360 451 390Z')+
 many(6,i=>line('ceb184',2,`M${350-i*5} ${309+i*9}Q396 ${301+i*9} 434 ${316+i*10}M469 ${316+i*10}Q509 ${301+i*9} ${548+i*5} ${309+i*9}`))+
 path('c95830','M478 379L486 376 495 407 487 402 483 409Z'))+
 line('164538',10,'M702 290C750 271 743 336 699 326')+path('206053','M637 276H712L706 333Q673 350 644 333Z')+path('378471','M637 276H680V340Q660 342 644 333Z')+
 '<ellipse cx="674" cy="276" rx="36" ry="9" fill="#532f25" stroke="#fff0bf" stroke-width="5"/>'+on('steam',line('fff1ca',3,'M665 253C680 232 647 236 666 211'))+on('steam d2',line('fff1ca',3,'M684 246Q693 236 683 226'))
 break
case 'engineering':
 colors=['8fc8bf','ffe6aa','fff3cc']
 sky=clouds(465,97,.95)+gulls('540 134 88 40 280',[[412,84,.8],[452,72,.55]])
 far=hills('a2bdaa','639486')+grove(-330,251,93,79,'396c56')+box('adc06c',-400,250,1400,220)
 mid=box('473b2e',-400,-200,636,700)+boards(-400,65,623,10,'382e24')+box('473b2e',676,-200,239,720)+box('302f26',-400,-160,1400,192)+box('9d562e',-400,32,1400,15)+
 many(2,i=>`<g transform="${i?'translate(912 0) scale(-1 1)':''}">`+
 path('985127','M226 40L324 7V394L226 347Z')+many(5,j=>box('713b26',233+19*j,44-j*6,3,310))+path('c67c3e','M226 51L324 14V37L226 70ZM226 289L324 50V88L226 330Z')+box('e6a258',317,11,8,357)+box('32382f',226,82,57,9)+box('32382f',226,256,57,9)+'</g>')+
 box('bb8148',678,68,180,146)+boards(678,90,200,5,'966035')+
 many(3,i=>box('553324',705+i*36,112,10,75))+path('203e39','M687 101H730V115H687ZM733 91H759V122H733ZM768 110L773 91H788L792 110 785 131H774Z')
 near=box('583123',-400,313,1360,210)+box('8f4827',-400,329,1350,20)+box('b46736',254,337,58,174)+box('b46736',686,337,58,174)+
 path('d88b48','M-400 318L-200 253H872L954 318Z')+path('ffce78','M326 253H586L648 318H239Z')+line('ac612e',2,'M-400 276H932M-400 303H951')+box('f4ab55',-400,317,1350,8)+
 many(9,i=>on('mote d'+(i%4+1),dot('fff3cc',392+i*53%260,96+i*37%130,1.1+i%3*.4)))+
 many(4,i=>box(['8b4228','d7914e','ae5e34','e4ac65'][i],-330,271-i*16,478+i%2*37,15))+
 path('fff1bf','M388 270L560 263 634 301 422 309Z')+
 many(2,i=>place(552+24*i,258-9*i,1,path('f9e9bb','M0 0Q-8-15 7-20L106 14 97 35Z')+dot('ffface',101,24,11)+dot('bc814b',101,24,6)))
 front=path('743b21','M259 303L365 276 369 286 267 315Z')+path('203d39','M331 258L356 251 371 274Q397 285 393 306L364 290 355 294Z')+
 path('334437','M687 264H920V454H713Z')+box('5c623f',687,264,228,14)+box('b86935',714,309,150,10)+box('b86935',714,368,150,10)
 break
case 'about':
 colors=['8ac7c7','ffe4a6','ffeec3']
 sky=dot('fff4bf',380,115,67)+clouds(587,87,1)+gulls('380 118 60 42',[[290,86,.8],[332,74,.55]])
 far=hills('a3bfa0','699785')+grove(-300,244,96,76,'487660')
 mid=path('e6b370','M-400 237H950V533H-400Z')+path('fff0bc','M210 254L920 310V422Z')+
 many(4,i=>place(199+i*153,260+i*14,.65+.12*i,
 box(['c66d3b','eab362','ad512e','f8d18c'][i],0,-207,245,207)+box('723e2a',-4,-210,251,9)+box('fff0bf',0,-195,245,5)+
 many(4,j=>box('fff2c7',12+j*51,-172,35,53)+box('224c45',16+j*51,-168,27,45)+box('eed099',16+j*51,-147,27,4))+
 box('234d44',10,-89,225,89)+many(6,j=>box('ffda95',13+j*39,-82,5,82))+
 many(12,j=>path(j%2?'fff0bf':i%2?'327766':'cc502b',`M${j*20} -107h20l-6 31h-20Z`))+
 box('633929',0,-6,245,7)))
 near=path('9e633d','M206 260L912 311V349Z')+path('ffdc8b','M206 260L891 305V334Z')+
 many(3,i=>place(293+i*190,268+i*25,.58+i*.26,box('163e38',-4,-180,8,180)+box('163e38',-10,-34,20,34)+path('173f38','M-12-167L-20-210H20L12-167ZM-25-210L0-231 25-210Z')+path('fff4bd','M-8-172L-13-204H13L8-172Z')))
 front=path('255844','M-390-200H149L172 158 212 413H140L128 161Z')+place(150,150,1,blown('tree',place(-150,-150,1,many(46,i=>dot(i%3?'265b46':'3d794f',random()*257-45,random()*143-52,20+random()*42)))))+path('174536','M-380 344Q6 268 273 421L427 489H-380Z')+flowers(17,326,22)+pot(754,404,1.35)
 break
case 'wilderness':
 colors=['8fc4c4','dcebc9','f8e2a4']
 sky=dot('fff7d6',262,104,47)+clouds(120,92,.72)+clouds(420,60,.6)+gulls('262 107 54 40',[[176,62,.7],[212,76,.5]])
 far=hills('acc9b8','7fa796')+grove(-320,238,92,86,'4f7f6d')
 mid=path('4d6d5e','M408 430L428 262L452 205L470 150L512 118L560 104L640 100L716 78L960 60V560H408Z')+
 path('5f8270','M428 262L452 205L470 150L512 118L560 104L548 168L520 236L508 330H420Z')+path('3f5d51','M626 102L716 78L960 60V330H650L636 240Z')+
 path('547566','M650 330L668 226L712 158L790 128L960 118V330Z')+
 grove(470,128,5,62,'2f5a49')+pine(668,98,150,'23503f')+pine(712,92,205,'1d4537')+pine(764,88,170,'23503f')+
 path('cfe9e4','M552 104H630L638 220L646 330H538L546 220Z')+path('b2d8d4','M552 104H572L566 220L560 330H538L546 220Z')+
 `<clipPath id="sc-fall"><path d="M552 104H630L638 220L646 330H538L546 220Z"/></clipPath><g clip-path="url(#sc-fall)">`+'<g data-water="fall">'+many(7,i=>many(6,j=>box(i%2?'ffffff':'e9f7f4',550+i*13+(j%2)*4,100+j*j*6+(i*17)%30,i%3+2,10+j*6)))+'</g>'+'</g>'+
 path('5fa3a2','M430 326H700Q716 340 668 354Q470 384 384 430L330 560H-60L60 470Q250 372 430 326Z')+path('7dbab5','M512 330H668Q664 344 610 350Q500 362 420 400Q500 350 512 330Z')+
 [0,1].map(i=>on('mist d'+(i*2+1),`<ellipse cx="${572+i*44}" cy="${328-i*8}" rx="${82-i*16}" ry="${17-i*3}" fill="#f4fbf6" opacity="${.62-i*.12}"/>`)).join('')+
 '<g data-water="stream">'+many(11,i=>place(560-i*20,352+i*13,.5+i*.09,line('d5eeea',2.4,'M-24 3q22-7 48-6')))+'</g>'
 near=path('2f6148','M-450 318Q-40 300 214 334Q300 346 330 372Q250 420 210 560H-450Z')+path('3b7355','M-450 318Q-40 300 214 334Q300 346 330 372Q60 330-450 352Z')+
 path('2f6148','M598 352Q700 326 950 322V560H470Q520 420 598 352Z')+path('3b7355','M598 352Q700 326 950 322V340Q720 346 580 372Z')+
 many(5,i=>box('4a2f20',290+i*82,306,7,52))+line('6d4a32',3.4,'M293 311Q334 325 375 311Q416 325 457 311Q498 325 539 311Q580 325 621 311')+
 path('6b4029','M262 354Q262 350 268 350H640Q650 352 650 364T640 378H268Q260 376 260 366Z')+path('99623d','M262 354Q262 350 268 350H640L646 356H262Z')+line('54301f',2,'M300 366H420M452 370H560M330 373H380M584 364H628')+
 '<ellipse cx="266" cy="364" rx="8" ry="14" fill="#c98f5c"/>'+line('8d5a36',2,'M266 356a4 8 0 0 0 0 16')+meadow(-20,330,20,'2b5a43')
 front=path('123c33','M-450 392Q-70 330 120 404T420 520V560H-450Z')+live(-6,452,372,'123c33')+live(82,460,238,'184a3d')+path('4c6a5c','M640 430Q650 392 692 388Q742 384 760 412L772 440Z')+path('668474','M652 404Q672 386 704 388L690 402Z')+path('123c33','M560 470Q690 398 950 414V560H540Z')+meadow(600,424,26,'123c33')+meadow(-90,384,24,'123c33')
 break
case 'garden':
 colors=['9fd0d6','fdeec6','ffdc96']
 sky=dot('fff6cf',150,124,50)+clouds(330,82,.9)+clouds(700,58,.62)+gulls('150 126 62 40',[[250,84,.7],[222,100,.48]])
 far=hills('b7cfb4','8db08c')+grove(-300,240,94,66,'5c8a66')
 mid=path('b2c063','M-450 262Q200 226 950 250V560H-450Z')+path('c9cf78','M-450 288Q240 236 950 282V560H-450Z')+
 Array.from({length:11},(_,i)=>place(231,142,1,`<circle data-wind="smoke" data-puff="${i}" opacity="0" r="6" fill="#fffaf0"/>`)).join('')+
 box('9c4a30',222,146,18,40)+path('fff4da','M150 214H292V276H150Z')+path('e8d5ad','M292 214H352V276H292Z')+path('47646b','M138 216L172 168H276L304 216Z')+path('38525a','M276 168H334L364 216H304Z')+
 box('47646b',210,240,22,36)+[166,250].map(x=>box('6f9aa0',x,232,22,22)+line('fffaf0',2,`M${x+11} 232v22M${x} 243h22`)).join('')+box('6f9aa0',312,234,20,20)+
 path('d9d29a','M206 276H238Q250 300 330 330L300 338Q214 310 206 276Z')+
 // the wind pump: tail vane, tower, and a wheel that turns
 line('5a5146',4,'M636 262L654 116L672 262')+line('5a5146',2.4,'M641 224H667M645 190H663M641 224L663 190M667 224L645 190M637 254L667 224M671 254L641 224')+path('b5452a','M660 106L706 92V122L660 112Z')+
 place(652,109,1,blown('pump',many(12,i=>`<path transform="rotate(${i*30})" fill="#${i%2?'f7ead0':'dfcda8'}" d="M-3-10L-8-41Q0-46 8-41L3-10Z"/>`)+`<circle r="42" fill="none" stroke="#5a5146" stroke-width="2.4"/>`+dot('5a5146',0,0,7)))+
 line('8a6844',4,'M-450 292L950 276M-450 306L950 290')+many(20,i=>box('7a5a3a',-440+i*70,284-i*.8,7,34))
 near=path('87984a','M-450 330Q180 296 950 318V560H-450Z')+path('a5764a','M-450 366Q200 346 950 356V560H-450Z')+
 // raised beds: greens, tomatoes on stakes, a row of lettuce
 [[60,318,190],[300,318,220]].map(([x,y,w],b)=>many(Math.floor(w/26),i=>place(x+16+i*26,y+2,b?.62:.8,path(i%2?'4f8a4a':'3d7a44','M0 6Q-26-2-22-20Q-8-20 0-4Q-10-34 4-40Q14-28 4-4Q14-22 24-16Q22 0 0 6Z')))+box('8d5733',x,y,w,22)+box('b77a47',x,y,w,6)).join('')+
 many(7,i=>place(268+i*38,364,1,box('8a6844',-1.5,-66,3,66)+path('35713f','M0 0Q-17-10-12-24Q-20-38-8-46Q-8-60 2-62Q14-56 9-44Q20-36 12-24Q18-8 0 0Z')+path('4f8f4c','M0-6Q-10-16-4-28Q-10-42 2-52Q8-40 4-28Q10-16 0-6Z')+dot('d8432a',-7+i%3*3,-18,4.6)+dot('e2582f',6-i%2*2,-34,4.2)+(i%2?dot('e9a13c',-5,-45,3.6):'')))+
 box('7b4a2b',246,362,274,28)+box('a9683b',246,362,274,7)+line('5f3820',2,'M338 370V390M430 370V390')
 front=path('35664a','M-450 398Q-20 372 210 414T560 560H-450Z')+
 [[-40,470,1],[22,482,1.22],[92,476,.92]].map(([x,y,k],i)=>place(x,y,k,blown('stalk',line('3f7a44',6,'M0 0Q-6-70 0-142')+path('4d8c4a','M-2-52Q-40-54-46-82Q-16-86-2-52M0-78Q32-82 42-106Q12-110 0-78')+place(0,-150,1,many(14,j=>`<path transform="rotate(${j*360/14})" fill="#${j%2?'f6b52f':'ffca4f'}" d="M0-14Q-8-28 0-40Q8-28 0-14Z"/>`)+dot('6b3f22',0,0,16)+dot('8a5630',0,0,9))))).join('')+
 [[636,411,1,1],[706,398,.84,-1]].map(([x,y,k,f],i)=>`<g transform="translate(${x} ${y}) scale(${k*f} ${k})">`+line('d98a2b',2.6,'M-3-10V6M5-10V6M-7 6H1M1 6H9')+path(i?'f3e3c2':'b9552f','M-30-38Q-26-18-16-18Q-6-34 10-30Q20-26 18-14Q8-2-6-4Q-26-8-30-38Z')+path(i?'dcc493':'8f3c22','M-14-18Q0-26 9-18Q2-8-8-10Z')+
  on('peck d'+(i*2+1),path(i?'f3e3c2':'b9552f','M4-24Q10-46 22-46Q31-44 29-36Q25-30 20-16Q12-10 4-24Z')+path('d63a26','M16-45Q17-53 21-49Q24-55 27-46L24-44ZM27-35Q31-31 27-28Q24-31 27-35Z')+path('f0a93c','M29-41L38-38L29-36Z')+dot('2a1d18',24,-40,1.5))+'</g>').join('')
 break
case 'coast':
 colors=['63bccb','c9ebdf','ffebbd']
 sky=dot('fff9e2',262,96,46)+clouds(420,72,.95)+clouds(90,54,.7)+gulls('262 99 50 44',[[340,80,.85],[306,66,.6],[366,56,.45]])
 far=box('3d9caf',-450,190,1400,140)+box('56b0bd',-450,222,1400,110)+'<g data-water="ripple" data-horizon="188">'+many(27,i=>box('a9dde0',-380+i*47,200+((i-i%3)/3*29+i%3*13)%62,20+i%3*10+(i*29%62)*.3,1.6))+'</g>'+
 '<g data-water="swell">'+many(7,i=>{const y=190+2058/(21+4.7*(i+.6)**2);return `<path fill="none" stroke="#eafaf6" stroke-width="${3.4/(i+1)}" opacity="${.7-i*.08}" d="M-460 ${y+3}Q40 ${y-8} 420 ${y}T960 ${y-4}"/>`})+'</g>'+
 // a light wind blows from the left, so she runs before it, to the right, and goes behind the point
 blown('boat',place(330,196,1,on('bob','<g transform="scale(-1 1)">'+path('fffaf0','M2-62V-6H40Q30-40 2-62Z')+path('e8653a','M-3-54V-6H-26Q-20-34-3-54Z')+path('7a3e25','M-32-3H46L36 9H-22Z')+'</g>')))+
 path('7f9d73','M560 206Q640 176 950 180V214H560Z')+path('e9d59d','M548 210Q700 196 950 200V220H548Z')+
 path('fff8e8','M640 190L648 74H680L688 190Z')+path('d14b2c','M645.500 112L647 90H681L682.500 112ZM642.300 158L644 134H684L685.700 158Z')+box('31504f',643,66,42,8)+box('ffd873',650,48,28,18)+path('d14b2c','M646 49L664 32L682 49Z')+line('31504f',2,'M657 48V66M671 48V66')+box('fff8e8',694,166,46,24)+path('d14b2c','M688 168L717 148L746 168Z')
 mid=path('dfc68d','M-450 300Q40 268 420 290T950 278V560H-450Z')+path('f6e3b4','M-450 322Q60 292 420 312T950 300V560H-450Z')+'<g data-water="surf">'+path('c9ab74','M-460 293Q40 260 420 282T960 270V292Q760 298 420 304T-460 315Z').replace('<path','<path opacity=".5"')+'<g>'+path('56b0bd','M-460 281Q40 248 420 270T960 258V276Q740 306 420 288T-460 299Z')+line('fffef6',6,'M-460 299Q40 266 420 288T960 276')+line('d9f1ee',2,'M-460 291Q40 258 420 280T960 268')+'</g></g>'
 near=line('a87247',5,'M-450 292H950')+line('a87247',4,'M-450 320H950')+many(21,i=>box('8f5b36',-446+i*68,286,8,68))+
 many(21,i=>box('6f4329',-430+i*68,372,12,70))+box('c98e58',-450,350,1400,13)+box('e3b07a',-450,350,1400,4)+box('9c6238',-450,363,1400,13)+
 many(100,i=>box('f9e3bd',-448+i*14,365,1.6,i%5?4.5:9))
 front=path('e2c384','M-450 398Q-120 372 120 408T470 560H-450Z')+path('f1d99f','M-450 398Q-120 372 120 408Q-80 402-450 426Z')+path('e2c384','M520 560Q640 404 950 392V560Z')+path('f1d99f','M610 470Q720 404 950 392V404Q740 418 610 470Z')+
 many(16,i=>{const right=i>9,x=right?664+(i-10)*24:-66+i*19,y=(right?424:404)+random()*16,k=.8+random()*.55,b=random()*10;return place(x,y,k,blown('reed',line('7d8f4a',2.4,`M0 14Q${b-4}-40 ${12+b}-78`)+path('d2a14e',`M${12+b}-78Q${22+b}-72 ${21+b}-58Q${11+b}-56 ${9+b}-64ZM${8+b}-62Q${18+b}-55 ${16+b}-42Q${6+b}-44 ${5+b}-50Z`)+line('93a35a',2,'M0 14Q-14-14-26-22M0 14Q10-12 24-16')))})
 break
case 'library':
 colors=['27406a','76669c','f0a987']
 sky=stars(110,570,99,25)+path('fff1bd','M566 74A25 25 0 1 0 594 107A29 29 0 0 1 566 74')
 far=hills('5b5f8c','3b4a70')+grove(-300,240,96,74,'2a3d5a')
 mid=`<path fill="#5b3142" fill-rule="evenodd" d="M-450-250H950V330H-450ZM478 232V108Q478 42 550 42T622 108V232Z"/>`+many(24,i=>box('532b3c',-440+i*58,-250,3,560))+
 line('c98a4e',9,'M478 232V108Q478 42 550 42T622 108V232')+line('c98a4e',4,'M550 42V232M478 150H622')+box('dd9f5e',462,230,176,11)+box('a8683a',462,241,176,5)+
 // the bookcase
 box('3d2025',126,-60,296,372)+many(4,r=>{let x=136,t='';const top=8+r*76;while(x<404){const w=9+Math.floor(random()*12),h=42+Math.floor(random()*20),c=['c9573a','e3a34a','2f7a74','f0dcb0','7c3a4c','4d8f7c','d9793f'][Math.floor(random()*7)];if(random()<.09){x+=18;continue}if(x+w>412)break;t+=box(c,x,top+66-h,w,h)+(w>12?box('fff0c9',x+3,top+76-h,w-6,3)+box('fff0c9',x+3,top+56,w-6,2):'');x+=w+1}return t+box('8c5434',126,top+66,296,8)})+box('8c5434',118,-60,10,372)+box('8c5434',420,-60,10,372)+
 // the tall clock; its pendulum is about a metre long, so it swings once a second each way
 box('7a4329',672,44,84,268)+path('8f5231','M664 48Q714 0 764 48Z')+dot('fff3cf',714,82,28)+line('4b2a20',3.4,'M714 82V64M714 82L727 89')+many(12,i=>dot('7a4329',714+23*Math.sin(i*Math.PI/6),82-23*Math.cos(i*Math.PI/6),1.6))+box('3a1f1c',688,124,52,150)+
 place(714,130,1,on('tick',line('e7b25c',3,'M0 0V106')+dot('f3c56a',0,112,13)+dot('ffe09a',-3,109,5)))+line('a5633b',4,'M688 124H740V274H688Z')+
 // the cat on the sill
 place(588,230,1,path('241a26','M-26 0Q-30-26-10-32Q-6-44-10-54L-2-48H8L16-54Q17-38 10-31Q24-22 20 0Z')+place(-20,-4,1,on('tail',line('241a26',7,'M0 0Q-22 4-26 22Q-28 36-18 40'))))
 near=on('flame',light(322,214,150))+box('6a3823',-450,316,1400,250)+box('a45e36',-450,304,1400,14)+box('c57c48',-450,304,1400,4)+
 // reading lamp
 path('d6a24c','M296 304Q298 294 322 294T348 304Z')+line('d6a24c',5,'M322 296V226')+path('2f7f6f','M276 232Q280 198 322 198T368 232Z')+path('4da38d','M284 226Q292 205 322 204Q304 212 300 226Z')+path('fff0b0','M284 232H360L354 238H290Z')+
 // a stack of books at the end of the table
 [[34,132,18,'2f7a74'],[48,112,16,'e3a34a'],[40,122,20,'c9573a'],[56,96,14,'f0dcb0']].map(([x,w,h,c],i,a)=>{const y=304-a.slice(0,i+1).reduce((n,b)=>n+b[2],0);return box(c,x,y,w,h)+box('3d2025',x+10,y,3,h)+box('3d2025',x+w-14,y,3,h)}).join('')+
 // the open course book, pencil and hourglass
 path('fff6dc','M392 303Q392 288 436 288Q458 288 466 297Q474 288 498 288Q540 288 540 303L466 306Z')+line('c9b388',2,'M466 297V305M406 298Q430 292 454 298M478 298Q502 292 526 298')+path('d9793f','M384 303H548V308H384Z')+
 line('c98a4e',4,'M222 304H258M222 252H258')+path('f4e8cf','M226 254H254Q254 270 242 278Q254 286 254 302H226Q226 286 238 278Q226 270 226 254Z')+path('e3a34a','M230 266H250Q246 273 240 278Q234 273 230 266ZM229 302Q232 290 240 290T251 302Z')+
 // the hat
 path('2f8a80','M566 306Q564 296 584 298Q600 262 606 226Q612 204 632 206Q652 208 654 226Q650 232 640 226Q650 262 664 298Q686 294 684 306Q626 318 566 306Z')+path('5fb5a8','M588 297Q604 262 610 228Q616 210 630 210Q616 236 612 300Q598 300 588 297Z')+path('e3a34a','M584 298Q622 306 664 298L661 287Q624 295 589 287Z')
 front=many(8,i=>on('mote d'+(i%4+1),dot('ffe7ae',214+i*47%230,120+i*41%140,1.1+i%3*.4)))+pot(770,420,1.1)
 break
case 'support':
 colors=['253d57','996574','ee9957']
 sky=stars(54)
 far=hills('595470','35465a')+grove(-350,279,92,102,'193946')+box('193946',-410,272,1400,210)
 mid=box('284b46',365,-160,610,520)+boards(365,-95,580,21,'193936')+box('14312e',-400,-175,1350,211)+box('a56539',-400,36,1350,9)+
 box('c37b43',485,57,192,290)+box('ffbc52',497,70,169,267)+box('fff0a0',513,86,128,239)+box('d7893b',513,257,140,26)+
 path('943d22','M664 70L773 22V371L664 330Z')+path('652f23','M681 92L755 66V202H681ZM681 223H755V330L681 311Z')+dot('ffca64',693,210,8)+
 blown('lantern',light(439,142,106)+line('132f2e',6,'M439 40V99')+path('17332f','M405 115L439 85 473 115 461 182H417Z')+path('ffcd55','M414 118H464L455 174H423Z')+dot('fff4ae',439,146,13)+line('683821',3,'M439 117V176'))
 near=box('6b412e',-405,328,1410,220)+path('eda052','M498 328H663L792 426H317Z')+many(6,i=>line('4b3227',2,`M-400 ${338+i*17}H915`))+
 box('143733',-400,225,790,13)+many(18,i=>box('143733',-280+39*i,230,9,117))+box('13302c',305,-150,45,507)+box('b87843',341,45,9,311)+box('15352e',292,318,71,47)+pot(422,364,.94)
 front=path('102c2c','M-400 330Q147 295 325 461H-400Z')+meadow(-78,373,46,'102c2c')+pot(786,435,1.42)
 break
}
return `<svg data-scene viewBox="0 0 800 420" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="sc-sky" gradientUnits="userSpaceOnUse" x2="0" y1="-60" y2="380">${colors.map((c,i)=>`<stop offset="${i*.42}" stop-color="#${c}"/>`).join('')}</linearGradient>
<radialGradient id="sc-glow"><stop stop-color="#ffce58" stop-opacity=".72"/><stop offset="1" stop-color="#ffb441" stop-opacity="0"/></radialGradient>
<path id="sc-fir" d="M-3 0V-30L-40-22L-23-46L-35-42L-17-68L-31-61L-16-87L-24-82L-11-106L-18-103L-7-127L-12-124L0-160L12-124L7-127L18-103L11-106L24-82L16-87L31-61L17-68L35-42L23-46L40-22L3-30V0Z"/>
<filter id="sc-grain"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2"/></filter>
</defs>
<rect x="-450" y="-250" width="1400" height="820" fill="url(#sc-sky)"/>
${[sky,far,route==='support'?mid+spot:mid,route==='engineering'?spot+near:near+(/boardbound|library|support/.test(route)?'':spot),front].map((layer,i)=>`<g data-shift="${[-4,-2,1,5,10][i]}">${layer}</g>`).join('')}
<rect x="-400" y="-200" width="1300" height="700" filter="url(#sc-grain)" opacity=".085" style="mix-blend-mode:multiply"/>
</svg>`
}
