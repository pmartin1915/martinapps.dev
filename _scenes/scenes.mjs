// The page scenes, drawn from seeded shapes so every build gives the same picture. Used by build.mjs only; pages carry the finished SVG.
// landscape(who) is the wide home scene; vignette(name) is one of: apps, research, contact, boardbound, engineering, about, support.
// Classes a-... mark what moves by itself (keyframes in assets/alabama.css); d1-d4 only shift when. They sit on parts that carry no
// transform attribute of their own, because a CSS transform replaces it. None of them may call the random numbers: the drawing would change.
// The BoardBound scene has no Builder: he never appears on the clinical apps' pages.

export function landscape(who='home'){
let seed=94
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const pine=(x,y,s,c)=>`<use href="#sc-pine" transform="translate(${x} ${y}) scale(${s})" fill="${c}"/>`
const live=(x,y,s,c,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><use href="#sc-pine" class="a-sway d${d}" fill="${c}"/></g>`
const woods=(x,y,n,s,c)=>repeat(n,i=>pine(x+i*7,y+rand()*14,s*(.3+rand()*.8),c))
const grass=(x,y,s,c)=>`<path fill="${c}" transform="translate(${x} ${y}) scale(${s})" d="M0 0Q-4-15-14-20Q-4-18 0-9L-3-32L4-10Q8-22 16-25L6-8L17-13L7 0Z"/>`
return `<svg data-scene viewBox="0 0 1440 600" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
<defs>
<g id="sc-pine"><path d="M-2 0L-1-104H1L3 0Z"/>
${repeat(13,i=>{let w=4+i*1.8,y=-116+i*7;return `<path d="M0 ${y}l${w*.66} 12 -${w*.21} -1 ${w*.65} 9 -${w*.72} -3 3 5 -${w*.38+3} -3 -${w*.65} 4 2 -5 -${w*.5} 3 ${w*.64} -10 -${w*.18} 1Z"/>`})}</g>
<filter id="sc-grain"><feTurbulence type="fractalNoise" baseFrequency=".54" numOctaves="3" stitchTiles="stitch"/></filter>
</defs>
<g data-shift="-4"><circle cx="1014" cy="209" r="115" fill="#f4a553"/>
<g fill="#fffbe9"><path class="a-drift" d="M749 190q45-8 71-7 19-25 49-14 38-39 81 3 29-4 43 9l58 6Z"/><path class="a-drift d3" d="M1115 124q37-9 74-8 34-37 71-8 33-6 49 8l61 8Z"/><path class="a-drift d4" d="M856 222l71-7 98 7Z"/></g>
<g fill="#234f42" class="a-glide">${[[788,154,1],[835,123,.72],[865,149,.48],[1130,70,.6]].map(([x,y,s],i)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="a-flap d${i+1}" d="M-22-7Q-8-7 0 0Q7-11 24-12Q7-6 2 6L-2 6Q-7-2-22-7"/></g>`).join('')}</g>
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
${live(750,464,1.18,'#245649',2)}${live(712,475,.76,'#34664d',4)}${pine(781,455,.72,'#245649')}
<g stroke="#385237" stroke-width="3"><path fill="none" d="M945 458Q1136 391 1510 358M945 469Q1136 403 1510 369"/>
${repeat(11,i=>`<path stroke-width="${4+i*.45}" d="M${950+i*48} ${447-15*i+.6*i*i}l-2 ${35+i*3}"/>`)}</g>
</g><g data-shift="8">
${live(1424,394,3.36,'#174638',1)}${live(1355,398,2.25,'#28604c',2)}${live(1306,400,1.62,'#1b503e',3)}
<path fill="#245745" d="M480 660L582 600Q743 523 916 493Q1067 452 1159 412Q1267 368 1510 368V660Z"/>
${repeat(92,i=>{let x=720+rand()*720;return grass(x,Math.max(382,810-x*.34)+rand()*40,.18+rand()*.47,'#245745')})}
</g><g data-shift="12">
<path fill="#123e35" d="M-900 558H-65Q148 530 383 600L551 660H-900ZM580 660L728 600Q980 533 1095 447L1140 423 1187 415 1245 414 1330 393 1510 414V660Z"/>
<g data-builder="${who}"></g>
${repeat(85,i=>{let x=rand()*1440;return grass(x,x<350?565+x*.12+rand()*40:Math.max(435,850-x*.33)+rand()*84,.3+rand()*.85,'#123e35')})}
${repeat(38,i=>{let x=i<9?rand()*205:981+rand()*459,y=535+rand()*80,s=.42+rand()*.98;return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rand()*58-29})"><g${i%2?'':` class="a-nod d${i/2%4+1}"`}><path stroke="#91a755" fill="none" stroke-width="2" d="M0 53Q-4 16 0 0"/><path fill="#78994e" d="M0 36Q-20 25-17 13Q-6 13 0 36M-2 24Q3 3 13 7Q13 16-2 24"/><path fill="${i%3?'#efaa49':'#df6233'}" d="M0 3Q-16-1-7-7L-4-5Q0-16 4-6Q14-10 8-1Z"/></g></g>`})}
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
const live=(x,y,h,c,d)=>place(x,y,h/160,`<use href="#sc-fir" class="a-sway d${d}" fill="#${c}"/>`)
const on=(cls,shape)=>`<g class="a-${cls}">${shape}</g>`
const grove=(x,y,n,h,c)=>many(n,i=>pine(x+i*h*.17,y+random()*12,h*(.43+random()*.61),c))
const clouds=(x,y,s)=>place(x,y,s,on('drift',path('fff5d7','M-145 0l58-7q12-17 39-11q30-48 79-5q34-9 48 12L151 0ZM-9 16l88-5 60 5Z')))
const stars=n=>many(n,i=>{
 const x=random()*1120-300,y=random()*350-110
 return i%12?dot('fff5cd',x,y,.55+random()*1.45):place(x,y,.6+random()*.6,on('twinkle d'+(i/12%4+1),path('fff4c6','M0-8L1-1 6 0 1 1 0 8-1 1-6 0-1-1Z')))
})
const hills=(back,front)=>path(back,'M-450 215L-50 120 84 171 175 142 264 181 356 151 387 155 487 111 529 127 628 98 713 139 907 73V540H-450Z')+
 path(front,'M-450 248L-56 186 110 225 239 175 369 212 484 179 526 185 710 127 895 159V530H-450Z')
const meadow=(x,y,n,c)=>many(n,i=>place(x+random()*330,y+random()*54,.4+random(),path(c,'M0 0q-4-17-15-23q10 1 15 12l3-23 3 23q3-9 13-10L8 0Z')))
const flowers=(x,y,n)=>many(n,i=>place(x+random()*205,y+random()*60,.5+random()*.75,(i%2?(_,x)=>x:on)('nod d'+(i/2%4+1),
 line('9da74f',2,'M0 60Q-3 20 0 0')+path('88a050','M0 42Q-22 31-16 20Q-4 24 0 42M0 29Q2 10 16 12Q12 25 0 29')+path(i%3?'f5b344':'df6732','M0 4Q-17-2-9-8L-4-5Q0-17 5-6Q18-10 8 0Z'))))
const birds=place(295,82,1,on('glide',on('flap',path('234f42','M-23-9Q-9-8 0 0Q8-13 25-13Q9-7 2 5H-2Q-8-5-23-9'))+place(56,-18,1,on('flap d2',path('234f42','M-14-5Q-5-5 0 0Q6-9 17-9Q6-5 1 3H-1Z')))))
const boards=(x,y,w,n,c)=>many(n,i=>box(c,x,y+23*i,w,2))
const pot=(x,y,s)=>place(x,y,s,path('133f35','M-25-44Q-101-66-86-97Q-57-93-30-62Q-59-110-37-125Q-18-118-12-64Q-12-146 14-143Q30-125 5-62Q34-119 56-107Q62-86 24-57Q66-82 76-61Q59-46 25-40Z')+path('638249','M-9-46Q-66-78-56-91Q-30-91-9-46M2-47Q13-98 40-94Q40-76 2-47')+path('ac4829','M-38-49H38L27 0H-27Z')+path('e48040','M-38-49H4L0 0H-27Z')+box('f3a457',-42,-53,84,10))
let colors,sky,far,mid,near,front
const spot=`<g data-builder="${route}"></g>`
switch(route){
case 'apps':
 colors=['193e50','797994','ffb16b']
 sky=stars(72)+path('fff1bd','M525 29A32 32 0 1 0 566 70A36 36 0 0 1 525 29')
 far=hills('746882','424e68')+grove(-310,230,85,86,'26495a')+box('26495a',-400,230,1300,220)
 mid=box('537786',-400,249,1300,220)+(g=>[0,1,2].map(j=>on('glint d'+(j+1),g.filter((_,i)=>i%6===j*2).join(''))).join('')+g.filter((_,i)=>i%2).join(''))(Array.from({length:46},(_,i)=>box(i%3?'89a1a0':'ecc697',random()*620-120,251+random()*100,random()*81+4,2)))+
 pine(701,331,310,'123b40')+pine(775,348,375,'10353a')+pine(633,324,192,'19444a')
 near=path('163c3a','M-400 413Q102 431 305 345T900 301V530H-400Z')+on('flame',light(475,301,165))+
 line('e6bf84',2,'M465 188L291 360M578 179L726 335')+
 path('af502c','M347 356L462 185 579 177 672 334 541 360Z')+
 path('e88535','M347 356L462 185Q498 279 553 360Z')+
 path('ffce60','M347 356Q416 281 462 185L553 360Z')+
 path('fff1aa','M386 356Q437 300 460 227Q467 300 499 358Z')+
 line('633e32',5,'M342 357L461 184 584 176M462 185L553 360 672 334')+
 path('ee9d42','M393 358L497 358 575 391 283 405Z')
 front=live(139,422,361,'102f32',1)+live(202,416,232,'102f32',3)+path('0c2d30','M-400 327Q50 280 240 393Q543 443 894 334V500H-400Z')+meadow(551,390,45,'0c2d30')
 break
case 'research':
 colors=['0d283b','245470','da8871']
 sky=stars(223)+on('meteor',line('fff5cd',1.6,'M690 36L722 22'))+light(547,60,66)+dot('ffefc3',547,60,24)
 far=hills('435473','244361')
 mid=grove(-350,270,91,81,'19394e')+path('19394e','M-410 237Q200 291 895 211V530H-410Z')
 near=path('102c39','M-400 322Q51 409 323 305T905 240V500H-400Z')+
 pine(611,262,140,'102c39')+pine(667,261,195,'102c39')+pine(728,269,126,'102c39')+
 path('102c39','M425 224L472 178H550L591 222H578V271H438V224Z')+
 [0,1,2].map(i=>place(541,160,1,`<circle class="a-smoke" style="animation-delay:${-3*i}s" r="5" fill="#a9bcc4"/>`)).join('')+path('285062','M438 224L473 188 505 224V257L438 274Z')+box('102c39',535,164,13,29)+
 on('flame d2',light(473,237,59))+box('ffcf64',461,223,24,24)+line('9c592d',2,'M473 223V247M461 235H485')+
 path('926747','M448 270L486 257 468 269 397 292Z')
 front=live(240,433,268,'081f2b',1)+live(178,443,362,'081f2b',2)+path('081f2b','M-400 292Q124 259 346 374Q492 438 910 309V503H-400Z')+meadow(562,379,51,'081f2b')+many(27,i=>on('firefly d'+(i%4+1),dot('ffce69',random()*650+136,315+random()*91,random()*1.9)))
 break
case 'contact':
 colors=['86c1bb','ffe6ae','f7c56b']
 sky=dot('fff0c3',356,105,58)+clouds(566,78,.78)+clouds(179,113,.95)+birds
 far=hills('a0bda2','699384')+grove(-300,241,94,79,'467962')
 mid=path('b1bd64','M-390 265Q33 158 352 239T917 183V520H-390Z')+
 path('f8df9d','M386 243Q89 251 253 291T65 446H434Q587 356 319 298T386 243')+
 live(750,291,253,'285743',1)+live(696,290,160,'376946',3)+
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
 sky=dot('fff5c5',492,125,66)+clouds(322,97,.8)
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
 sky=clouds(465,97,.95)+birds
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
 sky=dot('fff4bf',380,115,67)+clouds(587,87,1)+birds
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
 front=path('255844','M-390-200H149L172 158 212 413H140L128 161Z')+place(150,150,1,on('sway',place(-150,-150,1,many(46,i=>dot(i%3?'265b46':'3d794f',random()*257-45,random()*143-52,20+random()*42)))))+path('174536','M-380 344Q6 268 273 421L427 489H-380Z')+flowers(17,326,22)+pot(754,404,1.35)
 break
case 'support':
 colors=['253d57','996574','ee9957']
 sky=stars(54)
 far=hills('595470','35465a')+grove(-350,279,92,102,'193946')+box('193946',-410,272,1400,210)
 mid=box('284b46',365,-160,610,520)+boards(365,-95,580,21,'193936')+box('14312e',-400,-175,1350,211)+box('a56539',-400,36,1350,9)+
 box('c37b43',485,57,192,290)+box('ffbc52',497,70,169,267)+box('fff0a0',513,86,128,239)+box('d7893b',513,257,140,26)+
 path('943d22','M664 70L773 22V371L664 330Z')+path('652f23','M681 92L755 66V202H681ZM681 223H755V330L681 311Z')+dot('ffca64',693,210,8)+
 on('hang',light(439,142,106)+line('132f2e',6,'M439 40V99')+path('17332f','M405 115L439 85 473 115 461 182H417Z')+path('ffcd55','M414 118H464L455 174H423Z')+dot('fff4ae',439,146,13)+line('683821',3,'M439 117V176'))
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
${[sky,far,route==='support'?mid+spot:mid,route==='engineering'?spot+near:near+(/boardbound|support/.test(route)?'':spot),front].map((layer,i)=>`<g data-shift="${[-4,-2,1,5,10][i]}">${layer}</g>`).join('')}
<rect x="-400" y="-200" width="1300" height="700" filter="url(#sc-grain)" opacity=".085" style="mix-blend-mode:multiply"/>
</svg>`
}
